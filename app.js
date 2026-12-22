'use strict'
const $ = id=>document.getElementById(id)
const el = (tag,cls='',text='')=>{
  const node=document.createElement(tag)
  node.className=cls
  node.textContent=text
  return node
}
const sheet='assets/last-light.png'
const palette=['#ffc359','#75e2d6','#b6a4fa','#ff8469','#f3aacf','#a3db77','#59b4ee','#e5e5d8','#c68450','#d7d167','#b2c3d6','#ad8eb9']
const esc = value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const copy=o=>JSON.parse(JSON.stringify(o))
const fmt=n=>Number(n.toFixed(2))
let project, shots, end, at=0, index=-1, request=0, dirty=false, target, draftImages
const tc=f=>Previs.time(f,project.fps)
const setText=(id,value)=>$(id).textContent=value
const notice=msg=>setText('status',msg)
const slug=()=>project.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,60)||'project'
// Rectilinear guide. The plan has no height track, so every marker is a
// 1.7 m stand-in. This shows overlap and direction before artwork exists.
function lens(s,local){
  const [a,b]=project.format.split(':').map(Number),width=300,height=width*b/a
  const [c,...actors]=Previs.sample(s,local)
  const [cx,cy,tx,ty,fov]=c,theta=Math.atan2(ty-cy,tx-cx)
  const fx=Math.cos(theta),fy=Math.sin(theta),focal=150/Math.tan(fov*Math.PI/360)
  const horizon=.43*height
  const view=([x,y])=>[(x-cx)*fx+(y-cy)*fy,(y-cy)*fx-(x-cx)*fy]
  const xy=([d,off],z=0)=>[150+off*focal/d,horizon+(1.48-z)*focal/d]
  const line=(a,b,color,stroke=1)=>{
    let A=view(a),B=view(b)
    if(A[0]<.1&&B[0]<.1)return ''
    if(A[0]>B[0])[A,B]=[B,A]
    if(A[0]<.1)A=[.1,A[1]+(B[1]-A[1])*(.1-A[0])/(B[0]-A[0])]
    return '<path d="M'+xy(A)+'L'+xy(B)+'" fill="none" stroke="'+color+'" stroke-width="'+stroke+'"/>'
  }
  let svg='<svg viewBox="0 0 300 '+height+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Approximate view from the camera">'+
    '<rect width="300" height="'+height+'" fill="#0a151f"/><rect y="'+horizon+'" width="300" height="'+height+'" fill="#142b35"/>'
  const [w,h]=project.set.size,step=Math.max(1,Math.ceil(Math.max(w,h)/35))
  for(let x=0;x<=w;x+=step)svg+=line([x,0],[x,h],'#294857')
  for(let y=0;y<=h;y+=step)svg+=line([0,y],[w,y],'#294857')
  for(const [name,x,y,w,h] of project.set.anchors){
    const corners=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]
    corners.forEach((a,j)=>{svg+=line(a,corners[(j+1)%4],'#50757c',1.4)})
    const v=view([x+w/2,y+h/2])
    if(v[0]>.1){
      const point=xy(v)
      svg+='<text x="'+point[0]+'" y="'+point[1]+'" text-anchor="middle" fill="#aac8cb" font-size="9" font-family="monospace">'+esc(name)+'</text>'
    }
  }
  const tracks=actors.map((a,i)=>({v:view(a),i})).sort((a,b)=>b.v[0]-a.v[0])
  for(const {v,i} of tracks){
    if(v[0]<.1)continue
    const [x,y]=xy(v),size=focal/v[0]
    svg+='<g transform="translate('+x+' '+y+') scale('+size+')" stroke="#061219" stroke-width=".025" fill="'+palette[i]+'">'+
      '<ellipse rx=".36" ry=".055" opacity=".33"/><circle cy="-1.56" r=".14"/>'+
      '<path d="M-.16 0L-.18 -.75L-.25 -1.24Q-.25 -1.4 0 -1.4Q.25 -1.4 .25 -1.24L.18 -.75L.16 0H.045L0 -.63L-.045 0Z"/></g>'
    svg+='<text x="'+x+'" y="'+(y-1.74*size-6)+'" font-family="monospace" font-size="11" fill="'+palette[i]+'" text-anchor="middle">'+esc(project.cast[i].name)+'</text>'
  }
  return svg+'<path d="M100 0V'+height+'M200 0V'+height+'M0 '+height/3+'H300M0 '+height*2/3+'H300" stroke="#d3f8ff" stroke-width=".6" opacity=".17"/><text x="10" y="'+(height-13)+'" fill="#b7d9e2" font-family="monospace" font-size="9">ROUGH VIEW / '+Math.round(fov)+'°</text></svg>'
}

