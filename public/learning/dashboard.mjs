// Each observation is one graded decision. Missing observations never count as misses.
export function revisionPath(topics){
 const queue=topics.map(t=>{
  const misses=t.observations.filter(o=>!o.pass)
  const focus=misses.slice().sort((a,b)=>b.confidence-a.confidence||a.level-b.level)[0]
  const rank=focus?(focus.confidence===2?0:1):t.pending?2:!t.observations.length?3:4
  return {...t,focus,rank,misses}
 })
 return queue.sort((a,b)=>a.rank-b.rank||b.misses.length-a.misses.length)
}
function node(tag,text,cls){
 const n=document.createElement(tag)
 if(text!=null)n.textContent=text
 if(cls)n.className=cls
 return n
}
function link(label,url,cls){
 const a=node('a',label,cls)
 const dest=new URL(url,document.baseURI)
 if(!['http:','https:'].includes(dest.protocol))throw Error('Invalid destination')
 a.href=dest.href
 if(dest.origin!==location.origin){a.target='_blank';a.rel='noopener noreferrer'}
 return a
}
export function LearnerDashboard({topics,levels,guide=[]}){
 const root=node('div',null,'sk-learn')
 const filter=node('div',null,'sk-filter')
 filter.setAttribute('role','group')
 filter.setAttribute('aria-label','Filter study groups')
 const body=node('div')
 root.append(filter,body)
 function draw(group){
  body.replaceChildren()
  const selected=topics.filter(t=>!group||t.group===group)
  const queue=revisionPath(selected)
  const rows=selected.flatMap(t=>t.observations)
  const count=selected.filter(t=>t.observations.length).length
  const gaps=rows.filter(o=>!o.pass)
  const plan=node('section',null,'sk-plan')
  const stats=node('p',count+' of '+selected.length+' topics attempted · '+gaps.length+' missed decisions')
  stats.setAttribute('role','status')
  plan.append(stats,node('h2','Your revision path'))
  const steps=queue.filter(t=>t.rank<4).slice(0,3)
  if(!steps.length)plan.append(node('p','No open gaps in the recorded checks. Try a fresh scenario below to test transfer.'))
  for(const [i,t] of steps.entries()){
   const step=node('details')
   step.name='sk-path'
   step.open=i===0
   const f=t.focus
   const label=['Recheck a confident miss','Review','Continue','Start'][t.rank]
   step.append(node('summary',(i+1)+' · '+t.name+' — '+label))
   if(f){
    step.append(node('strong','L'+f.level+' · '+levels[f.level-1]+' · '+f.skill),node('p',f.prompt),node('p','Your response — '+f.response),node('p',f.why))
    if(guide[f.level-1])step.append(node('p',guide[f.level-1]))
   }else step.append(node('p',t.pending?'Pick up at your last saved decision.':'Start a case to collect evidence for this topic.'))
   step.append(link(f?'Practise reasoning →':t.pending?'Continue case →':'Start case →',f?t.practice:t.href,'sk-go'))
   if(f)step.append(link(t.pending?'Resume case':'View results',t.href))
   plan.append(step)
  }
  const matrix=node('section')
  matrix.append(node('h2','Evidence by topic'),node('p','Correct / attempted · A dash means untested. Open a topic for details.'))
  const cells=obs=>{
   const strip=node('span',null,'sk-strip')
   levels.forEach((level,i)=>{
    const all=obs.filter(o=>o.level===i+1)
    const right=all.filter(o=>o.pass).length
    const cell=node('span',null,!all.length?'':right===all.length?'sk-ok':'sk-miss')
    cell.append(node('small','L'+(i+1)),node('b',all.length?right+'/'+all.length:'–'))
    cell.setAttribute('aria-label',level+' '+(all.length?right+' correct of '+all.length:'untested'))
    strip.append(cell)
   })
   return strip
  }
  matrix.append(node('strong','All recorded decisions'),cells(rows),node('p',levels.map((v,i)=>'L'+(i+1)+' '+v).join(' · ')))
  for(const t of selected){
   const row=node('details')
   row.name='sk-topics'
   const title=node('summary',t.group+' · '+t.name)
   title.append(cells(t.observations))
   row.append(title)
   const missed=t.observations.filter(o=>!o.pass)
   row.append(node('p',t.status))
   for(const o of missed)row.append(node('p','L'+o.level+' '+levels[o.level-1]+' · '+o.skill+' — '+o.why))
   row.append(link(!t.observations.length?'Start case':t.pending?'Continue case':'View results',t.href,'sk-go'),link('Reasoning exercise',t.practice),link(t.resourceLabel+' ↗',t.resource))
   matrix.append(row)
  }
  body.append(plan,matrix)
 }
 const groups=[null,...new Set(topics.map(t=>t.group))]
 groups.forEach(g=>{
  const b=node('button',g||'All')
  b.type='button'
  b.setAttribute('aria-pressed',String(!g))
  b.onclick=()=>{
   for(const el of filter.children)el.setAttribute('aria-pressed',String(el===b))
   draw(g)
  }
  filter.append(b)
 })
 draw(null)
 return root
}
