// Portable decision simulator. The host supplies the ticket, evidence and persistence.
const stages=['Test','Diagnose','Repair','Verify']
const prompts=['Which test best isolates the fault?','What explains the evidence?','Which action would you take?','How will you verify the outcome?']
function el(tag,text,cls){
 const n=document.createElement(tag)
 if(text!=null)n.textContent=text
 if(cls)n.className=cls
 return n
}
function button(label,fn){
 const b=el('button',label)
 b.type='button'
 b.onclick=fn
 return b
}
export function markTicket(ticket,answers){
 if(!Array.isArray(answers)||answers.length!==4||!answers.every((n,i)=>Number.isInteger(n)&&n>=0&&n<[ticket.tests,ticket.causes,ticket.fixes,ticket.checks][i].length))throw Error('Incomplete ticket')
 const steps=ticket.key.map((n,i)=>n===answers[i])
 return {steps,score:steps.filter(Boolean).length}
}
export function TechnicianWorkbench({ticket,reference,initial=[],onChange=()=>{},onComplete=()=>{},outcomes=[]}){
 let answers=[...initial],selected=null
 const root=el('section',null,'sk-bench')
 const options=[ticket.tests.map(t=>t.label),ticket.causes,ticket.fixes,ticket.checks]
 function render(focus=false){
  const step=answers.length
  const tools=el('aside')
  const task=el('div',null,'sk-bench-task')
  const tag=el('small',reference+'  /  SIMULATION')
  tools.append(tag,el('h2',ticket.title),el('p',ticket.brief))
  const terminal=el('div',null,'sk-terminal')
  terminal.setAttribute('aria-live','polite')
  terminal.append(el('b','●  Service log'))
  if(!answers.length)terminal.append(el('p','Awaiting first test'))
  if(answers.length){
   const test=ticket.tests[answers[0]]
   terminal.append(el('p','› '+test.label),el('div',test.result))
   if(step===1){
    const extras=el('details')
    extras.append(el('summary','Run another test'))
    extras.append(el('p','Your first test stays scored.'))
    ticket.tests.forEach((t,i)=>{
     if(i===answers[0])return
     const more=button(t.label,()=>{
      more.disabled=true
      more.after(el('p',t.result))
     })
     extras.append(more)
    })
    terminal.append(extras)
   }
   if(step>1)terminal.append(el('p','› Diagnosis recorded'))
   if(step>2)terminal.append(el('p','› '+(answers[2]===ticket.key[2]?(outcomes[0]||'Action applied. Check the result.'):(outcomes[1]||'Issue unresolved. Check the result.'))))
  }
  tools.append(terminal)
  const nav=el('ol')
  stages.forEach((label,i)=>{
   const item=el('li',(i+1)+' '+label)
   if(i===step)item.setAttribute('aria-current','step')
   if(i<step)item.className='passed-step'
   nav.append(item)
  })
  task.append(nav)
  const title=el('h3',step===4?'Ticket review':prompts[step])
  title.tabIndex=-1
  task.append(title)
  if(step<4){
   const next=button(['Run test','Record diagnosis','Apply in simulation','Check result'][step],()=>{
    const updated=[...answers,selected]
    try{
     if(updated.length===4)onComplete(updated,markTicket(ticket,updated))
     else onChange(updated)
    }catch{error.textContent='Unable to save. Check storage and retry.';return}
    answers=updated
    selected=null
    render(true)
   })
   next.id='advance'
   next.disabled=true
   const group=el('div',null,'sk-bench-options')
   options[step].forEach((label,i)=>{
    const choice=button(label,()=>{
     selected=i
     for(const b of group.children)b.setAttribute('aria-pressed',String(b===choice))
     next.disabled=false
    })
    choice.dataset.choice=i
    choice.setAttribute('aria-pressed','false')
    group.append(choice)
   })
   const error=el('p')
   error.setAttribute('role','alert')
   task.append(group,next,error)
  }else{
   const {steps,score}=markTicket(ticket,answers)
   const result=el('strong',score+'/4 · '+(score===4?'Verified':'Review required'))
   result.id='bench-result'
   result.setAttribute('role','status')
   task.append(result,el('p',ticket.why))
   steps.forEach((pass,i)=>{
    const line=el('details')
    line.append(el('summary',stages[i]+' · '+(pass?'Correct':'Review')),el('p','You chose '+options[i][answers[i]]))
    if(!pass)line.append(el('p','Best action · '+options[i][ticket.key[i]]))
    task.append(line)
   })
   const retry=button('Try again',()=>{answers=[];render(true)})
   retry.id='retry'
   task.append(retry)
  }
  root.replaceChildren(tools,task)
  if(focus){
   title.focus({preventScroll:true})
   if(root.getBoundingClientRect().top<0)root.scrollIntoView({block:'start'})
  }
 }
 render()
 return root
}
