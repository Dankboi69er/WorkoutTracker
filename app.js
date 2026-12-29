'use strict';
const chart=[[10.0, 1.0, 0.97, 0.94, 0.912, 0.885, 0.859, 0.834, 0.81, 0.787, 0.765, 0.744, 0.722, 0.702, 0.682, 0.662, 0.642, 0.622, 0.602], [9.5, 0.985, 0.955, 0.925, 0.898, 0.8715, 0.846, 0.8215, 0.798, 0.7755, 0.754, 0.7335, 0.712, 0.692, 0.672, 0.652, 0.632, 0.612, 0.592000000000001], [9.0, 0.97, 0.94, 0.91, 0.884, 0.858, 0.833, 0.809, 0.786, 0.764, 0.743, 0.723, 0.702, 0.682, 0.662, 0.642, 0.622, 0.602, 0.582000000000001], [8.5, 0.954999999999999, 0.925, 0.895000000000001, 0.87, 0.844499999999999, 0.819999999999999, 0.7965, 0.774, 0.7525, 0.732, 0.7125, 0.692, 0.672, 0.652, 0.632, 0.612, 0.592, 0.572], [8.0, 0.939999999999999, 0.91, 0.880000000000001, 0.856, 0.830999999999999, 0.806999999999999, 0.784, 0.762, 0.741, 0.721, 0.702, 0.682, 0.662, 0.642, 0.622, 0.602, 0.582000000000001, 0.562000000000001], [7.5, 0.924999999999999, 0.895, 0.865000000000001, 0.842, 0.817499999999999, 0.793999999999999, 0.7715, 0.75, 0.7295, 0.71, 0.6915, 0.672, 0.652, 0.632, 0.611999999999999, 0.591999999999999, 0.571999999999999, 0.551999999999999], [7.0, 0.909999999999998, 0.88, 0.850000000000002, 0.827999999999999, 0.803999999999999, 0.780999999999999, 0.759, 0.737999999999999, 0.717999999999999, 0.698999999999999, 0.681, 0.662, 0.642, 0.622, 0.602, 0.582, 0.562, 0.542], [6.5, 0.894999999999998, 0.865, 0.835000000000002, 0.813999999999999, 0.790499999999999, 0.767999999999999, 0.7465, 0.725999999999999, 0.706499999999999, 0.687999999999999, 0.6705, 0.652, 0.632, 0.612, 0.592, 0.572, 0.552, 0.532], [6.0, 0.879999999999998, 0.85, 0.820000000000002, 0.799999999999999, 0.776999999999998, 0.754999999999998, 0.734, 0.713999999999999, 0.694999999999999, 0.676999999999999, 0.66, 0.642, 0.622, 0.602, 0.581999999999999, 0.561999999999999, 0.541999999999999, 0.521999999999999], [5.5, 0.864999999999997, 0.835, 0.805000000000003, 0.785999999999999, 0.763499999999998, 0.741999999999998, 0.7215, 0.701999999999999, 0.683499999999999, 0.665999999999999, 0.6495, 0.632, 0.612, 0.592, 0.572, 0.552, 0.532000000000001, 0.512000000000001], [5.0, 0.849999999999997, 0.82, 0.790000000000003, 0.771999999999999, 0.749999999999998, 0.728999999999998, 0.709, 0.689999999999999, 0.671999999999999, 0.654999999999999, 0.639, 0.622, 0.602, 0.582, 0.562, 0.542, 0.522, 0.502], [4.5, 0.834999999999997, 0.805, 0.775000000000003, 0.757999999999999, 0.736499999999998, 0.715999999999998, 0.6965, 0.677999999999999, 0.660499999999999, 0.643999999999999, 0.6285, 0.612, 0.592, 0.572, 0.552, 0.532, 0.512, 0.492], [4.0, 0.819999999999996, 0.79, 0.760000000000004, 0.743999999999999, 0.722999999999998, 0.702999999999998, 0.684, 0.665999999999999, 0.648999999999999, 0.632999999999999, 0.618, 0.602, 0.582, 0.562, 0.542, 0.522, 0.502, 0.482000000000001]];
const VERSION='1.3.0', KEY='six-weeks-v1';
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
// Additional library exercises do not alter any of the 18 prescribed sessions.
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
function load(){try{const raw=localStorage.getItem(KEY);return raw?validate(JSON.parse(raw)):empty()}catch(e){readBlocked=storageError=true;return empty()}}
let data=load(),tab='today',current=null,progressMove='push',progressKey='',loadKey='',restTicker=0,toastTimer=0,selectedItem=null,libraryGear='all',libraryGroup='all',librarySearch='',sessionTicker=0,activeSince=0,holdStart=0,holdAccum=0,holdTicker=0;
data.custom??={};data.saved??=[];data.days??=[1,3,5];data.plan=schedule;
const app=document.querySelector('#app'), modalRoot=document.querySelector('#modal-root');
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function save(){if(readBlocked){showToast('Existing records could not be read. Saving is locked.');return false}data.plan=schedule;try{localStorage.setItem(KEY,JSON.stringify(data));storageError=false;return true}catch(e){storageError=true;showToast('Unable to save. Export CSV before leaving.');return false}}
function validate(d){
 if(!d||d.version!==1||!d.workouts||typeof d.workouts!=='object'||Array.isArray(d.workouts)||!d.equipment)throw Error('Invalid or unsupported backup');
 Object.assign(ex,d.custom||{});if(d.plan)schedule=d.plan;
 for(const [id,w] of Object.entries(d.workouts)){
  if(!/^\d+$/.test(id)||+id<0||!schedule[+id]||!w||!Array.isArray(w.items)||!w.items.length||!['started','complete','partial'].includes(w.status))throw Error('Invalid workout');
  for(const it of w.items){
   if(!ex[it.move]||!Number.isInteger(it.variant)||!ex[it.move].variants[it.variant]||!Number.isInteger(it.target)||it.target<1||it.target>60||!Number.isInteger(it.sets)||it.sets<1||it.sets>20||!Number.isInteger(it.rpe*2)||it.rpe<1||it.rpe>10||!Array.isArray(it.logs)||it.logs.length>it.sets||typeof it.level!=='string'||it.level.length>120)throw Error('Invalid exercise');
   for(const l of it.logs){if(l.skipped===true)continue;if(!Number.isInteger(l.count)||l.count<1||l.count>120||!Number.isInteger(l.rpe*2)||l.rpe<1||l.rpe>10||typeof l.level!=='string'||l.level.length>120)throw Error('Invalid set')}
  }
 }
 return {...d,equipment:{band:!!d.equipment.band,db:!!d.equipment.db},restSeconds:[30,45,60,75,90,120,150,180].includes(d.restSeconds)?d.restSeconds:60};
}
function showToast(msg){const el=document.querySelector('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3000)}
function unit(it){return ex[it.move].variants[it.variant].unit||ex[it.move].unit}
function timeUnit(it){return unit(it).startsWith('seconds')}
function maxTarget(it){return timeUnit(it)?45:15}
function label(it){return ex[it.move].variants[it.variant].name}
function valText(it,n){return n+' '+unit(it)}
function pic(it,size='large'){const v=ex[it.move].variants[it.variant];return v.pic?'<div class="photo '+v.pic+' '+size+'" role="img" aria-label="'+esc(v.name)+' demonstration"></div>':''}
function previous(move,id,variant){
 for(const s of completedHistory(id)){const it=data.workouts[s.id].items.find(x=>x.move===move&&(variant==null||variant===x.variant)&&x.logs.some(l=>!l.skipped));if(it)return {it,id:s.id}}
}
function completedCount(){return Object.values(data.workouts).filter(w=>w.status==='complete'||w.status==='partial').length}
function nextId(){return pending().sort((a,b)=>Number(!!data.workouts[b.id])-Number(!!data.workouts[a.id])||(a.date||'9999').localeCompare(b.date||'9999'))[0]?.id??null}
function totalSets(w){return w.items.reduce((n,it)=>n+it.sets,0)}
function loggedSets(w){return w.items.reduce((n,it)=>n+it.logs.length,0)}
function actualSets(w){return w.items.reduce((n,it)=>n+it.logs.filter(l=>!l.skipped).length,0)}
function currentItem(w){return w.items.findIndex(it=>it.logs.length<it.sets)}
function fmtTime(s){s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function elapsed(w){return Math.floor((w.elapsedMs||0)+(current!==null&&data.workouts[current]===w&&activeSince?Date.now()-activeSince:0))/1000}
function pauseSession(){if(current!==null&&activeSince){const w=data.workouts[current];w.elapsedMs=(w.elapsedMs||0)+Math.max(0,Date.now()-activeSince);activeSince=0;save()}}
function resumeSession(){if(current!==null&&!activeSince&&!data.workouts[current].paused&&!document.hidden&&data.workouts[current].status==='started')activeSince=Date.now()}
function stopTimers(){clearInterval(sessionTicker);clearInterval(restTicker);clearInterval(holdTicker)}
function paintElapsed(w){document.querySelector('#pause').onclick=()=>freeze(w);clearInterval(sessionTicker);const tick=()=>{const el=document.querySelector('#elapsed');if(el)el.textContent=fmtTime(elapsed(w))};tick();sessionTicker=setInterval(tick,1000)}
function resetHold(){holdStart=0;holdAccum=0;clearInterval(holdTicker)}
function showExercise(ix){resetHold();selectedItem=ix;renderWorkout();window.scrollTo(0,0)}
function showOverview(){resumeSession();resetHold();selectedItem=null;renderWorkout();window.scrollTo(0,0)}
function nextSeq(w){return Math.max(0,...w.items.flatMap(it=>it.logs.map(l=>Number(l.seq)||0)))+1}
function stamp(w){return {at:new Date().toISOString(),seq:nextSeq(w)}}
function start(id){
 if(!data.workouts[id]){data.workouts[id]={status:'started',startedAt:new Date().toISOString(),items:planned(schedule[id])};save();}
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
 if(tab==='today')renderToday();if(tab==='plan')renderPlan();if(tab==='guide')renderGuide();if(tab==='progress')renderProgress();
}
function head(title,subtitle=''){return '<h1>'+title+'</h1>'+(subtitle?'<p class="sub">'+subtitle+'</p>':'')}
function errorBanner(){return storageError?'<p class="notice section">Workout data could not be saved. Export CSV before closing.</p>':''}
function renderToday(){
 const n=nextId(),done=completedCount(),s=n===null?null:schedule[n],w=n===null?null:data.workouts[n];
 app.innerHTML='<div class="page">'+head('Workout')+errorBanner()+
 '<section class="hero"><div class="row between"><p class="eyebrow">Progress</p><p class="small">'+done+' / '+active().length+' sessions</p></div><div class="bar"><i style="width:'+Math.round(done/Math.max(1,active().length)*100)+'%"></i></div>'+
 (s?'<div class="section"><p class="eyebrow">'+when(s)+'</p><h1>'+titleFor(s)+'</h1><p class="sub">30 min</p></div><button class="btn block section" id="start">'+(w?'Resume workout':'Start workout')+'</button>':'<div class="section"><h1>Programme complete</h1></div><button class="btn block section" id="view-progress">View progress</button>')+
 '</section>'+
 '</div>';
 document.querySelector('#start')?.addEventListener('click',()=>start(n));document.querySelector('#view-progress')?.addEventListener('click',()=>go('progress'));
}
function previewSession(id){
 const s=schedule[id],w=data.workouts[id],items=w?.items||planned(s);
 openModal(fullTitle(s),'<p class="sub">30 minutes</p><div class="card section">'+items.map(it=>'<button class="listrow" data-guide="'+it.move+':'+it.variant+'" data-preview="'+id+'">'+pic(it,'thumb')+'<div class="grow"><h3>'+esc(label(it))+'</h3><p class="small">'+it.sets+' sets × '+valText(it,it.target)+' · RPE '+it.rpe+'</p></div><span class="chev">›</span></button>').join('')+'</div><div class="bottombuttons"><button class="btn block" id="start-preview">'+(w?'Resume workout':'Start workout')+'</button></div>');
 if(!w){const b=document.createElement('button');b.className='btn secondary block';b.textContent='Edit or reschedule';b.onclick=()=>builder(id);modalRoot.querySelector('.bottombuttons').append(b)}
 document.querySelector('#start-preview').onclick=()=>{closeModal();start(id)};
}
function workoutHeader(w,s,detail=false){
 return '<button class="text-btn backrow" id="leave">‹ '+(detail?'Session exercises':'Workout home')+'</button><p class="eyebrow">'+fullTitle(s)+'</p><div class="row between"><h1>Workout</h1><span class="pill">'+loggedSets(w)+' / '+totalSets(w)+' sets</span></div><div class="row between"><p class="small">Elapsed <strong id="elapsed">'+fmtTime(elapsed(w))+'</strong> / 30 min</p><button class="text-btn" id="pause">Pause</button></div><div class="bar"><i style="width:'+loggedSets(w)/totalSets(w)*100+'%"></i></div><div id="restslot"></div>';
}
function exerciseRows(w){return w.items.map((it,ix)=>'<div class="exercise-row"><button class="listrow exercise-select" data-exercise="'+ix+'">'+pic(it,'thumb')+'<div class="grow"><h3>'+esc(label(it))+'</h3><p class="small">'+it.sets+' × '+valText(it,it.target)+' · RPE '+it.rpe+'</p><p class="small">'+it.logs.length+' / '+it.sets+' sets recorded</p></div><span class="pill '+(it.logs.length===it.sets?'':'neutral')+'">'+(it.logs.length===it.sets?'Done':it.logs.length?'Started':'Start')+'</span></button><button class="info-button" aria-label="'+esc(label(it))+' technique" data-guide="'+it.move+':'+it.variant+'">ⓘ</button></div>').join('')}
function bindSessionActions(w){
 document.querySelector('#undo')?.addEventListener('click',()=>{undoLast(w);showOverview()});
 document.querySelector('#finish-early')?.addEventListener('click',()=>{openModal('Finish this session?','<p class="sub">Unfinished sets will be marked as skipped. Your results will be kept.</p><div class="bottombuttons"><button id="confirm-early" class="btn">Finish early</button><button id="cancel-early" class="btn outline">Continue workout</button></div>');document.querySelector('#cancel-early').onclick=closeModal;document.querySelector('#confirm-early').onclick=()=>{for(const it of w.items)while(it.logs.length<it.sets)it.logs.push({skipped:true,target:it.target,targetRpe:it.rpe,...stamp(w)});w.restEnd=0;save();closeModal();showOverview()}});
}
function renderOverview(w,s){
 app.innerHTML='<div class="page">'+workoutHeader(w,s)+(loggedSets(w)===0?'<div class="muted-box section"><strong>5-minute warm-up</strong><br>'+warm(w)+'</div>':'')+'<div class="section-title section"><h2>Choose an exercise</h2></div><section class="card">'+exerciseRows(w)+'</section><div class="row between section"><button class="text-btn" id="undo" '+(!loggedSets(w)?'disabled':'')+'>Undo last set</button><button class="text-btn danger-link" id="finish-early">Finish early</button></div></div>';
 document.querySelector('#leave').onclick=()=>go('today');
 app.querySelectorAll('[data-exercise]').forEach(b=>b.onclick=()=>showExercise(+b.dataset.exercise));
 bindSessionActions(w);paintRest(w);paintElapsed(w);
}
function lastComparable(it,id){
 const a=allLogs().filter(x=>x.id!==id&&x.it.move===it.move&&x.it.variant===it.variant&&x.l.level===it.level);
 if(!a.length)return null;
 const lastId=completedHistory(id).find(s=>a.some(x=>x.id===s.id))?.id??a.at(-1).id;return {id:lastId,logs:a.filter(x=>x.id===lastId).map(x=>x.l)};
}
function prevCard(it,id){
 const same=lastComparable(it,id),prev=previous(it.move,id),p=same||prev&&{id:prev.id,logs:prev.it.logs.filter(l=>!l.skipped)};
 if(!p?.logs.length)return suggestion(it,id)?'<p class="small section">'+esc(suggestion(it,id))+'</p>':'';
 const old=schedule[p.id];return '<div class="muted-box section"><strong>'+ (same?'Previous comparable performance':'Previous performance (different variation or resistance)')+'</strong><p class="small">Week '+old.week+' · Session '+old.letter+(same?'':' · '+esc(label(prev.it)))+'</p><div class="prior-sets">'+p.logs.map(l=>'<div><span>'+esc(l.level)+'</span><strong>'+l.count+' · RPE '+l.rpe+'</strong></div>').join('')+'</div><p class="small">'+esc(suggestion(it,id))+'</p></div>';
}
function logRows(it){return it.logs.map((l,i)=>'<button class="set-entry" data-edit-set="'+i+'"><span>Set '+(i+1)+'</span><strong>'+(l.skipped?'Skipped':l.count+' '+esc(unit(it))+' · RPE '+l.rpe)+'</strong><span class="chev">Edit ›</span></button>').join('')}
function renderWorkout(){
 stopTimers();
 const id=current,w=data.workouts[id],s=schedule[id];
 if(selectedItem===null){if(currentItem(w)<0){renderFinish(w,s);return}renderOverview(w,s);return}
 const ix=selectedItem,it=w.items[ix],count=it.logs.length+1,done=it.logs.length>=it.sets,gear=ex[it.move].variants[it.variant].gear;
 app.innerHTML='<div class="page">'+workoutHeader(w,s,true)+'<section class="card section"><div class="row between"><h2>'+esc(label(it))+'</h2></div><details class="demo"><summary>Technique</summary>'+guideContent(it.move,it.variant)+'</details><div class="workout-actions"><button class="text-btn" id="adjust">Change exercise / target ›</button></div>'+
 '<div class="sets">'+Array.from({length:it.sets},(_,i)=>'<span class="'+(i<it.logs.length?(it.logs[i].skipped?'skipped':'done'):i===it.logs.length?'current':'')+'">'+(i<it.logs.length?(it.logs[i].skipped?'Skip':'✓ '+it.logs[i].count):'Set '+(i+1))+'</span>').join('')+'</div>'+
 '<div class="stats"><div class="stat"><span>Target '+(timeUnit(it)?'hold':'reps')+'</span><strong>'+it.target+'</strong><span>'+unit(it)+'</span></div><div class="stat"><span>Target RPE</span><strong>'+it.rpe+'</strong><span>'+ (timeUnit(it)?'Hold effort':(10-it.rpe)+' reps in reserve (approx.)')+'</span></div></div>'+prevCard(it,id)+
 (it.logs.length?'<div class="section"><h3>Recorded sets</h3>'+logRows(it)+'</div>':'')+
 (done?'<button class="btn block section" id="return-exercises">Session exercises</button>':'<div class="set-card"><h3>Record set '+count+'</h3>'+
 (timeUnit(it)?'<div class="hold-box section"><div class="row between"><div><p class="small">Hold timer'+(unit(it).includes('side')?' (time each side)':'')+'</p><strong id="hold-clock">0:00</strong></div><button class="btn secondary" id="hold-toggle">Start</button><button class="text-btn" id="hold-reset">Reset</button></div><p class="small" id="hold-status">Target: '+it.target+' seconds'+(unit(it).includes('side')?'. Record the shorter hold.':'')+'</p></div>':'')+
 '<div class="field"><label for="count">Actual '+unit(it)+'</label><div class="stepper"><button id="minus" aria-label="Decrease">−</button><input id="count" type="number" min="1" max="120" inputmode="numeric" value="'+it.target+'" aria-label="Actual '+unit(it)+'"><button id="plus" aria-label="Increase">+</button></div></div>'+
 (gear!=='none'?'<div class="field"><label for="level">'+(gear==='db'?'Resistance including units (e.g. 5 kg each)':'Band and tension (e.g. red, medium stretch)')+'</label><input id="level" maxlength="120" placeholder="Record resistance" value="'+esc(it.level==='Bodyweight'?'':it.level)+'"></div>':'')+
 '<div class="field"><div class="row between"><label>Actual RPE</label><button class="text-btn" id="rpehelp">What is RPE?</button></div><div class="rpe-grid">'+ratings.map(n=>'<button type="button" data-rpe="'+n+'" aria-pressed="false">'+n+'</button>').join('')+'</div><p class="small" id="rpe-description">Choose your effort after finishing the set.</p></div>'+
 '<button class="btn block" id="log">Save set</button><div class="row between"><button class="text-btn" id="skip">Skip set</button><button class="text-btn" id="return-exercises">Switch exercise ›</button></div></div>')+'</section></div>';
 document.querySelector('#leave').onclick=showOverview;document.querySelector('#return-exercises').onclick=showOverview;document.querySelector('#adjust').onclick=()=>editItem(id,ix);
 app.querySelectorAll('[data-edit-set]').forEach(b=>b.onclick=()=>editLog(id,ix,+b.dataset.editSet,()=>renderWorkout()));
 paintRest(w);paintElapsed(w);if(done)return;
 document.querySelector('#rpehelp').onclick=rpeModal;
 const input=document.querySelector('#count');document.querySelector('#minus').onclick=()=>input.value=Math.max(1,(+input.value||1)-(timeUnit(it)?5:1));document.querySelector('#plus').onclick=()=>input.value=Math.min(120,(+input.value||1)+(timeUnit(it)?5:1));
 if(timeUnit(it))bindHold(it,input);
 let rated=null;app.querySelectorAll('[data-rpe]').forEach(b=>b.onclick=()=>{rated=+b.dataset.rpe;app.querySelectorAll('[data-rpe]').forEach(k=>{k.classList.toggle('selected',k===b);k.setAttribute('aria-pressed',String(k===b))});document.querySelector('#rpe-description').textContent=rpeText(rated)});
 document.querySelector('#log').onclick=()=>{if(holdStart){showToast('Stop the hold timer first.');return}const number=+input.value;if(rated===null){showToast('Select your actual RPE.');return}if(!Number.isInteger(number)||number<1||number>120){showToast('Enter a valid number.');input.focus();return}let level=gear==='none'?'Bodyweight':document.querySelector('#level').value.trim();if(gear==='db'&&/^\d+(?:[.,]\d+)?$/.test(level))level+=' kg';if(!level){showToast('Enter the resistance used.');document.querySelector('#level').focus();return}
  const oldBest=bestBefore(it.move,it.variant,level,id);const prior=allLogs().filter(x=>x.id!==id&&x.it.move===it.move&&x.it.variant===it.variant&&x.l.level===level&&x.l.count===number);const easier=prior.length&&rated<Math.min(...prior.map(x=>x.l.rpe));it.level=level;it.logs.push({count:number,rpe:rated,level,target:it.target,targetRpe:it.rpe,...stamp(w)});w.restEnd=Date.now()+(it.rest??data.restSeconds)*1000;const saved=save();if(saved)showToast(oldBest!==null&&number>oldBest?'New personal best!':easier?'Same performance, lower effort!':'Set saved');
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
 const w=data.workouts[id],it=w.items[ix],l=it.logs[setIndex],gear=ex[it.move].variants[it.variant].gear;
 openModal('Edit set '+(setIndex+1),'<p class="sub">'+esc(label(it))+'</p><div class="field"><label for="edit-status">Set status</label><select id="edit-status"><option value="recorded" '+(!l.skipped?'selected':'')+'>Recorded</option><option value="skipped" '+(l.skipped?'selected':'')+'>Skipped</option></select></div><div id="edit-fields"><div class="field"><label for="edit-count">Actual '+unit(it)+'</label><input id="edit-count" type="number" min="1" max="120" inputmode="numeric" value="'+(l.count||it.target)+'"></div><div class="field"><label for="edit-rpe">Actual RPE</label><select id="edit-rpe">'+ratings.map(n=>'<option '+((l.rpe||it.rpe)===n?'selected':'')+'>'+n+'</option>').join('')+'</select></div>'+(gear==='none'?'':'<div class="field"><label for="edit-level">Resistance</label><input id="edit-level" maxlength="120" value="'+esc(l.level||it.level||'')+'"></div>')+'</div><div class="bottombuttons"><button class="btn" id="save-log-edit">Save changes</button><button class="btn outline" id="cancel-log-edit">Cancel</button></div>');
 const status=document.querySelector('#edit-status'),fields=document.querySelector('#edit-fields');const toggle=()=>fields.hidden=status.value==='skipped';status.onchange=toggle;toggle();
 document.querySelector('#cancel-log-edit').onclick=()=>{closeModal();back()};
 document.querySelector('#save-log-edit').onclick=()=>{const skipped=status.value==='skipped',n=+document.querySelector('#edit-count').value,r=+document.querySelector('#edit-rpe').value,level=gear==='none'?'Bodyweight':document.querySelector('#edit-level').value.trim();if(!skipped&&(!Number.isInteger(n)||n<1||n>120||!level)){showToast('Enter valid repetitions or seconds and resistance.');return}const edited={target:l.target??it.target,targetRpe:l.targetRpe??it.rpe,at:l.at||new Date().toISOString(),seq:l.seq,editedAt:new Date().toISOString()};it.logs[setIndex]=skipped?{...edited,skipped:true}:{...edited,count:n,rpe:r,level};it.level=[...it.logs].reverse().find(l=>!l.skipped)?.level|| (gear==='none'?'Bodyweight':'');if(w.status!=='started')w.status=actualSets(w)===totalSets(w)?'complete':'partial';if(save()){closeModal();back();showToast('Set updated')}};
}
function editItem(id,ix){
 const w=data.workouts[id],it=w.items[ix],v=ex[it.move].variants[it.variant],started=it.logs.length>0,canSwap=!started&&['bridge','row'].includes(it.move);
 const options=ex[it.move].variants.map((x,i)=>({x,i}));
 openModal('Adjust exercise',
 (started?'<p class="notice section">Exercise variation locked after the first set.</p>':'<div class="field"><label for="variation">Variation</label><select id="variation">'+options.map(({x,i})=>'<option value="'+i+'" '+(i===it.variant?'selected':'')+'>'+esc(x.name)+'</option>').join('')+'</select></div>')+
 '<div class="field"><label for="target" id="target-label">Target '+unit(it)+'</label><input id="target" type="number" inputmode="numeric" min="1" max="'+maxTarget(it)+'" value="'+it.target+'"></div><div class="field"><label for="target-rpe">Target RPE</label><select id="target-rpe">'+efforts.map(r=>'<option '+(r===it.rpe?'selected':'')+'>'+r+'</option>').join('')+'</select></div>'+
 '<div class="bottombuttons"><button class="btn" id="save-adjust">Save changes</button>'+(canSwap?'<button class="btn secondary" id="swap-row">Switch to '+(it.move==='bridge'?'band row':'glute bridge')+'</button>':'')+'</div>');
 document.querySelector('#variation')?.addEventListener('change',e=>{const v=+e.target.value;document.querySelector('#target-label').textContent='Target '+unit({...it,variant:v});if(it.move==='push'&&v===1)document.querySelector('#target').value=5;if(it.move==='bridge'&&v===1)document.querySelector('#target').value=8;if(ex[it.move].variants[v].gear!=='none'&&v!==it.variant)document.querySelector('#target').value=Math.min(8,it.target);});
 document.querySelector('#save-adjust').onclick=()=>{let target=+document.querySelector('#target').value;const vari=started?it.variant:+document.querySelector('#variation').value;if(!Number.isInteger(target)||target<1||target>maxTarget(it)){showToast('Enter a target within the allowed range.');return}if(it.variant!==vari){it.variant=vari;it.level=ex[it.move].variants[vari].gear==='none'?'Bodyweight':'';it.hint='Establish a baseline for this variation.'}it.target=target;it.rpe=+document.querySelector('#target-rpe').value;save();closeModal();renderWorkout()};
 document.querySelector('#swap-row')?.addEventListener('click',()=>{w.items[ix]=prescription(it.move==='bridge'?'row':'bridge',id);resetHold();save();closeModal();renderWorkout()});
}
function rpeText(n){if(n%1)return 'Between RPE '+Math.floor(n)+' and '+Math.ceil(n)+'.';return n===10?'Maximum effort: no more good reps.':n===9?'Very hard: about 1 more rep.':n===8?'Hard: about 2 more reps.':n===7?'Challenging: about 3 more reps.':n===6?'Moderate: about 4 more reps.':n===5?'Comfortable: about 5 more reps.':n===4?'Easy: plenty of reps remaining.':'Very easy: plenty of reps remaining.'}
function rpeModal(){openModal('Rate your effort','<p class="sub">Rate the final repetition of the set. For holds, rate how challenging the hold felt. Keep breathing and stop before your form breaks down.</p><div class="card section">'+[4,5,6,7,8,9,10].map(n=>'<div class="listrow"><span class="dayletter">'+n+'</span><p>'+rpeText(n)+'</p></div>').join('')+'</div><p class="small section">The programme generally targets RPE 6–7. There is no need to train to failure.</p>')}
function renderFinish(w,s){
 const partial=actualSets(w)<totalSets(w);
 pauseSession();app.innerHTML='<div class="page">'+head('Session finished',fullTitle(s))+'<div class="hero"><p class="eyebrow">Sets recorded</p><h1>'+actualSets(w)+' / '+totalSets(w)+'</h1><p class="sub">'+(partial?'Partial session':'All sets completed')+'</p></div><div class="section card"><h2>Cool-down</h2><p class="sub">Take a few minutes to settle your breathing and move gently.</p></div><div class="section card"><h2>Summary</h2>'+w.items.map((it,ix)=>'<button class="listrow" data-review="'+ix+'"><div class="grow"><strong>'+esc(label(it))+'</strong><p class="small">'+(it.logs.some(l=>!l.skipped)?it.logs.filter(l=>!l.skipped).map(l=>l.count).join(', ')+' '+unit(it):'Skipped')+'</p></div><span class="chev">›</span></button>').join('')+'<div class="field"><label for="notes">Optional notes</label><input id="notes" maxlength="300" placeholder="How did you feel?" value="'+esc(w.notes||'')+'"></div><button class="btn block" id="done">Save session</button><button class="text-btn" id="finish-undo">Undo last set</button></div></div>';
 app.querySelectorAll('[data-review]').forEach(b=>b.onclick=()=>showExercise(+b.dataset.review));document.querySelector('#done').onclick=()=>{w.notes=document.querySelector('#notes').value;w.finishedAt=new Date().toISOString();pauseSession();w.status=partial?'partial':'complete';w.restEnd=0;if(save()){go('today');showToast('Session saved')}};document.querySelector('#finish-undo').onclick=()=>{undoLast(w);showOverview()};
}
function guideContent(move,v){const def=ex[move],it={move,variant:v},variant=def.variants[v];return pic(it)+'<div class="row between"><p class="small">'+esc(def.muscles)+'</p><span class="pill neutral">'+gearName(variant.gear)+'</span></div><ol class="guide-cues">'+variant.cues.map(c=>'<li>'+esc(c)+'</li>').join('')+'</ol>'}
function guideModal(move,v,returnPreview=null){openModal(ex[move].variants[v].name,guideContent(move,v)+(returnPreview===null?'':'<button class="btn block section" id="guideclose">Back to session</button>'),returnPreview===null?closeModal:()=>previewSession(returnPreview));if(returnPreview!==null)document.querySelector('#guideclose').onclick=()=>previewSession(returnPreview)}
function libraryEntries(){return Object.entries(ex).flatMap(([m,d])=>d.variants.map((v,i)=>({m,v,i}))).filter(({m,v})=>(libraryGear==='all'||v.gear===libraryGear)&&(libraryGroup==='all'||muscleGroup(m)===libraryGroup)&&(!librarySearch||[v.name,ex[m].muscles,gearName(v.gear)].join(' ').toLowerCase().includes(librarySearch.toLowerCase())))}
function paintLibrary(){const items=libraryEntries(),list=document.querySelector('#library-list');if(!list)return;list.innerHTML=items.length?items.map(({m,v,i})=>'<button class="listrow" data-guide="'+m+':'+i+'">'+pic({move:m,variant:i},'thumb')+'<div class="grow"><strong>'+esc(v.name)+'</strong><p class="small">'+esc(ex[m].muscles)+' · '+gearName(v.gear)+'</p></div><span class="chev">›</span></button>').join(''):'<p class="empty">No matching exercises.</p>';document.querySelector('#library-count').textContent=items.length+' exercises'}
function renderGuide(){app.innerHTML='<div class="page">'+head('Exercises')+'<button class="text-btn" onclick="newMove()">+ New exercise</button>'+'<div class="field"><label class="screenreader" for="library-search">Search exercises</label><input id="library-search" type="search" placeholder="Search exercises" value="'+esc(librarySearch)+'"></div><div class="inline-btns filters"><div class="field"><label for="library-gear">Equipment</label><select id="library-gear">'+[['all','All equipment'],['none','Bodyweight'],['band','Bands'],['db','Dumbbells']].map(([k,v])=>'<option value="'+k+'" '+(libraryGear===k?'selected':'')+'>'+v+'</option>').join('')+'</select></div><div class="field"><label for="library-group">Muscle group</label><select id="library-group">'+['all','Legs','Upper body','Core'].map(k=>'<option value="'+k+'" '+(libraryGroup===k?'selected':'')+'>'+(k==='all'?'All groups':k)+'</option>').join('')+'</select></div></div><div class="row between"><p class="small" id="library-count"></p><button class="text-btn" id="rpe-guide">RPE scale</button></div><section class="card" id="library-list"></section></div>';paintLibrary();document.querySelector('#library-search').oninput=e=>{librarySearch=e.target.value;paintLibrary()};document.querySelector('#library-gear').onchange=e=>{libraryGear=e.target.value;paintLibrary()};document.querySelector('#library-group').onchange=e=>{libraryGroup=e.target.value;paintLibrary()};document.querySelector('#rpe-guide').onclick=rpeModal}
function allLogs(){const result=[];for(const s of schedule){const w=data.workouts[s.id];if(!w)continue;w.items.forEach((it,exerciseIndex)=>it.logs.forEach((l,setIndex)=>{if(!l.skipped)result.push({id:s.id,week:s.week,day:s.letter,w,it,l,exerciseIndex,setIndex})}))}return result}
function bestBefore(move,variant,level,id){const a=allLogs().filter(x=>x.id!==id&&x.it.move===move&&x.it.variant===variant&&x.l.level===level).map(x=>x.l.count);return a.length?Math.max(...a):null}
function groupKey(x){return JSON.stringify([x.it.variant,x.l.level])}
function renderProgress(){
 const logs=allLogs(),done=completedCount(),n=logs.length;
 const groups=new Map();for(const r of logs.filter(x=>x.it.move===progressMove)){const k=groupKey(r);if(!groups.has(k))groups.set(k,{label:label(r.it)+' · '+r.l.level,records:[]});groups.get(k).records.push(r)}
 if(!groups.has(progressKey))progressKey=groups.keys().next().value||'';
 const series=groups.get(progressKey),points=[];
 if(series){const byId=new Map();for(const x of series.records){const p=byId.get(x.id);if(!p||x.l.count>p.count||(x.l.count===p.count&&x.l.rpe<p.rpe))byId.set(x.id,{id:x.id,count:x.l.count,rpe:x.l.rpe,week:x.week,day:x.day});}points.push(...byId.values());points.sort((a,b)=>dateOf(schedule[a.id]).localeCompare(dateOf(schedule[b.id])));}
 const peak=points.length?Math.max(...points.map(p=>p.count)):0;const first=points[0],last=points[points.length-1];
 app.innerHTML='<div class="page">'+head('Progress')+calendar()+'<div class="stats section"><div class="stat"><span>Sessions finished</span><strong>'+done+' / '+active().length+'</strong></div><div class="stat"><span>Sets completed</span><strong>'+n+'</strong></div></div><div class="card section"><h2>Exercise progress</h2><div class="field"><label for="exercise-select">Exercise</label><select id="exercise-select">'+Object.entries(ex).filter(([m,d])=>!d.libraryOnly||logs.some(x=>x.it.move===m)).map(([k,v])=>'<option value="'+k+'" '+(k===progressMove?'selected':'')+'>'+esc(v.name)+'</option>').join('')+'</select></div>'+
 (series?'<div class="field"><label for="variant-select">Comparable variation and resistance</label><select id="variant-select">'+[...groups].map(([k,v])=>'<option value="'+esc(k)+'" '+(k===progressKey?'selected':'')+'>'+esc(v.label)+'</option>').join('')+'</select></div><div class="stats"><div class="stat"><span>First best set</span><strong>'+first.count+'</strong><span>'+unit(series.records[0].it)+'</span></div><div class="stat"><span>Personal best</span><strong>'+peak+'</strong><span>'+unit(series.records[0].it)+'</span></div></div><h3 class="section">Best set</h3><canvas class="chart" id="chart" aria-label="Best set per workout"></canvas><h3 class="section">Effort of best set (RPE)</h3><canvas class="chart" id="rpe-chart" aria-label="RPE of best set per workout"></canvas><p class="small">Compare reps or hold time and effort at the same variation and resistance.</p><div class="tablewrap section"><table><thead><tr><th>Session</th><th>Best set</th><th>RPE</th></tr></thead><tbody>'+points.map(p=>'<tr><td>'+esc(shortDate(schedule[p.id]))+'</td><td>'+p.count+'</td><td>'+p.rpe+'</td></tr>').join('')+'</tbody></table></div>':'<div class="empty">Complete an exercise to start seeing your progress here.</div>')+'</div>'+resistanceHistory(logs,progressMove)+
 '<div class="section-title section"><h2>Training history</h2></div><div class="card">'+(Object.values(data.workouts).some(w=>w.status!=='started')?completedHistory().map(s=>{const w=data.workouts[s.id];return '<button class="listrow" data-history="'+s.id+'"><div class="grow"><strong>'+fullTitle(s)+'</strong><p class="small">'+actualSets(w)+' sets · '+(w.status==='complete'?'Complete':'Partial')+'</p></div><span class="chev">›</span></button>'}).join(''):'<p class="empty">Your completed sessions will appear here.</p>')+'</div></div>';
 bindCalendar();document.querySelector('#exercise-select').onchange=e=>{progressMove=e.target.value;progressKey='';loadKey='';renderProgress()};
 document.querySelector('#variant-select')?.addEventListener('change',e=>{progressKey=e.target.value;renderProgress()});app.querySelectorAll('[data-history]').forEach(b=>b.onclick=()=>sessionDetail(+b.dataset.history));if(series){drawChart(points,'chart','count');drawChart(points,'rpe-chart','rpe');}paintLoadChart(logs,progressMove);
}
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
 const chart=numeric.size?'<div class="field"><label for="load-select">Dumbbell resistance</label><select id="load-select">'+[...numeric].map(([key,g])=>'<option value="'+esc(key)+'" '+(key===loadKey?'selected':'')+'>'+esc(g.label)+'</option>').join('')+'</select></div><canvas class="chart" id="load-chart" aria-label="Highest recorded dumbbell resistance per session"></canvas><p class="small">Highest logged weight per session for the selected variation and units.</p>':'';
 return '<div class="card section"><h2>Resistance history</h2>'+chart+'<div class="tablewrap"><table><thead><tr><th>Session</th><th>Variation</th><th>Resistance</th><th>Best set</th><th>RPE</th></tr></thead><tbody>'+[...groups.values()].map(x=>'<tr><td>'+shortDate(schedule[x.id])+'</td><td>'+esc(label(x.it))+'</td><td>'+esc(x.l.level)+'</td><td>'+x.l.count+'</td><td>'+x.l.rpe+'</td></tr>').join('')+'</tbody></table></div></div>';
}
function sessionDetail(id){
 const w=data.workouts[id],s=schedule[id];openModal(fullTitle(s),'<p class="sub">'+actualSets(w)+' sets recorded · '+(w.status==='complete'?'Complete':'Partial')+(w.elapsedMs?' · '+fmtTime(w.elapsedMs/1000):'')+'</p>'+w.items.map((it,ix)=>'<div class="card section"><h3>'+esc(label(it))+'</h3><p class="small">Target: '+it.sets+' × '+valText(it,it.target)+' · RPE '+it.rpe+'</p>'+it.logs.map((l,i)=>'<button class="set-entry" data-history-edit="'+ix+':'+i+'"><span>Set '+(i+1)+'</span><div class="grow"><strong>'+(l.skipped?'Skipped':l.count+' '+esc(unit(it))+' · RPE '+l.rpe)+'</strong>'+(l.level?'<p class="small">'+esc(l.level)+'</p>':'')+'</div><span class="chev">Edit ›</span></button>').join('')+'</div>').join('')+(w.notes?'<p class="section"><strong>Notes:</strong> '+esc(w.notes)+'</p>':''));
 modalRoot.querySelectorAll('[data-history-edit]').forEach(b=>b.onclick=()=>{const [ix,i]=b.dataset.historyEdit.split(':').map(Number);editLog(id,ix,i,()=>{render();sessionDetail(id)})});
}
function dl(name,content,type){const blob=new Blob([content],{type});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),15000);showToast('Export prepared')}
function exportCSV(){
 const rows=[['Week','Session','Date','Exercise','Variation','Set','Target reps or seconds','Unit','Target RPE','Actual reps or seconds','Actual RPE','Resistance','Set status','Session status','Notes']];
 for(const s of schedule){const w=data.workouts[s.id];if(!w)continue;for(const it of w.items){for(let i=0;i<it.sets;i++){const l=it.logs[i];if(!l)continue;rows.push([s.week||'',s.name||s.letter,l.at||'',ex[it.move].name,label(it),i+1,l.target??it.target,unit(it),l.targetRpe??it.rpe,l.skipped?'':l.count,l.skipped?'':l.rpe,l.level||'',l.skipped?'Skipped':'Recorded',w.status,w.notes||''])}}}
 const quote=x=>{let y=String(x??'');if(/^[=+\-@]/.test(y))y="'"+y;return '"'+y.replace(/"/g,'""')+'"'};dl('workout-tracker.csv','\ufeff'+rows.map(r=>r.map(quote).join(',')).join('\r\n'),'text/csv;charset=utf-8');
}
document.querySelectorAll('.nav button').forEach(b=>b.onclick=()=>go(b.dataset.tab));document.querySelector('#settings-button').onclick=settings;
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-guide]');if(!b)return;const [m,v]=b.dataset.guide.split(':');if(ex[m]?.variants[+v])guideModal(m,+v,b.dataset.preview===undefined?null:+b.dataset.preview)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseSession();else resumeSession()});
window.addEventListener('pagehide',pauseSession);
window.addEventListener('pageshow',resumeSession);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!data.workouts[current]?.paused)closeModal()});
const $=s=>document.querySelector(s),clone=o=>JSON.parse(JSON.stringify(o)),efforts=chart.map(r=>r[0]).reverse(),ratings=[1,2,3,...efforts];
const active=()=>schedule.filter(s=>!s.deleted),pending=()=>active().filter(s=>!data.workouts[s.id]||data.workouts[s.id].status==='started');
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const today=()=>iso(new Date()),dayOf=x=>new Date(x+'T12:00:00');
const shift=(x,n)=>{let d=dayOf(x);d.setDate(d.getDate()+n);return iso(d)};
const dateOf=s=>{let w=data.workouts[s.id];return w?iso(new Date(w.finishedAt||w.startedAt)):s.date||''};
const completedHistory=id=>active().filter(s=>s.id!==id&&data.workouts[s.id]&&data.workouts[s.id].status!=='started').sort((a,b)=>String(data.workouts[b.id].finishedAt).localeCompare(String(data.workouts[a.id].finishedAt)));
const shortDate=s=>dateOf(s)?dayOf(dateOf(s)).toLocaleDateString('en-AU',{day:'numeric',month:'short'}):'W'+s.week+s.letter;
const titleFor=s=>esc(s.name||'Session '+s.letter),when=s=>s.date?shortDate(s):s.week?'Week '+s.week+' of 6':'Custom workout',fullTitle=s=>when(s)+' · '+titleFor(s);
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
 const n=+(Math.round(median*goal/step)*step).toFixed(3);
 return n>0?n+' '+last.basis.replace(' (as logged)',''):'';
}
function suggestion(it,id){
 const own=it.logs.filter(l=>!l.skipped),prior=previous(it.move,id,it.variant)?.it.logs.filter(l=>!l.skipped)||[];
 const result=loadAdvice(it,own.length?[own.at(-1)]:prior);
 return result?'Suggested load · '+result:(it.hint||'').startsWith('Suggested load')?'':it.hint||'';
}
function prescription(move,id,template){
 const s=schedule[id],prev=previous(move,id,template?.variant)?.it;
 let it=template?clone(template):seed(move,prev?.variant||0,s.week===1?6:7);it.logs=[];
 if(!prev)return it;
 const all=prev.logs.filter(l=>!l.skipped),logs=all.filter(l=>l.level===all.at(-1).level);
 if(!template||template.auto){it.target=prev.target;it.step=template?.step||prev.step||0.5}
 it.level=template?.auto?all.at(-1).level:template?.level||all.at(-1).level;
 const gear=ex[move].variants[it.variant].gear;
 const result=loadAdvice(it,all);
 if(result){it.hint='Suggested load · '+result;return it}
 if(template&&!it.auto)return it;
 const delta=logs.map(l=>l.count-prev.target+(it.rpe-l.rpe)*(timeUnit(it)?5:1)),margin=Math.min(...delta);
 const canRaise=logs.length===prev.sets&&margin>=1;
 if(gear!=='none'){it.hint=canRaise?'Try the next resistance level.':margin<0?'Consider a lighter resistance.':'';return it}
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
 openModal('Settings','<div class="field"><label>Rest between sets</label><select id="rest-seconds">'+[30,45,60,75,90,120,150,180].map(n=>'<option value="'+n+'" '+(n===data.restSeconds?'selected':'')+'>'+fmtTime(n)+'</option>').join('')+'</select></div><button class="btn block" id="csv">Export training CSV</button><details class="section"><summary>Installation guide</summary>'+installation()+'</details><details class="section"><summary>Storage</summary><p class="sub" id="persist">Checking…</p></details>');
 $('#rest-seconds').onchange=e=>{data.restSeconds=+e.target.value;save()};$('#csv').onclick=exportCSV;
 const el=$('#persist');let answer='Unavailable';try{if(navigator.storage?.persisted)answer=await navigator.storage.persisted()?'Granted':'Not granted'}catch{}el.textContent='Persistent storage · '+answer
}
const button=(name,action,cls='text-btn')=>'<button class="'+cls+'" onclick="'+action+'">'+name+'</button>';
function field(name,key,val='',type='text',attrs=''){return '<label class="field">'+name+'<input id="'+key+'" type="'+type+'" value="'+esc(val)+'" '+attrs+'></label>'}
function select(name,key,values,value){return '<label class="field">'+name+'<select id="'+key+'">'+values.map(([k,v])=>'<option value="'+esc(k)+'" '+(String(k)===String(value)?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>'}
function refreshPlan(){if(save()){closeModal();go('plan')}}
function renderPlan(){
 const visible=active();let rows=visible.map(s=>{const rec=data.workouts[s.id],text=rec?({started:'In progress',partial:'Partial',complete:'Complete'})[rec.status]:'Planned';
 return '<button class="sessionline" onclick="visit('+s.id+')"><div class="grow"><h3>'+titleFor(s)+'</h3><p class="small">'+(rec||s.date?shortDate(s)+' · ':'')+(rec?actualSets(rec)+' sets':s.items?s.items.map(i=>esc(label(i))).join(' · '):s.moves.map(m=>ex[m].name).join(' · '))+'</p></div><span class="pill">'+text+'</span></button>'});
 let groups=[0,1,2,3,4,5,6].map(n=>{const body=rows.filter((r,i)=>visible[i].week===n).join('');return body?'<section class="card weekgroup"><h2>'+(n?'Week '+n:'Added workouts')+'</h2>'+body+'</section>':''}).join('');
 app.innerHTML='<div class="page">'+head('Training plan')+'<div class="row between section">'+button('+ New workout','builder()','btn')+button('Training days','daysEditor()')+'</div>'+data.saved.map((t,i)=>'<div class="row between card section"><strong class="grow">'+esc(t.name)+'</strong>'+button('Edit','builder(null,'+i+')')+button('Schedule','builder(null,'+i+',true)')+'</div>').join('')+groups+'</div>'
}
function visit(id){const w=data.workouts[id];if(w&&w.status!=='started')sessionDetail(id);else previewSession(id)}
function daysEditor(){
 openModal('Training days',field('Start remaining plan on','from',today(),'date')+'<div class="days">'+['S','M','T','W','T','F','S'].map((d,i)=>'<label><input type="checkbox" value="'+i+'" '+(data.days.includes(i)?'checked':'')+'><span>'+d+'</span></label>').join('')+'</div>'+button('Schedule remaining programme','applyDays()','btn block section'))
}
function applyDays(){
 const days=[...modalRoot.querySelectorAll('input:checked')].map(i=>+i.value);let date=$('#from').value;
 if(!days.length||!date)return showToast('Choose a date and training days.');
 data.days=days;
 for(const s of active().filter(s=>s.week&&!data.workouts[s.id])){while(!days.includes(dayOf(date).getDay()))date=shift(date,1);s.date=date;date=shift(date,1)}
 refreshPlan()
}
let draft;
function builder(id=null,idx=null,copy=false){
 const s=id!==null?schedule[id]:data.saved[idx];
 draft={id,idx:copy?null:idx,name:s?.name||(s?'Session '+s.letter:''),date:id!==null?s.date||'':today(),items:s?clone(s.items||planned(s)):[],repeat:1,reuse:!s};
 drawBuilder()
}
function capture(){draft.name=$('#wname').value.trim();draft.date=$('#wdate')?.value||'';draft.repeat=+$('#repeat')?.value||1;draft.reuse=!!$('#reuse')?.checked}
function drawBuilder(){
 const d=draft;
 openModal(d.idx!==null?'Edit template':d.id===null?'New workout':'Edit session',field('Workout name','wname',d.name,'text','maxlength="55"')+(d.idx===null?field('Date','wdate',d.date,'date'):'')+
 d.items.map((it,i)=>'<div class="row between">'+button('<div class="grow"><strong>'+esc(label(it))+'</strong><p class="small">'+it.sets+' × '+valText(it,it.target)+' · RPE '+it.rpe+'</p></div>','moveEditor('+i+')','listrow')+button('Remove','capture();draft.items.splice('+i+',1);drawBuilder()')+'</div>').join('')+
 button('+ Add exercise','moveEditor(-1)')+(d.id===null&&d.idx===null?select('Repeat weekly','repeat',Array.from({length:12},(_,i)=>[i+1,i?i+1+' sessions':'Once']),d.repeat)+'<label class="row"><input type="checkbox" id="reuse" '+(d.reuse?'checked':'')+'>Save as reusable workout</label>':'')+button('Save changes','commitDraft()','btn block section')+(d.id!==null?button('Remove session','removeSession()','text-btn danger-link'):'')); 
}
function removeSession(){if(confirm('Remove this planned session?')){schedule[draft.id].deleted=true;refreshPlan()}}
function commitDraft(){
 capture();const d=draft;if(!d.name||!d.items.length||(!d.date&&d.id===null&&d.idx===null))return showToast('Add a name, an exercise and a date.');
 const t={name:d.name,items:clone(d.items)};
 if(d.idx!==null)data.saved[d.idx]=t;
 else if(d.id!==null)Object.assign(schedule[d.id],t,{date:d.date});
 else{if(d.reuse)data.saved.push(clone(t));for(let i=0;i<d.repeat;i++)schedule.push({...clone(t),items:t.items.map(it=>({...clone(it),auto:i>0})),date:shift(d.date,i*7),id:schedule.length,week:0,letter:'C'+(schedule.length-17)})}
 refreshPlan()
}
function moveEditor(i,it){
 if(modalRoot.querySelector('#wname'))capture();it=it||draft.items[i]||seed('squat');
 const v=ex[it.move].variants[it.variant];
 openModal('Exercise',select('Movement','mv',Object.entries(ex).flatMap(([m,d])=>d.variants.map((v,k)=>[m+':'+k,v.name])),it.move+':'+it.variant)+
 '<div class="inline-btns">'+field('Sets','nsets',it.sets,'number','min="1" max="20"')+field(unit(it),'reps',it.target,'number','min="1" max="'+maxTarget(it)+'"')+'</div>'+
 select('Target RPE','effort',efforts.map(x=>[x,x]),it.rpe)+field('Rest (seconds)','rest',it.rest??data.restSeconds,'number','min="0" max="900"')+
 (v.gear!=='none'?field(v.gear==='db'?'Starting weight (e.g. 5 kg each)':'Band resistance','load',it.level,'text','maxlength="120"'):'')+(v.gear==='db'?field('Weight increment','step',it.step||0.5,'number','step="any" min="0.001"'):'')+
 button('Save exercise','void 0','btn block save-move')+button('Cancel','drawBuilder()'),drawBuilder);
 $('#mv').onchange=e=>{const [m,k]=e.target.value.split(':');moveEditor(i,seed(m,+k))};
 $('.save-move').onclick=()=>{if([...modalRoot.querySelectorAll('input[type=number]')].some(e=>!e.value||!e.checkValidity()))return showToast('Check the number fields.');
 const entry={...it,auto:false,logs:[],sets:+$('#nsets').value,target:+$('#reps').value,rpe:+$('#effort').value,rest:+$('#rest').value,level:$('#load')?.value.trim()|| (v.gear==='none'?'Bodyweight':''),step:+$('#step')?.value||0.5};if(v.gear==='db'&&/^\d+(?:[.,]\d+)?$/.test(entry.level))entry.level+=' kg';
 if(i<0)draft.items.push(entry);else draft.items[i]=entry;drawBuilder()}
}
function newMove(){
 openModal('New exercise',field('Name','ename','','text','maxlength="55"')+select('Equipment','gear',[['none','Bodyweight'],['db','Weights'],['band','Resistance band']],'none')+select('Measure','measure',[['reps','Reps'],['seconds','Seconds'],['reps per side','Reps per side']],'reps')+select('Muscle group','group',['Upper body','Legs','Core'].map(x=>[x,x]),'Upper body')+'<label class="field">Instructions (optional)<textarea id="cues" maxlength="800" rows="4"></textarea></label>'+button('Save exercise','saveMove()','btn block'))
}
function saveMove(){const name=$('#ename').value.trim(),group=$('#group').value;if(!name)return showToast('Enter a name.');const key='custom'+Date.now();data.custom[key]=ex[key]={name,group,muscles:group,unit:$('#measure').value,base:8,sets:3,libraryOnly:true,variants:[{name,gear:$('#gear').value,cues:$('#cues').value.split('\n').filter(Boolean)}]};if(save()){librarySearch='';libraryGear=libraryGroup='all';closeModal();renderGuide()}}
let month=dayOf(today()),chosen=today();month.setDate(1);
function calendar(){
 const first=iso(month),days=new Date(month.getFullYear(),month.getMonth()+1,0).getDate();
 let html='<section class="card section"><div class="row between">'+button('‹','turnMonth(-1)')+'<h3>'+month.toLocaleDateString('en-AU',{month:'long',year:'numeric'})+'</h3>'+button('›','turnMonth(1)')+'</div><div class="cal">'+[...'MTWTFSS'].map(x=>'<small>'+x+'</small>').join('')+'<i></i>'.repeat((month.getDay()+6)%7);
 for(let i=0;i<days;i++){let date=shift(first,i),ss=active().filter(s=>dateOf(s)===date),state=ss.some(s=>data.workouts[s.id]?.status==='complete')?'finished':ss.some(s=>data.workouts[s.id])?'partial':ss.length?'scheduled':'';
 html+='<button class="'+state+(chosen===date?' picked':'')+'" data-date="'+date+'">'+(i+1)+'</button>'}
 return html+'</div><div class="legend"><span>● Complete</span><span>◐ Partial / active</span><span>○ Planned</span></div>'+active().filter(s=>dateOf(s)===chosen).map(s=>button(titleFor(s)+' ›','visit('+s.id+')','listrow')).join('')+'</section>'
}
function turnMonth(n){month.setMonth(month.getMonth()+n);chosen=iso(month);renderProgress()}
function bindCalendar(){app.querySelectorAll('[data-date]').forEach(el=>el.onclick=()=>{chosen=el.dataset.date;renderProgress()})}

boot();
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{}))}
if(navigator.storage?.persist)navigator.storage.persist().catch(()=>{});
