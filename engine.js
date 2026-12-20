// Shared by the browser, CLI and tests. All time values are integer frames.
const Previs = (() => {
  const stages = ['Story','Cast & set','Blocking','Frames','Pilot']
  const finite = Number.isFinite
  const text = x => typeof x === 'string' && x.trim().length > 0
  const point = (p,n) => Array.isArray(p) && p.length===n && p.every(finite)
  const inside = ([x,y],[w,h]) => x>=0 && y>=0 && x<=w && y<=h
  function check(p) {
    const errors=[]
    const expect=(ok,msg)=>{if(!ok) errors.push(msg)}
    if(p?.version!==1) return ['Expected project version 1.']
    const fields=(o,ks,loc)=>ks.split(' ').forEach(k=>expect(text(o?.[k]),loc+' needs '+k))
    fields(p,'title brief script look sound','Project')
    expect(['9:16','16:9','1:1','4:5','4:3','2.39:1'].includes(p.format),'Choose a supported format.')
    expect(Number.isInteger(p.fps)&&p.fps>=1&&p.fps<=120,'Use an integer fps from 1 to 120.')
    fields(p.set,'name description','Set')
    const size=p.set?.size
    if(!point(size,2)||size.some(n=>n<=0||n>10000)) return errors.concat('Set size must be two positive numbers up to 10000.')
    if(!Array.isArray(p.set.anchors)||!p.set.anchors.length) errors.push('Add at least one fixed landmark.')
    else for(const a of p.set.anchors) expect(Array.isArray(a)&&text(a[0])&&point(a.slice(1),4)&&inside(a.slice(1),size)&&a[3]>0&&a[4]>0&&inside([a[1]+a[3],a[2]+a[4]],size),'Invalid landmark or landmark outside the set.')
    if(!Array.isArray(p.cast)||!p.cast.length||p.cast.length>12) return errors.concat('Use 1–12 cast members, including tracked props.')
    p.cast.forEach((c,i)=>fields(c,'name design','Cast '+(i+1)))
    expect(new Set(p.cast.map(c=>c?.name)).size===p.cast.length,'Cast names must be unique.')
    for(const k of ['cap','still','perSecond','pilotSeconds','pilots','reserve']) {
      const v=p.budget?.[k]
      expect(finite(v)&&v>=0&&v<=1e8&&(!['pilots','reserve'].includes(k)||Number.isInteger(v)),'Invalid budget field '+k)
    }
    if(!Array.isArray(p.shots)||!p.shots.length||p.shots.length>500) return errors.concat('Use 1–500 shots.')
    const ids=new Set()
    let previous
    p.shots.forEach((s,i)=>{
      const tag='Shot '+(i+1)+' · '
      fields(s,'id title action camera audio check exit',tag)
      if(!s) return
      expect(!ids.has(s.id),tag+'duplicate ID')
      ids.add(s.id)
      expect(typeof s.risk==='boolean',tag+'risk must be true or false')
      expect(Number.isInteger(s.frames)&&s.frames>0&&s.frames<=1e7,tag+'invalid duration')
      if(s.panel!==undefined) expect(Number.isInteger(s.panel)&&s.panel>=0&&s.panel<=5,tag+'unknown sample panel')
      if(!Array.isArray(s.keys)||s.keys.length<2) { errors.push(tag+'add start and end keys');return }
      let last=-1
      for(const k of s.keys) {
        if(!Array.isArray(k)||k.length!==p.cast.length+2){errors.push(tag+'one position required for every actor and prop');continue}
        const [f,c,...actors]=k
        expect(Number.isInteger(f)&&f>last&&f<=s.frames,tag+'keys must increase within the shot')
        last=f
        expect(point(c,5)&&inside(c,size)&&inside(c.slice(2),size)&&c[4]>0&&c[4]<180&&Math.hypot(c[2]-c[0],c[3]-c[1])>0.001,tag+'invalid camera, aim or field of view')
        expect(actors.every(a=>point(a,2)&&inside(a,size)),tag+'actor or prop outside the set')
      }
      expect(s.keys[0]?.[0]===0&&last===s.frames,tag+'missing first or final boundary')
      if(previous && !text(s.transition)) expect(JSON.stringify(previous?.slice?.(1))===JSON.stringify(s.keys[0]?.slice?.(1)),tag+'handoff moved. Match the previous boundary or explain the cut in transition.')
      previous=s.keys.at(-1)
    })
    for(const item of [...p.shots,...p.cast,p.set]){
      if(item?.image!==undefined) expect(typeof item.image==='string'&&/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(item.image),'Images must be embedded PNG, JPEG or WebP.')
      if(item?.note!==undefined) expect(typeof item.note==='string','Review notes must be text.')
      if(item?.state!==undefined) expect(['Open','Approved','Retake'].includes(item.state),'Unknown review status.')
    }
    return errors
  }
  function timeline(p) {
    let start=0
    return p.shots.map(s=>{const m={...s,start,end:start+s.frames};start=m.end;return m})
  }
  function sample(shot,frame) {
    const k=shot.keys
    const f=Math.max(0, Math.min(frame,shot.frames))
    const j=k.findIndex((key,i)=>i>0 && key[0]>=f)
    const a=k[j-1], b=k[j], t=(f-a[0])/(b[0]-a[0])
    return a.slice(1).map((v,i)=>v.map((x,h)=>x+(b[i+1][h]-x)*t))
  }
  function time(f,fps) {
    return [Math.floor(f/(fps*60)),Math.floor(f/fps)%60,f%fps].map(n=>String(n).padStart(2,'0')).join(':')
  }
  function estimate(p) {
    const b=p.budget, seconds=timeline(p).at(-1).end/p.fps
    const stills=p.shots.length*b.still, pilots=b.pilotSeconds*b.pilots*b.perSecond
    const main=seconds*b.perSecond, reserve=b.reserve*b.pilotSeconds*b.perSecond
    const total=stills+pilots+main+reserve
    return {seconds,stills,pilots,main,reserve,total,over:total>b.cap}
  }
  const illustrated=s=>Boolean(s.image||Number.isInteger(s.panel))
  function ready(p) {
    const n=Number.isInteger(p.approved)?Math.max(0,Math.min(p.approved,5)):0
    return p.shots.every(s=>illustrated(s)&&s.state==='Approved')?n:Math.min(3,n)
  }
  function prompts(p) {
    const n=ready(p), cost=estimate(p)
    const lines=[p.title+' / '+p.format+' / '+p.fps+' fps', 'Stage approved through '+(stages[n-1]||'none'),
      'Planning estimate '+cost.total.toFixed(2)+' of '+p.budget.cap+' units. Verify a live quote and permission before spending.',
      '', 'STORY',p.brief,p.script,p.sound,'','DESIGN REFERENCES',p.look,
      ...p.cast.map(a=>a.name+' | '+a.design+' Show full silhouette, both profiles, scale and interaction details.'),
      '', 'EMPTY SET',p.set.name+' | '+p.set.description, 'World width and depth '+JSON.stringify(p.set.size)+'. Fixed landmarks [name,x,y,width,depth] '+JSON.stringify(p.set.anchors)+'. Empty plates first.']
    if(n<3) return lines.concat('','Approve story, cast and set, then blocking before creating keyframes.').join('\n')
    for(const [i,s] of timeline(p).entries()) {
      lines.push('',s.id+' / '+s.title+' / '+time(s.start,p.fps)+' – '+time(s.end,p.fps),
        'STILL | Attach the approved cast and matching empty plate. '+p.format+'. '+p.look+' '+s.action+' '+s.camera+' '+s.check,
        'IN | '+(s.transition||p.shots[i-1]?.exit||p.brief),'OUT | '+s.exit,
        'Blocking [frame, camera x/y/aimX/aimY/FOV, '+p.cast.map(c=>c.name).join(', ')+'] '+JSON.stringify(s.keys))
      if(n>=4&&(s.risk||n===5)) lines.push((n===4?'PILOT':'MOTION')+' | '+(s.frames/p.fps).toFixed(3)+' s scene. '+(n===4?'Test only the highest-risk interval within your quote. ':'')+'Use approved frame '+s.id+'. '+s.action+' '+s.camera+' '+(s.transition||'Continuous movement across the boundary.')+' Finish with '+s.exit+' Preserve '+s.check, 'AUDIO | '+s.audio)
      if(s.note) lines.push('REVIEW | '+s.note)
    }
    if(n===4&&!p.shots.some(s=>s.risk)) lines.push('Mark a risk shot to export a pilot prompt.')
    return lines.join('\n')
  }
  return {check,timeline,sample,time,estimate,prompts,ready,stages,illustrated}
})()
if(typeof module!=='undefined') module.exports=Previs
