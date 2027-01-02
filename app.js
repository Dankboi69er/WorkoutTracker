
'use strict';
const chart=[[10.0, 1.0, 0.97, 0.94, 0.912, 0.885, 0.859, 0.834, 0.81, 0.787, 0.765, 0.744, 0.722, 0.702, 0.682, 0.662, 0.642, 0.622, 0.602], [9.5, 0.985, 0.955, 0.925, 0.898, 0.8715, 0.846, 0.8215, 0.798, 0.7755, 0.754, 0.7335, 0.712, 0.692, 0.672, 0.652, 0.632, 0.612, 0.592000000000001], [9.0, 0.97, 0.94, 0.91, 0.884, 0.858, 0.833, 0.809, 0.786, 0.764, 0.743, 0.723, 0.702, 0.682, 0.662, 0.642, 0.622, 0.602, 0.582000000000001], [8.5, 0.954999999999999, 0.925, 0.895000000000001, 0.87, 0.844499999999999, 0.819999999999999, 0.7965, 0.774, 0.7525, 0.732, 0.7125, 0.692, 0.672, 0.652, 0.632, 0.612, 0.592, 0.572], [8.0, 0.939999999999999, 0.91, 0.880000000000001, 0.856, 0.830999999999999, 0.806999999999999, 0.784, 0.762, 0.741, 0.721, 0.702, 0.682, 0.662, 0.642, 0.622, 0.602, 0.582000000000001, 0.562000000000001], [7.5, 0.924999999999999, 0.895, 0.865000000000001, 0.842, 0.817499999999999, 0.793999999999999, 0.7715, 0.75, 0.7295, 0.71, 0.6915, 0.672, 0.652, 0.632, 0.611999999999999, 0.591999999999999, 0.571999999999999, 0.551999999999999], [7.0, 0.909999999999998, 0.88, 0.850000000000002, 0.827999999999999, 0.803999999999999, 0.780999999999999, 0.759, 0.737999999999999, 0.717999999999999, 0.698999999999999, 0.681, 0.662, 0.642, 0.622, 0.602, 0.582, 0.562, 0.542], [6.5, 0.894999999999998, 0.865, 0.835000000000002, 0.813999999999999, 0.790499999999999, 0.767999999999999, 0.7465, 0.725999999999999, 0.706499999999999, 0.687999999999999, 0.6705, 0.652, 0.632, 0.612, 0.592, 0.572, 0.552, 0.532], [6.0, 0.879999999999998, 0.85, 0.820000000000002, 0.799999999999999, 0.776999999999998, 0.754999999999998, 0.734, 0.713999999999999, 0.694999999999999, 0.676999999999999, 0.66, 0.642, 0.622, 0.602, 0.581999999999999, 0.561999999999999, 0.541999999999999, 0.521999999999999], [5.5, 0.864999999999997, 0.835, 0.805000000000003, 0.785999999999999, 0.763499999999998, 0.741999999999998, 0.7215, 0.701999999999999, 0.683499999999999, 0.665999999999999, 0.6495, 0.632, 0.612, 0.592, 0.572, 0.552, 0.532000000000001, 0.512000000000001], [5.0, 0.849999999999997, 0.82, 0.790000000000003, 0.771999999999999, 0.749999999999998, 0.728999999999998, 0.709, 0.689999999999999, 0.671999999999999, 0.654999999999999, 0.639, 0.622, 0.602, 0.582, 0.562, 0.542, 0.522, 0.502], [4.5, 0.834999999999997, 0.805, 0.775000000000003, 0.757999999999999, 0.736499999999998, 0.715999999999998, 0.6965, 0.677999999999999, 0.660499999999999, 0.643999999999999, 0.6285, 0.612, 0.592, 0.572, 0.552, 0.532, 0.512, 0.492], [4.0, 0.819999999999996, 0.79, 0.760000000000004, 0.743999999999999, 0.722999999999998, 0.702999999999998, 0.684, 0.665999999999999, 0.648999999999999, 0.632999999999999, 0.618, 0.602, 0.582, 0.562, 0.542, 0.522, 0.502, 0.482000000000001]];
if(!window.trackerKey){document.querySelector('#app').textContent='Please reconnect and reload Workout Tracker.';throw Error('Account module missing')}
const VERSION='1.6.2', KEY=window.trackerKey;
const ex={
 squat:{name:'Squat',unit:'reps',base:12,sets:3,muscles:'Quads and glutes',variants:[
  {name:'Bodyweight squat',pic:'g1 tl',gear:'none',cues:['Stand with your feet about shoulder-width apart.','Bend your knees and hips, keeping your feet flat.','Lower only as far as comfortable, then stand tall.']},
  {name:'Paused bodyweight squat',pic:'g1 tl',gear:'none',cues:['Lower with the usual squat technique.','Pause for two seconds at a comfortable depth, keeping feet flat.','Stand up smoothly.']},
  {name:'Band squat',pic:'g4 br',gear:'band',cues:['Stand securely on a suitable band and hold its ends close to the shoulders.','Squat with the same technique as the bodyweight version.','Keep an even, controlled tension. Check the band for damage first.']},
  {name:'Goblet squat',pic:'g4 tl',gear:'db',cues:['Hold one dumbbell close to your chest with both hands.','Squat with your feet flat and knees following the direction of your toes.','Stand tall without rushing.']}]},
 push:{name:'Push-up',unit:'reps',base:8,sets:3,muscles:'Chest, shoulders and triceps',variants:[
  {name:'Knee push-up',pic:'g1 tr',gear:'none',cues:['Place your hands slightly wider than your shoulders, with knees on the floor.','Keep a straight line from shoulders to knees.','Bend your elbows to lower your chest, then push back up.']},
  {name:'Regular push-up',pic:'g2 br',gear:'none',cues:['Start on your toes and hands, with hands slightly wider than shoulders.','Keep your body straight and lower your chest with control.','Push back to the start without letting your hips sag.']}]},
 lunge:{name:'Reverse lunge',unit:'reps per leg',base:8,sets:3,muscles:'Quads, glutes and balance',variants:[
  {name:'Reverse lunge',pic:'g2 tl',gear:'none',cues:['Stand tall, step one foot backwards and bend both knees.','Keep your front foot flat and torso controlled.','Push through your front foot and return to standing. Alternate legs. Count reps per leg.']},
  {name:'Paused reverse lunge',pic:'g2 tl',gear:'none',cues:['Step back into a comfortable reverse lunge.','Pause for two seconds near the bottom while balanced.','Return to standing and alternate legs.']},
  {name:'Dumbbell reverse lunge',pic:'g4 tr',gear:'db',cues:['Hold a dumbbell in each hand by your sides.','Step back and bend both knees with your front foot flat.','Return to standing with control. Count reps per leg.']}]},
 bridge:{name:'Glute bridge',unit:'reps',base:12,sets:3,muscles:'Glutes and hamstrings',variants:[
  {name:'Glute bridge',pic:'g1 bl',gear:'none',cues:['Lie on your back with knees bent and feet flat.','Press through your feet and lift your hips until shoulders, hips and knees form a line.','Lower your hips slowly without overarching your lower back.']},
  {name:'Single-leg glute bridge',pic:'g3 tl',gear:'none',unit:'reps per leg',cues:['Start in the regular bridge position. Lift one foot off the floor.','Drive through the planted foot and keep the hips level.','Lower slowly. Complete the same number of reps on each side.']},
  {name:'Weighted glute bridge',pic:'g4 bl',gear:'db',cues:['Place a dumbbell securely across your hips and hold it in place.','Drive through both feet to lift your hips.','Lower slowly and keep the weight controlled.']}]},
 plank:{name:'Plank',unit:'seconds',base:20,sets:2,muscles:'Core and shoulders',variants:[
  {name:'Forearm plank',pic:'g1 br',gear:'none',cues:['Rest on your forearms and toes, with elbows under shoulders.','Keep your head, hips and heels in a straight line.','Breathe normally and stop the hold when you cannot maintain position.']}]},
 deadbug:{name:'Dead bug',unit:'reps per side',base:8,sets:2,muscles:'Core and trunk control',variants:[
  {name:'Dead bug',pic:'g2 tr',gear:'none',cues:['Lie on your back with arms pointing up and knees bent above your hips.','Slowly lower one arm and the opposite leg, keeping your lower back steady.','Return and alternate sides. Count reps per side.']}]},
 side:{name:'Side plank',unit:'seconds per side',base:15,sets:2,muscles:'Lateral core and shoulders',variants:[
  {name:'Knee side plank',pic:'g2 bl',gear:'none',cues:['Lie on your side with knees bent, elbow directly below your shoulder.','Lift your hips and make a straight line from shoulders to knees.','Hold while breathing normally, then repeat on the other side.']},
  {name:'Side plank',pic:'g3 tr',gear:'none',cues:['Lie on your side, elbow below your shoulder, with legs extended.','Lift your hips to create a straight line from head to feet.','Hold while breathing normally, then repeat on the other side.']}]},
 row:{name:'Band row',unit:'reps',base:10,sets:3,muscles:'Back and biceps',variants:[{name:'Seated band row',pic:'g3 bl',gear:'band',cues:['Use a suitable long resistance band around the soles of both feet while seated.','Inspect the band, keep it securely positioned, and start with light tension.','Pull elbows back alongside your body with a tall torso. Slowly return. Stop if the band slips.']} ]}
};
// Additional library exercises do not alter any of the 18 prescribed workouts.
const extra=[
 ['calf','Calf raise','Calves','none','g3 br','Legs',['Stand with feet hip-width apart near a stable support.','Raise both heels smoothly, keeping your weight over the balls of your feet.','Lower slowly.']],
 ['floorpress','Dumbbell floor press','Chest, shoulders and triceps','db','g5 tl','Upper body',['Lie on your back with knees bent and a dumbbell in each hand.','Press both weights above your chest, then lower until the upper arms gently touch the floor.','Keep your wrists over your elbows and breathe steadily.']],
 ['dbrow','One-arm dumbbell row','Back and biceps','db','g5 tr','Upper body',['Support one hand on a sturdy chair or bench and hinge at your hips.','Pull the dumbbell alongside your ribs, keeping your torso still.','Lower slowly and repeat on both sides.']],
 ['press','Dumbbell shoulder press','Shoulders and triceps','db','g5 bl','Upper body',['Stand tall with a dumbbell in each hand at shoulder height.','Press upwards in a comfortable range without arching your back.','Lower to shoulder height with control.']],
 ['rdl','Dumbbell Romanian deadlift','Hamstrings and glutes','db','g5 br','Legs',['Hold dumbbells in front of your thighs, with knees slightly bent.','Push hips back as the weights travel close to your legs. Stop when your hamstrings feel a stretch.','Stand by driving hips forward; keep your back neutral.']],
 ['curl','Dumbbell biceps curl','Biceps','db','g6 tl','Upper body',['Stand tall with a dumbbell in each hand and elbows by your sides.','Bend your elbows to lift the weights without swinging your torso.','Lower slowly.']],
 ['chair','Chair squat','Quads and glutes','none','g6 tr','Legs',['Stand in front of a stable chair that cannot slide.','Sit back with control until you lightly touch the chair.','Stand up smoothly, keeping feet flat.']],
 ['bird','Bird dog','Core and back','none','g6 bl','Core',['Start on hands and knees.','Extend one arm and the opposite leg, keeping your hips level.','Return slowly and repeat on the other side.']],
 ['incline','Incline push-up','Chest, shoulders and triceps','none','g6 br','Upper body',['Place hands on a sturdy bench or counter that cannot move.','Keep a straight line from head to heels as you bend your elbows.','Push up with control. A higher surface makes it easier.']]
];
for(const [key,name,muscles,gear,pic,group,cues] of extra)ex[key]={name,unit:key==='dbrow'||key==='bird'?'reps per side':'reps',base:8,sets:3,muscles,group,libraryOnly:true,variants:[{name,gear,pic,cues}]};
const muscleGroup=m=>ex[m].group||(['squat','lunge','bridge'].includes(m)?'Legs':['push','row'].includes(m)?'Upper body':'Core');
const gearName=g=>({none:'Bodyweight',band:'Resistance band',db:'Dumbbells'}[g]);
const templates=[['squat','push','bridge','plank'],['lunge','push','bridge','deadbug'],['squat','push','bridge','side']];
let schedule=Array.from({length:18},(_,id)=>({id,week:Math.floor(id/3)+1,day:id%3,letter:'ABC'[id%3],moves:templates[id%3]}));
const empty=()=>({version:1,workouts:{},equipment:{band:false,db:false},restSeconds:60,createdAt:new Date().toISOString()});
let readBlocked=false,storageError=false;
addEventListener('storage',e=>{if(e.key===sessionKey||e.key===null){readBlocked=true;location.reload()}else if(e.key===trackerKey){readBlocked=true;location.reload()}})
function load(){try{const raw=localStorage.getItem(KEY);return raw?validate(JSON.parse(raw)):empty()}catch(e){readBlocked=storageError=true;return empty()}}
addLibrary();
'bench backSquat deadlift barRow pulldown pushdown legpress chestpress raise pullapart split'.split(' ').forEach((m,i)=>ex[m].variants[0].pic='g'+(7+Math.floor(i/4))+' '+['tl','tr','bl','br'][i%4])
ex.squat.variants[1].pic='g9 br';ex.lunge.variants[1].pic='g10';
let data=load(),tab='today',current=null,progressMove='push',progressKey='',loadKey='',restTicker=0,toastTimer=0,selectedItem=null,libraryGear='all',libraryGroup='all',librarySearch='',sessionTicker=0,activeSince=0,holdStart=0,holdAccum=0,holdTicker=0;
data.custom??={};data.saved??=[];data.days??=[1,3,5];data.plan=schedule;
const app=document.querySelector('#app'), modalRoot=document.querySelector('#modal-root');
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function save(){if(readBlocked){showToast('Existing records could not be read. Saving is locked.');return false}data.plan=schedule;try{const raw=JSON.stringify(data),changed=localStorage.getItem(KEY)!==raw;window.guard161?.();if(changed){localStorage.setItem(KEY,raw);window.queueUpload?.()}storageError=false;return true}catch(e){storageError=true;showToast('Unable to save. Export CSV before leaving.');return false}}
function validate(d){
 if(!d||d.version!==1||!d.workouts||typeof d.workouts!=='object'||Array.isArray(d.workouts)||!d.equipment)throw Error('Invalid or unsupported backup');
 Object.assign(ex,d.custom||{});if(d.plan)schedule=d.plan;
 for(const [id,w] of Object.entries(d.workouts)){
  if(!/^\d+$/.test(id)||+id<0||!schedule[+id]||!w||!Array.isArray(w.items)||!w.items.length||!['started','complete','partial'].includes(w.status))throw Error('Invalid workout');
  for(const it of w.items){
   if(!ex[it.move]||!Number.isInteger(it.variant)||!ex[it.move].variants[it.variant]||!Number.isInteger(it.target)||it.target<1||it.target>120||!Number.isInteger(it.sets)||it.sets<1||it.sets>20||!Number.isInteger(it.rpe*2)||it.rpe<1||it.rpe>10||!Array.isArray(it.logs)||it.logs.length>it.sets||typeof it.level!=='string'||it.level.length>120)throw Error('Invalid exercise');
   for(const l of it.logs){if(l.skipped===true)continue;if(!Number.isInteger(l.count)||l.count<1||l.count>120||!Number.isInteger(l.rpe*2)||l.rpe<1||l.rpe>10||typeof l.level!=='string'||l.level.length>120)throw Error('Invalid set')}
  }
 }
 return {...d,equipment:{band:!!d.equipment.band,db:!!d.equipment.db},restSeconds:[30,45,60,75,90,120,150,180].includes(d.restSeconds)?d.restSeconds:60};
}
function showToast(msg){const el=document.querySelector('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3000)}
function unit(it){return ex[it.move].variants[it.variant].unit||ex[it.move].unit}
function timeUnit(it){return unit(it).startsWith('seconds')}
function maxTarget(it){return it.cap||(timeUnit(it)?45:15)}
function label(it){return ex[it.move].variants[it.variant].name}
function valText(it,n){return n+' '+unit(it)}
function pic(it,size='large'){const v=ex[it.move].variants[it.variant];return v.pic?'<div class="photo '+v.pic+' '+size+'" role="img" aria-label="'+esc(v.name)+' demonstration"></div>':''}
function previous(move,id,variant){
 for(const s of completedHistory(id)){const it=data.workouts[s.id].items.find(x=>x.move===move&&(variant==null||variant===x.variant)&&x.logs.some(l=>!l.skipped));if(it)return {it,id:s.id}}
}
function completedCount(){return Object.values(data.workouts).filter(w=>w.status==='complete'||w.status==='partial').length}
function nextId(){return pending().filter(s=>s.pid===data.active||s.pid===null).sort((a,b)=>Number(!!data.workouts[b.id])-Number(!!data.workouts[a.id])||(a.date||'9999').localeCompare(b.date||'9999'))[0]?.id??null}
function totalSets(w){return w.items.reduce((n,it)=>n+it.sets,0)}
function loggedSets(w){return w.items.reduce((n,it)=>n+it.logs.length,0)}
function actualSets(w){return w.items.reduce((n,it)=>n+it.logs.filter(l=>!l.skipped).length,0)}
function currentItem(w){return w.items.findIndex(it=>it.logs.length<it.sets)}
function fmtTime(s){s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function elapsed(w){return Math.floor((w.elapsedMs||0)+(current!==null&&data.workouts[current]===w&&activeSince?Date.now()-activeSince:0))/1000}
function pauseSession(){if(current!==null&&activeSince){const w=data.workouts[current];w.elapsedMs=(w.elapsedMs||0)+Math.max(0,Date.now()-activeSince);activeSince=0;save()}}
function resumeSession(){if(current!==null&&!activeSince&&!W[current].manual&&!data.workouts[current].paused&&!document.hidden&&data.workouts[current].status==='started')activeSince=Date.now()}
function stopTimers(){clearInterval(sessionTicker);clearInterval(restTicker);clearInterval(holdTicker)}
function paintElapsed(w){document.querySelector('#pause').onclick=()=>freeze(w);clearInterval(sessionTicker);if(w.manual){$('#pause').hidden=true;$('#elapsed').parentElement.textContent='Manual entry';return}const tick=()=>{const el=document.querySelector('#elapsed');if(el)el.textContent=fmtTime(elapsed(w))};tick();sessionTicker=setInterval(tick,1000)}
function resetHold(){holdStart=0;holdAccum=0;clearInterval(holdTicker)}
function showExercise(ix){resetHold();selectedItem=ix;renderWorkout();window.scrollTo(0,0)}
function showOverview(){resumeSession();resetHold();selectedItem=null;renderWorkout();window.scrollTo(0,0)}
function nextSeq(w){return Math.max(0,...w.items.flatMap(it=>it.logs.map(l=>Number(l.seq)||0)))+1}
function stamp(w){return {at:new Date().toISOString(),seq:nextSeq(w)}}
function start(id){const planId=schedule[id].pid;
 if(planId!=null&&planId!==data.active&&!plans[planId]?.deleted){
 if(!confirm('Switch active programme to '+plans[planId].name+'?'))return;
 data.active=planId;plans[planId].archive=false;save()
 }
 if(!W[id]&&schedule[id].items?.length===0){focusPlan=schedule[id].pid;return builder(id)}
 if(!data.workouts[id]){data.workouts[id]={status:'started',weight:latestWeight(today()),startedAt:new Date().toISOString(),items:planned(schedule[id])};save();}
 pauseSession();current=id;selectedItem=null;resetHold();tab='today';resumeSession();render();if(data.workouts[id].paused)pauseDialog(data.workouts[id]);window.scrollTo(0,0);
}
function go(name){pauseSession();stopTimers();resetHold();closeModal();tab=name;current=null;selectedItem=null;render();window.scrollTo(0,0)}
function openModal(title,body,onClose=closeModal){
 document.body.classList.add('modal-open');
 modalRoot.innerHTML='<div class="modal-back"><section class="modal" role="dialog" aria-modal="true" aria-label="'+esc(title)+'"><div class="modalhead"><h2>'+esc(title)+'</h2><button data-close aria-label="Close">×</button></div>'+body+'</section></div>';
 modalRoot.querySelector('[data-close]').onclick=onClose;modalRoot.querySelector('.modal-back').onclick=e=>{if(e.target.classList.contains('modal-back'))onClose()};
}
function closeModal(){modalRoot.innerHTML='';document.body.classList.remove('modal-open')}
function render(){
 document.querySelectorAll('.nav button').forEach(b=>{b.classList.toggle('active',b.dataset.tab===tab);if(b.dataset.tab===tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 if(current!==null){renderWorkout();return}
 if(tab==='today'){renderToday();window.refreshSync161?.()}if(tab==='plan')renderPlan();if(tab==='guide')renderGuide();if(tab==='progress')renderProgress();
}
function head(title,subtitle=''){return '<h1>'+title+'</h1>'+(subtitle?'<p class="sub">'+subtitle+'</p>':'')}
function errorBanner(){return storageError?'<p class="notice section">Workout data could not be saved. Export CSV before closing.</p>':''}

function previewSession(id){if(!W[id]&&schedule[id].items?.length===0){focusPlan=schedule[id].pid;return builder(id)}
 const s=schedule[id],w=data.workouts[id],items=w?.items||planned(s);
 openModal(fullTitle(s),'<p class="sub">'+(items.length+' exercises')+'</p><div class="card section">'+items.map(it=>'<button class="listrow" data-guide="'+it.move+':'+it.variant+'" data-preview="'+id+'">'+pic(it,'thumb')+'<div class="grow"><h3>'+esc(label(it))+'</h3><p class="small">'+it.sets+' sets × '+valText(it,it.target)+' · RPE '+it.rpe+'</p></div><span class="chev">›</span></button>').join('')+'</div><div class="bottombuttons"><button class="btn block" id="start-preview">'+(w?'Resume workout':'Start workout')+'</button></div>');
 if(!w){const b=document.createElement('button');b.className='btn secondary block';b.textContent='Edit or reschedule';b.onclick=()=>builder(id);modalRoot.querySelector('.bottombuttons').append(b)}
 document.querySelector('#start-preview').onclick=()=>{closeModal();start(id)};
}
function workoutHeader(w,s,detail=false){
 return '<button class="text-btn backrow" id="leave">‹ '+(detail?'Exercises':'Workout home')+'</button><p class="eyebrow">'+fullTitle(s)+'</p><div class="row between"><h1>Workout</h1><span class="pill">'+loggedSets(w)+' / '+totalSets(w)+' sets</span></div><div class="row between"><p class="small">Elapsed <strong id="elapsed">'+fmtTime(elapsed(w))+'</strong>'+'</p><button class="text-btn" id="pause">Pause</button></div><div class="bar"><i style="width:'+loggedSets(w)/totalSets(w)*100+'%"></i></div><div id="restslot"></div>';
}
function exerciseRows(w){return w.items.map((it,ix)=>'<div class="exercise-row"><button class="listrow exercise-select" data-exercise="'+ix+'">'+pic(it,'thumb')+'<div class="grow"><h3>'+esc(label(it))+'</h3><p class="small">'+it.sets+' × '+valText(it,it.target)+' · RPE '+it.rpe+'</p><p class="small">'+it.logs.length+' / '+it.sets+' sets recorded</p></div><span class="pill '+(it.logs.length===it.sets?'':'neutral')+'">'+(it.logs.length===it.sets?'Done':it.logs.length?'Started':'Start')+'</span></button><button class="info-button" aria-label="'+esc(label(it))+' technique" data-guide="'+it.move+':'+it.variant+'">ⓘ</button></div>').join('')}
function bindSessionActions(w){
 document.querySelector('#undo')?.addEventListener('click',()=>{undoLast(w);showOverview()});
 document.querySelector('#finish-early')?.addEventListener('click',()=>{openModal('Finish this workout?','<p class="sub">Unfinished sets will be marked as skipped. Your results will be kept.</p><div class="bottombuttons"><button id="confirm-early" class="btn">Finish early</button><button id="cancel-early" class="btn outline">Continue workout</button></div>');document.querySelector('#cancel-early').onclick=closeModal;document.querySelector('#confirm-early').onclick=()=>{for(const it of w.items)while(it.logs.length<it.sets)it.logs.push({skipped:true,target:it.target,targetRpe:it.rpe,...stamp(w)});w.restEnd=0;save();closeModal();showOverview()}});
}
function renderOverview(w,s){
 app.innerHTML='<div class="page">'+workoutHeader(w,s)+(loggedSets(w)===0?'<div class="muted-box section"><strong>5-minute warm-up</strong><br>'+warm(w)+'</div>':'')+'<div class="section-title section"><h2>Choose an exercise</h2></div><section class="card">'+exerciseRows(w)+'</section><div class="row between section"><button class="text-btn" id="undo" '+(!loggedSets(w)?'disabled':'')+'>Undo last set</button><button class="text-btn danger-link" id="finish-early">Finish early</button></div></div>';$('.page').insertAdjacentHTML('beforeend',btn('+ Add exercise','appendMove(current)')+button('Edit workout / bodyweight','manage(current)'));
 document.querySelector('#leave').onclick=()=>go('today');
 app.querySelectorAll('[data-exercise]').forEach(b=>b.onclick=()=>showExercise(+b.dataset.exercise));
 bindSessionActions(w);paintRest(w);paintElapsed(w);
}
function lastComparable(it,id){
 const a=allLogs().filter(x=>x.id!==id&&x.it.move===it.move&&x.it.variant===it.variant&&x.l.level===it.level);
 if(!a.length)return null;
 const lastId=completedHistory(id).find(s=>a.some(x=>x.id===s.id))?.id;if(lastId===undefined)return null;return {id:lastId,logs:a.filter(x=>x.id===lastId).map(x=>x.l)};
}
function prevCard(it,id){
 const same=lastComparable(it,id),prev=previous(it.move,id),p=same||prev&&{id:prev.id,logs:prev.it.logs.filter(l=>!l.skipped)};
 if(!p?.logs.length)return suggestion(it,id)?'<p class="small section">'+esc(suggestion(it,id))+'</p>':'';
 const old=schedule[p.id];return '<div class="muted-box section"><strong>'+ (same?'Previous comparable performance':'Previous performance (different variation or resistance)')+'</strong><p class="small">'+titleFor(old)+' · '+shortDate(old)+(same?'':' · '+esc(label(prev.it)))+'</p><div class="prior-sets">'+p.logs.map(l=>'<div><span>'+esc(l.level)+'</span><strong>'+l.count+' · RPE '+l.rpe+'</strong></div>').join('')+'</div><p class="small">'+esc(suggestion(it,id))+'</p></div>';
}
function logRows(it){return it.logs.map((l,i)=>'<button class="set-entry" data-edit-set="'+i+'"><span>Set '+(i+1)+'</span><strong>'+(l.skipped?'Skipped':l.count+' '+esc(unit(it))+' · RPE '+l.rpe)+'</strong><span class="chev">Edit ›</span></button>').join('')}
function renderWorkout(){
 stopTimers();
 const id=current,w=data.workouts[id],s=schedule[id];
 if(selectedItem===null){if(currentItem(w)<0){renderFinish(w,s);return}renderOverview(w,s);return}
 const ix=selectedItem,it=w.items[ix],count=it.logs.length+1,done=it.logs.length>=it.sets,gear=ex[it.move].variants[it.variant].gear;
 app.innerHTML='<div class="page">'+workoutHeader(w,s,true)+'<section class="card section"><div class="row between"><h2>'+esc(label(it))+'</h2></div><details class="demo"><summary>Technique</summary>'+guideContent(it.move,it.variant)+'</details><div class="workout-actions"><button class="text-btn" id="adjust">Exercise options ›</button></div>'+
 '<div class="sets">'+Array.from({length:it.sets},(_,i)=>'<span class="'+(i<it.logs.length?(it.logs[i].skipped?'skipped':'done'):i===it.logs.length?'current':'')+'">'+(i<it.logs.length?(it.logs[i].skipped?'Skip':'✓ '+it.logs[i].count):'Set '+(i+1))+'</span>').join('')+'</div>'+
 '<div class="stats"><div class="stat"><span>Target '+(timeUnit(it)?'hold':'reps')+'</span><strong>'+it.target+'</strong><span>'+unit(it)+'</span></div><div class="stat"><span>Target RPE</span><strong>'+it.rpe+'</strong><span>'+ rpeText(it.rpe)+'</span></div></div>'+(it.reason?note15(esc(it.reason)):'')+prevCard(it,id)+
 (it.logs.length?'<div class="section"><h3>Recorded sets</h3>'+logRows(it)+'</div>':'')+
 (done?'<button class="btn block section" id="return-exercises">Exercises</button>':'<div class="set-card"><h3>Record set '+count+'</h3>'+
 (timeUnit(it)?'<div class="hold-box section"><div class="row between"><div><p class="small">Hold timer'+(unit(it).includes('side')?' (time each side)':'')+'</p><strong id="hold-clock">0:00</strong></div><button class="btn secondary" id="hold-toggle">Start</button><button class="text-btn" id="hold-reset">Reset</button></div><p class="small" id="hold-status">Target: '+it.target+' seconds'+(unit(it).includes('side')?'. Record the shorter hold.':'')+'</p></div>':'')+
 '<div class="field"><label for="count">Actual '+unit(it)+'</label><div class="stepper"><button id="minus" aria-label="Decrease">−</button><input id="count" type="number" min="1" max="120" inputmode="numeric" value="'+it.target+'" aria-label="Actual '+unit(it)+'"><button id="plus" aria-label="Increase">+</button></div></div>'+
 (gear!=='none'?'<div class="field"><label for="level">'+(gear==='db'?'Resistance including units (e.g. 5 kg each)':'Band and tension (e.g. red, medium stretch)')+'</label><input id="level" maxlength="120" placeholder="Record resistance" value="'+esc(it.level==='Bodyweight'?'':it.level)+'"></div>':'')+
 '<div class="field"><div class="row between"><label>Actual RPE</label><button class="text-btn" id="rpehelp">What is RPE?</button></div><div class="rpe-grid">'+ratings.map(n=>'<button type="button" data-rpe="'+n+'" aria-pressed="false">'+n+'</button>').join('')+'</div><p class="small" id="rpe-description">Choose your effort after finishing the set.</p></div>'+
 '<button class="btn block" id="log">Save set</button><div class="row between"><button class="text-btn" id="skip">Skip set</button><button class="text-btn" id="return-exercises">Switch exercise ›</button></div></div>')+'</section></div>';$('.page').insertAdjacentHTML('beforeend',button('+ Add set','extraSet(current,selectedItem)')+button('Exercise notes','editNote(current,selectedItem)')+'<p>'+esc(it.note)+'</p>');
 document.querySelector('#leave').onclick=showOverview;document.querySelector('#return-exercises').onclick=showOverview;document.querySelector('#adjust').onclick=()=>editItem(id,ix);
 app.querySelectorAll('[data-edit-set]').forEach(b=>b.onclick=()=>editLog(id,ix,+b.dataset.editSet,()=>renderWorkout()));
 paintRest(w);paintElapsed(w);if(done)return;
 document.querySelector('#rpehelp').onclick=rpeModal;

 const input=document.querySelector('#count');document.querySelector('#minus').onclick=()=>input.value=Math.max(1,(+input.value||1)-(timeUnit(it)?5:1));document.querySelector('#plus').onclick=()=>input.value=Math.min(120,(+input.value||1)+(timeUnit(it)?5:1));
 if(timeUnit(it))bindHold(it,input);
 let rated=null;app.querySelectorAll('[data-rpe]').forEach(b=>b.onclick=()=>{rated=+b.dataset.rpe;app.querySelectorAll('[data-rpe]').forEach(k=>{k.classList.toggle('selected',k===b);k.setAttribute('aria-pressed',String(k===b))});document.querySelector('#rpe-description').textContent=rpeText(rated)});
 document.querySelector('#log').onclick=()=>{if(holdStart){showToast('Stop the hold timer first.');return}const number=+input.value;if(rated===null){showToast('Select your actual RPE.');return}if(!Number.isInteger(number)||number<1||number>120){showToast('Enter a valid number.');input.focus();return}let level=gear==='none'?'Bodyweight':document.querySelector('#level').value.trim();if(gear==='db'&&/^\d+(?:[.,]\d+)?$/.test(level))level+=' kg';if(!level){showToast('Enter the resistance used.');document.querySelector('#level').focus();return}
  const oldBest=bestBefore(it.move,it.variant,level,id);const prior=allLogs().filter(x=>x.id!==id&&x.it.move===it.move&&x.it.variant===it.variant&&x.l.level===level&&x.l.count===number);const easier=prior.length&&rated<Math.min(...prior.map(x=>x.l.rpe));it.level=level;it.logs.push({advice:suggestion(it,id),count:number,rpe:rated,level,target:it.target,targetRpe:it.rpe,...stamp(w)});w.restEnd=w.manual?0:Date.now()+(it.rest??data.restSeconds)*1000;const saved=save();if(saved)showToast(oldBest!==null&&number>oldBest?'New personal best!':easier?'Same performance, lower effort!':'Set saved');
  resetHold();if(it.logs.length===it.sets)showOverview();else renderWorkout();window.scrollTo(0,0);
 };
 document.querySelector('#skip').onclick=()=>{it.logs.push({skipped:true,target:it.target,targetRpe:it.rpe,...stamp(w)});save();resetHold();if(it.logs.length===it.sets)showOverview();else renderWorkout()};
}
function bindHold(it,input){
 const button=document.querySelector('#hold-toggle'),clock=document.querySelector('#hold-clock'),status=document.querySelector('#hold-status');
 const seconds=()=>Math.floor((holdAccum+(holdStart?Date.now()-holdStart:0))/1000);
 const tick=()=>{const sec=seconds();clock.textContent=fmtTime(sec);status.textContent=sec>=it.target?'Target reached. Stop when ready.':'Target: '+it.target+' seconds'+(unit(it).includes('side')?'. Record the shorter hold.':'')};
 button.textContent=holdStart?'Stop':'Start';button.onclick=()=>{if(holdStart){holdAccum+=Date.now()-holdStart;holdStart=0;input.value=Math.min(120,Math.max(1,seconds()));button.textContent='Resume';clearInterval(holdTicker);tick()}else{holdStart=Date.now();button.textContent='Stop';clearInterval(holdTicker);holdTicker=setInterval(tick,200);tick()}};
 document.querySelector('#hold-reset').onclick=()=>{resetHold();button.textContent='Start';tick()};if(holdStart)holdTicker=setInterval(tick,200);tick();
}
function undoLast(w){let latest=null;w.items.forEach((it,ix)=>it.logs.forEach((l,j)=>{const key=[l.at||'',Number(l.seq)||0,ix,j];if(!latest||(key[1]||latest.key[1]?key[1]>latest.key[1]:key[0]>latest.key[0]||key[0]===latest.key[0]&&(ix>latest.ix||ix===latest.ix&&j>latest.j)))latest={it,ix,j,key}}));if(latest){latest.it.logs.splice(latest.j,1);latest.it.level=[...latest.it.logs].reverse().find(l=>!l.skipped)?.level|| (ex[latest.it.move].variants[latest.it.variant].gear==='none'?'Bodyweight':'');w.restEnd=0;save();showToast('Last set removed')}}
function paintRest(w){clearInterval(restTicker);const slot=document.querySelector('#restslot');if(!slot||Date.now()>=(w.restEnd||0))return;
 slot.innerHTML='<div class="rest"><div><span class="small" style="color:#dce9df">Rest timer</span> <strong id="rest-clock"></strong></div><button id="skip-rest">Skip rest</button></div>';
 const clock=document.querySelector('#rest-clock');document.querySelector('#skip-rest').onclick=()=>{w.restEnd=0;save();slot.innerHTML='';clearInterval(restTicker)};
 const paint=()=>{const left=Math.max(0,Math.ceil((w.restEnd-Date.now())/1000));if(!left){slot.innerHTML='';clearInterval(restTicker);showToast('Rest complete');return}clock.textContent=fmtTime(left)};paint();restTicker=setInterval(paint,1000)
}
function editLog(id,ix,setIndex,back){
 const w=data.workouts[id],it=w.items[ix],l=it.logs[setIndex]||{skipped:true},gear=ex[it.move].variants[it.variant].gear;
 openModal('Edit set '+(setIndex+1),'<p class="sub">'+esc(label(it))+'</p><div id="edit-fields"><div class="field"><label for="edit-count">Actual '+unit(it)+'</label><input id="edit-count" type="number" min="1" max="120" inputmode="numeric" value="'+(l.count||it.target)+'"></div><div class="field"><label for="edit-rpe">Actual RPE</label><select id="edit-rpe">'+optionsFor(l.rpe||it.rpe).map(n=>'<option '+((l.rpe||it.rpe)===n?'selected':'')+'>'+n+'</option>').join('')+'</select></div>'+(gear==='none'?'':'<div class="field"><label for="edit-level">Resistance</label><input id="edit-level" maxlength="120" value="'+esc(l.level||it.level||'')+'"></div>')+'</div><div class="bottombuttons"><button class="btn" id="save-log-edit">Save changes</button><button class="btn outline" id="cancel-log-edit">Cancel</button>'+(l.skipped?'':'<button class="text-btn" id="mark-skip">Skip set</button>')+'</div>');
let skip=false;if($('#mark-skip'))$('#mark-skip').onclick=()=>{skip=true;$('#save-log-edit').click()};
 document.querySelector('#cancel-log-edit').onclick=()=>{closeModal();back()};
 document.querySelector('#save-log-edit').onclick=()=>{const skipped=skip,n=+document.querySelector('#edit-count').value,r=+document.querySelector('#edit-rpe').value,level=gear==='none'?'Bodyweight':document.querySelector('#edit-level').value.trim();if(!skipped&&(!Number.isInteger(n)||n<1||n>120||!level)){showToast('Enter valid repetitions or seconds and resistance.');return}const edited={target:l.target??it.target,targetRpe:l.targetRpe??it.rpe,at:l.at||new Date().toISOString(),seq:l.seq,editedAt:new Date().toISOString()};if(setIndex===it.sets)it.sets++;it.logs[setIndex]=skipped?{...edited,skipped:true}:{...edited,count:n,rpe:r,level};it.level=[...it.logs].reverse().find(l=>!l.skipped)?.level|| (gear==='none'?'Bodyweight':'');if(w.status!=='started')w.status=actualSets(w)===totalSets(w)?'complete':'partial';if(save()){closeModal();back();showToast('Set updated')}};
}
function editItem(id,ix){
 const w=data.workouts[id],it=w.items[ix],v=ex[it.move].variants[it.variant],started=it.logs.length>0,canSwap=false;
 const options=ex[it.move].variants.map((x,i)=>({x,i}));
 openModal('Exercise options',(!started?alternatives16(it,id,ix):'')+
 (started?'<p class="notice section">Exercise variation locked after the first set.</p>':options.length===1?'':'<div class="field"><label for="variation">Variation</label><select id="variation">'+options.map(({x,i})=>'<option value="'+i+'" '+(i===it.variant?'selected':'')+'>'+esc(x.name)+'</option>').join('')+'</select></div>')+
 '<div class="field"><label for="target" id="target-label">Target '+unit(it)+'</label><input id="target" type="number" inputmode="numeric" min="1" max="'+maxTarget(it)+'" value="'+it.target+'"></div><div class="field"><label for="target-rpe">Target RPE</label><select id="target-rpe">'+optionsFor(it.rpe).map(r=>'<option '+(r===it.rpe?'selected':'')+'>'+r+'</option>').join('')+'</select></div>'+
 '<div class="bottombuttons"><button class="btn" id="save-adjust">Save changes</button>'+(canSwap?'<button class="btn secondary" id="swap-row">Switch to '+(it.move==='bridge'?'band row':'glute bridge')+'</button>':'')+'</div>');
 document.querySelector('#variation')?.addEventListener('change',e=>{const v=+e.target.value;document.querySelector('#target-label').textContent='Target '+unit({...it,variant:v});if(it.move==='push'&&v===1)document.querySelector('#target').value=5;if(it.move==='bridge'&&v===1)document.querySelector('#target').value=8;if(ex[it.move].variants[v].gear!=='none'&&v!==it.variant)document.querySelector('#target').value=Math.min(8,it.target);});
 document.querySelector('#save-adjust').onclick=()=>{let target=+document.querySelector('#target').value;const vari=started||options.length===1?it.variant:+document.querySelector('#variation').value;if(!Number.isInteger(target)||target<1||target>maxTarget(it)){showToast('Enter a target within the allowed range.');return}if(it.variant!==vari){delete it.reason;it.variant=vari;it.level=ex[it.move].variants[vari].gear==='none'?'Bodyweight':'';it.hint='Establish a baseline for this variation.'}it.target=target;it.rpe=+document.querySelector('#target-rpe').value;save();closeModal();renderWorkout()};
 document.querySelector('#swap-row')?.addEventListener('click',()=>{w.items[ix]=prescription(it.move==='bridge'?'row':'bridge',id);resetHold();save();closeModal();renderWorkout()});
}

function renderFinish(w,s){
 const partial=actualSets(w)<totalSets(w);
 pauseSession();app.innerHTML='<div class="page">'+head('Workout complete',fullTitle(s))+summary(s.id)+durationBox(w)+button('+ Add exercise','appendMove(current)')+button('Edit workout','manage(current)')+'<div class="section card"><h2>Summary</h2>'+w.items.map((it,ix)=>'<button class="listrow" data-review="'+ix+'"><div class="grow"><strong>'+esc(label(it))+'</strong><p class="small">'+(it.logs.some(l=>!l.skipped)?it.logs.filter(l=>!l.skipped).map(l=>l.count).join(', ')+' '+unit(it):'Skipped')+'</p></div><span class="chev">›</span></button>').join('')+'<div class="field"><label for="notes">Optional notes</label><input id="notes" maxlength="300" placeholder="How did you feel?" value="'+esc(w.notes||'')+'"></div><button class="btn block" id="done">Save workout</button><button class="text-btn" id="finish-undo">Undo last set</button></div></div>';$('#notes').oninput=e=>{w.notes=e.target.value;save()};$('#minutes').onchange=$('#seconds').onchange=()=>commitDuration(w);
 app.querySelectorAll('[data-review]').forEach(b=>b.onclick=()=>showExercise(+b.dataset.review));document.querySelector('#done').onclick=()=>{if(!commitDuration(w))return;w.notes=document.querySelector('#notes').value;w.finishedAt=new Date().toISOString();pauseSession();w.status=partial?'partial':'complete';w.restEnd=0;if(save()){go('today');showToast('Workout saved')}};document.querySelector('#finish-undo').onclick=()=>{undoLast(w);showOverview()};
}
function guideContent(move,v){const def=ex[move],it={move,variant:v},variant=def.variants[v];return pic(it)+'<div class="row between"><p class="small">'+esc(def.muscles)+'</p><span class="pill neutral">'+(variant.equipment||gearName(variant.gear))+'</span></div><ol class="guide-cues">'+variant.cues.map(c=>'<li>'+esc(c)+'</li>').join('')+'</ol>'}
function guideModal(move,v,returnPreview=null){openModal(ex[move].variants[v].name,guideContent(move,v)+report(move,v)+(returnPreview===null?'':'<button class="btn block section" id="guideclose">Back to workout</button>'),returnPreview===null?closeModal:()=>previewSession(returnPreview));if(returnPreview!==null)document.querySelector('#guideclose').onclick=()=>previewSession(returnPreview)}
function libraryEntries(){return Object.entries(ex).flatMap(([m,d])=>d.variants.map((v,i)=>({m,v,i}))).filter(({m,v})=>(!onlyStars||data.stars.includes(m+':'+ex[m].variants.indexOf(v)))&&(libraryGear==='all'||(v.equipment||gearName(v.gear))===libraryGear)&&(libraryGroup==='all'||muscleGroup(m)===libraryGroup)&&(!librarySearch||[v.name,ex[m].muscles,gearName(v.gear)].join(' ').toLowerCase().includes(librarySearch.toLowerCase())))}
function paintLibrary(){const items=libraryEntries(),list=document.querySelector('#library-list');if(!list)return;list.innerHTML=items.length?items.map(({m,v,i})=>'<button class="listrow" data-guide="'+m+':'+i+'">'+pic({move:m,variant:i},'thumb')+'<div class="grow"><strong>'+esc(v.name)+'</strong><p class="small">'+esc(ex[m].muscles)+' · '+(v.equipment||gearName(v.gear))+'</p></div><span class="chev">›</span></button>').join(''):'<p class="empty">No matching exercises.</p>';document.querySelector('#library-count').textContent=items.length+' exercises'}
function renderGuide(){app.innerHTML='<div class="page">'+head('Exercises')+button(onlyStars?'★ Favourites':'☆ Favourites','onlyStars=!onlyStars;renderGuide()')+'<button class="text-btn" onclick="newMove()">+ New exercise</button>'+'<div class="field"><label class="screenreader" for="library-search">Search exercises</label><input id="library-search" type="search" placeholder="Search exercises" value="'+esc(librarySearch)+'"></div><div class="inline-btns filters"><div class="field"><label for="library-gear">Equipment</label><select id="library-gear">'+[['all','All equipment'],...['Bodyweight','Resistance band','Dumbbells','Barbell','Cable','Machine','Weights'].map(x=>[x,x])].map(([k,v])=>'<option value="'+k+'" '+(libraryGear===k?'selected':'')+'>'+v+'</option>').join('')+'</select></div><div class="field"><label for="library-group">Muscle group</label><select id="library-group">'+['all','Legs','Upper body','Core'].map(k=>'<option value="'+k+'" '+(libraryGroup===k?'selected':'')+'>'+(k==='all'?'All groups':k)+'</option>').join('')+'</select></div></div><div class="row between"><p class="small" id="library-count"></p><button class="text-btn" id="rpe-guide">RPE scale</button></div><section class="card" id="library-list"></section></div>';paintLibrary();document.querySelector('#library-search').oninput=e=>{librarySearch=e.target.value;paintLibrary()};document.querySelector('#library-gear').onchange=e=>{libraryGear=e.target.value;paintLibrary()};document.querySelector('#library-group').onchange=e=>{libraryGroup=e.target.value;paintLibrary()};document.querySelector('#rpe-guide').onclick=rpeModal}
function allLogs(){const result=[];for(const s of schedule){const w=data.workouts[s.id];if(!w)continue;w.items.forEach((it,exerciseIndex)=>it.logs.forEach((l,setIndex)=>{if(!l.skipped)result.push({id:s.id,week:s.week,day:s.letter,w,it,l,exerciseIndex,setIndex})}))}return result}
function bestBefore(move,variant,level,id){const a=allLogs().filter(x=>x.id!==id&&x.it.move===move&&x.it.variant===variant&&x.l.level===level).map(x=>x.l.count);return a.length?Math.max(...a):null}
function groupKey(x){return JSON.stringify([x.it.variant,x.l.level])}
function drawChart(points,canvasId='chart',metric='count'){
 const c=document.querySelector('#'+canvasId);if(!c||!points.length)return;const rect=c.getBoundingClientRect(),dpr=Math.min(3,devicePixelRatio||1),W=rect.width,H=205;c.width=W*dpr;c.height=H*dpr;const ctx=c.getContext('2d');ctx.scale(dpr,dpr);const pad={l:40,r:12,t:15,b:32};let hi=Math.max(...points.map(p=>p[metric])),lo=0,step=metric==='rpe'?2:Math.max(1,Math.ceil(hi/4));hi=metric==='rpe'?10:Math.max(step*4,hi);const x=i=>pad.l+(points.length===1?(W-pad.l-pad.r)/2:i/(points.length-1)*(W-pad.l-pad.r));const y=v=>pad.t+(hi-v)/(hi-lo)*(H-pad.t-pad.b);
 ctx.font='11px -apple-system, Arial';ctx.fillStyle='#657972';ctx.textAlign='right';for(let j=0;j<=hi/step;j++){const v=step*j,yy=y(v);ctx.fillText(String(v),pad.l-7,yy+4);ctx.strokeStyle='#e1e8e1';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(pad.l,yy);ctx.lineTo(W-pad.r,yy);ctx.stroke()}
 ctx.strokeStyle='#236650';ctx.lineWidth=2.5;ctx.beginPath();points.forEach((p,i)=>i===0?ctx.moveTo(x(i),y(p[metric])):ctx.lineTo(x(i),y(p[metric])));ctx.stroke();points.forEach((p,i)=>{ctx.beginPath();ctx.arc(x(i),y(p[metric]),4,0,Math.PI*2);ctx.fillStyle='#236650';ctx.fill();if(i===0||i===points.length-1||points.length<=5){ctx.fillStyle='#657972';ctx.textAlign='center';ctx.fillText(shortDate(schedule[p.id]),x(i),H-9)}})
}
function parsedLoad(level){const m=String(level).trim().match(/^(\d+(?:[.,]\d+)?)\s*(kg|lb|lbs)(?:\s*(each|total))?$/i);if(!m)return null;const n=Number(m[1].replace(',','.'));return Number.isFinite(n)&&n>0?{n,basis:(m[2].toLowerCase()==='lbs'?'lb':m[2].toLowerCase())+(m[3]?' '+m[3].toLowerCase():' (as logged)')}:null}
function loadGroups(logs,move){const groups=new Map();for(const x of logs.filter(x=>x.it.move===move&&ex[move].variants[x.it.variant].gear==='db')){const value=parsedLoad(x.l.level);if(!value)continue;const key=JSON.stringify([x.it.variant,value.basis]);if(!groups.has(key))groups.set(key,{label:label(x.it)+' · '+value.basis,points:new Map()});const points=groups.get(key).points,old=points.get(x.id);if(!old||value.n>old.load)points.set(x.id,{id:x.id,week:x.week,day:x.day,load:value.n})}return groups}
function paintLoadChart(logs,move){const groups=loadGroups(logs,move),select=document.querySelector('#load-select');if(!select||!groups.size)return;const points=[...groups.get(loadKey).points.values()].sort((a,b)=>dateOf(schedule[a.id]).localeCompare(dateOf(schedule[b.id])));drawChart(points,'load-chart','load');select.onchange=e=>{loadKey=e.target.value;renderProgress()}}
function resistanceHistory(logs,move){
 const rows=logs.filter(x=>x.it.move===move&&ex[move].variants[x.it.variant].gear!=='none');if(!rows.length)return '';
 const groups=new Map();for(const x of rows){const k=JSON.stringify([x.id,x.it.variant,x.l.level]);let p=groups.get(k);if(!p||x.l.count>p.l.count||x.l.count===p.l.count&&x.l.rpe<p.l.rpe)groups.set(k,x)}
 const numeric=loadGroups(logs,move);if(!numeric.has(loadKey))loadKey=numeric.keys().next().value||'';
 const chart=numeric.size?'<div class="field"><label for="load-select">Dumbbell resistance</label><select id="load-select">'+[...numeric].map(([key,g])=>'<option value="'+esc(key)+'" '+(key===loadKey?'selected':'')+'>'+esc(g.label)+'</option>').join('')+'</select></div><canvas class="chart" id="load-chart" aria-label="Highest recorded dumbbell resistance per session"></canvas><p class="small">Highest logged weight per workout for the selected variation and units.</p>':'';
 return '<div class="card section"><h2>Resistance history</h2>'+chart+'<div class="tablewrap"><table><thead><tr><th>Workout</th><th>Variation</th><th>Resistance</th><th>Best set</th><th>RPE</th></tr></thead><tbody>'+[...groups.values()].map(x=>'<tr><td>'+shortDate(schedule[x.id])+'</td><td>'+esc(label(x.it))+'</td><td>'+esc(x.l.level)+'</td><td>'+x.l.count+'</td><td>'+x.l.rpe+'</td></tr>').join('')+'</tbody></table></div></div>';
}
function sessionDetail(id){
 const seq=completedHistory().map(x=>x.id),pos=seq.indexOf(id),links='<div class="row between">'+(seq[pos+1]!=null?button('‹ Older','sessionDetail('+seq[pos+1]+')'):'')+(seq[pos-1]!=null?button('Newer ›','sessionDetail('+seq[pos-1]+')'):'')+'</div>';
 const w=data.workouts[id],s=schedule[id];openModal(fullTitle(s),links+summary(id)+button('Edit workout','manage('+id+')')+button('Repeat','repeatWorkout('+id+')')+button('Save for reuse','repeatWorkout('+id+',true)')+w.items.map((it,ix)=>'<div class="card section"><button class="text-btn" data-guide="'+it.move+':'+it.variant+'">'+esc(label(it))+' ›</button><p class="small">Target: '+it.sets+' × '+valText(it,it.target)+' · RPE '+it.rpe+'</p>'+button('+ Set','extraSet('+id+','+ix+')')+button('Notes','editNote('+id+','+ix+')')+'<p>'+esc(it.note)+'</p>'+it.logs.map((l,i)=>'<button class="set-entry" data-history-edit="'+ix+':'+i+'"><span>Set '+(i+1)+'</span><div class="grow"><strong>'+(l.skipped?'Skipped':l.count+' '+esc(unit(it))+' · RPE '+l.rpe)+'</strong>'+(l.level?'<p class="small">'+esc(l.level)+'</p>':'')+'</div><span class="chev">Edit ›</span></button>').join('')+'</div>').join('')+(w.notes?'<p class="section"><strong>Notes:</strong> '+esc(w.notes)+'</p>':''));
 modalRoot.querySelectorAll('[data-history-edit]').forEach(b=>b.onclick=()=>{const [ix,i]=b.dataset.historyEdit.split(':').map(Number);editLog(id,ix,i,()=>{render();sessionDetail(id)})});
}
function dl(name,content,type){const blob=new Blob([content],{type});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),15000);showToast('Export prepared')}
function exportCSV(){
 const rows=[['Week','Workout','Date','Exercise','Variation','Set','Target reps or seconds','Unit','Target RPE','Actual reps or seconds','Actual RPE','Resistance','Set status','Workout status','Notes','Programme','Workout ID','Exercise notes','Bodyweight kg','Duration seconds','Recorded at','External kg reps','Estimated bodyweight kg reps','Combined kg reps','Estimated max kg','Load / BW','RPE difference','Recommendation']];
 for(const s of schedule){const w=data.workouts[s.id];if(!w)continue;for(const it of w.items){for(let i=0;i<it.sets;i++){const l=it.logs[i];if(!l)continue;rows.push([s.week||'',dayName(s),dateOf(s),ex[it.move].name,label(it),i+1,l.target??it.target,unit(it),l.targetRpe??it.rpe,l.skipped?'':l.count,l.skipped?'':l.rpe,l.level||'',l.skipped?'Skipped':'Recorded',w.status,w.notes||'',profile(s)?.name||'',s.id,it.note||'',w.weight||'',elapsed(w),l.at||'',...['ext','body','vol','max','ratio','delta'].map(k=>l.skipped?'':round2(measure(it,l,w)[k])??''),l.advice||''])}}}
 const quote=x=>{let y=String(x??'');if(/^[=+\-@]/.test(y))y="'"+y;return '"'+y.replace(/"/g,'""')+'"'};dl('workout-tracker.csv','\ufeff'+rows.map(r=>r.map(quote).join(',')).join('\r\n'),'text/csv;charset=utf-8');
}
document.querySelectorAll('.nav button').forEach(b=>b.onclick=()=>{focusPlan=null;go(b.dataset.tab)});document.querySelector('#settings-button').onclick=settings;
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-guide]');if(!b)return;const [m,v]=b.dataset.guide.split(':');if(ex[m]?.variants[+v])guideModal(m,+v,b.dataset.preview===undefined?null:+b.dataset.preview)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseSession();else resumeSession()});
window.addEventListener('pagehide',pauseSession);
window.addEventListener('pageshow',resumeSession);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!data.workouts[current]?.paused)closeModal()});
const $=s=>document.querySelector(s),clone=o=>JSON.parse(JSON.stringify(o)),ratings=[1,2,3,4,5,6,7,8,9,10],efforts=ratings;
const active=()=>schedule.filter(s=>!s.deleted),pending=()=>active().filter(s=>!data.workouts[s.id]||data.workouts[s.id].status==='started');
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const today=()=>iso(new Date()),dayOf=x=>new Date(x+'T12:00:00');
const shift=(x,n)=>{let d=dayOf(x);d.setDate(d.getDate()+n);return iso(d)};
const dateOf=s=>{let w=data.workouts[s.id];return w?.date||(w?iso(new Date(w.finishedAt||w.startedAt)):s.date||'')};
const completedHistory=id=>active().filter(s=>s.id!==id&&(!W[id]?.date||dateOf(s)<=W[id].date)&&data.workouts[s.id]&&data.workouts[s.id].status!=='started').sort((a,b)=>dateOf(b).localeCompare(dateOf(a))||String(data.workouts[b.id].finishedAt).localeCompare(String(data.workouts[a.id].finishedAt)));
const shortDate=s=>dateOf(s)?dayOf(dateOf(s)).toLocaleDateString('en-AU',{day:'numeric',month:'short'}):'W'+s.week+s.letter;
const titleFor=s=>esc(dayName(s)),when=s=>(s.date||W[s.id])?shortDate(s):s.week?'Week '+s.week+' of '+(profile(s)?.weeks||6):'Custom workout',fullTitle=s=>when(s)+' · '+titleFor(s);
function seed(move,variant=0,rpe=7){
 const d=ex[move],v=d.variants[variant];return {move,variant,rpe,target:move==='push'&&variant===1?5:d.base,sets:d.sets,level:v.gear==='none'?'Bodyweight':'',logs:[],hint:'',step:0.5}
}
function fraction(reps,rpe){return chart.find(r=>r[0]===rpe)?.[reps]}
function loadAdvice(it,logs){
 const goal=fraction(it.target,it.rpe);if(!goal||it.target>12||timeUnit(it)||ex[it.move].variants[it.variant].gear!=='db')return '';
 const last=parsedLoad(logs.at(-1)?.level||'');if(!last||parsedLoad(it.level)?.basis&&parsedLoad(it.level).basis!==last.basis)return '';
 const estimates=logs.map(l=>{const p=parsedLoad(l.level),f=fraction(l.count,l.rpe);return p?.basis===last.basis&&f?p.n/f:null}).filter(Boolean).sort((a,b)=>a-b);
 if(!estimates.length)return '';
 const m=estimates.length>>1,median=(estimates[m]+estimates[(estimates.length-1)>>1])/2,step=it.step||0.5;
 let n=+(Math.round(median*goal/step)*step).toFixed(3);

 return n>0?n+' '+last.basis.replace(' (as logged)',''):'';
}
function suggestion(it,id){
 const own=it.logs.filter(l=>!l.skipped),prior=previous(it.move,id,it.variant)?.it.logs.filter(l=>!l.skipped)||[];
 if(it.fixed||profile(schedule[id])?.adapt===false)return '';if(!own.length&&it.reason)return it.hint||'';const result=loadAdvice(it,own.length?[own.at(-1)]:prior);
 return result?'Suggested load · '+result:(it.hint||'').startsWith('Suggested load')?'':it.hint||'';
}
function prescription(move,id,template){
 const s=schedule[id],prev=previous(move,id,template?.variant??0)?.it;
 let it=template?clone(template):seed(move,0,weeklyEffort(s));it.logs=[];
 if(!prev||it.fixed||profile(s)?.adapt===false)return it;
 const all=prev.logs.filter(l=>!l.skipped),logs=all.filter(l=>l.level===all.at(-1).level);adjustEffort(it,s,all);
 if(!template||template.auto){if(!template||!template.ramp||ex[it.move].variants[it.variant].gear==='none')it.target=Math.min(maxTarget(it),prev.target);it.step=template?.step||prev.step||0.5}
 it.level=template?.auto?all.at(-1).level:template?.level||all.at(-1).level;
 const gear=ex[move].variants[it.variant].gear;
 if(template&&!it.auto)return it
 const history=completedHistory(id).map(d=>W[d.id].items.find(i=>combo(i)===combo(it)&&i.logs.some(l=>!l.skipped))).filter(Boolean)
 const high=i=>{const a=i.logs.filter(l=>!l.skipped);return a.filter(l=>l.rpe>(l.targetRpe||i.rpe)).length>a.length/2}
 const repeated=history.length>=2&&history.slice(0,2).every(high)
 const over=high(prev),below=all.every(l=>l.rpe<(l.targetRpe||prev.rpe)&&l.count>=prev.target)&&all.length===prev.sets
 const unitStep=timeUnit(it)?5:1
 it.reason=repeated?'Above target twice. Use a lighter workload.':over?'Effort exceeded the last target. Ease back today.':below?'All sets were below target effort.':'Based on your previous sets and this week’s RPE.'
 if(over)it.rpe=Math.min(it.rpe,prev.rpe)
 if(repeated)it.target=Math.max(1,it.target-unitStep)
 const last=parsedLoad(all.at(-1).level)
 let result=loadAdvice(it,all)
 if(last&&over&&gear==='db'){
 const lighter=+(last.n-(it.step||.5)).toFixed(3)
 if(!lighter||lighter<=0){it.target=Math.max(1,prev.target-unitStep*(repeated?2:1));it.hint='Use fewer reps or switch to an easier variation.';return it}
 result=Math.min(lighter,parsedLoad(result)?.n||lighter)+' '+last.basis.replace(' (as logged)','')
 }

 if(over&&!result){it.target=Math.max(1,prev.target-unitStep*(repeated?2:1));return it}
 if(result){if(template?.auto)it.level=result;it.hint='Suggested load · '+result;return it}
 const delta=logs.map(l=>l.count-prev.target+(it.rpe-l.rpe)*(timeUnit(it)?5:1)),margin=Math.min(...delta);
 const canRaise=logs.length===prev.sets&&margin>=1;
 if(gear!=='none'&&margin>=0){it.hint=canRaise?'Try the next resistance level.':margin<0?'Consider a lighter resistance.':'';return it}
 const increment=timeUnit(it)?5:Math.min(2,Math.max(1,Math.floor(Math.abs(margin))));
 it.target=Math.min(maxTarget(it),Math.max(1,prev.target+(canRaise?increment:margin<=-1?-increment:0)));
 if(canRaise&&prev.target>=maxTarget(it))it.hint='Try a harder variation when ready.';
 return it
}
function planned(s){return s.items?s.items.map(it=>prescription(it.move,s.id,it)):s.moves.map(m=>prescription(m,s.id))}
function warm(w){
 const choices={squat:['Ankle rocks','Hip circles'],push:['Arm circles','Wrist circles'],bridge:['Pelvic tilts','Standing hip extensions'],lunge:['Leg swings','Hip circles'],side:['Gentle trunk rotations','Shoulder rolls'],deadbug:['Cat-cow','Pelvic tilts'],plank:['Cat-cow','Shoulder rolls'],row:['Shoulder blade squeezes','Thoracic rotations'],rdl:['Gentle leg swings','Hip circles'],press:['Wall slides','Arm circles'],calf:['Ankle circles','Ankle rocks']};
 const pools=w.items.map(it=>choices[it.move]||choices[({Legs:'squat',Core:'plank','Upper body':'row'})[muscleGroup(it.move)]]);
 const moves=[...new Set([...pools.map(x=>x[0]),...pools.map(x=>x[1]),'Shoulder rolls','Hip circles','Gentle trunk rotations'])].filter(x=>!w.items.some(it=>label(it).toLowerCase()===x.toLowerCase())).slice(0,4);
 return moves.join(' · ')
}
function freeze(w){
 pauseSession();stopTimers();w.paused=true;w.remaining=Math.max(0,(w.restEnd||0)-Date.now());w.restEnd=0;
 if(holdStart){holdAccum+=Date.now()-holdStart;holdStart=0;w.holding=true}
 w.holdMs=holdAccum;w.selected=selectedItem;save();pauseDialog(w)
}
function pauseDialog(w){
 stopTimers();
 openModal('Workout paused','<button class="btn block" id="resume">Resume workout</button><button class="text-btn" id="exit-pause">Workout home</button>',()=>{});
 $('[data-close]').hidden=true;
 $('#exit-pause').onclick=()=>go('today');
 $('#resume').onclick=()=>{w.paused=false;w.restEnd=Date.now()+(w.remaining||0);selectedItem=w.selected??null;holdAccum=w.holdMs||0;holdStart=w.holding?Date.now():0;w.holding=false;closeModal();resumeSession();save();if(selectedItem!==null&&$('#count')){paintElapsed(w);paintRest(w);if($('#hold-toggle'))bindHold(w.items[selectedItem],$('#count'))}else renderWorkout()}
}
function installation(){return '<p><b>iPhone</b></p><p class="sub">In Safari, tap Share → Add to Home Screen. Enable Open as Web App if shown, then tap Add.</p><p class="section"><b>Android</b></p><p class="sub">In Chrome, tap ⋮ → Install app or Add to Home screen.</p><p class="small section">Open from the home screen before logging your first workout.</p>'}
function boot(){
 if(readBlocked){app.innerHTML='<div class="page"><h1>Workout</h1><p class="notice section">Saved data could not be read. Your existing records have been left untouched.</p><button class="btn section" onclick="location.reload()">Try again</button></div>';document.querySelector('.nav').hidden=true;document.querySelector('#settings-button').hidden=true;return}
 render();
 try{if(!readBlocked&&!navigator.standalone&&!window.matchMedia?.('(display-mode: standalone)').matches&&!localStorage.getItem('wt-install-seen')){
 localStorage.setItem('wt-install-seen','1');{openModal('Install Workout Tracker',installation()+'<button class="btn block section" id="got">Got it</button>');$('#got').onclick=closeModal}}}catch{}
}
async function settings(){
 openModal('Settings',btn(window.hasAccount161()?'Account · '+esc(window.accountLabel()):'Sign in or create account','accountPanel()')+btn('Training equipment · '+esc(kit().name),'kitForm()')+button('Weekly review','review16()')+'<div class="field"><label>Rest between sets</label><select id="rest-seconds">'+[30,45,60,75,90,120,150,180].map(n=>'<option value="'+n+'" '+(n===data.restSeconds?'selected':'')+'>'+fmtTime(n)+'</option>').join('')+'</select></div><button class="btn block" id="csv">Export training CSV</button><details class="section"><summary>Installation guide</summary>'+installation()+'</details>');
 $('#rest-seconds').onchange=e=>{data.restSeconds=+e.target.value;save()};$('#csv').onclick=exportCSV;

}
const button=(name,action,cls='text-btn')=>'<button class="'+cls+'" onclick="'+action+'">'+name+'</button>';
function field(name,key,val='',type='text',attrs=''){return '<label class="field">'+name+'<input id="'+key+'" type="'+type+'" value="'+esc(val)+'" '+attrs+'></label>'}
function select(name,key,values,value){return '<label class="field">'+name+'<select id="'+key+'">'+values.map(([k,v])=>'<option value="'+esc(k)+'" '+(String(k)===String(value)?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>'}
function refreshPlan(){if(save()){closeModal();go('plan')}}
function weekly(){const p=plans[focusPlan];
 const visible=sessions(focusPlan);let rows=visible.map(s=>{const rec=data.workouts[s.id],text=rec?({started:'In progress',partial:'Partial',complete:'Complete'})[rec.status]:'Planned';
 return '<button class="sessionline" onclick="visit('+s.id+')"><div class="grow"><h3>'+titleFor(s)+'</h3><p class="small">'+(rec||s.date?shortDate(s)+' · ':'')+(rec?actualSets(rec)+' sets':s.items?s.items.map(i=>esc(label(i))).join(' · ')||'Choose exercises':s.moves.map(m=>ex[m].name).join(' · '))+'</p></div><span class="pill">'+text+'</span></button>'});
 let groups=Array.from({length:p.weeks},(_,i)=>i+1).map(n=>{const body=rows.filter((r,i)=>visible[i].week===n).join('');return '<section class="card weekgroup"><h2>'+(n?'Week '+n:'Added workouts')+'</h2>'+body+button('+ Add workout','addWeek('+n+')')+'</section>'}).join('');
 app.innerHTML='<div class="page">'+button('‹ Programmes','viewPlan(null)')+head(esc(p.name))+(data.active===focusPlan?'':btn('Set active','activatePlan()'))+'<div class="row between">'+button('Manage programme','planTools()')+button('Training days','daysEditor()')+'</div>'+groups+'</div>'
}
function visit(id){const w=data.workouts[id];if(w&&w.status!=='started')sessionDetail(id);else previewSession(id)}
function daysEditor(){
 openModal('Training days',field('Start remaining plan on','from',today(),'date')+'<div class="days">'+['S','M','T','W','T','F','S'].map((d,i)=>'<label><input type="checkbox" value="'+i+'" '+(plans[focusPlan].days.includes(i)?'checked':'')+'><span>'+d+'</span></label>').join('')+'</div>'+button('Schedule remaining programme','applyDays()','btn block section'))
}
function applyDays(){
 const days=[...modalRoot.querySelectorAll('input:checked')].map(i=>+i.value);let date=$('#from').value;
 if(!days.length||!date)return showToast('Choose a date and training days.');
 plans[focusPlan].days=days;
 for(const s of sessions(focusPlan).filter(s=>s.week&&!data.workouts[s.id])){while(!days.includes(dayOf(date).getDay()))date=shift(date,1);s.date=date;date=shift(date,1)}
 refreshPlan()
}
let draft;
function builder(id=null,idx=null,copy=false){
 const s=id!==null?schedule[id]:data.saved[idx];
 draft={id,idx:copy?null:idx,name:s?dayName(s):'',date:id!==null?s.date||'':today(),items:s?clone(s.items||planned(s)):[],repeat:1,reuse:!s};
 drawBuilder()
}
function capture(){draft.name=$('#wname').value.trim();draft.date=$('#wdate')?.value||'';draft.repeat=+$('#repeat')?.value||1;draft.reuse=!!$('#reuse')?.checked}
function drawBuilder(){
 const d=draft;if(d.live!==undefined){closeModal();return}
 openModal(d.idx!==null?'Edit saved workout':d.id===null?'New workout':'Edit workout',field('Workout name','wname',d.name,'text','maxlength="55"')+(d.idx===null?field('Date','wdate',d.date,'date'):'')+
 d.items.map((it,i)=>'<div class="row between">'+button('<div class="grow"><strong>'+esc(label(it))+'</strong><p class="small">'+it.sets+' × '+valText(it,it.target)+' · RPE '+it.rpe+'</p></div>','moveEditor('+i+')','listrow')+(i?button('↑','capture();reorder(draft.items,'+i+');drawBuilder()'):'')+button('Remove','capture();draft.items.splice('+i+',1);drawBuilder()')+'</div>').join('')+
 button('+ Add exercise','moveEditor(-1)')+(d.id===null&&d.idx===null?select('Repeat weekly','repeat',Array.from({length:12},(_,i)=>[i+1,i?i+1+' workouts':'Once']),d.repeat)+'<label class="row"><input type="checkbox" id="reuse" '+(d.reuse?'checked':'')+'>Save as reusable workout</label>':'')+button('Save changes','commitDraft()','btn block section')+(d.id!==null?button('Remove workout','removeSession()','text-btn danger-link'):''),d.mode==='design'?()=>design():closeModal); builderExtras();
}
function removeSession(){if(confirm('Remove this planned workout?')){schedule[draft.id].deleted=true;refreshPlan()}}
function commitDraft(){
 capture();const d=draft;if(!d.name||!d.items.length||(!d.mode&&!d.date&&d.id===null&&d.idx===null))return showToast('Add a name, an exercise and a date.');
 const t={name:d.name,items:clone(d.items)};if(d.mode==='design'){setup.days[d.slot]=t;return design()}if(d.mode==='template'){data.saved.push(t);return refreshPlan()}if(d.mode==='quick'||d.mode==='manual'){if(d.mode==='manual'&&!d.date)return showToast('Choose a date.');if(d.mode==='quick'&&d.reuse)data.saved.push(clone(t));return launch({...t,date:d.date||today()},d.mode==='manual')}if(d.mode==='week'){schedule.push({...t,date:d.date,id:schedule.length,pid:focusPlan,week:d.week,day:sessions(focusPlan).filter(s=>s.week===d.week).length,letter:''});return refreshPlan()}
 if(d.idx!==null)data.saved[d.idx]=t;
 else if(d.id!==null)Object.assign(schedule[d.id],t,{date:d.date});
 else{if(d.reuse)data.saved.push(clone(t));for(let i=0;i<d.repeat;i++)schedule.push({...clone(t),items:t.items.map(it=>({...clone(it),auto:it.auto||i>0})),date:shift(d.date,i*7),id:schedule.length,pid:null,week:0,letter:'C'+(schedule.length-17)})}
 refreshPlan()
}
function moveEditor(i,it){
 if(modalRoot.querySelector('#wname'))capture();it=it||draft.items[i]||seed('squat',0,schedule[draft.id]?.rpe||7);
 const v=ex[it.move].variants[it.variant];
 openModal('Exercise',select('Movement','mv',Object.entries(ex).flatMap(([m,d])=>d.variants.map((v,k)=>[m+':'+k,v.name])),it.move+':'+it.variant)+
 '<div class="inline-btns">'+field('Sets','nsets',it.sets,'number','min="1" max="20"')+field(unit(it),'reps',it.target,'number','min="1" max="'+maxTarget(it)+'"')+'</div>'+
 select('Target RPE','effort',optionsFor(it.rpe).map(x=>[x,x]),it.rpe)+field('Rest (seconds)','rest',it.rest??data.restSeconds,'number','min="0" max="900"')+
 (v.gear!=='none'?field(v.gear==='db'?'Starting weight (e.g. 5 kg each)':'Band resistance','load',it.level,'text','maxlength="120"'):'')+(v.gear==='db'?field('Weight increment','step',it.step||0.5,'number','step="any" min="0.001"'):'')+
 ((draft.id!=null?schedule[draft.id].pid:draft.live!=null?schedule[draft.live].pid:draft.mode==='week'?focusPlan:null)===0?'':field(timeUnit(it)?'Maximum seconds':'Maximum reps','cap',maxTarget(it),'number','min="1" max="120"'))+select('Progression','ramp',[['auto','Adapt to performance'],['fixed','Fixed targets']],it.fixed?'fixed':'auto')+button('Save exercise','void 0','btn block save-move')+button('Cancel','drawBuilder()'),drawBuilder);
 if($('#cap'))$('#cap').oninput=()=>$('#reps').max=$('#cap').value;$('#mv').onchange=e=>{const [m,k]=e.target.value.split(':');moveEditor(i,seed(m,+k,it.rpe))};
 $('.save-move').onclick=()=>{if([...modalRoot.querySelectorAll('input[type=number]')].some(e=>!e.value||!e.checkValidity()))return showToast('Check the number fields.');
 const entry={...it,cap:+$('#cap')?.value||maxTarget(it),auto:$('#ramp').value==='auto',fixed:$('#ramp').value==='fixed',ramp:true,logs:[],sets:+$('#nsets').value,target:+$('#reps').value,rpe:+$('#effort').value,rest:+$('#rest').value,level:$('#load')?.value.trim()|| (v.gear==='none'?'Bodyweight':''),step:+$('#step')?.value||0.5};if(v.gear==='db'&&/^\d+(?:[.,]\d+)?$/.test(entry.level))entry.level+=' kg';if(draft.live!==undefined){const id=draft.live,w=W[id];if(w.status!=='started')entry.logs=Array.from({length:entry.sets},()=>({skipped:true,...stamp(w)}));w.items.push(entry);return updateItems(id)}
 if(i<0)draft.items.push(entry);else draft.items[i]=entry;drawBuilder()}
}
function newMove(){
 openModal('New exercise',field('Name','ename','','text','maxlength="55"')+select('Equipment','gear',[['none','Bodyweight'],['db','Weights'],['band','Resistance band']],'none')+select('Measure','measure',[['reps','Reps'],['seconds','Seconds'],['reps per side','Reps per side']],'reps')+select('Muscle group','group',['Upper body','Legs','Core'].map(x=>[x,x]),'Upper body')+'<label class="field">Instructions (optional)<textarea id="cues" maxlength="800" rows="4"></textarea></label>'+button('Save exercise','saveMove()','btn block'))
}
function saveMove(){const name=$('#ename').value.trim(),group=$('#group').value;if(!name)return showToast('Enter a name.');const key='custom'+Date.now();data.custom[key]=ex[key]={name,group,muscles:group,unit:$('#measure').value,base:8,sets:3,libraryOnly:true,variants:[{name,equipment:$('#gear').value==='db'?'Weights':undefined,gear:$('#gear').value,cues:$('#cues').value.split('\n').filter(Boolean)}]};if(save()){librarySearch='';libraryGear=libraryGroup='all';closeModal();renderGuide()}}
let month=dayOf(today()),chosen=today();month.setDate(1);
function visibleDates(){return active().filter(s=>W[s.id]||s.pid===null||s.pid===data.active)}
function calendar(){
 const first=iso(month),days=new Date(month.getFullYear(),month.getMonth()+1,0).getDate();
 let html='<section class="card section"><div class="row between">'+button('‹','turnMonth(-1)')+'<h3>'+month.toLocaleDateString('en-AU',{month:'long',year:'numeric'})+'</h3>'+button('›','turnMonth(1)')+'</div><div class="cal">'+[...'MTWTFSS'].map(x=>'<small>'+x+'</small>').join('')+'<i></i>'.repeat((month.getDay()+6)%7);
 for(let i=0;i<days;i++){let date=shift(first,i),ss=visibleDates().filter(s=>dateOf(s)===date),state=ss.some(s=>data.workouts[s.id]?.status==='complete')?'finished':ss.some(s=>data.workouts[s.id])?'partial':ss.length?'scheduled':'';
 html+='<button class="'+state+(chosen===date?' picked':'')+'" data-date="'+date+'">'+(i+1)+'</button>'}
 return html+'</div><div class="legend"><span>● Complete</span><span>◐ Partial / active</span><span>○ Planned</span></div>'+visibleDates().filter(s=>dateOf(s)===chosen).map(s=>button(titleFor(s)+' ›','visit('+s.id+')','listrow')).join('')+'</section>'
}
function turnMonth(n){month.setMonth(month.getMonth()+n);chosen=iso(month);renderProgress()}
function bindCalendar(){app.querySelectorAll('[data-date]').forEach(el=>el.onclick=()=>{chosen=el.dataset.date;renderProgress()})}

if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{}))}
if(navigator.storage?.persist)navigator.storage.persist().catch(()=>{});

let focusPlan=null,onlyStars=false;
const W=data.workouts,plans=data.programmes??=[{name:'6-week full body',weeks:6,days:data.days}],sessions=p=>active().filter(s=>s.pid===p),done=s=>W[s.id]&&W[s.id].status!=='started',card=(body)=>'<section class="card section">'+body+'</section>',btn=(n,a)=>button(n,a,'btn block section'),line=(n,d,a)=>button('<div class="grow"><strong>'+n+'</strong><p class="small">'+d+'</p></div><span class="chev">›</span>',a,'listrow');
data.active??=0;data.weights??={};data.stars??=[];
for(const s of schedule)if(s.pid===undefined)s.pid=s.week?0:null;
const profile=s=>plans[s.pid],stampDate=s=>dateOf(s)||today(),latestWeight=d=>data.weights[Object.keys(data.weights).sort().filter(x=>x<=d).at(-1)]||'';
function panel(p){
 const list=sessions(p),n=list.filter(done).length,x=plans[p];
 return `<section class="hero"><p class="eyebrow">Active programme</p><h1>${esc(x.name)}</h1><p class="sub">${x.weeks} weeks · ${n} of ${list.length} workouts completed</p><div class="bar"><i style="width:${100*n/(list.length||1)}%"></i></div>${btn('View programme','viewPlan('+p+')')}</section>`
}
function viewPlan(p){focusPlan=p;go('plan')}
function renderPlan(){
 if(focusPlan!==null)return weekly();
 const rows=arch=>plans.map((p,i)=>i===data.active||p.deleted||!!p.archive!==arch?'':line(esc(p.name),p.weeks+' weeks · '+sessions(i).length+' workouts','viewPlan('+i+')')).join('');
 app.innerHTML='<div class="page">'+head('Programmes')+(plans[data.active]?panel(data.active):'')+btn('+ Create programme','planForm()')+(rows(false)?card('<h2>My programmes</h2>'+rows(false)):'')+card('<div class="row between"><h2>Saved workouts</h2>'+button('+ New','compose("template")'.replaceAll('"',"'"))+'</div>'+templateList()+scheduled161())+(rows(true)?card('<details><summary>Archived</summary>'+rows(true)+'</details>'):'')+'</div>'
}
function templateList(){return data.saved.map((t,i)=>line(esc(t.name),t.items.length+' exercises','templateMenu('+i+')')).join('')||'<p class="small">No saved workouts yet.</p>'}
function scheduled161(){
 const list=sessions(null).filter(s=>!done(s)).sort((a,b)=>dateOf(a).localeCompare(dateOf(b)))
 return list.length?'<h3 class="section">Upcoming</h3>'+list.map(s=>line(titleFor(s),W[s.id]?'In progress':shortDate(s),'visit('+s.id+')')).join(''):''
}
function scheduleQuick(){capture();focusPlan=null;draft.mode=null;draft.date=today();drawBuilder()}

function templateMenu(i){openModal(data.saved[i].name,btn('Start workout','launch(data.saved['+i+'])')+btn('Schedule','builder(null,'+i+',true)')+button('Edit','builder(null,'+i+')')+button('Duplicate','copyTemplate('+i+')')+button('Delete','deleteTemplate('+i+')'))}
function copyTemplate(i){let t=clone(data.saved[i]);t.name+=' copy';data.saved.push(t);refreshPlan()}
function deleteTemplate(i){if(confirm('Delete template?')){data.saved.splice(i,1);refreshPlan()}}
function planForm(i=-1,restart=false){if(i===-1)return createForm();
 const src=plans[i],fresh=!src||restart;
 openModal(fresh?'Create programme':'Edit programme',field('Name','pn',(src?.name||'')+(restart?' · new cycle':''),'text','maxlength="70"')+field('Weeks','weeks',src?.weeks||6,'number','min="1" max="52"')+(fresh?field('Start date','pd',today(),'date'):'')+btn('Save programme','savePlan('+i+','+restart+')'));

}
function savePlan(i,restart){
 const weeks=+$('#weeks').value,name=$('#pn').value.trim(),src=plans[i],date=$('#pd')?.value;
 if(!name||!Number.isInteger(weeks)||weeks<1||weeks>52||($('#pd')&&!date))return showToast('Check the programme details.');
 if(src&&!restart){
 if(sessions(i).some(s=>s.week>weeks))return showToast('Remove later planned workouts first.');
 Object.assign(src,{name,weeks});return refreshPlan()
 }
const p=plans.length;plans.push({...clone(src),name,weeks,archive:false,deleted:false,source15:null,exportId15:null,exportRev15:0});
 if(src){
 for(const s of sessions(i).filter(s=>s.week<=weeks)){
 const t=clone(s);schedule.push({...t,id:schedule.length,pid:p,date:shift(date,7*(s.week-1)+Math.floor(7*s.day/Math.max(1,src.days.length)))})
 }
}

 focusPlan=p;refreshPlan()
}
function planTools(){
 const i=focusPlan,p=plans[i];
 openModal(p.name,(data.active!==i?btn('Set active','activatePlan()'):'')+btn('Programme report','stats15(String(focusPlan))')+btn('Move remaining days','moveDays16()')+btn('Weekly effort','tunePlan()')+btn('Edit programme','planForm(focusPlan)')+btn('Duplicate / start new cycle','planForm(focusPlan,true)')+button(p.archive?'Restore':'Archive','archivePlan(false)')+button('Delete','archivePlan(true)'))
}
function activatePlan(){data.active=focusPlan;plans[focusPlan].archive=false;refreshPlan()}
function archivePlan(del){
 const p=plans[focusPlan];if(del&&!confirm('Delete this programme and its unused workouts? Recorded workouts will remain in history.'))return;
 if(del){p.deleted=true;sessions(focusPlan).forEach(s=>{if(!W[s.id])s.deleted=true})}else p.archive=!p.archive;
 if(data.active===focusPlan)data.active=plans.findIndex(x=>!x.deleted&&!x.archive);
 focusPlan=null;refreshPlan()
}
function addWeek(n){compose('week');draft.week=n;draft.date='';drawBuilder()}
function compose(mode){builder();draft.mode=mode;draft.reuse=false;draft.name=mode==='quick'?'Quick workout':mode==='manual'?'Manual workout':'';drawBuilder()}
function launch(t,manual=false){
 const id=schedule.length; schedule.push({...clone(t),id,pid:null,week:0,letter:'',date:t.date||today()});
 if(manual)W[id]={weight:latestWeight(t.date),manual:true,date:t.date,startedAt:new Date().toISOString(),status:'started',items:clone(t.items)};
 closeModal();start(id)
}
function useTemplate(i){capture();const t=data.saved[i];draft.name=t.name;draft.items=clone(t.items);if(schedule[draft.id]?.pid===0||draft.mode==='week'&&focusPlan===0)draft.items.forEach(it=>{it.cap=timeUnit(it)?45:15;it.target=Math.min(it.target,it.cap)});if(schedule[draft.id]?.rpe)draft.items.forEach(it=>it.rpe=schedule[draft.id].rpe);drawBuilder()}
function reorder(items,i){items.splice(i-1,0,...items.splice(i,1))}
function builderExtras(){
 const d=draft;
 if(d.mode){$('#repeat').closest('label').remove();if(d.mode!=='quick')$('#reuse').closest('label').remove();if(['quick','template','design'].includes(d.mode))$('#wdate').closest('label').remove();$('.modalhead h2').textContent=({design:'Day '+(d.slot+1),quick:'Quick workout',manual:'Log past workout',template:'New saved workout',week:'Add workout'})[d.mode];$('.modal .btn.block').textContent=['manual','quick'].includes(d.mode)?(d.mode==='quick'?'Start workout':'Continue'):'Save';if(d.mode==='quick')$('.modal .btn.block').insertAdjacentHTML('afterend',button('Schedule for later','scheduleQuick()'))}
 if(d.mode!=='design'&&data.saved.length&&d.idx===null){$('#wname').closest('label').insertAdjacentHTML('afterend',select('Load saved workout','templatePick',[['','Choose workout'],...data.saved.map((t,i)=>[i,t.name])],''));$('#templatePick').onchange=e=>{if(e.target.value!=='')useTemplate(+e.target.value)}}
}

function renderToday(){
 const id=nextId(),s=schedule[id],w=W[id],first=shift(today(),-((new Date().getDay()+6)%7)),history=completedHistory(),week=history.filter(x=>dateOf(x)>=first&&dateOf(x)<=shift(first,6)),recent=history.slice(0,3),prs=records();
 const days=[...'MTWTFSS'].map((d,i)=>{const date=shift(first,i),hit=week.some(x=>dateOf(x)===date),plan=pending().some(x=>(x.pid===data.active||x.pid===null)&&dateOf(x)===date);return `<button onclick="jump('${date}')" class="${hit?'hit':plan?'due':''} ${date===today()?'now':''}">${d}<b>${hit?'✓':dayOf(date).getDate()}</b></button>`}).join('');
 app.innerHTML='<div class="page">'+head('Workout')+errorBanner()+ (window.hasAccount161()?'<button class="text-btn small" id="syncStatus" onclick="accountPanel()"></button>':'')+(s?`<section class="hero"><p class="eyebrow">${esc(profile(s)?.name||'My workout')} ${s.week?' · Week '+s.week:''}</p><h1>${titleFor(s)}</h1><p class="sub">${w?loggedSets(w)+' of '+totalSets(w)+' sets':(s.date?shortDate(s)+' · ':'')+((s.items||s.moves).length? (s.items||s.moves).length+' exercises':'Choose exercises')}</p>${btn(w?'Resume workout':s.items?.length===0?'Set up workout':'Start workout','start('+id+')')}</section>`:card(line('Choose a programme','View programmes','viewPlan(null)')))+
 '<div class="duo">'+button('+ Quick workout',"compose('quick')",'btn secondary')+button('Saved workouts',"openModal('Saved workouts',templateList()+btn('Create saved workout',\x60compose('template')\x60))",'btn secondary')+'</div>'+button('Log past workout',"compose('manual')")+
 card('<div class="row between"><h2>This week</h2>'+button('Review ›','review16()')+button('Calendar ›',"go('progress')")+'</div><div class="strip">'+days+'</div><div class="totals"><b>'+week.length+(week.length===1?' workout':' workouts')+'</b><b>'+week.reduce((v,x)=>v+actualSets(W[x.id]),0)+(week.reduce((v,x)=>v+actualSets(W[x.id]),0)===1?' set':' sets')+'</b><b>'+Math.round(week.reduce((v,x)=>v+(W[x.id].elapsedMs||0),0)/60000)+' min</b></div>')+
 (recent.length?card('<h2>Recent workouts</h2>'+recent.map(x=>line(titleFor(x),shortDate(x)+' · '+actualSets(W[x.id])+' sets','sessionDetail('+x.id+')')).join('')):'')+
 (prs.length?card('<h2>Recent records</h2>'+prs.slice(-3).reverse().map(r=>line(esc(r.name),esc(r.text)+' · '+shortDate(schedule[r.id]),"openRecord('"+r.key+"')")).join('')):'')+'</div>'
}
function jump(date){chosen=date;month=dayOf(date);month.setDate(1);go('progress')}

function recordPanel(){
 const best=group15(rows15(),r=>r.key).reverse().map(([key,rs])=>{
 const k=rs.some(r=>r.kg!=null)?'kg':rs[0].hold?'hold':'best'
 const peak=metricOf(rs,k),r=rs.find(x=>x[k]===peak)
 return line(esc(label(r.it)),round2(peak)+' '+(k==='kg'?'kg':unit(r.it))+' · '+r.date,"chart15('"+key+"','"+k+"')")
 })
 return best.length?card('<h2>Personal bests</h2>'+best.slice(0,4).join('')+(best.length>4?'<details><summary>Show all exercises</summary>'+best.slice(4).join('')+'</details>':'')):''
}

function records(){
 const best=new Map(),out=[];
 for(const s of active().filter(s=>W[s.id]).sort((a,b)=>stampDate(a).localeCompare(stampDate(b))||a.id-b.id)){
 
 for(const it of W[s.id].items){
 const name=label(it),key=it.move+':'+it.variant;
 const valid=it.logs.filter(l=>!l.skipped)
 if(valid.length&&W[s.id].status!=='started'&&new Set(valid.map(l=>l.level)).size===1){
 const sum=total(valid.map(l=>l.count))
 check(key+' total '+valid[0].level,sum,'Exercise total · '+sum+' '+unit(it)+' · '+valid[0].level)
 }
 function check(k,n,text){const old=best.get(k);if(old!==undefined&&n>old)out.push({id:s.id,name,text:text+' · previous '+round2(k.includes(' est ')?old/100:old)+' (+'+round2((n-old)/(k.includes(' est ')?100:1))+')',key});best.set(k,Math.max(n,old||0))}
 for(const l of it.logs.filter(l=>!l.skipped)){
 const p=parsedLoad(l.level),r=measure(it,l,W[s.id]),ek=key+' effort '+l.count+' '+l.level
 const prior=best.get(ek)
 if(prior&&l.rpe<prior)out.push({id:s.id,name,key,text:l.count+' '+unit(it)+' · '+l.level+' · RPE '+prior+' → '+l.rpe})
 best.set(ek,Math.min(prior||11,l.rpe))
 if(r.ratio)check(key+' ratio',r.ratio,'Relative strength · '+round2(r.ratio)+'×')
 check(key+' reps '+l.level,l.count,valText(it,l.count)+(l.level==='Bodyweight'?'':' · '+l.level));
 if(!p||timeUnit(it)||ex[it.move].variants[it.variant].gear!=='db')continue;
 check(key+' load '+p.basis,p.n,'Heaviest · '+l.level);
 const f=fraction(l.count,l.rpe);
 if(f&&l.count<=12)check(key+' est '+p.basis,Math.round(p.n/f*100),'Estimated max · '+(p.n/f).toFixed(1)+' '+p.basis);
 
 }
 const volume=total(it.logs.filter(l=>!l.skipped).map(l=>measure(it,l,W[s.id]).vol||0));if(volume)check(key+' volume',volume,'Est. volume · '+round2(volume)+' kg');
 
 }
 }
 return out
}
function summary(id){
 const w=W[id],pr=records().filter(r=>r.id===id);let reps=0,holds=0;
 for(const it of w.items)for(const l of it.logs)if(!l.skipped){if(timeUnit(it)){holds+=measure(it,l,w).seconds;continue}reps+=measure(it,l,w).reps}
 return card('<h2>'+(w.status==='started'?'':fmtTime(elapsed(w))+' · ')+w.items.filter(it=>it.logs.some(l=>!l.skipped)).length+(w.items.filter(it=>it.logs.some(l=>!l.skipped)).length===1?' exercise':' exercises')+'</h2><p class="sub">'+actualSets(w)+' / '+totalSets(w)+' sets · '+reps+' reps'+(holds?' · '+holds+' sec':'')+'</p>'+volumeLabel15(w)+goalSummary15(id)+pr.map(r=>'<p class="record">★ '+esc(r.name)+' · '+esc(r.text)+'</p>').join('')+(w.weight?'<p>'+w.weight+' kg bodyweight</p>':''))
}
function manage(id){
 const w=W[id],s=schedule[id];
 openModal('Workout details',field('Name','wn',dayName(s),'text','maxlength="55"')+field('Date','wd',stampDate(s),'date')+field('Duration (minutes)','dur',+(elapsed(w)/60).toFixed(2),'number','min="0" step="any"')+field('Bodyweight (kg)','bw',w.weight||latestWeight(stampDate(s)),'number','min="0.1" step="any"')+field('Notes','memo',w.notes||'','text','maxlength="300"')+btn('Save details','saveInfo('+id+')')+'<h3 class="section">Exercises</h3>'+w.items.map((it,i)=>'<div class="row between"><b class="grow">'+esc(label(it))+'</b>'+(i?button('↑','reorder(W['+id+'].items,'+i+');updateItems('+id+')'):'')+(w.items.length>1?button('Remove','dropItem('+id+','+i+')'):'')+'</div>').join('')+btn('+ Add exercise','appendMove('+id+')'))
 $('#wd').onchange=()=>$('#bw').value=latestWeight($('#wd').value)
}
function updateItems(id){const w=W[id];if(w.status!=='started')w.status=actualSets(w)===totalSets(w)?'complete':'partial';save();closeModal();selectedItem=null;if(current===id)resumeSession();render();if(w.status!=='started')sessionDetail(id)}
function dropItem(id,i){if(confirm('Remove exercise and its sets?')){W[id].items.splice(i,1);updateItems(id)}}
function saveInfo(id){
 if(!$('#wd').value||!$('#wn').value.trim()||$('.modal input:invalid'))return showToast('Check workout fields.');
 const w=W[id];if(current===id)pauseSession();
 Object.assign(w,{weight:+$('#bw').value,date:$('#wd').value,elapsedMs:Math.round(+$('#dur').value*60)*1000,notes:$('#memo').value});
 if(w.weight)data.weights[w.date]=w.weight;schedule[id].name=$('#wn').value.trim();if(current===id)resumeSession();updateItems(id)
}
function appendMove(id){draft={live:id,items:[]};moveEditor(-1)}
function extraSet(id,i){
 const w=W[id],it=w.items[i];if(it.sets>=20)return showToast('Maximum 20 sets.');
 if(w.status==='started'){it.sets++;resumeSession();save();showExercise(i)}else editLog(id,i,it.sets,()=>{render();sessionDetail(id)})
}
function repeatWorkout(id,saveOnly){
 const t={name:dayName(schedule[id]),items:W[id].items.map(it=>({...clone(it),logs:[],hint:'',note:''}))};
 if(saveOnly){data.saved.push(t);save();showToast('Workout saved')}else launch(t)
}
function historyFilters(){return '<details class="history-filter"><summary>Filters</summary>'+select('Programme','hp',[['','All'],['null','Outside programme'],...plans.map((p,i)=>[i,p.name])],'')+field('Date','hd','','date')+select('Exercise','he',[['','All'],...Object.entries(ex).flatMap(([m,x])=>x.variants.map((v,i)=>[m+':'+i,v.name]))],'')+button('Clear','renderProgress()')+'</details>'}
function filterHistory(){for(const b of app.querySelectorAll('[data-history]')){const s=schedule[b.dataset.history];b.style.display=(!$('#hp').value||$('#hp').value===String(s.pid))&&(!$('#hd').value||dateOf(s)===$('#hd').value)&&(!$('#he').value||W[s.id].items.some(it=>it.move+':'+it.variant===$('#he').value))?'':'none'}}
function weightCard(){
 const keys=Object.keys(data.weights).sort(),last=keys.at(-1);
 return card('<div class="row between"><h2>Bodyweight</h2>'+button('+ Log weight','weigh()')+'</div>'+(last?'<h1>'+data.weights[last]+' kg</h1><p class="small">'+last+'</p>':'')+(data.goal?'<p>Goal · '+data.goal+' kg'+(last?' · '+round2(Math.abs(data.goal-data.weights[last]))+' kg away':'')+'</p>':'')+(keys.length>1?'<canvas class="chart" id="weightchart"></canvas>':'')+(last?'<details><summary>History</summary>'+keys.reverse().map(d=>line(d,data.weights[d]+' kg',"weigh('"+d+"')")).join('')+'</details>':''))
}
function weigh(date=today()){
 openModal('Bodyweight',field('Date','bwdate',date,'date')+field('Weight (kg)','mass',data.weights[date]||'','number','step="any" min="0.1"')+field('Optional goal (kg)','goal',data.goal||'','number','step="any" min="0.1"')+btn('Save','saveWeight()')+button('Remove entry','saveWeight(true)'));
 $('#bwdate').onchange=e=>$('#mass').value=data.weights[e.target.value]||''
}
function saveWeight(remove=false){
 const d=$('#bwdate').value;if(!d||$('.modal input:invalid'))return showToast('Check date and weight.');
 if(remove)delete data.weights[d];else{if(+$('#mass').value)data.weights[d]=+$('#mass').value;data.goal=+$('#goal').value}
 save();closeModal();renderProgress()
}
function weightGraph(){
 const c=$('#weightchart');if(!c)return;const dates=Object.keys(data.weights).sort(),a=dates.map(d=>data.weights[d]),min=Math.min(...a),max=Math.max(...a),ctx=c.getContext('2d');c.width=660;c.height=260;ctx.strokeStyle='#236650';ctx.lineWidth=4;ctx.fillStyle='#236650';ctx.font='22px Arial';
 dates.forEach((d,i)=>{const x=70+510*(dayOf(d)-dayOf(dates[0]))/(dayOf(dates.at(-1))-dayOf(dates[0])),y=190-145*(a[i]-min)/(max-min||1);ctx.lineTo(x,y);ctx.fillRect(x-4,y-4,8,8);if(!i||i===dates.length-1){ctx.fillText(a[i],x-20,y-14);ctx.fillText(d,x-58,240)}});ctx.stroke()
}

function report(m,i){
 const key=m+':'+i,history=completedHistory().flatMap(s=>W[s.id].items.filter(it=>it.move===m&&it.variant===i).map(it=>line(shortDate(s)+' · '+titleFor(s),it.logs.map(l=>l.skipped?'Skipped':l.count+' '+unit(it)+' · '+esc(l.level)+' · RPE '+l.rpe).join('<br>')+(it.note?'<br>'+esc(it.note):''),'sessionDetail('+s.id+')')));
 return button('View report',"chart15('"+key+"')")+button(data.stars.includes(key)?'★ Favourite':'☆ Favourite',"star('"+m+"',"+i+")")+records().filter(r=>r.key===key).slice(-4).map(r=>'<p class="record">'+esc(r.text)+' · '+shortDate(schedule[r.id])+'</p>').join('')+(history.length?'<h3 class="section">Training history</h3>'+history.join(''):'')
}
function star(m,i){let k=m+':'+i;data.stars=data.stars.includes(k)?data.stars.filter(x=>x!==k):data.stars.concat(k);save();paintLibrary();guideModal(m,i)}
function rpeText(n){return ['','Minimal effort','Very easy','Easy','Fairly easy','Moderate','Moderately challenging','Challenging','Very difficult','Extremely difficult','Maximum effort'][Math.round(n)]}
function rpeModal(){openModal('What is RPE?','<p>Rate of Perceived Exertion measures how difficult a set felt. Rate each set from 1 to 10 so the app can suggest a load or rep target for the next workout.</p>'+ratings.map(n=>'<p class="row"><b>'+n+'</b> '+rpeText(n)+'</p>').join(''))}
function optionsFor(n){return ratings.includes(n)?ratings:[...ratings,n].sort((a,b)=>a-b)}
function editNote(id,i){openModal('Exercise notes',field('Notes','note',W[id].items[i].note||'','text','maxlength="300"')+btn('Save',"W["+id+"].items["+i+"].note=document.getElementById('note').value;save();closeModal();render();if(W["+id+"].status!=='started')sessionDetail("+id+")"))}
function addLibrary(){
 for(const [key,name,equipment,muscles,group,cues] of [
 ['bench','Bench press','Barbell','Chest and triceps','Upper body',['Set the rack safeties and plant both feet.','Lower the bar towards your chest, keeping wrists above elbows.','Press back up smoothly.']],
 ['backSquat','Back squat','Barbell','Quads and glutes','Legs',['Set the safeties and rest the bar across your upper back.','Brace and bend at the hips and knees.','Keep your feet planted as you stand.']],
 ['deadlift','Deadlift','Barbell','Glutes, hamstrings and back','Legs',['Stand with the bar over midfoot.','Hinge, grip the bar and brace.','Stand tall with the bar close to your legs. Reverse to lower.']],
 ['barRow','Bent-over row','Barbell','Back and biceps','Upper body',['Hinge and brace your trunk.','Pull the bar towards your lower ribs.','Lower under control.']],
 ['pulldown','Lat pulldown','Cable','Back and biceps','Upper body',['Secure the thigh pad.','Draw elbows down towards your sides.','Return slowly.']],
 ['pushdown','Triceps pushdown','Cable','Triceps','Upper body',['Face the high pulley with elbows at your sides.','Straighten your arms.','Bend the elbows slowly.']],
 ['legpress','Leg press','Machine','Quads and glutes','Legs',['Keep hips and back against the pad.','Lower the platform within a comfortable range.','Press through both feet.']],
 ['chestpress','Chest press','Machine','Chest and triceps','Upper body',['Set the handles at chest level.','Press forwards with wrists straight.','Return smoothly.']],
 ['raise','Lateral raise','Dumbbells','Shoulders','Upper body',['Stand with weights at your sides.','Raise both arms to shoulder height with soft elbows.','Lower slowly.']],
 ['pullapart','Band pull-apart','Resistance band','Upper back','Upper body',['Hold the band at chest height.','Spread your hands while keeping shoulders down.','Return slowly.']],
 ['split','Split squat','Bodyweight','Quads and glutes','Legs',['Take a staggered stance.','Bend both knees to lower straight down.','Stand and repeat on each side.']]
 ])ex[key]={name,group,muscles,unit:key==='split'?'reps per side':'reps',base:8,sets:3,libraryOnly:true,variants:[{name,equipment,cues,gear:equipment==='Resistance band'?'band':equipment==='Bodyweight'?'none':'db'}]}
}
function dayName(s){return (!s.name||/^Session [A-G]$/.test(s.name))?(s.week?'Day '+(s.day+1):'Workout'):s.name}
function openRecord(key){chart15(key)}

function durationBox(w){
 const n=Math.floor(elapsed(w));
 return '<div class="duration">'+field('Minutes','minutes',Math.floor(n/60),'number','min="0" required inputmode="numeric"')+field('Seconds','seconds',n%60,'number','min="0" max="59" required inputmode="numeric"')+'</div>'
}
function commitDuration(w){
 const a=$('#minutes'),b=$('#seconds');
 if(!a.checkValidity()||!b.checkValidity()){showToast('Enter whole minutes and 0 to 59 seconds.');return false}
 w.elapsedMs=(+a.value*60+Number(b.value))*1000;return save()
}
function progression(week,total){return 6+Math.min(2,Math.floor(3*(week-1)/total))}
function weeklyEffort(s){const p=profile(s);return p?.targets?.[s.week-1]??s.rpe??progression(s.week,p?.weeks||6)}
function tunePlan(){
 const p=plans[focusPlan];
 openModal('Weekly effort',select('Adjust for recent performance','adapt',[[1,'Automatic'],[0,'Use planned RPE']],p.adapt===false?0:1)+'<div class="weeks">'+Array.from({length:p.weeks},(_,j)=>select('Week '+(j+1),'wk'+j,ratings.map(n=>[n,n]),p.targets?.[j]??sessions(focusPlan).find(s=>s.week===j+1)?.rpe??progression(j+1,p.weeks))).join('')+'</div>'+btn('Save targets','setTargets()')+button('Reset to automatic','setTargets(true)'))
}
function setTargets(reset=false){
 const p=plans[focusPlan];p.adapt=reset||+$('#adapt').value===1;
 p.targets=Array.from({length:p.weeks},(_,j)=>reset?progression(j+1,p.weeks):+$('#wk'+j).value);
 for(const s of sessions(focusPlan))if(!W[s.id]){
 const old=s.rpe??progression(s.week,p.weeks);s.rpe=p.targets[s.week-1];
 for(const it of s.items||[])if(!it.fixed&&it.rpe===old)it.rpe=s.rpe
 }
 refreshPlan()
}
let setup;
function createForm(reset=true){
 if(reset)setup={name:'',weeks:6,start:today(),freq:3,days:[]};
 openModal('Create programme',field('Name','pn',setup.name,'text','maxlength="70"')+field('Weeks','weeks',setup.weeks,'number','min="1" max="52"')+field('Start date','pd',setup.start,'date')+'<h3>Workouts per week</h3><div class="freq">'+Array.from({length:7},(_,i)=>button(i+1,'setFrequency('+(i+1)+')','freqBtn')).join('')+'</div>'+btn('Design workouts','design(true)'));
 setFrequency(setup.freq)
}
function setFrequency(n){setup.freq=n;modalRoot.querySelectorAll('.freqBtn').forEach((b,i)=>b.setAttribute('aria-pressed',i+1===n))}
function design(read=false){
 if(read){
 Object.assign(setup,{name:$('#pn').value.trim(),weeks:+$('#weeks').value,start:$('#pd').value});
 if(!setup.name||!setup.start||!Number.isInteger(setup.weeks)||setup.weeks<1||setup.weeks>52)return showToast('Check the name, weeks and start date.')
 }
 openModal('Weekly workouts',button('‹ Programme details','createForm(false)')+Array.from({length:setup.freq},(_,i)=>{
 const t=setup.days[i];
 return card('<h3>Day '+(i+1)+(t&&t.name!=='Day '+(i+1)?' · '+esc(t.name):'')+'</h3>'+(t?'<p class="small">'+t.items.map(it=>esc(label(it))).join(' · ')+'</p>':'')+button(t?'Edit workout':'+ Add exercises','designDay('+i+')')+(data.saved.length?button('Use saved workout','pickDay('+i+',true)'):'')+(setup.days.slice(0,setup.freq).some((x,j)=>x&&j!==i)?button('Copy day','pickDay('+i+')'):''))
 }).join('')+btn('Save programme','saveDesign()'))
}
function pickDay(i,saved=false){
 const opts=saved?data.saved:setup.days.slice(0,setup.freq);
 openModal(saved?'Saved workouts':'Copy day',opts.map((t,j)=>!t||(!saved&&i===j)?'':line(esc(t.name),t.items.length+' exercises','designDay('+i+','+j+','+saved+')')).join(''),()=>design())
}
function designDay(i,j=i,saved=false){
 const t=clone((saved?data.saved:setup.days)[j]||{items:[]});
 draft={id:null,idx:null,mode:'design',slot:i,name:(!saved&&j!==i?'':t.name)||'Day '+(i+1),items:t.items,repeat:1};drawBuilder()
}
function saveDesign(){
 const {name,weeks,start,freq,days}=setup;
 if(!Array.from({length:freq},(_,i)=>days[i]?.items.length).every(Boolean))return showToast('Add exercises to each day.');
 const pid=plans.length;plans.push({name,weeks,days:Array.from({length:freq},(_,d)=>(dayOf(start).getDay()+Math.floor(7*d/freq))%7)});
 for(let week=1;week<=weeks;week++)for(let day=0;day<freq;day++){
 const t=days[day],rpe=progression(week,weeks);
 schedule.push({id:schedule.length,pid,week,day,letter:'ABCDEFG'[day],date:shift(start,(week-1)*7+Math.floor(7*day/freq)),rpe,name:t.name,items:t.items.map(it=>({...clone(it),auto:!it.fixed,rpe:it.fixed?it.rpe:rpe}))})
 }
 focusPlan=pid;refreshPlan()
}
function installPlans(){
 if(readBlocked||data.schema===141)return;
 if(plans[0]?.name==='6-week full body')plans[0].name='Full Body · Bodyweight';
 const pid=plans.length;
 plans.push({name:'Full Body · Dumbbells & Bands',weeks:6,days:[1,3,5]});
 const days=[[['squat',3],['floorpress'],['row'],['plank']],[['lunge',2],['press'],['dbrow'],['bridge']],[['squat',3],['push'],['row'],['rdl']]];
 for(let week=1;week<=6;week++)days.forEach((list,day)=>{
 const rpe=progression(week,6);
 schedule.push({id:schedule.length,pid,week,day,letter:'ABC'[day],rpe,items:list.map(([m,v=0])=>({...seed(m,v,rpe),auto:true,target:m==='squat'?10:ex[m].base}))})
 });
 data.schema=141;save()
}
function adjustEffort(it,s,all){
 if(!s.week||profile(s)?.adapt===false||it.fixed)return;
 const over=all.filter(l=>l.rpe>(l.targetRpe??it.rpe));
 if(over.length>=2&&over.length>all.length/2){
 const last=Math.round(over.reduce((sum,l)=>sum+(l.targetRpe??it.rpe),0)/over.length);
 it.rpe=Math.min(it.rpe,last)
 }
}

const libraryKeys=()=>Object.entries(ex).flatMap(([m,d])=>d.variants.map((v,i)=>[m+':'+i,v.name])).sort((a,b)=>a[1].localeCompare(b[1]))
const combo=it=>it.move+':'+it.variant,round2=x=>x==null?'–':+x.toFixed(2),total=a=>a.reduce((n,x)=>n+x,0),mean=a=>a.length?total(a)/a.length:null
const metrics={best:'Best reps',reps:'Total reps',kg:'Max load · kg',max:'Estimated 1RM · kg',ratio:'Load / bodyweight',vol:'Combined volume · kg',ext:'External volume · kg',body:'Bodyweight volume · kg',hold:'Best hold · s',seconds:'Total hold · s',sets:'Sets',effort:'Actual RPE',aim:'Target RPE',delta:'RPE above target',gain:'Best set change · %'}
function measure(it,l,w){
 const m=it.move,v=ex[m].variants[it.variant],p=v.gear==='db'&&parsedLoad(l.level),timed=timeUnit(it),n=+l.count,b=+w.weight||0
 const kg=p?p.n*(p.basis.startsWith('lb')?.45359237:1)*(p.basis.endsWith('each')&&['floorpress','press','rdl','curl','raise','lunge'].includes(m)?2:1):null
 const factor=m==='push'?[.529,.664][it.variant]:['squat','lunge','split','chair','calf','backSquat'].includes(m)?1:0
 const reps=n*(/per (leg|side|arm)/.test(unit(it))?2:1),f=n<=12&&fraction(n,l.rpe)
 const body=!timed&&factor&&b?b*factor*reps:null,ext=!timed&&kg?kg*reps:null
 return {best:timed?null:n,reps:timed?null:reps,kg,max:f&&kg&&!timed?kg/f:null,ratio:b&&kg?kg/b:null,ext,body,vol:body||ext?(body||0)+(ext||0):null,hold:timed?n:null,seconds:timed?reps:null,sets:1,effort:+l.rpe,aim:+(l.targetRpe||it.rpe),delta:l.rpe-(l.targetRpe||it.rpe)}
}
function rows15(list=completedHistory().reverse()){
 return list.flatMap(s=>W[s.id].items.flatMap(it=>it.logs.filter(l=>!l.skipped).map(l=>({s,it,l,key:combo(it),date:dateOf(s),...measure(it,l,W[s.id])}))))
}
function metricOf(a,k){
 const ns=a.map(r=>r[k]).filter(Number.isFinite)
 return !ns.length?null:['effort','aim','delta'].includes(k)?mean(ns):['best','hold','kg','max','ratio'].includes(k)?Math.max(...ns):total(ns)
}
function group15(a,fn){let o=new Map;for(let r of a){let k=fn(r);if(!o.has(k))o.set(k,[]);o.get(k).push(r)}return [...o]}
function points15(a,k){
 let base,peak
 return group15(a,r=>r.s.id).flatMap(([id,rs])=>{
 let y=metricOf(rs,k==='gain'?(rs[0].hold?'hold':'best'):k)
 if(y==null)return []
 base??=y;if(k==='gain')y=100*(y/base-1)
 let record=peak!=null&&y>peak&&!['effort','aim','delta'].includes(k);peak=Math.max(peak??y,y)
 return [{id,y,record,date:rs[0].date}]
 })
}
const note15=t=>'<p class="small">'+t+'</p>',empty15=note15('No matching results yet.'),num15=(a,k)=>round2(metricOf(a,k))
let point161;
function plot15(series){
 const all=series.flatMap(s=>s.points),ys=all.map(p=>p.y)
 if(!ys.length)return empty15
 const days=[...new Set(all.map(p=>p.date))].sort(),lo=series.some(s=>s.dashed)?1:(Math.min(...ys)===Math.max(...ys)?0:Math.min(...ys)),hi=series.some(s=>s.dashed)?10:Math.max(...ys),x=p=>days.length===1?180:42+295*(dayOf(p.date)-dayOf(days[0]))/(dayOf(days.at(-1))-dayOf(days[0])),y=p=>hi===lo?80:142-121*(p.y-lo)/(hi-lo)
 let svg='<svg viewBox="0 0 356 174" width="100%" style="font-size:11px;fill:currentColor"><path stroke="currentColor" opacity=".18" d="M42 21H338M42 82H338M42 142H338"/><text x="0" y="24">'+round2(hi)+'</text><text y="145">'+round2(lo)+'</text><text x="'+(days.length===1?180:40)+'" text-anchor="'+(days.length===1?'middle':'start')+'" y="168">'+days[0]+'</text><text x="338" text-anchor="end" y="168">'+(days.length>1?days.at(-1):'')+'</text>',legend=''
 series.forEach(({name,points,colour,dashed},i)=>{
 const c=['#16846b','#bd6e10','#6975cd','#c759a3'][colour??i]
 legend+=note15('<b style="color:'+c+'">'+(dashed?'┄':'●')+'</b> '+esc(name)+' · '+round2(points.at(-1)?.y))
 svg+='<polyline fill="none" stroke="'+c+'" stroke-width="2.5" '+(dashed?'stroke-dasharray="5 4"':'')+' points="'+points.map(p=>x(p)+','+y(p)).join(' ')+'"/>'+points.map(p=>'<g tabindex="0" role="button" aria-label="'+p.date+' '+round2(p.y)+'" onclick="point161('+p.id+')" onkeydown="if(event.key===\'Enter\')this.dispatchEvent(new Event(\'click\'))" transform="translate('+x(p)+' '+y(p)+')"><circle r="12" fill="transparent"/><circle r="'+(dashed?5:3.5)+'" stroke="'+c+'" stroke-width="1.6" fill="'+(dashed?'none':c)+'"/>'+(p.record?'<text y="-7" text-anchor="middle" fill="#cc921b">★</text>':'')+'</g>').join('')
 })
 point161=id=>{const pt=all.find(p=>p.id===id);const box=$('#point161');box.innerHTML='<strong>'+pt.date+'</strong>'+series.map(s=>{const v=s.points.find(p=>p.id===id);return v?note15(esc(s.name)+' · '+round2(v.y)):''}).join('')+button('View workout','sessionDetail('+id+')')}
 return svg+'</svg><div id="point161" aria-live="polite"></div>'+legend
}
function pick15(label,id,opts,val,fn){return select(label,id,opts,val).replace('<select ','<select onchange="'+fn+'" ')}
function chart15(key='',k='',second='',span=0,level=''){
 let a=rows15(),choices=libraryKeys();key||=a.at(-1)?.key||'squat:0'
 const [m,i]=key.split(':'),it={move:m,variant:+i},timed=timeUnit(it)
 const weighted=ex[m].variants[i].gear==='db'
 const available=timed?[['hold','Max hold (s)'],['seconds','Total time (s)']]:[...(weighted?[['kg','Max weight (kg)'],['max','Estimated 1RM (kg)']]:[]),['best','Max reps'],['reps','Total reps'],...(weighted||a.some(r=>r.key===key&&r.vol!=null)?[['vol','Total volume (kg)']]:[])]
 available.push(['effort','Effort (RPE)'])
 if(!k&&weighted&&a.some(r=>r.key===key)&&!a.some(r=>r.key===key&&r.kg!=null))k='best'
 if(!available.some(([z])=>z===k))k=available[0][0]
 let levels=[...new Set(a.filter(r=>r.key===key).map(r=>r.l.level).filter(Boolean))]
 if(!levels.includes(level))level=''
 if(span)a=a.filter(r=>r.date>=shift(today(),1-span))
 let b=a.filter(r=>r.key===key&&(!level||r.l.level===level)),name=label(it)
 const comp=choices.filter(([id])=>id!==key&&a.some(r=>r.key===id&&Number.isFinite(r[k])))
 const ids=[key,...[...new Set((second||'').split(','))].filter(id=>comp.some(([c])=>id===c)).slice(0,2)]
 const series=ids.flatMap((id,n)=>{
 const rs=n?a.filter(r=>r.key===id):b,title=choices.find(c=>c[0]===id)[1]
 return [{name:(k==='effort'?'Actual · ':'')+title,points:points15(rs,k),colour:n},...(k==='effort'?[{name:'Target · '+title,points:points15(rs,'aim'),colour:n,dashed:true}]:[])]
 })
 const compare=ids.slice(1).map(id=>button(esc(choices.find(c=>c[0]===id)[1])+' ×',"readChart15('"+id+"')")).join('')

 openModal('Exercise report',pick15('Exercise','a15',choices,key,'readChart15()')+
 '<div class="pair15">'+pick15('Measure','m15',available,k,'readChart15()')+pick15('Period','d15',[[0,'All time'],[30,'1 month'],[90,'3 months'],[180,'6 months'],[365,'1 year']],span,'readChart15()')+'</div>'+

 '<input type="hidden" id="peers161" value="'+esc(ids.slice(1).join(','))+'">'+compare+(comp.length>ids.length-1&&ids.length<3?pick15('Compare with','c15',[['','Add exercise'],...comp.filter(([id])=>!ids.includes(id))],'','readChart15()'):'')+
 plot15(series)+button('Set goal',"goalForm15(-1,'"+key+"')")+'<details><summary>Technique</summary>'+guideContent(m,+i)+'</details><details><summary>Personal bests</summary>'+recordList15(key)+'</details><h3 class="section">History</h3>'+
 (group15(b,r=>r.s.id).reverse().map(([id,rs])=>line(rs[0].date+' · '+round2(series[0].points.find(p=>p.id===id)?.y),rs.map(r=>esc(r.l.level)+' · '+r.l.count+' '+unit(r.it)+' · RPE '+r.effort+(r.l.advice?'<br>'+esc(r.l.advice):'')).join('<br>'),'sessionDetail('+id+')')).join('')||empty15))
}
function readChart15(remove){
 const ids=[$('#peers161').value,$('#c15')?.value].join(',').split(',').filter(id=>id&&id!==remove)
 chart15($('#a15').value,$('#m15').value,ids.join(','),+$('#d15').value)
}

function recordList15(key){
 const rs=rows15().filter(r=>r.key===key)
 return [['kg','Max weight','kg'],['max','Estimated 1RM','kg'],['best','Max reps',rs.length?unit(rs[0].it):'reps'],['hold','Longest hold','s'],['vol','Highest volume','kg']].map(([k,t,u])=>{
 const p=points15(rs,k).sort((a,b)=>b.y-a.y)[0]
 return p?line(t,round2(p.y)+' '+u+' · '+p.date,'sessionDetail('+p.id+')'):''
 }).join('')||empty15
}

data.goals15??=[]
function goalResult(g,a=rows15()){
 if(g.weekly){const first=shift(today(),-((dayOf(today()).getDay()+6)%7));a=a.filter(r=>r.date>=first&&r.date<=today())}
 let list=g.key==='days'?[...new Map(a.map(r=>[r.s.id,r])).values()].map((r,i)=>({date:r.date,y:i+1})):points15(a.filter(r=>r.key===g.key&&(!g.load||r.kg>=g.load)),g.metric)
 return {value:Math.max(0,...list.map(p=>p.y)),date:list.find(p=>p.y>=g.target)?.date}
}
function goals15(){
 const a=rows15(),items=data.goals15.map((g,i)=>{
 let r=goalResult(g,a),name=(g.weekly?'This week · ':'')+(g.key==='days'?'Workouts':libraryKeys().find(c=>c[0]===g.key)[1]+' · '+metrics[g.metric]+(g.load?' at ≥ '+g.load+' kg':''))
 return {done:r.date,html:line(esc(name),round2(r.value)+' / '+g.target+(r.date?' · ✓ '+r.date:'')+'<progress max="'+g.target+'" value="'+Math.min(r.value,g.target)+'"></progress>','goalForm15('+i+')')}
 })
 return card('<div class="row between"><h2>Training goals</h2>'+button('+ Goal','goalForm15()')+'</div>'+items.filter(r=>!r.done).map(r=>r.html).join('')+(items.some(r=>r.done)?'<details><summary>Achieved</summary>'+items.filter(r=>r.done).map(r=>r.html).join('')+'</details>':''))
}
function goalForm15(i=-1,key=data.goals15[i]?.key||'days'){
 const weekly=key!==undefined&&$('#period16')?+$('#period16').value:+!!data.goals15[i]?.weekly;const g=data.goals15[i]||{},[m,v]=key.split(':'),opts=key==='days'?['sets']:timeUnit({move:m,variant:+v})?['hold','seconds']:['best','reps','vol',...(ex[m].variants[v].gear==='db'?['kg','max','ratio']:[])]
 openModal('Training goal',select('Time frame','period16',[[0,'All time'],[1,'This week · repeats Monday']],weekly)+pick15('Track','gkey',[['days','Total workouts'],...libraryKeys()],key,'goalForm15('+i+',this.value)')+(key==='days'?'':select('Measure','gmetric',opts.map(k=>[k,metrics[k]]),g.metric))+field('Target','gtarget',g.target||'','number','step="any"')+(opts.includes('kg')?field('Minimum load in kg (optional)','gload',g.load||'','number','step="any"'):'')+btn('Save goal','saveGoal15('+i+')')+(i>=0?button('Remove goal','if(confirm(\'Remove goal?\')){data.goals15.splice('+i+',1);save();go(\'progress\')}'):''))
}
function saveGoal15(i){
 let g={weekly:!!+$('#period16').value,key:$('#gkey').value,metric:$('#gmetric')?.value,target:+$('#gtarget').value,load:+$('#gload')?.value||0}
 if(!(g.target>0)||g.load<0)return showToast('Check the target and load.')
 data.goals15[i<0?data.goals15.length:i]=g;save();go('progress')
}
function totals15(list,a){
 return '<div class="tiles15">'+[[list.length,'Workouts'],[a.length,'Sets'],[Math.round(total(list.map(s=>elapsed(W[s.id])))/60),'Minutes'],[metricOf(a,'vol')==null?'–':num15(a,'vol')+' kg','Est. volume']].map(([n,t])=>'<div><strong>'+n+'</strong>'+note15(t)+'</div>').join('')+'</div>'
}
function stats15(pid='',period='week',span=0,other=''){
 let list=completedHistory().filter(s=>(pid===''||s.pid===+pid)&&(!span||dateOf(s)>=shift(today(),1-span))),a=rows15(list.slice().reverse())
 const pr=records().filter(r=>list.some(s=>s.id===r.id)),weights=list.map(s=>+W[s.id].weight).filter(Boolean)
 const options=plans.flatMap((p,i)=>p.deleted?[]:[[i,p.name+' · #'+(i+1)]])
 const fn='stats15(document.getElementById(\'sp\').value,document.getElementById(\'st\').value,+document.getElementById(\'ss\').value,document.getElementById(\'so\')?.value)'
 function cycle(i){
 const ds=sessions(+i).filter(s=>!span||stampDate(s)>=shift(today(),1-span)),finished=ds.filter(done),rs=rows15(finished),plannedSets=total(ds.flatMap(s=>(s.items||s.moves.map(m=>seed(m))).map(it=>it.sets)))
 return card('<h3>'+esc(plans[i].name)+'</h3>'+note15(ds.filter(s=>W[s.id]?.status==='complete').length+' / '+ds.length+' days complete · '+rs.length+' / '+plannedSets+' planned sets logged')+totals15(finished,rs)+note15('Target RPE '+num15(rs,'aim')+' · Actual '+num15(rs,'effort')+' · '+records().filter(r=>finished.some(s=>s.id===r.id)).length+' records')+note15(data.goals15.filter(g=>{let d=goalResult(g).date;return d&&finished.some(s=>dateOf(s)===d)}).length+' goals reached on training days'))
 }
 let muscles={}
 for(let r of a)for(let part of ex[r.it.move].muscles.toLowerCase().split(/, | and /))muscles[part]=(muscles[part]||0)+1
 openModal('Training report',pick15('Programme','sp',[['','All programmes'],...options],pid,fn)+'<div class="pair15">'+pick15('Group by','st',[['week','Week'],['month','Month']],period,fn)+pick15('Period','ss',[[0,'All time'],[30,'30 days'],[90,'90 days'],[365,'1 year']],span,fn)+'</div>'+
 (pid!==''?pick15('Compare','so',[['','None'],...options.filter(([i])=>i!==+pid)],other,fn)+cycle(pid)+(other!==''&&+other!==+pid?cycle(other):''):totals15(list,a))+
 note15('External '+num15(a,'ext')+' kg · Bodyweight estimate '+num15(a,'body')+' kg')+note15('Highest workout volume · '+round2(Math.max(0,...points15(a,'vol').map(p=>p.y)))+' kg')+note15((weights.length?'Bodyweight '+weights.at(-1)+' → '+weights[0]+' kg · ':'')+pr.length+' records')+
 '<h3 class="section">Effort</h3>'+note15('Target '+num15(a,'aim')+' · Actual '+num15(a,'effort')+' · '+a.filter(r=>r.delta>0).length+' sets above target')+plot15(['aim','effort'].map(k=>({name:metrics[k],points:points15(a,k)})))+
 '<details><summary>Recommendations</summary>'+ (a.filter(r=>r.l.advice).reverse().map(r=>line(r.date+' · '+esc(label(r.it)),esc(r.l.advice)+' · Actual RPE '+r.effort,'sessionDetail('+r.s.id+')')).join('')||empty15)+'</details><details><summary>Sets by muscle group</summary>'+Object.entries(muscles).sort((a,b)=>b[1]-a[1]).map(([m,n])=>note15(esc(m)+' · '+n)).join('')+'</details><details><summary>First and latest best sets</summary>'+group15(a,r=>r.key).map(([key,rs])=>{let k=rs[0].hold?'hold':rs.some(r=>r.kg)?'kg':'best',ps=points15(rs,k);return line(esc(label(rs[0].it)),metrics[k]+' · '+round2(ps[0].y)+' → '+round2(ps.at(-1).y),"chart15('"+key+"','"+k+"')")}).join('')+'</details><h3 class="section">Training frequency</h3>'+
 group15(list,s=>period==='month'?dateOf(s).slice(0,7):shift(dateOf(s),-((dayOf(dateOf(s)).getDay()+6)%7))).map(([d,ds])=>'<details><summary>'+d+' · '+ds.length+' workouts</summary>'+totals15(ds,rows15(ds))+ds.map(s=>line(titleFor(s),dateOf(s),'sessionDetail('+s.id+')')).join('')+'</details>').join(''))
}
function score15(b,t,f,w){
 const c=w?f?[594.31747775582,-27.23842536447,.82112226871,-.00930733913,.00004731582,-.00000009054]:[-216.0475144,16.2606339,-.002388645,-.00113732,.00000701863,-.00000001291]:f?[-57.96288,13.6175032,-.1126655495,.0005158568,-.0000010706]:[-307.75076,24.0900756,-.1918759221,.0007391293,-.000001093]
 const x=Math.max(40,Math.min(b,w?(f?150:201.9):(f?150:210)))
 return round2(500*t/c.reduceRight((n,k)=>n*x+k,0))
}
function power15(sex=data.sex15||'',k='kg'){
 data.sex15=sex;save()
 const f=sex==='f',lifts=['backSquat','bench','deadlift'],benchmarks=f?[2.26,1.35,2.66]:[2.83,1.95,3.25]
 let a=rows15().filter(r=>lifts.includes(r.it.move)&&r[k]&&W[r.s.id].weight>0&&(k!=='kg'||r.l.count===1))
 openModal('Powerlifting',pick15('Scoring category','sex15',[['','Select'],['f','Female'],['m','Male']],sex,"power15(this.value,'"+k+"')")+pick15('Basis','basis15',[['kg','Recorded singles'],['max','Estimated 1RM']],k,'power15(data.sex15,this.value)')+
 (sex?note15('90th percentile reference · drug-tested raw powerlifters aged 18–35 · van den Hoek et al. (2024)')+note15('Squat / bench / deadlift · '+benchmarks.join(' / ')+' × bodyweight'):'')+
 (group15(a,r=>r.date+' · '+W[r.s.id].weight+' kg').reverse().map(([d,rs])=>{
 const b=+W[rs[0].s.id].weight,values=lifts.map(m=>metricOf(rs.filter(r=>r.it.move===m),k)),t=total(values)
 return card('<h3>'+d+'</h3>'+values.map((v,i)=>v?note15(ex[lifts[i]].name+' · '+round2(v)+' kg · '+round2(v/b)+'×'+(sex&&v/b>=benchmarks[i]?' · ≥ P90 reference':'')):'').join('')+(values.every(Boolean)?'<b>'+(k==='max'?'Estimated ':'')+round2(t)+' kg</b>'+(sex?note15('DOTS '+score15(b,t,f,false)+' · Original Wilks '+score15(b,t,f,true)):''):''))
 }).join('')||note15('Log a bodyweight and qualifying lifts. Totals use all three lifts on the same date at the same bodyweight.')))
}

function renderProgress(){
 const list=completedHistory(),a=rows15()
 app.innerHTML='<div class="page">'+head('Progress')+card(totals15(list,a)+line('Exercise reports','History, trends and comparisons','chart15()')+line('Training report','Programmes, volume and RPE','stats15()')+line('Powerlifting','Relative strength, DOTS and Wilks','power15()'))+goals15()+calendar()+weightCard()+recordPanel()+card('<h2>Training history</h2>'+historyFilters()+(list.map(s=>'<button class="listrow" data-history="'+s.id+'"><div class="grow"><strong>'+fullTitle(s)+'</strong>'+note15(actualSets(W[s.id])+' sets · '+W[s.id].status)+'</div>›</button>').join('')||empty15))+'</div>'
 bindCalendar();weightGraph();for(const f of document.querySelectorAll('.history-filter select,.history-filter input'))f.onchange=filterHistory;app.querySelectorAll('[data-history]').forEach(b=>b.onclick=()=>sessionDetail(+b.dataset.history))
}
function pack15(i){
 const p=plans[i],custom={}
 const days=sessions(i).map(s=>({week:s.week,day:s.day,name:s.name||'',rpe:weeklyEffort(s),items:(s.items||s.moves.map(m=>seed(m,0,weeklyEffort(s)))).map(({move,variant,target,sets,rpe,fixed,step,level,cap})=>{
 if(data.custom[move])custom[move]=data.custom[move]
 return {move,variant,target,sets,rpe,fixed:!!fixed,step,level,cap}
 })}))
 return {format:1,id:p.exportId15||(p.exportId15='plan-'+Date.now()+'-'+i),revision:(p.exportRev15||0)+1,name:p.name,weeks:p.weeks,custom,days}
}
function exportPlan15(){
 const p=pack15(focusPlan);if(!p.days.length)return showToast('Add training days first.')
 plans[focusPlan].exportRev15=p.revision;save();dl(p.id+'.json',JSON.stringify(p,null,2),'application/json')
}
function validate15(p){
 const ok=x=>{if(!x)throw Error('Invalid programme file.')},str=(s,n)=>{ok(typeof s==='string'&&s.length<=n&&!/[<>]/.test(s));return s},int=(n,max,min=1)=>{ok(Number.isInteger(n)&&n>=min&&n<=max);return n}
 ok(p.format===1&&/^[a-zA-Z0-9_-]{1,70}$/.test(str(p.id,70))&&str(p.name,90).trim());int(p.weeks,52);int(p.revision,999999)
 ok(Array.isArray(p.days)&&p.days.length&&p.days.length<=364)
 let custom={}
 for(let [key,d] of Object.entries(p.custom||{})){
 ok(/^custom\d{1,25}$/.test(key)&&['reps','seconds','reps per side'].includes(d.unit)&&['Legs','Core','Upper body'].includes(d.group))
 const v=d.variants[0],name=str(d.name,55);ok(['db','band','none'].includes(v.gear)&&Array.isArray(v.cues)&&v.cues.length<=100)
 custom[key]={name,unit:d.unit,group:d.group,muscles:d.group,base:8,sets:3,libraryOnly:true,variants:[{name,gear:v.gear,equipment:v.gear==='db'?'Weights':undefined,cues:v.cues.map(x=>str(x,800))}]}
 ok(!ex[key]||JSON.stringify(ex[key].variants[0].cues)===JSON.stringify(v.cues)&&ex[key].name===name&&ex[key].unit===d.unit&&ex[key].variants[0].gear===v.gear)
 }
 const days=p.days.map(s=>{ok(Array.isArray(s.items)&&s.items.length<=50)
 return {week:int(s.week,p.weeks),day:int(s.day,99,0),name:str(s.name||'',90),rpe:int(s.rpe,10),items:s.items.map(it=>{
 const m=str(it.move,44),d=custom[m]||ex[m];ok(Object.hasOwn(custom,m)||Object.hasOwn(ex,m)&&!data.custom[m])
 const variant=int(it.variant??0,d.variants.length-1,0),v=d.variants[variant]
 return {move:m,variant,cap:it.cap==null?undefined:int(it.cap,120),sets:int(it.sets,20),target:int(it.target,120),rpe:int(it.rpe??s.rpe,10),level:str(it.level||(v.gear==='none'?'Bodyweight':''),120),step:typeof it.step==='number'&&it.step>0&&it.step<100?it.step:.5,logs:[],hint:'',fixed:!!it.fixed,auto:!it.fixed}
 })}})
 days.sort((a,b)=>a.week-b.week||a.day-b.day);return {name:p.name,weeks:p.weeks,revision:p.revision,id:p.id,custom,days}
}
let pending15
function preview15(raw){
 const p=validate15(raw)
 if(plans.some(t=>!t.deleted&&t.source15===p.id&&t.revision15>=p.revision))return showToast('This version or a newer one is already saved.')
 pending15=p;openModal(p.name,note15(p.weeks+' weeks · '+p.days.length+' days · Revision '+p.revision)+field('Start date','pdate15',today(),'date')+btn('Add as new programme','accept15()')+p.days.map(s=>note15('Week '+s.week+' · Day '+(s.day+1)+' · '+s.items.map(it=>esc((p.custom[it.move]||ex[it.move]).variants[it.variant].name)).join(', '))).join(''))
}
function accept15(){
 let p=pending15,start=$('#pdate15').value,pid=plans.length
 if(!start)return showToast('Choose a date.')
 const slots=[...new Set(p.days.map(s=>s.day))].sort((a,b)=>a-b),offset=n=>Math.floor(7*slots.indexOf(n)/slots.length);plans.push({name:p.name,weeks:p.weeks,days:slots.map(n=>(dayOf(start).getDay()+offset(n))%7),source15:p.id,revision15:p.revision})
 Object.assign(data.custom,p.custom);Object.assign(ex,p.custom)
 for(let s of p.days)schedule.push({...s,id:schedule.length,pid,letter:'ABCDEFG'[s.day],date:shift(start,(s.week-1)*7+offset(s.day))})
 focusPlan=pid;refreshPlan()
}
async function browse15(){
 openModal('Add programme','<label class="field">Import JSON<input type="file" accept=".json,application/json" id="file15"></label><div id="catalogue15">Loading programmes…</div>')
 $('#file15').onchange=async e=>{let f=e.target.files[0];if(!f)return;try{if(f.size>2e6)throw Error();preview15(JSON.parse(await f.text()))}catch{showToast('Check the programme file and exercise IDs.')}}
 const box=$('#catalogue15')
 try{
 let names=await (await fetch('./programmes/index.json',{cache:'no-store'})).json()
 let files=await Promise.allSettled(names.filter(x=>/^[\w-]+\.json$/.test(x)).map(async x=>{let p=await(await fetch('./programmes/'+x,{cache:'no-store'})).json();validate15(p);return p}))
 box.innerHTML='<h3>Available programmes</h3>'
 for(let r of files)if(r.status==='fulfilled'){let p=r.value;box.insertAdjacentHTML('beforeend',line(esc(p.name),p.weeks+' weeks · Revision '+p.revision,''));box.lastElementChild.onclick=()=>preview15(p)}
 if(files.some(r=>r.status==='rejected'))box.insertAdjacentHTML('beforeend',note15('Some programmes are unavailable.'))
 }catch{box.textContent='Connect to browse programmes.'}
}

installPlans();
boot();

function volumeLabel15(w){let n=total(w.items.flatMap(it=>it.logs.filter(l=>!l.skipped).map(l=>measure(it,l,w).vol||0)));return n?note15('Est. volume · '+round2(n)+' kg'):''}

function goalSummary15(id){
 if(!data.goals15.length)return ''
 const list=completedHistory().reverse().filter(s=>dateOf(s)<=dateOf(schedule[id])&&s.id!==id).concat(schedule[id])
 const a=rows15(list),before=a.filter(r=>r.s.id!==id)
 return data.goals15.map(g=>{const r=goalResult(g,a),old=goalResult(g,before)
 if(old.date||old.value>=r.value)return ''
 return '<p class="record">'+(r.date?'✓ Goal reached · ':'')+esc(g.key==='days'?'Workouts':libraryKeys().find(x=>x[0]===g.key)[1]+' · '+metrics[g.metric])+' · '+round2(r.value)+' / '+g.target+'</p>'
 }).join('')
}

function kit(){
 const old=data.kits16?.[data.kit16||0]||data.equipment
 const rank=data.training161??(data.kit16===1?2:old.db||old.band?1:0)
 return {rank,name:['Bodyweight','Free weights & bands','Full gym'][rank]}
}
function kitForm(){
 openModal('Training equipment',note15('Choose which alternatives appear first. You can always select any exercise.')+
 [['Bodyweight','No extra equipment'],['Free weights & bands','Dumbbells, barbells and bands'],['Full gym','Includes machines and cables']].map(([title,desc],n)=>line((kit().rank===n?'✓ ':'')+esc(title),desc,'store16('+n+')')).join(''))
}
function store16(n){
 data.training161=n;data.equipment={db:n>0,band:n>0};save();closeModal();render()
}
function alternatives16(it,id,ix){
 const family=['squat chair backSquat legpress lunge split','push incline floorpress bench chestpress','bridge rdl deadlift','row dbrow barRow pulldown','deadbug plank side bird','press raise','pushdown push bench'].map(g=>g.split(' ')).find(g=>g.includes(it.move))||[it.move]
 const opts=libraryKeys().filter(([key])=>key!==combo(it))
 const score=([key])=>{
 const [m,v]=key.split(':'),o=ex[m].variants[v],tier=['Cable','Machine'].includes(o.equipment)?2:o.gear==='none'?0:1
 return (tier>kit().rank?10:0)+Math.abs(kit().rank-tier)+(m===it.move?-1:0)+(it.move==='backSquat'&&key==='squat:3'?-2:0)
 }
 const related=opts.filter(([key])=>family.includes(key.split(':')[0])).sort((a,b)=>score(a)-score(b)).slice(0,4)
 return '<details><summary>Replace exercise</summary>'+note15('For this workout only')+related.map(([k,name])=>line(esc(name),ex[k.split(':')[0]].variants[k.split(':')[1]].equipment||gearName(ex[k.split(':')[0]].variants[k.split(':')[1]].gear),"replace16("+id+","+ix+",'"+k+"')")).join('')+pick15('All exercises','swap161',[['','Choose replacement'],...opts],'','if(this.value)replace16('+id+','+ix+',this.value)')+'</details>'
}

function replace16(id,ix,key){
 const w=W[id],it=w.items[ix],[m,v]=key.split(':')
 if(it.logs.length)return
 const next=seed(m,+v,it.rpe);next.sets=it.sets;next.auto=true;if(it.rest!=null)next.rest=it.rest
 w.items[ix]=prescription(m,id,next);resetHold();save();closeModal();renderWorkout()
}
function review16(offset=0){
 const from=shift(today(),offset*7-((dayOf(today()).getDay()+6)%7)),end=shift(from,6)
 const days=completedHistory().filter(d=>dateOf(d)>=from&&dateOf(d)<=end),rows=rows15(days),pr=records().filter(r=>days.some(d=>d.id===r.id))
 openModal('Weekly review','<div class="row between">'+button('‹ Earlier','review16('+(offset-1)+')')+(offset<0?button('Later ›','review16('+(offset+1)+')'):'')+'</div>'+card('<h2>'+dayOf(from).toLocaleDateString('en-AU',{day:'numeric',month:'short',year:'numeric'})+' to '+dayOf(end).toLocaleDateString('en-AU',{day:'numeric',month:'short',year:'numeric'})+'</h2>'+totals15(days,rows))+(rows.length?card('<h3>Average effort</h3>'+note15('RPE '+round2(mean(rows.map(r=>r.effort)))+' · Target '+round2(mean(rows.map(r=>r.aim))))+note15(rows.filter(r=>r.delta>0).length+' of '+rows.length+' sets above target'))+card('<h3>Personal records · '+pr.length+'</h3>'+pr.map(r=>line(esc(r.name),esc(r.text),"openRecord('"+r.key+"')")).join('')):note15('No sets recorded this week.')))
}
function moveDays16(){
 const days=sessions(focusPlan).filter(s=>!W[s.id]&&s.date&&!s.deleted).sort((a,b)=>a.date.localeCompare(b.date))
 if(!days.length)return showToast('No remaining dated workouts.')
 openModal('Move remaining days',field('New date for '+esc(dayName(days[0])),'move16',days[0].date,'date')+note15('Moves all unstarted dated workouts by the same number of days.')+btn('Update schedule',''))
 modalRoot.querySelector('.btn').onclick=()=>{const d=$('#move16').value;if(!d)return;const diff=(Date.parse(d)-Date.parse(days[0].date))/86400000;days.forEach(s=>s.date=shift(s.date,diff));refreshPlan()}
}