const fs=require('node:fs')
const E=require('../engine')
try {
  const p=JSON.parse(fs.readFileSync(process.argv[2]||'examples/last-light.json','utf8'))
  const errors=E.check(p)
  if(errors.length) throw Error(errors.join('\n'))
  if(process.argv.includes('--prompts')) console.log(E.prompts(p))
  else {
    const cost=E.estimate(p)
    console.log(p.title,'·',p.shots.length,'shots ·',cost.seconds,'seconds')
    console.log(cost)
    console.log('Stage:',E.stages[E.ready(p)-1]||'unreviewed')
    if(process.argv.includes('--strict') && (cost.over||E.ready(p)<5))throw Error('Resolve the cost cap and all reviews before rendering.')
  }
} catch(e){console.error(e.message);process.exitCode=1}
