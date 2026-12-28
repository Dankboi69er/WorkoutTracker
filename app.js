'use strict';
const VERSION='1.2.0', KEY='six-weeks-v1';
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
const schedule=Array.from({length:18},(_,id)=>({id,week:Math.floor(id/3)+1,day:id%3,letter:'ABC'[id%3],moves:templates[id%3]}));
const empty=()=>({version:1,workouts:{},equipment:{band:false,db:false},restSeconds:60,createdAt:new Date().toISOString()});
let storageError=false;
function load(){try{const raw=localStorage.getItem(KEY);return raw?validate(JSON.parse(raw)):empty()}catch(e){storageError=true;return empty()}}
let data=load(),tab='today',current=null,progressMove='push',progressKey='',loadKey='',restTicker=0,toastTimer=0,selectedItem=null,libraryGear='all',libraryGroup='all',librarySearch='',sessionTicker=0,activeSince=0,holdStart=0,holdAccum=0,holdTicker=0;
const app=document.querySelector('#app'), modalRoot=document.querySelector('#modal-root');
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function save(){try{localStorage.setItem(KEY,JSON.stringify(data));storageError=false;return true}catch(e){storageError=true;showToast('Unable to save. Export CSV before leaving.');return false}}
function validate(d){
 if(!d||d.version!==1||!d.workouts||typeof d.workouts!=='object'||Array.isArray(d.workouts)||!d.equipment)throw Error('Invalid or unsupported backup');
 for(const [id,w] of Object.entries(d.workouts)){
  if(!/^\d+$/.test(id)||+id<0||+id>17||!w||!Array.isArray(w.items)||w.items.length!==4||!['started','complete','partial'].includes(w.status))throw Error('Invalid workout');
  for(const it of w.items){
   if(!ex[it.move]||!Number.isInteger(it.variant)||!ex[it.move].variants[it.variant]||!Number.isInteger(it.target)||it.target<1||it.target>60||!Number.isInteger(it.sets)||it.sets<1||it.sets>3||!Number.isInteger(it.rpe)||it.rpe<1||it.rpe>10||!Array.isArray(it.logs)||it.logs.length>it.sets||typeof it.level!=='string'||it.level.length>120)throw Error('Invalid exercise');
   for(const l of it.logs){if(l.skipped===true)continue;if(!Number.isInteger(l.count)||l.count<1||l.count>120||!Number.isInteger(l.rpe)||l.rpe<1||l.rpe>10||typeof l.level!=='string'||l.level.length>120)throw Error('Invalid set')}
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
function previous(move,id){
 for(let i=id-1;i>=0;i--){const w=data.workouts[i];if(!w)continue;const it=w.items.find(x=>x.move===move&&x.logs.some(l=>!l.skipped));if(it)return {it,id:i}}
 return null;
}
function prescription(move,id){
 const def=ex[move],week=schedule[id].week,prev=previous(move,id),base={move,variant:0,target:def.base,sets:def.sets,rpe:week===1?6:7,level:'Bodyweight',logs:[],hint:'Establish your starting point.'};
 if(!prev)return base;
 const old=prev.it,logs=old.logs.filter(l=>!l.skipped);
 if(ex[move].variants[old.variant]&&(ex[move].variants[old.variant].gear==='none'||(ex[move].variants[old.variant].gear==='band'&&data.equipment.band)||(ex[move].variants[old.variant].gear==='db'&&data.equipment.db))){base.variant=old.variant;base.level=old.level;base.target=old.target;}else return base;
 const comparable=logs.filter(l=>l.level===old.level);
 if(comparable.length===0)return base;
 const all=logs.length===old.sets&&old.logs.length===old.sets&&comparable.length===old.sets;
 const hardest=Math.max(...comparable.map(l=>l.rpe)),lowest=Math.min(...comparable.map(l=>l.count));
 const gear=ex[move].variants[base.variant].gear;
 base.hint='Repeat the target and aim for RPE '+base.rpe+'.';
 if(hardest>=base.rpe+2||lowest<old.target){base.target=Math.max(1,Math.min(old.target,lowest)-(timeUnit(base)?5:1));base.hint='Reduce the target slightly and keep the effort comfortable.';}
 else if(all&&hardest<base.rpe&&lowest>=old.target){
  if(gear!=='none'){base.hint='If comfortable, use the smallest available resistance increase. Record the actual resistance.';}
  else if(move==='push'&&base.variant===0&&week>=3&&lowest>=12&&hardest<=6){base.hint='You may try 5 regular push-ups if ready, or continue on your knees. Choose the variation before the first set.';base.target=Math.min(15,old.target+1);}
  else if(old.target<maxTarget(base)){base.target=Math.min(maxTarget(base),old.target+(timeUnit(base)?5:1));base.hint='Aim for '+valText(base,base.target)+' at RPE '+base.rpe+'.';}
  else base.hint='You have reached the repetition or hold cap. Continue here or select a suitable harder variation.';
 }
 return base;
}
function completedCount(){return Object.values(data.workouts).filter(w=>w.status==='complete'||w.status==='partial').length}
function nextId(){return schedule.find(s=>!data.workouts[s.id]||data.workouts[s.id].status==='started')?.id??null}
function totalSets(w){return w.items.reduce((n,it)=>n+it.sets,0)}
function loggedSets(w){return w.items.reduce((n,it)=>n+it.logs.length,0)}
function actualSets(w){return w.items.reduce((n,it)=>n+it.logs.filter(l=>!l.skipped).length,0)}
function currentItem(w){return w.items.findIndex(it=>it.logs.length<it.sets)}
function fmtTime(s){s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function elapsed(w){return Math.floor((w.elapsedMs||0)+(current!==null&&data.workouts[current]===w&&activeSince?Date.now()-activeSince:0))/1000}
function pauseSession(){if(current!==null&&activeSince){const w=data.workouts[current];w.elapsedMs=(w.elapsedMs||0)+Math.max(0,Date.now()-activeSince);activeSince=0;save()}}
function resumeSession(){if(current!==null&&!activeSince&&!document.hidden&&data.workouts[current].status==='started')activeSince=Date.now()}
function stopTimers(){clearInterval(sessionTicker);clearInterval(restTicker);clearInterval(holdTicker)}
function paintElapsed(w){clearInterval(sessionTicker);const tick=()=>{const el=document.querySelector('#elapsed');if(el)el.textContent=fmtTime(elapsed(w))};tick();sessionTicker=setInterval(tick,1000)}
function resetHold(){holdStart=0;holdAccum=0;clearInterval(holdTicker)}
function showExercise(ix){resetHold();selectedItem=ix;renderWorkout();window.scrollTo(0,0)}
function showOverview(){resumeSession();resetHold();selectedItem=null;renderWorkout();window.scrollTo(0,0)}
function nextSeq(w){return Math.max(0,...w.items.flatMap(it=>it.logs.map(l=>Number(l.seq)||0)))+1}
function stamp(w){return {at:new Date().toISOString(),seq:nextSeq(w)}}
function start(id){
 if(!data.workouts[id]){data.workouts[id]={status:'started',startedAt:new Date().toISOString(),items:schedule[id].moves.map(m=>prescription(m,id))};save();}
 pauseSession();current=id;selectedItem=null;resetHold();tab='today';resumeSession();render();window.scrollTo(0,0);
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
 '<section class="hero"><div class="row between"><p class="eyebrow">Progress</p><p class="small">'+done+' / 18 sessions</p></div><div class="bar"><i style="width:'+Math.round(done/18*100)+'%"></i></div>'+
 (s?'<div class="section"><p class="eyebrow">Week '+s.week+' of 6</p><h1>Session '+s.letter+'</h1><p class="sub">30 min</p></div><button class="btn block section" id="start">'+(w?'Resume workout':'Start workout')+'</button>':'<div class="section"><h1>Programme complete</h1></div><button class="btn block section" id="view-progress">View progress</button>')+
 '</section>'+
 '</div>';
 document.querySelector('#start')?.addEventListener('click',()=>start(n));document.querySelector('#view-progress')?.addEventListener('click',()=>go('progress'));
}
function renderPlan(){
 let html='<div class="page">'+head('Training plan');
 for(let w=1;w<=6;w++){
  const ss=schedule.filter(s=>s.week===w);
  html+='<section class="card weekgroup"><div class="weekhead"><h2>Week '+w+'</h2><span class="pill '+(w===1?'gold':'')+'">'+(w===1?'RPE 6':'RPE 7')+'</span></div>';
  for(const s of ss){const rec=data.workouts[s.id],status=rec?.status==='complete'?'Complete':rec?.status==='partial'?'Partial':rec?.status==='started'?'In progress':'Planned';
   html+='<button class="sessionline" data-session="'+s.id+'"><div class="grow"><h3>Session '+s.letter+'</h3><p class="small">'+(rec?actualSets(rec)+' sets logged':s.moves.map(m=>ex[m].name).join(' · '))+'</p></div><span class="pill '+(status==='Planned'?'neutral':'')+'">'+status+'</span></button>';
  }html+='</section>';
 }
 app.innerHTML=html+'</div>';app.querySelectorAll('[data-session]').forEach(b=>b.onclick=()=>{const id=+b.dataset.session,w=data.workouts[id];if(w?.status==='complete'||w?.status==='partial')sessionDetail(id);else previewSession(id)});
}
function previewSession(id){
 const s=schedule[id],w=data.workouts[id],items=w?.items||s.moves.map(m=>prescription(m,id));
 openModal('Week '+s.week+' · Session '+s.letter,'<p class="sub">30 minutes</p><div class="card section">'+items.map(it=>'<button class="listrow" data-guide="'+it.move+':'+it.variant+'" data-preview="'+id+'">'+pic(it,'thumb')+'<div class="grow"><h3>'+esc(label(it))+'</h3><p class="small">'+it.sets+' sets × '+valText(it,it.target)+' · RPE '+it.rpe+'</p></div><span class="chev">›</span></button>').join('')+'</div><div class="bottombuttons"><button class="btn block" id="start-preview">'+(w?'Resume workout':'Start workout')+'</button></div>');
 document.querySelector('#start-preview').onclick=()=>{closeModal();start(id)};
}
function workoutHeader(w,s,detail=false){
 return '<button class="text-btn backrow" id="leave">‹ '+(detail?'Session exercises':'Workout home')+'</button><p class="eyebrow">Week '+s.week+' · Session '+s.letter+'</p><div class="row between"><h1>Workout</h1><span class="pill">'+loggedSets(w)+' / '+totalSets(w)+' sets</span></div><div class="row between"><p class="small">Elapsed <strong id="elapsed">'+fmtTime(elapsed(w))+'</strong> / 30 min</p></div><div class="bar"><i style="width:'+loggedSets(w)/totalSets(w)*100+'%"></i></div><div id="restslot"></div>';
}
function exerciseRows(w){return w.items.map((it,ix)=>'<div class="exercise-row"><button class="listrow exercise-select" data-exercise="'+ix+'">'+pic(it,'thumb')+'<div class="grow"><h3>'+esc(label(it))+'</h3><p class="small">'+it.sets+' × '+valText(it,it.target)+' · RPE '+it.rpe+'</p><p class="small">'+it.logs.length+' / '+it.sets+' sets recorded</p></div><span class="pill '+(it.logs.length===it.sets?'':'neutral')+'">'+(it.logs.length===it.sets?'Done':it.logs.length?'Started':'Start')+'</span></button><button class="info-button" aria-label="'+esc(label(it))+' technique" data-guide="'+it.move+':'+it.variant+'">ⓘ</button></div>').join('')}
function bindSessionActions(w){
 document.querySelector('#undo')?.addEventListener('click',()=>{undoLast(w);showOverview()});
 document.querySelector('#finish-early')?.addEventListener('click',()=>{openModal('Finish this session?','<p class="sub">Unfinished sets will be marked as skipped. Your results will be kept.</p><div class="bottombuttons"><button id="confirm-early" class="btn">Finish early</button><button id="cancel-early" class="btn outline">Continue workout</button></div>');document.querySelector('#cancel-early').onclick=closeModal;document.querySelector('#confirm-early').onclick=()=>{for(const it of w.items)while(it.logs.length<it.sets)it.logs.push({skipped:true,target:it.target,targetRpe:it.rpe,...stamp(w)});w.restEnd=0;save();closeModal();showOverview()}});
}
function renderOverview(w,s){
 app.innerHTML='<div class="page">'+workoutHeader(w,s)+(loggedSets(w)===0?'<div class="muted-box section"><strong>5-minute warm-up</strong><br>Easy marching, arm circles and practice reps. Stop if you develop a headache, dizziness or unusual pain.</div>':'')+'<div class="section-title section"><h2>Choose an exercise</h2></div><section class="card">'+exerciseRows(w)+'</section><div class="row between section"><button class="text-btn" id="undo" '+(!loggedSets(w)?'disabled':'')+'>Undo last set</button><button class="text-btn danger-link" id="finish-early">Finish early</button></div></div>';
 document.querySelector('#leave').onclick=()=>go('today');
 app.querySelectorAll('[data-exercise]').forEach(b=>b.onclick=()=>showExercise(+b.dataset.exercise));
 bindSessionActions(w);paintRest(w);paintElapsed(w);
}
function lastComparable(it,id){
 const a=allLogs().filter(x=>x.id<id&&x.it.move===it.move&&x.it.variant===it.variant&&x.l.level===it.level);
 if(!a.length)return null;
 const lastId=Math.max(...a.map(x=>x.id));return {id:lastId,logs:a.filter(x=>x.id===lastId).map(x=>x.l)};
}
function prevCard(it,id){
 const same=lastComparable(it,id),prev=previous(it.move,id),p=same||prev&&{id:prev.id,logs:prev.it.logs.filter(l=>!l.skipped)};
 if(!p?.logs.length)return '<p class="small section">'+esc(it.hint)+'</p>';
 const old=schedule[p.id];return '<div class="muted-box section"><strong>'+ (same?'Previous comparable performance':'Previous performance (different variation or resistance)')+'</strong><p class="small">Week '+old.week+' · Session '+old.letter+(same?'':' · '+esc(label(prev.it)))+'</p><div class="prior-sets">'+p.logs.map(l=>'<div><span>'+esc(l.level)+'</span><strong>'+l.count+' · RPE '+l.rpe+'</strong></div>').join('')+'</div><p class="small">'+esc(it.hint)+'</p></div>';
}
function logRows(it){return it.logs.map((l,i)=>'<button class="set-entry" data-edit-set="'+i+'"><span>Set '+(i+1)+'</span><strong>'+(l.skipped?'Skipped':l.count+' '+esc(unit(it))+' · RPE '+l.rpe)+'</strong><span class="chev">Edit ›</span></button>').join('')}
function renderWorkout(){
 stopTimers();
 const id=current,w=data.workouts[id],s=schedule[id];
 if(selectedItem===null){if(currentItem(w)<0){renderFinish(w,s);return}renderOverview(w,s);return}
 const ix=selectedItem,it=w.items[ix],count=it.logs.length+1,done=it.logs.length>=it.sets,gear=ex[it.move].variants[it.variant].gear;
 app.innerHTML='<div class="page">'+workoutHeader(w,s,true)+'<section class="card section"><div class="row between"><h2>'+esc(label(it))+'</h2><button class="text-btn" id="details">Technique ›</button></div><details class="demo"><summary>Exercise demonstration</summary>'+pic(it)+'</details><div class="workout-actions"><button class="text-btn" id="adjust">Change exercise / target ›</button></div>'+
 '<div class="sets">'+Array.from({length:it.sets},(_,i)=>'<span class="'+(i<it.logs.length?(it.logs[i].skipped?'skipped':'done'):i===it.logs.length?'current':'')+'">'+(i<it.logs.length?(it.logs[i].skipped?'Skip':'✓ '+it.logs[i].count):'Set '+(i+1))+'</span>').join('')+'</div>'+
 '<div class="stats"><div class="stat"><span>Target '+(timeUnit(it)?'hold':'reps')+'</span><strong>'+it.target+'</strong><span>'+unit(it)+'</span></div><div class="stat"><span>Target RPE</span><strong>'+it.rpe+'</strong><span>'+ (timeUnit(it)?'Hold effort':(10-it.rpe)+' reps in reserve (approx.)')+'</span></div></div>'+prevCard(it,id)+
 (it.logs.length?'<div class="section"><h3>Recorded sets</h3>'+logRows(it)+'</div>':'')+
 (done?'<button class="btn block section" id="return-exercises">Session exercises</button>':'<div class="set-card"><h3>Record set '+count+'</h3>'+
 (timeUnit(it)?'<div class="hold-box section"><div class="row between"><div><p class="small">Hold timer'+(unit(it).includes('side')?' (time each side)':'')+'</p><strong id="hold-clock">0:00</strong></div><button class="btn secondary" id="hold-toggle">Start</button><button class="text-btn" id="hold-reset">Reset</button></div><p class="small" id="hold-status">Target: '+it.target+' seconds'+(unit(it).includes('side')?'. Record the shorter hold.':'')+'</p></div>':'')+
 '<div class="field"><label for="count">Actual '+unit(it)+'</label><div class="stepper"><button id="minus" aria-label="Decrease">−</button><input id="count" type="number" min="1" max="120" inputmode="numeric" value="'+it.target+'" aria-label="Actual '+unit(it)+'"><button id="plus" aria-label="Increase">+</button></div></div>'+
 (gear!=='none'?'<div class="field"><label for="level">'+(gear==='db'?'Resistance including units (e.g. 5 kg each)':'Band and tension (e.g. red, medium stretch)')+'</label><input id="level" maxlength="120" placeholder="Record resistance" value="'+esc(it.level==='Bodyweight'?'':it.level)+'"></div>':'')+
 '<div class="field"><div class="row between"><label>Actual RPE</label><button class="text-btn" id="rpehelp">What is RPE?</button></div><div class="rpe-grid">'+Array.from({length:10},(_,i)=>'<button type="button" data-rpe="'+(i+1)+'" aria-pressed="false">'+(i+1)+'</button>').join('')+'</div><p class="small" id="rpe-description">Choose your effort after finishing the set.</p></div>'+
 '<button class="btn block" id="log">Save set</button><div class="row between"><button class="text-btn" id="skip">Skip set</button><button class="text-btn" id="return-exercises">Switch exercise ›</button></div></div>')+'</section></div>';
 document.querySelector('#leave').onclick=showOverview;document.querySelector('#return-exercises').onclick=showOverview;document.querySelector('#details').onclick=()=>guideModal(it.move,it.variant);document.querySelector('#adjust').onclick=()=>editItem(id,ix);
 app.querySelectorAll('[data-edit-set]').forEach(b=>b.onclick=()=>editLog(id,ix,+b.dataset.editSet,()=>renderWorkout()));
 paintRest(w);paintElapsed(w);if(done)return;
 document.querySelector('#rpehelp').onclick=rpeModal;
 const input=document.querySelector('#count');document.querySelector('#minus').onclick=()=>input.value=Math.max(1,(+input.value||1)-(timeUnit(it)?5:1));document.querySelector('#plus').onclick=()=>input.value=Math.min(120,(+input.value||1)+(timeUnit(it)?5:1));
 if(timeUnit(it))bindHold(it,input);
 let rated=null;app.querySelectorAll('[data-rpe]').forEach(b=>b.onclick=()=>{rated=+b.dataset.rpe;app.querySelectorAll('[data-rpe]').forEach(k=>{k.classList.toggle('selected',k===b);k.setAttribute('aria-pressed',String(k===b))});document.querySelector('#rpe-description').textContent=rpeText(rated)});
 document.querySelector('#log').onclick=()=>{if(holdStart){showToast('Stop the hold timer first.');return}const number=+input.value;if(rated===null){showToast('Select your actual RPE.');return}if(!Number.isInteger(number)||number<1||number>120){showToast('Enter a valid number.');input.focus();return}const level=gear==='none'?'Bodyweight':document.querySelector('#level').value.trim();if(!level){showToast('Enter the resistance used.');document.querySelector('#level').focus();return}
  const oldBest=bestBefore(it.move,it.variant,level,id);const prior=allLogs().filter(x=>x.id<id&&x.it.move===it.move&&x.it.variant===it.variant&&x.l.level===level&&x.l.count===number);const easier=prior.length&&rated<Math.min(...prior.map(x=>x.l.rpe));it.level=level;it.logs.push({count:number,rpe:rated,level,target:it.target,targetRpe:it.rpe,...stamp(w)});w.restEnd=Date.now()+data.restSeconds*1000;const saved=save();if(saved)showToast(oldBest!==null&&number>oldBest?'New personal best!':easier?'Same performance, lower effort!':'Set saved');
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
 openModal('Edit set '+(setIndex+1),'<p class="sub">'+esc(label(it))+'</p><div class="field"><label for="edit-status">Set status</label><select id="edit-status"><option value="recorded" '+(!l.skipped?'selected':'')+'>Recorded</option><option value="skipped" '+(l.skipped?'selected':'')+'>Skipped</option></select></div><div id="edit-fields"><div class="field"><label for="edit-count">Actual '+unit(it)+'</label><input id="edit-count" type="number" min="1" max="120" inputmode="numeric" value="'+(l.count||it.target)+'"></div><div class="field"><label for="edit-rpe">Actual RPE</label><select id="edit-rpe">'+Array.from({length:10},(_,i)=>'<option '+((l.rpe||it.rpe)===i+1?'selected':'')+'>'+(i+1)+'</option>').join('')+'</select></div>'+(gear==='none'?'':'<div class="field"><label for="edit-level">Resistance</label><input id="edit-level" maxlength="120" value="'+esc(l.level||it.level||'')+'"></div>')+'</div><div class="bottombuttons"><button class="btn" id="save-log-edit">Save changes</button><button class="btn outline" id="cancel-log-edit">Cancel</button></div>');
 const status=document.querySelector('#edit-status'),fields=document.querySelector('#edit-fields');const toggle=()=>fields.hidden=status.value==='skipped';status.onchange=toggle;toggle();
 document.querySelector('#cancel-log-edit').onclick=()=>{closeModal();back()};
 document.querySelector('#save-log-edit').onclick=()=>{const skipped=status.value==='skipped',n=+document.querySelector('#edit-count').value,r=+document.querySelector('#edit-rpe').value,level=gear==='none'?'Bodyweight':document.querySelector('#edit-level').value.trim();if(!skipped&&(!Number.isInteger(n)||n<1||n>120||!level)){showToast('Enter valid repetitions or seconds and resistance.');return}const edited={target:l.target??it.target,targetRpe:l.targetRpe??it.rpe,at:l.at||new Date().toISOString(),seq:l.seq,editedAt:new Date().toISOString()};it.logs[setIndex]=skipped?{...edited,skipped:true}:{...edited,count:n,rpe:r,level};it.level=[...it.logs].reverse().find(l=>!l.skipped)?.level|| (gear==='none'?'Bodyweight':'');if(w.status!=='started')w.status=actualSets(w)===totalSets(w)?'complete':'partial';save();closeModal();back();showToast('Set updated')};
}
function editItem(id,ix){
 const w=data.workouts[id],it=w.items[ix],v=ex[it.move].variants[it.variant],started=it.logs.length>0,canSwap=data.equipment.band&&!started&&it.move==='bridge';
 const options=ex[it.move].variants.map((x,i)=>({x,i})).filter(({x,i})=>i===it.variant||x.gear==='none'||(x.gear==='band'&&data.equipment.band)||(x.gear==='db'&&data.equipment.db)).filter(({i})=>!(it.move==='push'&&schedule[id].week<=2&&i!==0));
 openModal('Adjust exercise',
 (started?'<p class="notice section">Exercise variation locked after the first set.</p>':'<div class="field"><label for="variation">Variation</label><select id="variation">'+options.map(({x,i})=>'<option value="'+i+'" '+(i===it.variant?'selected':'')+'>'+esc(x.name)+'</option>').join('')+'</select></div>')+
 '<div class="field"><label for="target" id="target-label">Target '+unit(it)+'</label><input id="target" type="number" inputmode="numeric" min="1" max="'+maxTarget(it)+'" value="'+it.target+'"></div><div class="field"><label for="target-rpe">Target RPE (5–7)</label><select id="target-rpe">'+[5,6,7].map(r=>'<option '+(r===it.rpe?'selected':'')+'>'+r+'</option>').join('')+'</select></div>'+
 '<div class="bottombuttons"><button class="btn" id="save-adjust">Save changes</button>'+(canSwap?'<button class="btn secondary" id="swap-row">Replace glute bridge with band row</button>':'')+'</div>');
 document.querySelector('#variation')?.addEventListener('change',e=>{const v=+e.target.value;document.querySelector('#target-label').textContent='Target '+unit({...it,variant:v});if(it.move==='push'&&v===1)document.querySelector('#target').value=5;if(it.move==='bridge'&&v===1)document.querySelector('#target').value=8;if(ex[it.move].variants[v].gear!=='none'&&v!==it.variant)document.querySelector('#target').value=Math.min(8,it.target);});
 document.querySelector('#save-adjust').onclick=()=>{let target=+document.querySelector('#target').value;const vari=started?it.variant:+document.querySelector('#variation').value;if(!Number.isInteger(target)||target<1||target>maxTarget(it)){showToast('Enter a target within the allowed range.');return}if(it.variant!==vari){it.variant=vari;it.level=ex[it.move].variants[vari].gear==='none'?'Bodyweight':'';it.hint='Establish a baseline for this variation.'}it.target=target;it.rpe=+document.querySelector('#target-rpe').value;save();closeModal();renderWorkout()};
 document.querySelector('#swap-row')?.addEventListener('click',()=>{w.items[ix]=prescription('row',id);resetHold();save();closeModal();renderWorkout()});
}
function rpeText(n){return n===10?'Maximum effort: no more good reps.':n===9?'Very hard: about 1 more rep.':n===8?'Hard: about 2 more reps.':n===7?'Challenging: about 3 more reps.':n===6?'Moderate: about 4 more reps.':n===5?'Comfortable: about 5 more reps.':n===4?'Easy: plenty of reps remaining.':'Very easy: plenty of reps remaining.'}
function rpeModal(){openModal('Rate your effort','<p class="sub">Rate the final repetition of the set. For holds, rate how challenging the hold felt. Keep breathing and stop before your form breaks down.</p><div class="card section">'+[4,5,6,7,8,9,10].map(n=>'<div class="listrow"><span class="dayletter">'+n+'</span><p>'+rpeText(n)+'</p></div>').join('')+'</div><p class="small section">The programme generally targets RPE 6–7. There is no need to train to failure.</p>')}
function renderFinish(w,s){
 const partial=actualSets(w)<totalSets(w);
 pauseSession();app.innerHTML='<div class="page">'+head('Session finished','Week '+s.week+' · Session '+s.letter)+'<div class="hero"><p class="eyebrow">Sets recorded</p><h1>'+actualSets(w)+' / '+totalSets(w)+'</h1><p class="sub">'+(partial?'Partial session':'All sets completed')+'</p></div><div class="section card"><h2>Cool-down</h2><p class="sub">Take a few minutes to settle your breathing and move gently.</p></div><div class="section card"><h2>Summary</h2>'+w.items.map((it,ix)=>'<button class="listrow" data-review="'+ix+'"><div class="grow"><strong>'+esc(label(it))+'</strong><p class="small">'+(it.logs.some(l=>!l.skipped)?it.logs.filter(l=>!l.skipped).map(l=>l.count).join(', ')+' '+unit(it):'Skipped')+'</p></div><span class="chev">›</span></button>').join('')+'<div class="field"><label for="notes">Optional notes</label><input id="notes" maxlength="300" placeholder="How did you feel?" value="'+esc(w.notes||'')+'"></div><button class="btn block" id="done">Save session</button><button class="text-btn" id="finish-undo">Undo last set</button></div></div>';
 app.querySelectorAll('[data-review]').forEach(b=>b.onclick=()=>showExercise(+b.dataset.review));document.querySelector('#done').onclick=()=>{w.notes=document.querySelector('#notes').value;w.finishedAt=new Date().toISOString();pauseSession();w.status=partial?'partial':'complete';w.restEnd=0;save();go('today');showToast('Session saved')};document.querySelector('#finish-undo').onclick=()=>{undoLast(w);showOverview()};
}
function guideContent(move,v){const def=ex[move],it={move,variant:v},variant=def.variants[v];return pic(it)+'<div class="row between"><p class="small">'+esc(def.muscles)+'</p><span class="pill neutral">'+gearName(variant.gear)+'</span></div><ol class="guide-cues">'+variant.cues.map(c=>'<li>'+esc(c)+'</li>').join('')+'</ol>'}
function guideModal(move,v,returnPreview=null){openModal(ex[move].variants[v].name,guideContent(move,v)+(returnPreview===null?'':'<button class="btn block section" id="guideclose">Back to session</button>'),returnPreview===null?closeModal:()=>previewSession(returnPreview));if(returnPreview!==null)document.querySelector('#guideclose').onclick=()=>previewSession(returnPreview)}
function libraryEntries(){return Object.entries(ex).flatMap(([m,d])=>d.variants.map((v,i)=>({m,v,i}))).filter(({m,v})=>(libraryGear==='all'||v.gear===libraryGear)&&(libraryGroup==='all'||muscleGroup(m)===libraryGroup)&&(!librarySearch||[v.name,ex[m].muscles,gearName(v.gear)].join(' ').toLowerCase().includes(librarySearch.toLowerCase())))}
function paintLibrary(){const items=libraryEntries(),list=document.querySelector('#library-list');if(!list)return;list.innerHTML=items.length?items.map(({m,v,i})=>'<button class="listrow" data-guide="'+m+':'+i+'">'+pic({move:m,variant:i},'thumb')+'<div class="grow"><strong>'+esc(v.name)+'</strong><p class="small">'+esc(ex[m].muscles)+' · '+gearName(v.gear)+'</p></div><span class="chev">›</span></button>').join(''):'<p class="empty">No matching exercises.</p>';document.querySelector('#library-count').textContent=items.length+' exercises'}
function renderGuide(){app.innerHTML='<div class="page">'+head('Exercises')+'<div class="field"><label class="screenreader" for="library-search">Search exercises</label><input id="library-search" type="search" placeholder="Search exercises" value="'+esc(librarySearch)+'"></div><div class="inline-btns filters"><div class="field"><label for="library-gear">Equipment</label><select id="library-gear">'+[['all','All equipment'],['none','Bodyweight'],['band','Bands'],['db','Dumbbells']].map(([k,v])=>'<option value="'+k+'" '+(libraryGear===k?'selected':'')+'>'+v+'</option>').join('')+'</select></div><div class="field"><label for="library-group">Muscle group</label><select id="library-group">'+['all','Legs','Upper body','Core'].map(k=>'<option value="'+k+'" '+(libraryGroup===k?'selected':'')+'>'+(k==='all'?'All groups':k)+'</option>').join('')+'</select></div></div><div class="row between"><p class="small" id="library-count"></p><button class="text-btn" id="rpe-guide">RPE scale</button></div><section class="card" id="library-list"></section></div>';paintLibrary();document.querySelector('#library-search').oninput=e=>{librarySearch=e.target.value;paintLibrary()};document.querySelector('#library-gear').onchange=e=>{libraryGear=e.target.value;paintLibrary()};document.querySelector('#library-group').onchange=e=>{libraryGroup=e.target.value;paintLibrary()};document.querySelector('#rpe-guide').onclick=rpeModal}
function allLogs(){const result=[];for(const s of schedule){const w=data.workouts[s.id];if(!w)continue;w.items.forEach((it,exerciseIndex)=>it.logs.forEach((l,setIndex)=>{if(!l.skipped)result.push({id:s.id,week:s.week,day:s.letter,w,it,l,exerciseIndex,setIndex})}))}return result}
function bestBefore(move,variant,level,id){const a=allLogs().filter(x=>x.id<id&&x.it.move===move&&x.it.variant===variant&&x.l.level===level).map(x=>x.l.count);return a.length?Math.max(...a):null}
function groupKey(x){return JSON.stringify([x.it.variant,x.l.level])}
function renderProgress(){
 const logs=allLogs(),done=completedCount(),n=logs.length;
 const groups=new Map();for(const r of logs.filter(x=>x.it.move===progressMove)){const k=groupKey(r);if(!groups.has(k))groups.set(k,{label:label(r.it)+' · '+r.l.level,records:[]});groups.get(k).records.push(r)}
 if(!groups.has(progressKey))progressKey=groups.keys().next().value||'';
 const series=groups.get(progressKey),points=[];
 if(series){const byId=new Map();for(const x of series.records){const p=byId.get(x.id);if(!p||x.l.count>p.count||(x.l.count===p.count&&x.l.rpe<p.rpe))byId.set(x.id,{id:x.id,count:x.l.count,rpe:x.l.rpe,week:x.week,day:x.day});}points.push(...byId.values());points.sort((a,b)=>a.id-b.id);}
 const peak=points.length?Math.max(...points.map(p=>p.count)):0;const first=points[0],last=points[points.length-1];
 app.innerHTML='<div class="page">'+head('Progress')+'<div class="stats section"><div class="stat"><span>Sessions finished</span><strong>'+done+' / 18</strong></div><div class="stat"><span>Sets completed</span><strong>'+n+'</strong></div></div><div class="card section"><h2>Exercise progress</h2><div class="field"><label for="exercise-select">Exercise</label><select id="exercise-select">'+Object.entries(ex).filter(([m,d])=>!d.libraryOnly&&(m!=='row'||data.equipment.band||logs.some(x=>x.it.move==='row'))).map(([k,v])=>'<option value="'+k+'" '+(k===progressMove?'selected':'')+'>'+v.name+'</option>').join('')+'</select></div>'+
 (series?'<div class="field"><label for="variant-select">Comparable variation and resistance</label><select id="variant-select">'+[...groups].map(([k,v])=>'<option value="'+esc(k)+'" '+(k===progressKey?'selected':'')+'>'+esc(v.label)+'</option>').join('')+'</select></div><div class="stats"><div class="stat"><span>First best set</span><strong>'+first.count+'</strong><span>'+unit(series.records[0].it)+'</span></div><div class="stat"><span>Personal best</span><strong>'+peak+'</strong><span>'+unit(series.records[0].it)+'</span></div></div><h3 class="section">Best set</h3><canvas class="chart" id="chart" aria-label="Best set per workout"></canvas><h3 class="section">Effort of best set (RPE)</h3><canvas class="chart" id="rpe-chart" aria-label="RPE of best set per workout"></canvas><p class="small">Compare reps or hold time and effort at the same variation and resistance.</p><div class="tablewrap section"><table><thead><tr><th>Session</th><th>Best set</th><th>RPE</th></tr></thead><tbody>'+points.map(p=>'<tr><td>Week '+p.week+' · '+p.day+'</td><td>'+p.count+'</td><td>'+p.rpe+'</td></tr>').join('')+'</tbody></table></div>':'<div class="empty">Complete an exercise to start seeing your progress here.</div>')+'</div>'+resistanceHistory(logs,progressMove)+
 '<div class="section-title section"><h2>Training history</h2></div><div class="card">'+(Object.values(data.workouts).some(w=>w.status!=='started')?schedule.filter(s=>data.workouts[s.id]&&data.workouts[s.id].status!=='started').reverse().map(s=>{const w=data.workouts[s.id];return '<button class="listrow" data-history="'+s.id+'"><div class="grow"><strong>Week '+s.week+' · Session '+s.letter+'</strong><p class="small">'+actualSets(w)+' sets · '+(w.status==='complete'?'Complete':'Partial')+'</p></div><span class="chev">›</span></button>'}).join(''):'<p class="empty">Your completed sessions will appear here.</p>')+'</div></div>';
 document.querySelector('#exercise-select').onchange=e=>{progressMove=e.target.value;progressKey='';loadKey='';renderProgress()};
 document.querySelector('#variant-select')?.addEventListener('change',e=>{progressKey=e.target.value;renderProgress()});app.querySelectorAll('[data-history]').forEach(b=>b.onclick=()=>sessionDetail(+b.dataset.history));if(series){drawChart(points,'chart','count');drawChart(points,'rpe-chart','rpe');}paintLoadChart(logs,progressMove);
}
function drawChart(points,canvasId='chart',metric='count'){
 const c=document.querySelector('#'+canvasId);if(!c||!points.length)return;const rect=c.getBoundingClientRect(),dpr=Math.min(3,devicePixelRatio||1),W=rect.width,H=205;c.width=W*dpr;c.height=H*dpr;const ctx=c.getContext('2d');ctx.scale(dpr,dpr);const pad={l:40,r:12,t:15,b:32};let hi=Math.max(...points.map(p=>p[metric])),lo=0,step=metric==='rpe'?2:Math.max(1,Math.ceil(hi/4));hi=metric==='rpe'?10:Math.max(step*4,hi);const x=i=>pad.l+(points.length===1?(W-pad.l-pad.r)/2:i/(points.length-1)*(W-pad.l-pad.r));const y=v=>pad.t+(hi-v)/(hi-lo)*(H-pad.t-pad.b);
 ctx.font='11px -apple-system, Arial';ctx.fillStyle='#657972';ctx.textAlign='right';for(let j=0;j<=hi/step;j++){const v=step*j,yy=y(v);ctx.fillText(String(v),pad.l-7,yy+4);ctx.strokeStyle='#e1e8e1';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(pad.l,yy);ctx.lineTo(W-pad.r,yy);ctx.stroke()}
 ctx.strokeStyle='#236650';ctx.lineWidth=2.5;ctx.beginPath();points.forEach((p,i)=>i===0?ctx.moveTo(x(i),y(p[metric])):ctx.lineTo(x(i),y(p[metric])));ctx.stroke();points.forEach((p,i)=>{ctx.beginPath();ctx.arc(x(i),y(p[metric]),4,0,Math.PI*2);ctx.fillStyle='#236650';ctx.fill();if(i===0||i===points.length-1||points.length<=5){ctx.fillStyle='#657972';ctx.textAlign='center';ctx.fillText('W'+p.week+p.day,x(i),H-9)}})
}
function parsedLoad(level){const m=String(level).trim().match(/^(\d+(?:[.,]\d+)?)\s*(kg|lb|lbs)(?:\s*(each|total))?$/i);if(!m)return null;const n=Number(m[1].replace(',','.'));return Number.isFinite(n)&&n>0?{n,basis:(m[2].toLowerCase()==='lbs'?'lb':m[2].toLowerCase())+(m[3]?' '+m[3].toLowerCase():' (as logged)')}:null}
function loadGroups(logs,move){const groups=new Map();for(const x of logs.filter(x=>x.it.move===move&&ex[move].variants[x.it.variant].gear==='db')){const value=parsedLoad(x.l.level);if(!value)continue;const key=JSON.stringify([x.it.variant,value.basis]);if(!groups.has(key))groups.set(key,{label:label(x.it)+' · '+value.basis,points:new Map()});const points=groups.get(key).points,old=points.get(x.id);if(!old||value.n>old.load)points.set(x.id,{id:x.id,week:x.week,day:x.day,load:value.n})}return groups}
function paintLoadChart(logs,move){const groups=loadGroups(logs,move),select=document.querySelector('#load-select');if(!select||!groups.size)return;const points=[...groups.get(loadKey).points.values()].sort((a,b)=>a.id-b.id);drawChart(points,'load-chart','load');select.onchange=e=>{loadKey=e.target.value;renderProgress()}}
function resistanceHistory(logs,move){
 const rows=logs.filter(x=>x.it.move===move&&ex[move].variants[x.it.variant].gear!=='none');if(!rows.length)return '';
 const groups=new Map();for(const x of rows){const k=JSON.stringify([x.id,x.it.variant,x.l.level]);let p=groups.get(k);if(!p||x.l.count>p.l.count||x.l.count===p.l.count&&x.l.rpe<p.l.rpe)groups.set(k,x)}
 const numeric=loadGroups(logs,move);if(!numeric.has(loadKey))loadKey=numeric.keys().next().value||'';
 const chart=numeric.size?'<div class="field"><label for="load-select">Dumbbell resistance</label><select id="load-select">'+[...numeric].map(([key,g])=>'<option value="'+esc(key)+'" '+(key===loadKey?'selected':'')+'>'+esc(g.label)+'</option>').join('')+'</select></div><canvas class="chart" id="load-chart" aria-label="Highest recorded dumbbell resistance per session"></canvas><p class="small">Highest logged weight per session for the selected variation and units.</p>':'';
 return '<div class="card section"><h2>Resistance history</h2>'+chart+'<div class="tablewrap"><table><thead><tr><th>Session</th><th>Variation</th><th>Resistance</th><th>Best set</th><th>RPE</th></tr></thead><tbody>'+[...groups.values()].map(x=>'<tr><td>W'+x.week+x.day+'</td><td>'+esc(label(x.it))+'</td><td>'+esc(x.l.level)+'</td><td>'+x.l.count+'</td><td>'+x.l.rpe+'</td></tr>').join('')+'</tbody></table></div></div>';
}
function sessionDetail(id){
 const w=data.workouts[id],s=schedule[id];openModal('Week '+s.week+' · Session '+s.letter,'<p class="sub">'+actualSets(w)+' sets recorded · '+(w.status==='complete'?'Complete':'Partial')+(w.elapsedMs?' · '+fmtTime(w.elapsedMs/1000):'')+'</p>'+w.items.map((it,ix)=>'<div class="card section"><h3>'+esc(label(it))+'</h3><p class="small">Target: '+it.sets+' × '+valText(it,it.target)+' · RPE '+it.rpe+'</p>'+it.logs.map((l,i)=>'<button class="set-entry" data-history-edit="'+ix+':'+i+'"><span>Set '+(i+1)+'</span><div class="grow"><strong>'+(l.skipped?'Skipped':l.count+' '+esc(unit(it))+' · RPE '+l.rpe)+'</strong>'+(l.level?'<p class="small">'+esc(l.level)+'</p>':'')+'</div><span class="chev">Edit ›</span></button>').join('')+'</div>').join('')+(w.notes?'<p class="section"><strong>Notes:</strong> '+esc(w.notes)+'</p>':''));
 modalRoot.querySelectorAll('[data-history-edit]').forEach(b=>b.onclick=()=>{const [ix,i]=b.dataset.historyEdit.split(':').map(Number);editLog(id,ix,i,()=>{render();sessionDetail(id)})});
}
function dl(name,content,type){const blob=new Blob([content],{type});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),15000);showToast('Export prepared')}
function exportCSV(){
 const rows=[['Week','Session','Date','Exercise','Variation','Set','Target reps or seconds','Unit','Target RPE','Actual reps or seconds','Actual RPE','Resistance','Set status','Session status','Notes']];
 for(const s of schedule){const w=data.workouts[s.id];if(!w)continue;for(const it of w.items){for(let i=0;i<it.sets;i++){const l=it.logs[i];if(!l)continue;rows.push([s.week,s.letter,l.at||'',ex[it.move].name,label(it),i+1,l.target??it.target,unit(it),l.targetRpe??it.rpe,l.skipped?'':l.count,l.skipped?'':l.rpe,l.level||'',l.skipped?'Skipped':'Recorded',w.status,w.notes||''])}}}
 const quote=x=>{let y=String(x??'');if(/^[=+\-@]/.test(y))y="'"+y;return '"'+y.replace(/"/g,'""')+'"'};dl('workout-tracker.csv','\ufeff'+rows.map(r=>r.map(quote).join(',')).join('\r\n'),'text/csv;charset=utf-8');
}
function settings(){
 openModal('Settings','<div class="card settings-options"><h3>Equipment available</h3><label class="listrow"><div class="grow"><strong>Resistance bands</strong><p class="small">Band squats and rows</p></div><input type="checkbox" id="band" '+(data.equipment.band?'checked':'')+'></label><label class="listrow"><div class="grow"><strong>Dumbbells</strong><p class="small">Weighted squats, lunges and glute bridges</p></div><input type="checkbox" id="db" '+(data.equipment.db?'checked':'')+'></label><p class="small" style="margin-top:10px">Choose a variation under Change exercise / target before your first set.</p></div><div class="card section"><div class="field rest-setting"><label for="rest-seconds">Rest between sets</label><select id="rest-seconds">'+[30,45,60,75,90,120,150,180].map(n=>'<option value="'+n+'" '+(n===data.restSeconds?'selected':'')+'>'+fmtTime(n)+'</option>').join('')+'</select></div></div><div class="section"><button class="btn block" id="csv">Export training CSV</button></div>');
 document.querySelector('#band').onchange=e=>{data.equipment.band=e.target.checked;save();if(current===null)render()};
 document.querySelector('#db').onchange=e=>{data.equipment.db=e.target.checked;save();if(current===null)render()};
 document.querySelector('#rest-seconds').onchange=e=>{data.restSeconds=+e.target.value;save()};document.querySelector('#csv').onclick=exportCSV;
}
document.querySelectorAll('.nav button').forEach(b=>b.onclick=()=>go(b.dataset.tab));document.querySelector('#settings-button').onclick=settings;
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-guide]');if(!b)return;const [m,v]=b.dataset.guide.split(':');if(ex[m]?.variants[+v])guideModal(m,+v,b.dataset.preview===undefined?null:+b.dataset.preview)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseSession();else resumeSession()});
window.addEventListener('pagehide',pauseSession);
window.addEventListener('pageshow',resumeSession);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
render();
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{}))}
if(navigator.storage?.persist)navigator.storage.persist().catch(()=>{});