function art(s) {
  const card=el('div','art')
  card.style.aspectRatio=project.format.replace(':',' / ')
  if(!Previs.illustrated(s)){
    card.classList.add('blank')
    card.innerHTML=lens(s,Math.floor(s.frames/2))
    return card
  }
  const img=el('img')
  img.alt=s.title
  if(s.image) img.src=s.image
  else {
    // Draw a viewport into the original six-panel illustration.
    const col=s.panel%3,row=Math.floor(s.panel/3)
    const left=[2,296,590][col], width=[290,290,324][col]
    img.src=sheet
    img.className='sheet'
    img.style.width=100*916/width+'%'
    img.style.left=-100*left/width+'%'
    img.style.top=s.panel===3?'0%':'50%'
    img.style.transform='translateY(-'+(s.panel===3?50.2:row?75:25)+'%)'
  }
  card.append(img)
  return card
}
function mapSVG(s,local,all=false) {
  const [w,h]=project.set.size
  const scale=Math.min(460/w,222/h)
  const X=x=>(490-scale*w)/2+x*scale, Y=y=>(252-scale*h)/2+y*scale
  const [cam,...actors]=Previs.sample(s,local)
  const [cx,cy,tx,ty,angle]=cam
  const theta=Math.atan2(ty-cy,tx-cx)
  const edge=t=>[X(cx)+Math.cos(t)*610,Y(cy)+Math.sin(t)*610]
  const id=all?'world':'live'
  let svg='<svg viewBox="0 0 490 252" role="img" aria-label="Camera cone and movement on a north-up set" xmlns="http://www.w3.org/2000/svg">'+
    '<defs><pattern id="grid'+id+'" x="'+X(0)+'" y="'+Y(0)+'" width="'+Math.max(scale,10)+'" height="'+Math.max(scale,10)+'" patternUnits="userSpaceOnUse"><path d="M0 40V0H40" stroke="#21343e" fill="none" /></pattern>'+
    '<clipPath id="clip'+id+'"><rect x="'+X(0)+'" y="'+Y(0)+'" width="'+w*scale+'" height="'+h*scale+'"/></clipPath></defs>'+
    '<rect width="490" height="252" rx="6" fill="#0b151c"/><g clip-path="url(#clip'+id+')">'+
    '<path d="M0 0H490V252H0Z" fill="url(#grid'+id+')"/>'
  let labels=''
  for(const [label,x,y,a,b] of project.set.anchors){
    svg+='<rect x="'+X(x)+'" y="'+Y(y)+'" width="'+a*scale+'" height="'+b*scale+'" fill="#213743" stroke="#49606c"/>'
    labels+='<text x="'+Math.min(490-7*label.length,X(x+.15))+'" y="'+Math.max(12,Y(y)-5)+'" font-family="monospace" font-size="10" fill="#b4c8d4">'+esc(label)+'</text>'
  }
  const pos=p=>X(p[0])+','+Y(p[1])
  if(!all) svg+='<polygon fill="#75e2d6" opacity=".13" points="'+pos(cam)+' '+edge(theta-angle*Math.PI/360)+' '+edge(theta+angle*Math.PI/360)+'"/>'+
    '<path d="M'+pos(cam)+'L'+X(tx)+','+Y(ty)+'" stroke="#9af6ed" stroke-dasharray="4 4" opacity=".85"/>'
  for(const shot of (all?shots:[s])){
    for(let i=0;i<=actors.length;i++){
      const color=i===0?'#f8f9f8':palette[i-1]
      const points=shot.keys.map(k=>pos(k[i+1])).join(' ')
      svg+='<polyline points="'+points+'" fill="none" stroke="'+color+'" stroke-width="1.7" stroke-dasharray="'+(i?'5 3':'2 4')+'" opacity=".72"/>'
    }
  }
  svg+='</g>'+labels+'<g transform="translate('+X(cx)+' '+Y(cy)+') rotate('+theta*180/Math.PI+')"><path d="M11 0L-7 -6L-4 0L-7 6Z" fill="#f3f8ff" stroke="#0b151c"/></g>'
  actors.forEach((a,i)=>{
    const coincides=actors.some((b,j)=>j<i&&Math.hypot(a[0]-b[0],a[1]-b[1])*scale<10)
    svg+='<circle cx="'+X(a[0])+'" cy="'+Y(a[1])+'" r="'+(coincides?10:6.5)+'" fill="'+(coincides?'none':palette[i])+'" stroke="'+(coincides?palette[i]:'#071017')+'" stroke-width="2"><title>'+esc(project.cast[i].name)+'</title></circle>'
  })
  return svg+'<text x="461" y="22" font-size="10" fill="#aec2cc" font-family="monospace">N↑</text></svg>'
}
function stop(){
  cancelAnimationFrame(request)
  request=0
  setText('play','▶ Play')
}
function play(){
  if(request){stop();return}
  if(at>=end-1) draw(0)
  let last=performance.now(),cursor=at
  function tick(now){
    cursor+=(now-last)*project.fps*Number($('speed').value)/1000
    last=now
    if(Math.floor(cursor)!==at)draw(Math.floor(cursor))
    if(cursor>=end)stop()
    else request=requestAnimationFrame(tick)
  }
  setText('play','Ⅱ Pause')
  request=requestAnimationFrame(tick)
}
function jump(f){stop();draw(f)}
function draw(f,refresh=false){
  at=Math.max(0,Math.min(f,end-1))
  const i=shots.findIndex(s=>s.end>at)
  const s=shots[i]
  if(i!==index||refresh) {
    index=i
    $('frame').replaceChildren(art(s))
    setText('counter',s.id+' / '+shots.length)
    setText('beat',tc(s.start)+' – '+tc(s.end))
    setText('risk',s.risk?'Pilot':'')
    setText('shot',s.title)
    for(const name of ['action','camera','check','exit','audio'])setText(name,s[name])
    if(s.transition)setText('camera',s.transition+' · '+s.camera)
    $('state').value=s.state||'Open'
    $('note').value=s.note||''
    for(const id of ['strip','segments'])[...$(id).children].forEach((b,j)=>b.classList.toggle('current',i===j))
    for(const strip of [$('strip'),$('segments')]){
    const thumb=strip.children[i]
    if(thumb.offsetLeft<strip.scrollLeft||thumb.offsetLeft+thumb.offsetWidth>strip.scrollLeft+strip.clientWidth)strip.scrollLeft=thumb.offsetLeft
    }
  }
  $('seek').value=at
  setText('tc',tc(at)+' / '+tc(end))
  const pts=Previs.sample(s,at-s.start)
  if(project.cast.length>1) setText('meter',fmt(Math.hypot(pts[1][0]-pts[2][0],pts[1][1]-pts[2][1]))+' m apart  /  '+project.set.size.join(' × ')+' m')
  $('map').innerHTML=mapSVG(s,at-s.start)
  if(!Previs.illustrated(s))$('frame').firstChild.innerHTML=lens(s,at-s.start)
}
function strip(){
  $('strip').replaceChildren()
  $('segments').replaceChildren()
  shots.forEach((s,i)=>{
    const b=el('button'),preview=el('div'),segment=el('button','',s.id)
    preview.append(el('span','mono '+(s.state==='Approved'?'ok':s.state==='Retake'?'bad':''),s.id+' / '+fmt(s.frames/project.fps)+'s'),el('strong','',s.title))
    b.append(art(s),preview)
    b.title=s.state||'Open'
    segment.style.flex=(shots.length>12?1:s.frames)+' 1 0'
    segment.title=s.id+' · '+s.title
    b.onclick=segment.onclick=()=>jump(s.start)
    b.classList.toggle('current',i===index)
    $('strip').append(b)
    $('segments').append(segment)
  })
}
function references(){
  $('refs').replaceChildren()
  for(const item of [project.set,...project.cast]){
    const card=el('div','card')
    const b=el('button','',item.image?'Replace reference':'+ Reference')
    b.onclick=()=>pick(item)
    card.append(el('h3','',item.name))
    if(item.image){const im=el('img');im.src=item.image;im.alt=item.name;card.append(im)}
    card.append(el('p','',item.design||item.description),b)
    $('refs').append(card)
  }
}
const labels={cap:'Credit cap',still:'Units / still',perSecond:'Units / video s',pilotSeconds:'Seconds / test',pilots:'Test clips',reserve:'Extra test slots'}
function budget(){
  const b=Previs.estimate(project)
  setText('cost','Stills '+fmt(b.stills)+'  +  tests '+fmt(b.pilots)+'  +  full run '+fmt(b.main)+'  +  reserve '+fmt(b.reserve)+'  =  '+fmt(b.total)+' / '+project.budget.cap+' units'+(b.over?'  •  Over cap by '+fmt(b.total-project.budget.cap):''))
  $('cost').classList.toggle('bad',b.over)
}
function numbers(){
  $('inputs').replaceChildren()
  for(const [key,name] of Object.entries(labels)){
    const lab=el('label','',name), inp=el('input')
    inp.type='number';inp.min=0;inp.max=1e8;inp.step=['pilots','reserve'].includes(key)?'1':'any'
    inp.value=project.budget[key]
    inp.onchange=()=>{
      if(inp.value===''||!inp.checkValidity()){inp.value=project.budget[key];return}
      project.budget[key]=Number(inp.value);dirty=true;budget()
    }
    lab.append(inp);$('inputs').append(lab)
  }
  budget()
}
function stages(){
  const n=project.approved=Previs.ready(project)
  const done=project.shots.filter(s=>s.state==='Approved'&&Previs.illustrated(s)).length
  const msg=['Can a viewer tell who needs what, what blocks them and how it ends?','Check model sheets, prop scale, lighting, fixed landmarks and an empty plate for each angle.','Play at ½×. Check distance, screen direction, lens path and the precise handoff. Approval unlocks still prompts.','Attach a frame to each beat and mark the usable ones Approved. Check the full PDF. Approval unlocks risk-shot pilots.','Run a quoted pilot outside this tool. Approve only after checking the risky motion, faces, geometry and sound sync.','Motion prompts unlocked. Check live cost and usage rights before rendering.']
  $('pipeline').replaceChildren(...Previs.stages.map((s,i)=>el('div',i<n?'done':i===n?'active':'',(i<n?'✓ ':'0'+(i+1)+'  ')+s)))
  setText('instruction',msg[n])
  setText('approve',n===5?'Complete':'Approve '+Previs.stages[n])
  setText('count',done+' / '+shots.length+' frames approved')
  $('approve').disabled=n===5||(n===3&&done<shots.length)
  $('undo').disabled=n===0
}
function load(p,frame=0,changed=false){
  const errors=Previs.check(p)
  if(errors.length)throw Error(errors.join('\n'))
  stop()
  project=copy(p);dirty=changed
  shots=Previs.timeline(project)
  end=shots.at(-1).end
  $('seek').max=end-1
  document.title=project.title+' · Previs First'
  setText('title',project.title)
  setText('summary',shots.length+' SHOTS   /   '+fmt(end/project.fps)+' SEC   /   '+project.format+'   /   '+project.fps+' FPS')
  setText('meter',project.set.size.join(' × ')+' m')
  $('legend').replaceChildren()
  for(const [i,c] of [...project.cast,{name:'Camera'}].entries()){
    const mark=el('i'),lab=el('span','',c.name)
    mark.style.background=i===project.cast.length?'white':palette[i]
    lab.prepend(mark);$('legend').append(lab)
  }
  for(const name of ['brief','script','look','sound'])setText(name,project[name])
  strip();draw(frame,true);references();numbers();stages();notice('Plan validated')
}
function pick(obj){stop();target=obj;$('image').click()}
function download(name,body,type){
  const url=URL.createObjectURL(new Blob([body],{type})),a=el('a')
  a.href=url;a.download=name;a.click()
  setTimeout(()=>URL.revokeObjectURL(url),30000)
}
function safeToReplace(){return !dirty||confirm('Replace unsaved changes? Cancel to save your JSON first.')}
$('attach').onclick=()=>pick(project.shots[index])
$('image').onchange=async event=>{
  const f=event.target.files[0];event.target.value=''
  if(!f)return
  if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>12000000)return alert('Use a PNG, JPEG or WebP under 12 MB.')
  const obj=target
  const reader=new FileReader()
  reader.onload=async()=>{
    const im=new Image();im.src=reader.result
    try{await im.decode()}catch{return alert('Cannot decode that image.')}
    obj.image=reader.result
    if(project.shots.includes(obj)){obj.state='Open';delete obj.panel;project.approved=Math.min(project.approved,3)}
    else {project.approved=Math.min(project.approved,1);for(const s of project.shots)s.state='Open'}
    load(project,at,true);notice('Image attached · save JSON')
  }
  reader.readAsDataURL(f)
}
$('state').onchange=()=>{
  stop()
  const s=project.shots[index]
  if($('state').value==='Approved'&&!Previs.illustrated(s)){
    $('state').value=s.state||'Open';alert('Attach the frame first.');return
  }
  s.state=$('state').value
  load(project,at,true)
}
$('state').onfocus=stop
$('note').onfocus=stop
$('note').oninput=()=>{project.shots[index].note=$('note').value;dirty=true}
$('approve').onclick=()=>{project.approved++;dirty=true;stages()}
$('undo').onclick=()=>{project.approved--;dirty=true;stages()}
$('play').onclick=play
$('prev').onclick=()=>jump(shots[Math.max(0,index-1)].start)
$('next').onclick=()=>jump(shots[Math.min(shots.length-1,index+1)].start)
$('seek').oninput=e=>jump(Number(e.target.value))
$('demo').onclick=()=>{if(safeToReplace())load(seeds[0])}
$('crossing').onclick=()=>{if(safeToReplace())load(seeds[2])}
$('new').onclick=()=>{if(safeToReplace()){load(seeds[1]);$('storyEdit').click()}}
$('open').onclick=()=>{stop();$('file').click()}
$('file').onchange=async e=>{
  const file=e.target.files[0];e.target.value=''
  if(!file||!safeToReplace())return
  try{load(JSON.parse(await file.text()))}catch(error){alert(error.message)}
}
$('save').onclick=()=>{download(slug()+'.local.json',JSON.stringify(project,null,2),'application/json');dirty=false;notice('JSON download requested')}
$('pack').onclick=()=>{download(slug()+'-prompts.txt',Previs.prompts(project),'text/plain');notice('Prompt pack · '+(Previs.stages[project.approved-1]||'Design only'))}
$('edit').onclick=()=>{
  stop()
  const draft=copy(project)
  draftImages=new Map()
  for(const o of [draft.set,...draft.cast,...draft.shots]){
    if(o.image) draftImages.set(o===draft.set?'SET':o.keys?'SHOT'+o.id:'CAST'+o.name,o.image)
    delete o.image
  }
  delete draft.approved
  $('json').value=JSON.stringify(draft,null,2);setText('errors','');$('editor').showModal()
}
$('cancel').onclick=()=>$('editor').close()
$('apply').onclick=()=>{
  try{
    const p=JSON.parse($('json').value),errs=Previs.check(p)
    if(errs.length)throw Error(errs.join('\n'))
    for(const o of [p.set,...p.cast,...p.shots]){
      const saved=draftImages.get(o===p.set?'SET':o.keys?'SHOT'+o.id:'CAST'+o.name)
      if(saved)o.image=saved
    }
    p.approved=0;for(const s of p.shots)s.state='Open'
    load(p,0,true);$('editor').close()
  }catch(error){setText('errors',error.message)}
}
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}})
document.addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||$('editor').open||/INPUT|BUTTON|TEXTAREA|SELECT/.test(e.target.tagName))return
  if(e.key===' '){e.preventDefault();play()}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();jump(at+(e.key==='ArrowRight'?1:-1))}
})
function printBook(){
  stop()
  const book=$('book')
  book.replaceChildren()
  function page(title){
    const pg=el('section','page'),head=el('div','row'),body=el('div'),foot=el('div','folio')
    head.append(el('h2','',title),el('div','stamp','PREVIS FIRST  /  '+project.format+'  /  '+project.fps+' FPS'))
    foot.append(el('div','mono',project.title+'   /   '+shots.length+' SHOTS   /   '+tc(end)),el('div','mono',String(book.children.length+1).padStart(2,'0')))
    pg.append(head,body,foot);book.append(pg)
    return body
  }
  function item(parent,label,value){parent.append(el('div','eyebrow',label),el('p','',value))}
  const cover=page('01    /    Treatment')
  cover.className='spread'
  const intro=el('div'),hero=el('div','media tall')
  hero.append(art(shots[0]));intro.append(el('h1','',project.title))
  item(intro,'Premise',project.brief)
  item(intro,'Screenplay',project.script)
  item(intro,'Look',project.look)
  item(intro,'Sound arc',project.sound)
  const b=Previs.estimate(project)
  item(intro,'Planning estimate',fmt(b.stills)+' stills budget + '+fmt(b.pilots)+' tests + '+fmt(b.main)+' full render + '+fmt(b.reserve)+' reserve = '+fmt(b.total)+' / '+project.budget.cap+' units.')
  item(intro,'Review',Previs.stages.map((s,i)=>s+(i<project.approved?' ✓':' ○')).join('    /    '))
  cover.append(intro,hero)
  const refs=page('02    /    World & movement')
  refs.className='spread'
  const plan=el('div'),cast=el('div'),map=el('div','planprint')
  map.innerHTML=mapSVG(shots[0],0,true)
  plan.append(map)
  item(plan,project.set.name+'  /  '+project.set.size.join(' × ')+' m',project.set.description)
  item(plan,'Read the map','North is up. The white path follows the camera. Markers show the opening positions. Play the project to see timing and viewing angles.')
  function ref(c,i){
    const block=el('div','castcard'),name=el('h3','',c.name)
    if(i>=0){const dot=el('i');dot.style.background=palette[i];name.prepend(dot,document.createTextNode('  '))}
    block.append(name)
    if(c.image){const img=el('img');img.src=c.image;block.append(img)}
    if(c.design)block.append(el('p','',c.design))
    return block
  }
  if(project.set.image)plan.append(ref(project.set,-1))
  project.cast.forEach((c,i)=>cast.append(ref(c,i)))
  if(project.title===seeds[0].title&&shots.every(s=>Number.isInteger(s.panel))&&shots.length===6){
    const gestures=el('div','gestures')
    for(const j of [1,3,4]){const still=el('div','media');still.append(art(shots[j]));gestures.append(still)}
    cast.append(el('div','eyebrow','Object continuity  /  hold → release → latch'),gestures)
  }
  refs.append(plan,cast)
  for(let i=0;i<shots.length;i+=3){
    const group=shots.slice(i,i+3)
    const row=page('Storyboard    /    '+group[0].id+' – '+group.at(-1).id)
    row.className='frames'
    for(const s of group){
      const pane=el('div','pane'),image=el('div','media')
      image.append(art(s))
      pane.append(image,el('div','stamp',s.id+'  /  '+tc(s.start)+' – '+tc(s.end)+'  /  '+(s.state||'Open')),el('h3','',s.title),el('p','',s.action))
      for(const [label,value] of [['Camera',s.camera],['Sound',s.audio],['Check',s.check],['Exit',s.exit],['Transition',s.transition],['Note',project.shots[shots.indexOf(s)].note]]){
        if(!value)continue
        const field=el('p','',value);field.prepend(el('span','eyebrow',label+'   '));pane.append(field)
      }
      row.append(pane)
    }
  }
}
window.addEventListener('beforeprint',printBook)
$('print').onclick=async()=>{
  printBook()
  await Promise.all([...$('book').querySelectorAll('img')].map(i=>i.decode().catch(()=>{})))
  window.print()
}
const exampleIndex = new Map([['#crossing', 2], ['#accounting', 3]])
load(seeds[exampleIndex.get(location.hash) ?? 0])

