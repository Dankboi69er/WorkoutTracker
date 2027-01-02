'use strict'
// Shared rule set used by the app and NUC. One achievement card per workout.
function full17(w){
 return w?.status==='complete'&&w.items.length>0&&w.items.every(i=>i.logs.length>=i.sets&&i.logs.length>0&&i.logs.every(l=>!l.skipped))
}
function milestones17(d){
 const plan=(d?.plan||[]).filter(s=>s&&!s.deleted&&Number.isInteger(s.id)), w=d?.workouts||{}
 const full=s=>full17(w[s.id])
 const ordered=plan.filter(full).sort((a,b)=>String(w[a.id].finishedAt).localeCompare(String(w[b.id].finishedAt))||a.id-b.id)
 const earned=[],seen=new Set(),weeks=new Map(),programmes=new Map()
 for(const s of plan)if(Number.isInteger(s.pid)&&s.week>0){
  for(const [map,k] of [[weeks,s.pid+'-'+s.week],[programmes,s.pid]])map.set(k,(map.get(k)||0)+1)
 }
 function award(k,label,s){
  if(seen.has(k))return
  seen.add(k);earned.push({k,label,id:s.id})
 }
 ordered.forEach((s,i)=>{
  if(!i)award('first','First full workout',s)
  if([10,25,50,100].includes(i+1)||(i+1>100&&(i+1)%100===0))award('total'+(i+1),(i+1)+' workouts completed',s)
  const wk=s.pid+'-'+s.week
  if(weeks.has(wk)){
   weeks.set(wk,weeks.get(wk)-1)
   if(!weeks.get(wk))award('week','First full training week',s)
   programmes.set(s.pid,programmes.get(s.pid)-1)
   if(!programmes.get(s.pid))award('plan'+s.pid,'Programme complete',s)
  }
  if(w[s.id].goal17===true)award('goal'+s.id,'Training goal achieved',s)
 })
 return earned
}
if(typeof module!=='undefined')module.exports=milestones17
