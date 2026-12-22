const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const start = require('../tools/start.cjs')
const E = require('../engine')
const root = path.join(__dirname, '..')
const read = file => fs.readFileSync(path.join(root, file), 'utf8')

test('both assistant entry points reach the shared process and every playbook', () => {
  for (const entry of ['AGENTS.md', 'CLAUDE.md']) {
    assert(read(entry).includes('(docs/routing.md)'))
    assert(read(entry).includes('(docs/production.md)'))
  }
  const index = read('docs/routing.md')
  const guides = fs.readdirSync(path.join(root, 'docs/playbooks')).filter(file => file.endsWith('.md'))
  for (const guide of guides) {
    assert(index.includes('(playbooks/' + guide + ')'), 'Unlisted guide ' + guide)
    const content = read('docs/playbooks/' + guide)
    assert(content.includes('(../production.md)') && content.includes('(../routing.md)'), guide)
  }
  for (const stage of E.stages) {
    assert(read('templates/status.md').includes('| ' + stage + ' | Open |'), stage)
  }
})

test('local references in the public guides resolve', () => {
  const files = ['README.md', 'CONTRIBUTING.md', 'CLAUDE.md', 'AGENTS.md']
  for (const dir of ['docs', 'docs/playbooks', 'templates']) {
    for (const entry of fs.readdirSync(path.join(root, dir))) {
      if (entry.endsWith('.md')) files.push(path.join(dir, entry))
    }
  }
  for (const file of files) {
    for (const [, link] of read(file).matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^(https?:|mailto:|#)/.test(link)) continue
      const target = path.resolve(root, path.dirname(file), link.split('#')[0])
      assert(target.startsWith(root + path.sep) && fs.existsSync(target), file + ' → ' + link)
    }
  }
})

test('a private start is empty of sample rows and cannot overwrite decisions', t => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'previs-test-'))
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }))
  for (const bad of [undefined, '', '../another-film', 'a/b']) assert.throws(() => start(temp, bad))
  const dir = start(temp, 'my-film')
  assert.equal(fs.readdirSync(dir).filter(name => /^\d\d-/.test(name)).length, 10)
  assert(fs.existsSync(path.join(dir, '01-brief/brief.md')))
  for (const name of ['continuity.csv', 'runs.csv', '08-edit/edit.csv']) {
    const header = read('templates/' + path.basename(name)).split(/\r?\n/)[0]
    assert.equal(fs.readFileSync(path.join(dir, name), 'utf8'), header + '\n')
  }
  const status = path.join(dir, 'STATUS.md')
  fs.appendFileSync(status, 'Keep this review')
  assert.throws(() => start(temp, 'my-film'), { code: 'EEXIST' })
  assert(fs.readFileSync(status, 'utf8').endsWith('Keep this review'))
})

test('the colleague waits through the reply, then closes the gap without a jump', () => {
  const p = require('../examples/accounting.json')
  assert.deepEqual(E.check(p), [])
  assert.equal(E.ready(p), 0)
  const shots = E.timeline(p)
  assert.equal(shots.at(-1).end, 18 * p.fps)
  let previous
  for (let f = 3 * p.fps; f < 18 * p.fps; f++) {
    const s = shots.find(shot => shot.end > f)
    const [, a, b] = E.sample(s, f - s.start)
    const gap = Math.hypot(a[0] - b[0], a[1] - b[1])
    const travel = Math.max(0, Math.min(1, (f / p.fps - 12) / 3))
    assert(Math.abs(gap - (3.2 - travel * 2.3)) < 1e-8, 'gap at frame ' + f)
    if (previous) assert(gap <= previous)
    previous = gap
  }
})
