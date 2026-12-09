import { spawn } from 'node:child_process'

async function bounded(promise, ms, message) {
  let timer
  try {
    return await Promise.race([promise, new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error(message)), ms)
    })])
  } finally {
    clearTimeout(timer)
  }
}

export async function withOwnedChild(t, args, body, { cleanup = async () => {}, graceMs = 5000, env = process.env } = {}) {
  const child = spawn(process.execPath, args, { env, stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true })
  let closed = false, spawnError, stdinError, stopping, tearingDown, reported = false
  const exited = new Promise(resolve => {
    child.once('close', code => { closed = true; resolve(code) })
  })
  child.on('error', error => { spawnError = error })
  child.stdin.on('error', error => { stdinError = error })
  const stop = () => stopping ??= (async () => {
    if (closed) return
    child.stdout.resume()
    child.stderr.resume()
    child.stdin.end()
    try {
      await bounded(exited, graceMs, 'test child did not close after EOF')
    } catch {
      // Only this fresh child belongs to this test; never terminate a process tree.
      if (!closed) child.kill('SIGKILL')
      await bounded(exited, graceMs, 'test child did not close after termination')
    }
  })()
  const teardown = () => tearingDown ??= (async () => {
    try {
      await stop()
    } catch (error) {
      throw new Error(`child close not confirmed; fixture retained: ${error.message}`, { cause: error })
    }
    await cleanup()
  })()
  const report = error => {
    if (reported) return
    reported = true
    t.diagnostic(`test child cleanup failed: ${error.message}`)
  }
  t.after(() => teardown().catch(report))
  let abort
  const cancelled = new Promise((_, reject) => {
    abort = () => {
      void teardown().catch(() => {}) // The after hook and finally await the same teardown.
      reject(t.signal.reason)
    }
    t.signal.addEventListener('abort', abort, { once: true })
  })
  let failed = false
  try {
    if (t.signal.aborted) abort()
    else return await Promise.race([Promise.resolve().then(() => {
      t.signal.throwIfAborted()
      return body(child, async (timeoutMs = 20000) => {
        const code = await bounded(Promise.race([exited, cancelled]), timeoutMs, 'test child exit timed out')
        t.signal.throwIfAborted()
        if (spawnError) throw spawnError
        if (stdinError) throw stdinError
        return code
      })
    }), cancelled])
    await cancelled
  } catch (error) {
    failed = true
    throw error
  } finally {
    t.signal.removeEventListener('abort', abort)
    try {
      await teardown()
    } catch (error) {
      if (!failed) {
        reported = true
        throw error
      }
      report(error)
    }
  }
}
