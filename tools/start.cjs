// Optional private workspace for a production. Never reuse a previous film's data.
const fs = require('node:fs')
const path = require('node:path')

const phases = [
  '01-brief', '02-script', '03-design', '04-environment', '05-movement',
  '06-storyboard', '07-pilot', '08-edit', '09-sound', '10-delivery'
]

function start(root, slug) {
  if (typeof slug !== 'string' || !/^[a-z0-9][a-z0-9-]{0,63}$/.test(slug)) {
    throw Error('Use a project name with 1–64 lowercase letters, digits or hyphens, starting with a letter or digit.')
  }
  const projects = path.join(root, 'projects')
  fs.mkdirSync(projects, { recursive: true })
  if (fs.lstatSync(projects).isSymbolicLink()) throw Error('Choose a local projects directory.')
  const dir = path.join(projects, slug)
  fs.mkdirSync(dir) // Exclusive. A second start must never overwrite a review.
  for (const phase of phases) fs.mkdirSync(path.join(dir, phase))
  const templates = path.join(__dirname, '..', 'templates')
  for (const [source, destination] of [
    ['status.md', 'STATUS.md'], ['brief.md', '01-brief/brief.md'],
    ['continuity.csv', 'continuity.csv'], ['runs.csv', 'runs.csv'], ['edit.csv', '08-edit/edit.csv']
  ]) {
    const text = fs.readFileSync(path.join(templates, source), 'utf8')
    const body = source.endsWith('.csv') ? text.split(/\r?\n/)[0] + '\n' : text
    fs.writeFileSync(path.join(dir, destination), body, { flag: 'wx' })
  }
  return dir
}

if (require.main === module) {
  try {
    console.log('Created', start(path.join(__dirname, '..'), process.argv[2]))
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
module.exports = start
