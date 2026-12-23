import {ConfidenceCheck} from './index.mjs'
export const intervals=[1,3,7,14]
const day=86400000
export function retentionPlan(start,records=[],now=Date.now()){
 let previous=start
 let open=true
 return intervals.map(offset=>{
  const at=Math.max(start+offset*day,previous+day)
  const done=open&&records.filter(r=>r.offset===offset&&r.at>=at&&r.at<=now).sort((a,b)=>a.at-b.at)[0]
  const status=done?'done':open&&now>=at?'due':'waiting'
  previous=done?done.at:Math.max(at,now)
  if(!done)open=false
  return {offset,at,status,result:done||null}
 })
}
export function chooseQuestion(bank,history=[],evidence=[],delayed=false){
 const last=history.at(-1)
 const gap=evidence.filter(o=>!o.pass).sort((a,b)=>b.confidence-a.confidence||a.level-b.level)[0]
 const target=last?last.level+(last.pass?1:-1):gap?.level??(evidence.length?5:3)
 const seen=new Map(history.map((r,i)=>[r.id,i]))
 const eligible=bank.filter(q=>bank.length===1||q.id!==last?.id)
 const rank=q=>Math.abs(target-q.level)+(seen.has(q.id)?(delayed?10:0.1)+0.5*(seen.get(q.id)+1)/(history.length+1):0)
 return eligible.sort((a,b)=>rank(a)-rank(b)||b.level-a.level)[0]
}
function el(tag,text,cls){
 const n=document.createElement(tag)
 if(text!=null)n.textContent=text
 if(cls)n.className=cls
 return n
}
export function AdaptiveQuestion({question,onAnswer}){
 const form=el('form',null,'sk-adapt')
 const group=el('fieldset')
 group.append(el('legend',question.prompt))
 question.options.forEach((value,i)=>{
  const row=el('label'),radio=el('input')
  Object.assign(radio,{type:'radio',name:'choice',value:i,required:true})
  row.append(radio,value)
  group.append(row)
 })
 form.append(group,ConfidenceCheck(),el('button','Check answer →'))
 form.onsubmit=e=>{
  e.preventDefault()
  const data=new FormData(form)
  onAnswer({id:question.id,answer:Number(data.get('choice')),confidence:Number(data.get('confidence'))})
 }
 return form
}
export function RetentionChecks({plan}){
 const root=el('section',null,'sk-retention')
 root.setAttribute('aria-label','Retention checks')
 for(const row of plan){
  const box=el('div',null,row.status)
  const date=new Date(row.result?.at??row.at)
  box.append(el('b','Day '+row.offset),el('span',row.result?(row.result.pass?'Correct':'Missed'):row.status==='due'?'Due now':'Planned'),el('span',date.toLocaleDateString(undefined,{month:'short',day:'numeric'})))
  box.title=date.toLocaleString()
  root.append(box)
 }
 return root
}
