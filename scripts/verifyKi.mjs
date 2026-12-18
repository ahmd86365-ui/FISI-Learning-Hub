import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { build } from 'esbuild'
import vm from 'node:vm'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const result = await build({
  stdin: {
    contents: `
      import { modules } from './src/data/modules'
      import { illustrationRegistry } from './src/components/content/illustrations/registry'
      export { modules, illustrationRegistry }
    `,
    resolveDir: process.cwd(),
    sourcefile: 'verify-ki.ts',
    loader: 'ts',
  },
  bundle: true,
  platform: 'node',
  format: 'cjs',
  write: false,
})

const mod = { exports: {} }
vm.runInNewContext(`(function(require,module,exports){${result.outputFiles[0].text}\n})(require,module,module.exports)`, {
  require, module: mod, console, process,
})

const { modules, illustrationRegistry } = mod.exports
const kiMod = modules.find((m) => m.slug === 'ki')

assert.ok(kiMod, 'KI module registered')
assert.equal(
  kiMod.title,
  'KI – Künstliche Intelligenz: Teil 1 – Mathematische Grundlagen neuronaler Netze',
  'KI module title matches approved specification'
)
assert.equal(kiMod.topics.length, 5, 'Expected 5 KI lessons')

const linkRegex = /\[[^\]]+\]\((\/resources\/[^)]+)\)/g
let checkedLinks = 0
let checkedIllustrations = 0
const slugs = new Set()

for (const [idx, topic] of kiMod.topics.entries()) {
  assert.equal(topic.order, idx + 1, `Order contiguous for ${topic.slug}`)
  assert.ok(!slugs.has(topic.slug), `Unique slug ${topic.slug}`)
  slugs.add(topic.slug)

  for (const block of topic.content) {
    if (block.type === 'illustration') {
      assert.ok(illustrationRegistry[block.component], `Illustration registered: ${block.component}`)
      checkedIllustrations++
    }
    const texts = []
    if (block.type === 'paragraph' || block.type === 'note' || block.type === 'exam-tip') texts.push(block.text)
    if (block.type === 'list') texts.push(...block.items)
    for (const t of texts) {
      let m
      while ((m = linkRegex.exec(t)) !== null) {
        const filePath = path.join(process.cwd(), 'public', decodeURIComponent(m[1]))
        assert.ok(fs.existsSync(filePath), `Missing linked resource: ${m[1]} (from ${topic.slug})`)
        checkedLinks++
      }
    }
  }
}

assert.equal(checkedIllustrations, 6, 'Expected 6 KI illustrations')
assert.ok(checkedLinks >= 8, `Expected at least 8 resource links across KI lessons, found ${checkedLinks}`)

console.log(`KI QA PASSED: ${kiMod.topics.length} KI lessons, ${checkedIllustrations} illustrations verified, ${checkedLinks} resource links verified on disk.`)
