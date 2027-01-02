'use strict'
let unread17=0,feed17,peer17,photo17='',prefs17,offset17=0
const social17=(op,body={})=>rpc('social',{op,...body})
function badge17(n){
 unread17=n
 for(const b of document.querySelectorAll('[data-tab="progress"],#friendLink17')){
  if(n)b.dataset.unread=String(n>99?'99+':n)
  else delete b.dataset.unread
 }
}
function socialRow17(){
 const n=milestones17(data).length
 return '<div class="doors17"><button id="friendLink17" '+(unread17?'data-unread="'+unread17+'"':'')+' onclick="friends17()">Friends <span>›</span></button><button onclick="awards17()">Achievements <span>'+n+'</span></button></div>'
}
function earned17(s,before){
 const w=W[s.id],a=rows15(),prior=a.filter(r=>r.s.id!==s.id)
 if(w.status==='complete'&&data.goals15.some(g=>!goalResult(g,prior).date&&goalResult(g,a).date))w.goal17=true
 return milestones17(data).filter(x=>x.id===s.id&&!before.some(b=>b.k===x.k))
}
const emblem17='<svg viewBox="0 0 48 48" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" aria-hidden="true"><path d="M13 7h22v10c0 17-22 17-22 0zM13 11H6c0 9 3 12 8 12m21-12h7c0 9-3 12-8 12M24 30v9m-9 2h18"/><path fill="currentColor" stroke="none" d="m24 11 2 4 5 .5-3.6 3.2 1 4.6L24 21l-4.4 2.3 1-4.6-3.6-3.2 5-.5z"/></svg>'
function awardCard17(labels){
 return '<div class="win17">'+emblem17+'<div>'+labels.map(l=>'<strong>'+esc(l)+'</strong>').join('')+'</div></div>'
}
function celebrate17(items){
 openModal('Workout saved',awardCard17(items.map(x=>x.label))+btn('Done','closeModal()')+button('My achievements','awards17()'))
}
function awards17(){
 const all=milestones17(data),full=completedHistory().filter(s=>full17(W[s.id])).length
 const target=[1,10,25,50,100].find(n=>n>full)||100*(1+Math.floor(full/100))
 openModal('Achievements',card('<h3>'+full+' / '+target+' full workouts</h3><progress max="'+target+'" value="'+full+'"></progress>')+
 (all.length?all.reverse().map(x=>line(esc(x.label),esc(dateOf(schedule[x.id])),'sessionDetail('+x.id+')')).join(''):note15('Finish your first full workout to earn a milestone.')))
}
function avatar17(p){
 return p.photo?'<img class="avatar17" alt="" src="'+esc(p.photo)+'">':'<span class="avatar17">'+esc((p.display||p.name).slice(0,1).toUpperCase())+'</span>'
}
function person17(p,sub=''){
 return '<div class="who17">'+avatar17(p)+'<div class="grow"><strong>'+esc(p.display)+'</strong>'+note15(esc(sub||'@'+p.name))+'</div></div>'
}
function err17(e){
 const m=navigator.onLine&&!(e instanceof TypeError)?e.message:'Connect to the internet to use this feature.'
 const el=$('#socialError17');if(el)el.textContent=m;else showToast(m)
}
const errorBox17='<p class="notice17" role="status" id="socialError17"></p>'
function loading17(title){
 openModal(title,'<p class="small" id="waiting17">Loading…</p>'+errorBox17)
 return $('#waiting17')
}
function failed17(mark,e){if(mark.isConnected){mark.remove();err17(e)}}
async function friends17(page=0){
 if(!account)return accountPanel('login')
 const mark=loading17('Friends')
 try{
  const f=await social17('feed',{offset:page});guard161()
  if(!mark.isConnected)return
  feed17=f;offset17=page
  drawFeed17()
  if(f.alerts.length){
   await social17('seen',{last:f.alerts[0].id});badge17(0)
  }
 }catch(e){failed17(mark,e)}
}
function drawFeed17(){
 const {me,list,requests,sent,feed,alerts,more}=feed17
 const find=id=>[me,...list,...requests].find(p=>p.id===id)
 const requestsHTML=requests.map(p=>card(person17(p)+'<div class="row">'+button('Accept','action17(\'accept\','+p.id+')','btn')+button('Decline','action17(\'remove\','+p.id+')')+'</div>')).join('')
 const messages=[...new Set(alerts.filter(a=>a.kind!=='request'&&find(a.actor)).map(a=>esc(find(a.actor).display)+({cheer:' cheered your achievement.',accept:' accepted your request.',award:' earned a milestone.'}[a.kind]||'')))]
 const friends=list.map(p=>button(person17(p)+'<span>›</span>','friend17('+p.id+')','listrow')).join('')
 const cards=feed.map(r=>{
  const p=find(r.owner),mine=p.id===me.id
  const info=person17(p,new Date(r.at).toLocaleDateString('en-AU',{day:'numeric',month:'short',year:'numeric'}))
  return card((mine?info:button(info,'friend17('+p.id+')','friend17'))+awardCard17(r.labels)+(mine?note15(r.count?'💪 '+esc(r.names.join(', '))+' cheered you':'Your achievement'):('<button class="react17" aria-pressed="'+r.on+'" onclick="action17(\'cheer\','+r.id+','+!r.on+')">💪 '+(r.on?'Cheered':'Cheer')+(r.count?' · '+r.count:'')+'</button>')))
 }).join('')
 openModal('Friends','<div class="row between">'+button('My profile','profile17(true)')+button('Notifications','notify17(true)')+'</div>'+errorBox17+
 '<form class="find17" onsubmit="event.preventDefault();action17(\'request\')"><input required maxlength="32" id="friendName17" placeholder="Exact username" aria-label="Friend username" autocapitalize="none"><button class="btn">Add friend</button></form>'+
 ((!list.length||requests.length)?note15('Friends see '+({all:'your programme name and exercise results, plus achievements',awards:'your achievements',private:'your profile only'}[me.sharing])+'. Change sharing in My profile.'):'')+requestsHTML+sent.map(p=>'<div class="row between">'+note15('Sent to @'+esc(p.name))+button('Cancel','action17(\'remove\','+p.id+')')+'</div>').join('')+
 (messages.length?card('<h3>New activity</h3>'+messages.map(note15).join('')):'')+
 (list.length?'<details class="section" '+(list.length<=4?'open':'')+'><summary>My friends · '+list.length+'</summary>'+friends+'</details>':note15('Send a request using a friend’s username. Once accepted, your profile and shared results appear here.'))+
 '<h2 class="section">Milestones</h2>'+(cards||note15('Full workouts, weekly milestones and goals will appear here.'))+
 '<div class="row between">'+(offset17?button('‹ Newer','friends17('+(offset17-10)+')'):'')+(more?button('Older ›','friends17('+(offset17+10)+')'):'')+'</div>')
}
async function action17(op,id,on){
 const modal=$('.modal')
 const scroll=modal?.scrollTop
 try{
  await social17(op,{id,on,name:$('#friendName17')?.value})
  if(!modal?.isConnected)return
  await friends17(op==='cheer'?offset17:0)
  if(op==='cheer'&&$('.modal'))$('.modal').scrollTop=scroll
 }catch(e){err17(e)}
}
async function profile17(back=false){
 if(!account)return accountPanel()
 const mark=loading17('My profile')
 try{
  const {me}=await social17('feed');if(!mark.isConnected)return
  photo17=me.photo
  openModal('My profile','<div id="profilePhoto17">'+person17(me)+'</div><label class="field">Profile picture<input type="file" accept="image/*" onchange="picture17(this)"></label>'+button('Remove picture',"photo17='';document.getElementById('profilePhoto17').replaceChildren()")+
  field('Display name','display17',me.display===me.name?'':me.display,'text','maxlength="32" placeholder="'+esc(me.name)+'"')+
  select('Share with accepted friends','share17',[['all','Achievements and exercise results'],['awards','Achievements only'],['private','Profile only']],me.sharing)+note15('Results include your current programme name, exercise dates, reps, times and external loads. Bodyweight, notes and custom exercises stay private.')+errorBox17+btn('Save profile','saveProfile17('+back+')'),back?()=>friends17():closeModal)
 }catch(e){failed17(mark,e)}
}
async function picture17(input){
 const file=input.files[0];if(!file)return
 const save=$('.modal .btn.block');save.disabled=true
 try{
  const img=await createImageBitmap(file),side=Math.min(img.width,img.height),canvas=document.createElement('canvas')
  canvas.width=canvas.height=128
  canvas.getContext('2d').drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,128,128);img.close()
  if(!input.isConnected)return
  photo17=canvas.toDataURL('image/jpeg',.76)
  $('#profilePhoto17').innerHTML=avatar17({photo:photo17})
 }catch{showToast('Choose a JPEG or PNG image.')}finally{save.disabled=false}
}
async function saveProfile17(back){
 try{await social17('profile',{display:$('#display17').value,photo:photo17,sharing:$('#share17').value});if(back)friends17();else closeModal();showToast('Profile saved')}catch(e){err17(e)}
}
async function friend17(id){
 const mark=loading17('Friend')
 try{
  const d=await social17('friend',{id});if(!mark.isConnected)return
  peer17=d
  const {peer,programme,history}=d
  const days=history.slice().reverse().map(day=>'<details class="day17"><summary>'+esc(day.date)+' · '+day.items.length+' exercises</summary>'+day.items.map(it=>{
   const [m,v]=it.key.split(':'),name=ex[m]?.variants[v]?.name||'Exercise'
   return '<p><b>'+esc(name)+'</b></p>'+note15(it.sets.map(l=>l.hold?l.hold+' s':l.best+' reps'+(l.kg?' × '+round2(l.kg)+' kg':'')).join(' · '))
  }).join('')+'</details>')
  openModal('Friend',person17(peer)+(programme?note15(esc(programme)):'')+(history.length?btn('Compare exercises','compare17()')+'<h2 class="section">Training history</h2>'+days.slice(0,8).join('')+(days.length>8?'<details><summary>Older workouts</summary>'+days.slice(8).join('')+'</details>':''):note15(peer.sharing==='all'?'No shared exercises yet.':'Exercise results are private.'))+errorBox17+button('Remove friend',"if(confirm('Remove this friend?'))action17('remove',"+id+")"),()=>friends17(offset17))
 }catch(e){failed17(mark,e)}
}
function compare17(key='',k='',span='90'){
 const {peer,history}=peer17
 const mine=rows15(),other=history.flatMap((w,i)=>w.items.flatMap(it=>it.sets.map(l=>({...l,date:w.date,key:it.key,s:{id:i}}))))
 const opts=libraryKeys().filter(([key])=>other.some(l=>l.key===key))
 key||=opts.find(([k])=>mine.some(r=>r.key===k))?.[0]||opts[0]?.[0]
 if(!key)return showToast('No matching exercises')
 const [move,v]=key.split(':'),timed=timeUnit({move,variant:+v}),weighted=ex[move].variants[v].gear==='db'
 const fields=timed?['hold','seconds']:[...(weighted?['kg','max']:[]),'best','reps',...(weighted?['ext']:[])]
 if(!fields.includes(k))k=fields[0]
 const gain=$('#gain17')?.checked||false
 const from=+span?shift(today(),1-Number(span)):''
 const series=[mine,other].map((rows,i)=>{
  const points=points15(rows.filter(r=>r.key===key&&r.date>=from).map(r=>({...r,s:{id:r.date}})),k).sort((a,b)=>a.date.localeCompare(b.date)),base=points[0]?.y
  return {name:i?peer.display:'You',points:points.map((p,j)=>({...p,id:i*100000+j,y:gain?100*(p.y/base-1):p.y,record:false}))}
 })
 const draw=plot15(series.filter(s=>s.points.length).map(s=>({...s,colour:series.indexOf(s)})))
 point161=id=>{const p=series.flatMap(s=>s.points).find(p=>p.id===id);if(p)$('#point161').innerHTML='<b>'+esc(p.date)+'</b>'+series.map(s=>note15(esc(s.name)+' · '+(s.points.filter(x=>x.date===p.date).map(x=>round2(x.y)+(gain?'%':'')).join(', ')||'No result'))).join('')}
 openModal('Compare exercises',pick15('Exercise','comp17',opts,key,'replot17(true)')+'<div class="row">'+pick15('Measure','metric17',fields.map(x=>[x,metrics[x]]),k,'replot17()')+pick15('Period','span17',[[30,'30 days'],[90,'90 days'],[180,'6 months'],[365,'1 year'],[0,'All time']],span,'replot17()')+'</div><label class="toggle17"><input type="checkbox" id="gain17" '+(gain?'checked':'')+' onchange="replot17()"> Change from first result (%)</label>'+card(draw)+series.filter(s=>!s.points.length).map(s=>note15(esc(s.name)+' · No results in this period')).join('')+note15(gain?'Change from each person’s first day in this period.':'One result per training day.')+(k==='ext'?note15('Includes external load only.'):''),
 ()=>friend17(peer.id))
}
function replot17(reset=false){compare17($('#comp17').value,reset?'':$('#metric17').value,$('#span17').value)}
function pushSupport17(){return 'Notification' in window&&'serviceWorker' in navigator&&'PushManager' in window&&isSecureContext}
async function notify17(back=false){
 if(!account)return accountPanel()
 const exit=back?()=>friends17():closeModal
 if(!pushSupport17())return openModal('Notifications',note15('Open the installed app in a browser with Web Push support. On iPhone, use Safari to add Workout Tracker to your Home Screen, then launch it there.'),exit)
 const mark=loading17('Notifications')
 try{
  const p=await social17('prefs');if(!mark.isConnected)return
  prefs17=p
  openModal('Notifications','<h3>On this device</h3><label class="toggle17"><input id="social17" type="checkbox" '+(p.social?'checked':'')+'> Friends and cheers</label>'+note15('Requests, accepted friendships, milestones and grouped reactions.')+
   '<label class="toggle17"><input id="remind17" type="checkbox" '+(p.remind?'checked':'')+' onchange="document.getElementById(\'time17\').hidden=!this.checked"> Workout reminders</label><div id="time17" '+(p.remind?'':'hidden')+'>'+field('Local time','hour17',p.remind||'17:30','time')+note15('For dated workouts you haven’t started. Set dates in Plan.')+'</div>'+
   (Notification.permission==='denied'?note15('Allow notifications in your browser or phone settings first.'):'')+errorBox17+btn('Save notifications','savePush17()')+
   (p.social||p.remind?button('Send test notification','testPush17()'):''),exit)
 }catch(e){failed17(mark,e)}
}
async function detach17(){
 if(!pushSupport17())return
 try{const r=await navigator.serviceWorker.getRegistration();const sub=await r?.pushManager.getSubscription();if(sub)await sub.unsubscribe()}catch{}
}
async function savePush17(){
 const social=$('#social17').checked,remind=$('#remind17').checked?$('#hour17').value:''
 if($('#remind17').checked&&!remind)return showToast('Choose a reminder time')
 try{
  if(!social&&!remind){await social17('off');await detach17()}
  else{
   if(await Notification.requestPermission()!=='granted')throw Error('Notifications were not enabled.')
   const r=await navigator.serviceWorker.ready
   const key=Uint8Array.from(atob(prefs17.key.replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0))
   let sub=await r.pushManager.getSubscription()
   if(sub&&String(new Uint8Array(sub.options.applicationServerKey))!==String(key)){await sub.unsubscribe();sub=null}
   sub||=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key})
   await social17('subscribe',{sub:sub.toJSON(),social,remind,zone:Intl.DateTimeFormat().resolvedOptions().timeZone})
  }
  await notify17();showToast('Notification settings saved')
 }catch(e){err17(e)}
}
async function testPush17(){
 try{await social17('test');showToast('Test sent. Check your notifications.')}catch(e){err17(e)}
}
function openPush17(target){
 if(current!==null)return showToast('Finish or leave your workout to view updates.')
 if(target==='reminder')go('today')
 else if(target==='test')notify17()
 else friends17()
}
addEventListener('DOMContentLoaded',()=>{
 if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',e=>{if(e.data?.workout17)openPush17(e.data.workout17)})
 if(location.hash.startsWith('#alert17-')){
  const target=location.hash.slice(9);history.replaceState(null,'',location.pathname);openPush17(target)
 }
})
