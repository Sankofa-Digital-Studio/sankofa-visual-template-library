import assert from 'node:assert/strict'
import {retentionPlan,chooseQuestion} from './adaptive.mjs'
const d=86400000,events=[]
for(const offset of [1,3,7,14]){
 const due=t=>retentionPlan(0,events,t).find(r=>r.status==='due')?.offset
 assert.equal(due(offset*d-1),undefined)
 assert.equal(due(offset*d),offset)
 events.push({at:offset*d,offset,pass:true})
 assert.equal(due(offset*d),undefined)
}
assert.equal(retentionPlan(0,[{offset:1,at:20*d}],20*d)[1].status,'waiting')
assert.equal(retentionPlan(0,[{offset:1,at:20*d}],21*d)[1].status,'due')
const bank=[1,2,3,4,5,6].map(level=>({level,id:level}))
assert.equal(chooseQuestion(bank,[{id:3,level:3,pass:true}]).level,4)
assert.equal(chooseQuestion(bank,[{id:3,level:3,pass:false}]).level,2)
assert.equal(chooseQuestion(bank,[],[{pass:false,confidence:2,level:5}]).level,5)
for(let i=2;i<=6;i++){
 const previous=[{id:i-1,level:i-1,pass:true},{id:i,level:i,pass:false}]
 assert.equal(chooseQuestion(bank,previous).level,i-1)
}
