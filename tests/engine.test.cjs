const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const E=require('../engine')
const example=()=>structuredClone(require('../examples/last-light.json'))
test('both projects validate and every frame interpolates',()=>{
  for(const p of [example(),require('../templates/starter.json')]){
    assert.deepEqual(E.check(p),[])
    const times=E.timeline(p)
    for(const [i,s] of times.entries()){
      for(let f=0;f<=s.frames;f++) assert(E.sample(s,f).flat().every(Number.isFinite))
      if(i)assert.deepEqual(E.sample(s,0),E.sample(times[i-1],times[i-1].frames))
    }
  }
})
test('frame boundaries and exact musical cue',()=>{
  const p=example(),ts=E.timeline(p)
  assert.equal(ts.at(-1).end,432)
  assert.equal(E.time(ts[4].start+60,p.fps),'00:14:12')
  assert.equal(E.time(1440,24),'01:00:00')
  assert.equal(E.sample(ts[3],44)[2][0],E.sample(ts[3],44)[3][0])
})
test('a cut must be deliberate',()=>{
  const p=example();p.shots[1].keys[0][1][0]=11
  assert.match(E.check(p).join(),/handoff/)
  p.shots[1].transition='Hard cut to the other bank'
  assert.deepEqual(E.check(p),[])
})
test('reject broken timelines, cameras, budgets, references and inconsistent track counts',()=>{
  for(const change of [
    p=>p.shots[0].keys[0][0]=1, p=>p.shots[1].keys[1][0]=888,
    p=>p.shots[1].keys[1][1][4]=190,p=>p.shots[1].keys[1][2][1]=-1,
    p=>p.shots[0].keys[1].pop(),p=>p.set.anchors[0][1]=60,
    p=>p.shots[1].id='01',p=>p.budget.pilots=.7,p=>p.budget.cap=-1,
    p=>p.cast[0].image='https://example.org/remote.jpg',p=>p.set.image='data:image/svg+xml;base64,1234',
    p=>p.fps=0,p=>p.shots[1].frames=0,p=>p.shots[2].keys=[]
  ]){ const p=example();change(p);assert(E.check(p).length>0) }
})
test('staged exports separate planning, stills, pilots and motion',()=>{
  const p=example()
  assert.doesNotMatch(E.prompts(p),/STILL \||MOTION \|/)
  p.approved=5
  assert.equal(E.ready(p),3)
  assert.match(E.prompts(p),/STILL \|/)
  assert.doesNotMatch(E.prompts(p),/MOTION \|/)
  p.shots.forEach(s=>s.state='Approved')
  p.approved=4
  assert.equal(E.prompts(p).match(/PILOT \|/g).length,2)
  assert.doesNotMatch(E.prompts(p),/MOTION \|/)
  p.approved=5
  assert.equal(E.prompts(p).match(/MOTION \|/g).length,6)
  p.shots[3].state='Retake'
  assert.equal(E.ready(p),3)
})
test('the credit plan counts pilots and reserve separately',()=>{
  const p=example()
  assert.deepEqual(E.estimate(p),{seconds:18,stills:6,pilots:12,main:36,reserve:6,total:60,over:true})
  p.budget.cap=60
  assert(!E.estimate(p).over)
})
test('the action plan covers a full minute with a measurable closing run',()=>{
  const p=require('../examples/crossing.json')
  assert.deepEqual(E.check(p),[])
  const shots=E.timeline(p)
  assert.equal(shots.at(-1).end,1440)
  for(const [second,distance] of [[38,12],[39,8],[40,4]]){
    const f=second*p.fps,s=shots.find(shot=>shot.end>f)
    const [,a,b]=E.sample(s,f-s.start)
    assert.equal(Math.hypot(a[0]-b[0],a[1]-b[1]),distance)
  }
})
