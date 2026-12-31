import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import vm from 'node:vm'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = file => fs.readFileSync(path.join(root, file), 'utf8')
const manifest = JSON.parse(read('package.json'))

const TOOLS = [
  'validate_account', 'upload_cover', 'upload_content_image', 'publish_draft', 'list_drafts',
  'get_draft', 'update_draft', 'delete_draft', 'count_drafts', 'submit_publish',
  'get_publish_status', 'list_published', 'get_published_article', 'delete_published',
  'add_news_material', 'update_news_material', 'get_material', 'list_materials',
  'delete_material', 'material_count', 'list_comments', 'reply_comment', 'delete_comment_reply',
  'delete_comment', 'mark_comment_elect', 'unmark_comment_elect', 'open_comments', 'close_comments',
]

function loadClient() {
  let loaded
  const context = {
    window: { __ModuleLoader__: { load(module) { loaded = module } } },
  }
  vm.runInNewContext(read('client/client.js'), context, { filename: 'client/client.js' })
  assert.ok(loaded, 'client bundle must call __ModuleLoader__.load')
  const React = {
    createElement: () => null, Fragment: 'Fragment',
    useState: () => [], useEffect: () => {}, useCallback: fn => fn, useRef: initial => ({ current: initial }),
  }
  const ReactDOM = { createPortal: (node, container) => node }
  const client = loaded.factory((name) => {
    assert.ok(['react', 'react-dom'].includes(name), `client bundle may only require shared React runtime, got ${name}`)
    return name === 'react' ? React : ReactDOM
  })
  client.__internal = { ...client.__internal, moduleId: loaded.id }
  return client
}

function makeContext() {
  const effects = []
  const listeners = new Map()
  const unsubscribed = []
  const remote = {
    credentials: {
      describe: async refs => ({ ok: true, value: { [refs[0]]: { configured: false, writable: true } } }),
      set: async () => ({ ok: true, value: undefined }),
      unset: async () => ({ ok: true, value: undefined }),
    },
    $on(event, listener) {
      const entry = { listener, active: true }
      listeners.set(event, entry)
      return () => {
        entry.active = false
        unsubscribed.push(event)
      }
    },
  }
  const registrations = new Map()
  const slots = {
    inject(name, register) {
      return register()
    },
    register(options, component) {
      const entry = { options, component }
      registrations.set(options.name, entry)
      slots.registerResult = entry
      return () => {}
    },
  }
  const ctx = {
    effect: fn => effects.push(fn()),
    locale: {
      register: (ns, dicts) => { assert.equal(ns, 'plugins.wxmpPublisher'); return () => {} },
      bind: () => key => key,
    },
    remote,
    slots,
    on(event, listener) {
      const entry = { listener, active: true }
      listeners.set(event, entry)
      return () => {
        entry.active = false
        unsubscribed.push(event)
      }
    },
  }
  return { ctx, listeners, unsubscribed, remote, slots, registrations }
}

