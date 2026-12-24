function el(tag,text,cls){
 const n=document.createElement(tag)
 if(text!=null)n.textContent=text
 if(cls)n.className=cls
 return n
}
function button(text,fn){
 const b=el('button',text)
 b.type='button'
 b.onclick=fn
 return b
}
export function MasteryHistory({attempts,levels}){
 const root=el('section',null,'sk-records')
 const topics=[...new Set(attempts.map(a=>a.topic))]
 root.append(el('h2','Mastery history'),el('p',attempts.length?attempts.length+' completed '+(attempts.length===1?'session':'sessions')+' · '+topics.length+(topics.length===1?' topic':' topics'):'Complete a case and its follow-up to start your history.'))
 const ordered=attempts.slice().sort((a,b)=>(b.at||'').localeCompare(a.at||''))
 for(const topic of topics){
  const rows=ordered.filter(a=>a.topic===topic)
  const group=el('details'),title=el('summary',topic)
  const scores=rows.filter(a=>a.score!=null)
  const changes=scores.length>1?scores[1].score+' → '+scores[0].score:scores[0]?.score
  title.append(el('small',rows.length+(rows.length===1?' session':' sessions')+(changes!=null?' · Diagnostic '+changes+' / '+scores[0].total:'')))
  group.append(title)
  group.name='sk-history'
  for(const r of rows){
   const item=el('article')
   item.append(el('strong',r.at?new Date(r.at).toLocaleString():'Earlier session · date unavailable'),el('p',r.summary))
   if(r.levels?.length){
    const cells=el('div',null,'sk-history-levels')
    r.levels.forEach(({score,total},i)=>{
     const box=el('span','L'+(i+1)+' · '+score+'/'+total,score<total?'sk-review':'')
     box.title=levels[i]
     cells.append(box)
    })
    item.append(cells)
   }
   item.append(el('p',r.gaps.length?'Review · '+r.gaps.join(' · '):'All sampled decisions correct'))
   group.append(item)
  }
  root.append(group)
 }
 return root
}

// The host owns validation, merging and persistence. Preview is read-only.
export function ProgressPortability({download,preview,commit,filename,description,maxBytes=10000000}){
 const root=el('section',null,'sk-records')
 const file=el('input'),status=el('p'),box=el('div')
 file.type='file'
 file.accept='.json,application/json'
 file.setAttribute('aria-label','Choose progress file')
 status.setAttribute('role','status')
 const error=e=>{status.textContent=e.message||'Could not transfer progress.'}
 const save=button('Download progress',()=>{
  try{
   const blob=new Blob([JSON.stringify(download())],{type:'application/json'})
   if(blob.size>maxBytes)throw Error('Progress exceeds the transfer size limit.')
   const a=el('a')
   a.href=URL.createObjectURL(blob)
   a.download=filename
   document.body.append(a)
   a.click()
   a.remove()
   setTimeout(()=>URL.revokeObjectURL(a.href),60000)
   status.textContent='Download requested. Keep this private file safe.'
  }catch(e){error(e)}
 })
 let generation=0
 file.onchange=async()=>{
  const gen=++generation
  box.replaceChildren()
  status.textContent=''
  const f=file.files[0]
  if(!f)return
  try{
   if(!f.size||f.size>maxBytes)throw Error('Choose a nonempty backup within the size limit.')
   const raw=await f.text()
   if(gen!==generation)return
   let value
   try{value=JSON.parse(raw)}catch{throw Error('Invalid JSON. Choose a progress backup.')}
   const plan=preview(value)
   const submit=button('Merge progress',()=>{
    submit.disabled=true
    try{
     status.textContent=commit(value,plan)
     box.replaceChildren()
     file.value=''
    }catch(e){error(e);submit.disabled=false}
   })
   box.append(el('h3','Review import'),el('p',plan.summary),submit,button('Cancel',()=>{file.value='';box.replaceChildren()}))
  }catch(e){error(e);file.value=''}
 }
 root.append(el('h2','Move progress'),el('p',description),el('h3','1 · On your current device'),save,el('h3','2 · On the destination'),el('p','Move the file privately, then open this page there and choose the file. Review before merging.'),file,box,status)
 return root
}