// A small form covers everyday edits. The JSON editor also exposes the whole set and custom keys.
function modify(mode){
  stop()
  const p=copy(project),form=$('fields'),commit=[]
  const writing=mode==='story',extra=mode==='add'
  let i=extra?p.shots.length:index
  form.replaceChildren()
  setText('formErrors','')
  setText('formTitle',writing?'Story & cast':extra?'Append a shot':'Shot '+p.shots[i].id)
  setText('formHelp',writing?'Start with the story. Add more cast members or change set geometry in Edit JSON. Applying reopens all reviews.':'Enter positions in metres. Boundaries are linked to the adjacent shots unless separated by an explicit cut. Changing timing rescales intermediate keys. Review affected frames again.')
  function field(obj,key,label,kind='text',where=form){
    const line=el('label','',label)
    const input=el(kind==='long'?'textarea':kind==='format'?'select':'input')
    if(kind==='format')for(const value of ['9:16','16:9','1:1','4:5','4:3','2.39:1'])input.add(new Option(value,value))
    if(input.tagName==='INPUT')input.type=['checkbox','number'].includes(kind)?kind:'text'
    if(kind==='checkbox')input.checked=obj[key]
    else input.value=kind==='coords'?obj[key].join(', '):obj[key]
    line.append(input);where.append(line)
    commit.push(()=>{
      if(kind==='coords'){
        const list=input.value.split(',').map(x=>x.trim()===''?NaN:Number(x))
        if(!list.every(Number.isFinite))throw Error(label+' requires comma-separated numbers.')
        obj[key]=list
      }else obj[key]=kind==='checkbox'?input.checked:kind==='number'?Number(input.value):input.value.trim()
    })
  }
  if(writing){
    field(p,'title','Working title');field(p,'format','Aspect ratio','format');field(p,'fps','Frames per second','number')
    for(const [key,label] of [['brief','Premise'],['script','Screenplay'],['look','Visual rules'],['sound','Sound arc']])field(p,key,label,'long')
    field(p.set,'name','Set name');field(p.set,'description','Set rules','long')
    for(const [j,c] of p.cast.entries()){field(c,'name','Track '+(j+1));field(c,'design','Design and physical constraints','long')}
  }else{
    if(extra){
      let id=i+1
      while(p.shots.some(s=>s.id===String(id).padStart(2,'0')))id++
      const first=copy(p.shots.at(-1).keys.at(-1));first[0]=0
      const last=copy(first);last[0]=p.fps*3
      p.shots.push({id:String(id).padStart(2,'0'),frames:last[0],keys:[first,last],title:'Next beat',action:'Continue the movement.',camera:'Hold the previous angle.',audio:'Carry the ambience.',check:'Keep the landmarks fixed.',exit:'Hold the final pose.',risk:false})
    }
    const s=p.shots[i]
    field(s,'title','Shot title');field(s,'frames','Duration in frames','number')
    for(const [k,l] of [['action','Action'],['camera','Camera'],['audio','Sound'],['check','What must be visible?'],['exit','Exit pose and momentum']])field(s,k,l,'long')
    field(s,'risk','Test as a pilot','checkbox')
    for(const [j,k] of s.keys.entries()){
      const group=el('fieldset')
      group.append(el('legend','',j===0?'Start':j===s.keys.length-1?'End':'Key at frame '+k[0]))
      field(k,1,'Camera x, y, aim x, aim y, horizontal degrees','coords',group)
      p.cast.forEach((c,h)=>field(k,h+2,c.name+'  /  x, y','coords',group))
      form.append(group)
    }
  }
  $('submitEdit').onclick=()=>{
    try{
      commit.forEach(f=>f())
      if(writing){
        p.approved=0
        p.shots.forEach(s=>s.state='Open')
      }else{
        const s=p.shots[i],before=p.shots[i-1],after=p.shots[i+1]
        const frames=s.keys.at(-1)[0]
        if(Number.isInteger(s.frames)&&s.frames>0&&frames!==s.frames){
          const scaled=s.keys.map(k=>Math.round(k[0]*s.frames/frames))
          if(new Set(scaled).size!==scaled.length)throw Error('Increase the duration to keep distinct keys.')
          s.keys.forEach((k,j)=>k[0]=scaled[j])
        }
        const link=(adjacent,key,source)=>{
          if(JSON.stringify(key.slice(1))===JSON.stringify(source.slice(1)))return
          key.splice(1,key.length-1,...copy(source.slice(1)));adjacent.state='Open'
        }
        if(before&&!s.transition)link(before,before.keys.at(-1),s.keys[0])
        if(after&&!after.transition)link(after,after.keys[0],s.keys.at(-1))
        p.approved=Math.min(2,p.approved)
        s.state='Open'
      }
      load(p,writing?0:Previs.timeline(p)[i].start,true)
      $('forms').close()
    }catch(e){setText('formErrors',e.message);$('formErrors').scrollIntoView({block:'nearest'})}
  }
  $('forms').showModal()
  $('forms').scrollTop=0
}
$('fields').onsubmit=e=>e.preventDefault()
$('storyEdit').onclick=()=>modify('story')
$('editBeat').onclick=()=>modify('shot')
$('addBeat').onclick=()=>modify('add')
$('back').onclick=()=>$('forms').close()