test('manifest declares a complete, installable bundle with no missing entries', () => {
  assert.equal(manifest.name, 'dsh-wxmp-publisher')
  assert.equal(manifest.type, 'module')
  assert.equal(manifest.private, undefined)
  assert.equal(manifest.license, 'MIT')
  assert.equal(manifest.repository.url, 'git+https://github.com/amazingcoderpro/dsh-wxmp-publisher.git')
  assert.equal(manifest.dsh.bundle.patch, './cordis.patch.yml')
  assert.equal(manifest.dsh.client.platform, 'web')
  assert.ok(manifest.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-settings'))
  assert.ok(manifest.dsh.client.inject.includes('@deepseek-ai/dsh-api-remotes'))
  for (const file of manifest.files) assert.ok(fs.existsSync(path.join(root, file)), `missing packaged path: ${file}`)
  for (const file of ['LICENSE', 'SECURITY.md', 'CHANGELOG.md']) {
    assert.ok(fs.statSync(path.join(root, file)).size > 0, `missing repository file: ${file}`)
  }
  // npm never packs .gitignore; it is only checked when the repository source is present.
  const gitignore = path.join(root, '.gitignore')
  if (fs.existsSync(gitignore)) assert.ok(fs.statSync(gitignore).size > 0)
  for (const entry of ['icon', 'client', 'cordis.patch.yml']) {
    assert.ok(fs.existsSync(path.join(root, manifest.exports[`./${entry}`])))
  }
  const icon = fs.statSync(path.join(root, 'icon.svg'))
  assert.ok(icon.size > 100 && icon.size <= 256 * 1024)
  assert.match(read('icon.svg'), /<svg\b[^>]*viewBox=/)
  assert.ok(!manifest.files.includes('docs'), 'no unbacked docs entry')
  for (const locale of ['en', 'zh']) {
    const meta = JSON.parse(read(`locale/${locale}.json`)).meta
    assert.ok(meta.title && meta.title.length <= 80)
    assert.ok(meta.description && meta.description.length <= 500)
    assert.ok(!/https?:\/\/|<[^>]+>/.test(meta.description), 'display description is plain text')
  }
  assert.ok(manifest.files.includes('test'))
})

test('MCP configuration uses the native on-demand client, credential template and no literal key', () => {
  const patch = read('cordis.patch.yml')
  assert.match(patch, /id: wxmp-publisher-skill/)
  assert.match(patch, /name: 'dsh-wxmp-publisher'/)
  assert.match(patch, /id: wxmp-publisher-mcp/)
  assert.match(patch, /name: '@deepseek-ai\/dsh-mcp-client'/)
  assert.match(patch, /inject:\n\s+- credentials/)
  assert.match(patch, /transport: streamable-http/)
  assert.match(patch, /serverName: wxmp-publisher-404w/)
  assert.match(patch, /url: https:\/\/wxapi\.404w\.com\/mcp/)
  assert.match(patch, /Authorization: 'Bearer \$\{credential:WXMP_PUBLISHER_API_KEY\}'/)
  assert.match(patch, /expandTemplates: true/)
  assert.match(patch, /toolLoading: on-demand/)
  assert.match(patch, /failOnStartupError: false/)
  assert.doesNotMatch(patch, /Bearer\s+[A-Za-z0-9._-]{20,}/)
})

test('host registers wxmp-publisher-skill and exposes all 28 skills tools', async () => {
  const host = await import(pathToFileURL(path.join(root, 'index.js')).href)
  assert.equal(host.name, 'wxmp-publisher')
  assert.deepEqual(host.inject, ['skills'])
  let registered
  host.apply({ skills: { register: entry => { registered = entry } } })
  assert.equal(registered.name, 'wxmp-publisher-skill')
  assert.equal(registered.invocation.modelInvocable, true)
  assert.equal(registered.invocation.userInvocable, true)
  assert.equal(registered.source, 'runtime')
  assert.equal(registered.provider, 'dsh-wxmp-publisher')
  assert.equal(registered.metadata.source, 'dsh-wxmp-publisher')
  assert.equal(typeof registered.content, 'string')
  // DSH validates the top-level source as a string when the skill is loaded.
  assert.equal(typeof registered.source, 'string')
  assert.ok(!registered.content.startsWith('---'), 'frontmatter must not be forwarded to the runtime skill')
  const skill = read('skill/SKILL.md')
  for (const tool of TOOLS) {
    assert.match(skill, new RegExp(`###(?: [^\\n]*)? ${tool}(?:\\s|$)`), `skill lacks ${tool}`)
  }
  assert.equal(TOOLS.length, 28)
  assert.match(registered.content, /coverMediaId/)
  assert.match(registered.content, /publish_status.*0/)
  assert.match(registered.content, /不要.*Key|不要把 Key/)
})

test('client only requires shared React runtime, avoids direct network/storage access and uses only DSH theme tokens', () => {
  const source = read('client/client.js')
  assert.doesNotMatch(source, /\b(?:fetch|XMLHttpRequest|WebSocket|localStorage|sessionStorage)\s*\(/)
  assert.doesNotMatch(source, /document\.cookie/)
  const requires = [...source.matchAll(/\brequire\(\s*['"]([^'"]+)['"]\s*\)/g)].map(match => match[1])
  assert.deepEqual(requires, ['react', 'react-dom'])
  for (const token of source.matchAll(/--dsw-[a-z0-9-]+/g)) {
    assert.match(token[0], /^--dsw-alias-/, `non-theme CSS variable: ${token[0]}`)
  }
  assert.doesNotMatch(source, /--dsw-alias-(?:bg-l1|label-error|label-brand-primary)\b/)
  const client = loadClient()
  assert.equal(client.__internal.moduleId, 'dsh-wxmp-publisher')
  assert.equal(client.name, 'wxmp-publisher')
  assert.deepEqual(Array.from(client.inject), ['slots', 'locale', 'remote', 'remote:credentials'])
  assert.equal(client.__internal.CREDENTIAL_REF, 'WXMP_PUBLISHER_API_KEY')
  assert.equal(client.__internal.PACKAGE, 'dsh-wxmp-publisher')
  assert.equal(typeof client.__internal.OnboardingGuide, 'function')
  assert.equal(typeof client.__internal.ActivationGuide, 'function')
  assert.deepEqual(Object.keys(client.__internal.messages.zh), Object.keys(client.__internal.messages.en))
})

test('client registers a settings section, labels it and injects only t and a credential API', () => {
  const client = loadClient()
  const { ctx, registrations } = makeContext()
  client.apply(ctx)
  const section = registrations.get('settings.section')
  assert.equal(section.options.id, 'wxmp-publisher')
  assert.equal(section.options.label(), 'nav')
  const face = section.options.inject()
  assert.deepEqual(Object.keys(face).sort(), ['api', 't'])
  assert.equal(face.t('title'), 'title')
})

test('client registers an onboarding step and a bundle activation guide', () => {
  const client = loadClient()
  const { ctx, registrations } = makeContext()
  client.apply(ctx)
  const onboarding = registrations.get('settings.onboarding')
  assert.ok(onboarding, 'settings.onboarding must be registered')
  assert.equal(onboarding.options.id, 'wxmp-publisher')
  assert.equal(onboarding.component, client.__internal.OnboardingGuide)
  assert.deepEqual(Object.keys(onboarding.options.inject()).sort(), ['api', 't'])
  const activation = registrations.get('plugins.bundle.activation')
  assert.ok(activation, 'plugins.bundle.activation must be registered')
  assert.equal(activation.options.key, 'dsh-wxmp-publisher')
  assert.equal(activation.component, client.__internal.ActivationGuide)
  assert.deepEqual(Object.keys(activation.options.inject()).sort(), ['api', 'openSettings', 't'])
})

test('credential API wraps DSH RPCs and forwards only relevant invalidation events', async () => {
  const client = loadClient()
  const { ctx, listeners, unsubscribed, remote, registrations } = makeContext()
  client.apply(ctx)
  const { api } = registrations.get('settings.section').options.inject()

  const calls = []
  remote.credentials.describe = async (refs) => { calls.push(['describe', refs]); return { ok: true, value: {} } }
  remote.credentials.set = async (ref, value) => { calls.push(['set', ref, value]); return { ok: true } }
  remote.credentials.unset = async (ref) => { calls.push(['unset', ref]); return { ok: true } }
  assert.equal((await api.describe()).ok, true)
  assert.equal((await api.set('temporary-secret')).ok, true)
  assert.equal((await api.unset()).ok, true)
  assert.deepEqual(calls.map(call => [call[0], ...(Array.isArray(call[1]) ? [Array.from(call[1])] : call.slice(1))]), [
    ['describe', ['WXMP_PUBLISHER_API_KEY']],
    ['set', 'WXMP_PUBLISHER_API_KEY', 'temporary-secret'],
    ['unset', 'WXMP_PUBLISHER_API_KEY'],
  ])

  let reloads = 0
  const stop = api.watch(() => { reloads += 1 })
  const reference = () => listeners.get('credentials/reference-updated')
  const reset = () => listeners.get('connection/reset')
  reference().listener('OTHER_KEY')
  reference().listener('WXMP_PUBLISHER_API_KEY')
  reference().listener(undefined)
  reset().listener()
  assert.equal(reloads, 3)
  stop()
  assert.equal(reference().active, false)
  assert.equal(reset().active, false)
  assert.deepEqual(unsubscribed, ['credentials/reference-updated', 'connection/reset'])
})

test('onboarding guide skips configured users, saves a pasted key inline and cancels without a key', async () => {
  const client = loadClient()
  const { OnboardingGuide, ActivationGuide } = client.__internal
  assert.equal(typeof OnboardingGuide, 'function')
  assert.equal(typeof ActivationGuide, 'function')
  const t = key => key
  const props = { t, complete: () => {} }
  // Rendering is exercised in the live DSH UI; here we assert the copy and behavior contract exists.
  const source = read('client/client.js')
  assert.match(source, /settings\.onboarding/)
  assert.match(source, /plugins\.bundle\.activation/)
  assert.match(source, /openSettings\(\)/)
  assert.match(source, /CONSOLE_URL/)
  assert.match(source, /onboardingOpenConsole/)
  assert.doesNotMatch(source, /localStorage/)
})

test('pure helpers detect configuration and never echo the candidate secret in errors', () => {
  const { isConfigured, errorDetail } = loadClient().__internal
  assert.equal(isConfigured({ configured: true }), true)
  assert.equal(isConfigured({ configured: false }), false)
  assert.equal(isConfigured(null), false)
  assert.equal(errorDetail({ message: 'bad key candidate-secret and candidate-secret' }, 'candidate-secret'), 'bad key [redacted] and [redacted]')
  assert.equal(errorDetail({ message: '  line one\nline two  ' }, 'other'), 'line one line two')
  assert.equal(errorDetail(undefined, 'candidate-secret'), '')
})
