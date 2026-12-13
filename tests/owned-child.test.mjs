import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { mkdir, mkdtemp, rm, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { withOwnedChild } from './helpers/owned-child.mjs'

const eofChild = ['-e', "process.stdin.resume(); process.stdout.write('ready')"]

test('owned child closes at EOF after an early assertion and preserves that error', { timeout: 15000 }, async t => {
  const base = await mkdtemp(join(tmpdir(), 'holoself-child-cleanup-'))
  const failure = new assert.AssertionError({ message: 'original assertion' })
  let owned
  await assert.rejects(withOwnedChild(t, eofChild, async child => {
    owned = child
    await once(child.stdout, 'data')
    throw failure
  }, { cleanup: () => rm(base, { recursive: true, force: true }) }), error => error === failure)
  assert.equal(owned.exitCode, 0)
  assert.equal(owned.killed, false)
  await assert.rejects(stat(base), { code: 'ENOENT' })
})

test('cancellation closes an owned child even when its body never settles', { timeout: 15000 }, async t => {
  const controller = new AbortController()
  const reason = new Error('test cancellation')
  let owned, cleaned = false
  const context = { signal: controller.signal, after: fn => t.after(fn), diagnostic: message => t.diagnostic(message) }
  await assert.rejects(withOwnedChild(context, eofChild, async child => {
    owned = child
    await once(child.stdout, 'data')
    controller.abort(reason)
    await new Promise(() => {})
  }, { cleanup: async () => { cleaned = true } }), error => error === reason)
  assert.equal(owned.exitCode, 0)
  assert.equal(owned.killed, false)
  assert.equal(cleaned, true)
})

test('an EOF-resistant owned child is terminated within the cleanup bound', { timeout: 15000 }, async t => {
  const failure = new Error('original failure')
  let owned
  await assert.rejects(withOwnedChild(t, ['-e', "process.stdin.resume(); setInterval(() => {}, 1000); process.stdout.write('ready')"], async child => {
    owned = child
    await once(child.stdout, 'data')
    throw failure
  }, { graceMs: 1000 }), error => error === failure)
  assert.equal(owned.killed, true)
  assert.notEqual(owned.signalCode, null)
})

test('cleanup failure does not replace the original assertion', { timeout: 15000 }, async t => {
  const failure = new Error('original failure')
  const diagnostics = []
  const hooks = []
  let cleanupCalls = 0
  const context = { signal: t.signal, after: fn => { hooks.push(fn); t.after(fn) }, diagnostic: message => diagnostics.push(message) }
  await assert.rejects(withOwnedChild(context, eofChild, async child => {
    await once(child.stdout, 'data')
    throw failure
  }, { cleanup: async () => { cleanupCalls++; throw new Error('fixture cleanup failed') } }), error => error === failure)
  await hooks[0]()
  assert.equal(cleanupCalls, 1)
  assert.deepEqual(diagnostics, ['test child cleanup failed: fixture cleanup failed'])
})

test('waiting for an owned child exit is bounded', { timeout: 15000 }, async t => {
  let owned
  await assert.rejects(withOwnedChild(t, eofChild, async (child, waitForExit) => {
    owned = child
    await once(child.stdout, 'data')
    await waitForExit(20)
  }), /test child exit timed out/)
  assert.equal(owned.exitCode, 0)
  assert.equal(owned.killed, false)
})

test('a real test timeout awaits fixture teardown in its after hook', { timeout: 15000 }, async t => {
  const base = await mkdtemp(join(tmpdir(), 'holoself-child-timeout-'))
  const fixture = join(base, 'fixture')
  const script = join(base, 'timeout.test.mjs')
  await mkdir(fixture)
  await writeFile(script, `
    import test from 'node:test'
    import assert from 'node:assert/strict'
    import { once } from 'node:events'
    import { rm, stat } from 'node:fs/promises'
    import { setTimeout as sleep } from 'node:timers/promises'
    import { withOwnedChild } from ${JSON.stringify(new URL('./helpers/owned-child.mjs', import.meta.url).href)}
    test('intentional timeout', { timeout: 1000 }, async t => {
      let cleanupCalls = 0, owned
      const running = withOwnedChild(t, ${JSON.stringify(eofChild)}, async (child, waitForExit) => {
        owned = child
        await once(child.stdout, 'data')
        await waitForExit(90000)
        process.stdout.write('body continued after cancellation\\n')
      }, { cleanup: async () => {
        cleanupCalls++
        await sleep(500)
        await rm(${JSON.stringify(fixture)}, { recursive: true, force: true })
      } })
      t.after(async () => {
        assert.equal(owned.exitCode, 0)
        assert.equal(owned.killed, false)
        assert.equal(cleanupCalls, 1)
        await assert.rejects(stat(${JSON.stringify(fixture)}), { code: 'ENOENT' })
        process.stdout.write('after observed cleanup once\\n')
      })
      await running
    })
  `)
  // An inherited runner context prevents Node from launching the nested test runner.
  const env = { ...process.env }
  delete env.NODE_TEST_CONTEXT
  await withOwnedChild(t, ['--test', '--test-reporter=tap', script], async (child, waitForExit) => {
    let stdout = '', stderr = ''
    child.stdout.on('data', chunk => { stdout += chunk })
    child.stderr.on('data', chunk => { stderr += chunk })
    child.stdin.end()
    assert.equal(await waitForExit(10000), 1)
    assert.match(stdout, /testTimeoutFailure/)
    assert.match(stdout, /after observed cleanup once/)
    assert.doesNotMatch(stdout, /body continued|unhandledRejection|hookFailed/)
    assert.equal(stderr, '')
  }, { env, cleanup: () => rm(base, { recursive: true, force: true }) })
})

test('teardown resumes paused output after an early assertion', { timeout: 15000 }, async t => {
  const failure = new Error('original failure')
  let owned
  await assert.rejects(withOwnedChild(t, ['-e', `
    process.stdin.resume()
    process.stdin.on('end', () => {
      process.stdout.write('x'.repeat(1024 * 1024))
      process.stderr.write('y'.repeat(1024 * 1024))
    })
    process.stdout.write('ready')
  `], async child => {
    owned = child
    await once(child.stdout, 'data')
    child.stdout.pause()
    child.stderr.pause()
    throw failure
  }), error => error === failure)
  assert.equal(owned.exitCode, 0)
  assert.equal(owned.killed, false)
})
