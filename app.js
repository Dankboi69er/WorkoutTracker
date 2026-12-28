'use strict';
const VERSION='1.0.0', KEY='six-weeks-v1';
const ex={
 squat:{name:'Squat',unit:'reps',base:12,sets:3,muscles:'Quads and glutes',variants:[
  {name:'Bodyweight squat',pic:'a tl',gear:'none',cues:['Stand with your feet about shoulder-width apart.','Bend your knees and hips, keeping your feet flat.','Lower only as far as comfortable, then stand tall.']},
  {name:'Paused bodyweight squat',pic:'a tl',gear:'none',cues:['Lower with the usual squat technique.','Pause for two seconds at a comfortable depth, keeping feet flat.','Stand up smoothly.']},
  {name:'Band squat',pic:'a tl',gear:'band',cues:['Stand securely on a suitable band and hold its ends close to the shoulders.','Squat with the same technique as the bodyweight version.','Keep an even, controlled tension. Check the band for damage first.']},
  {name:'Goblet squat',pic:'a tl',gear:'db',cues:['Hold one dumbbell close to your chest with both hands.','Squat with your feet flat and knees following the direction of your toes.','Stand tall without rushing.']}]},
 push:{name:'Push-up',unit:'reps',base:8,sets:3,muscles:'Chest, shoulders and triceps',variants:[
  {name:'Knee push-up',pic:'a tr',gear:'none',cues:['Place your hands slightly wider than your shoulders, with knees on the floor.','Keep a straight line from shoulders to knees.','Bend your elbows to lower your chest, then push back up.']},
  {name:'Regular push-up',pic:'b br',gear:'none',cues:['Start on your toes and hands, with hands slightly wider than shoulders.','Keep your body straight and lower your chest with control.','Push back to the start without letting your hips sag.']}]},
 lunge:{name:'Reverse lunge',unit:'reps per leg',base:8,sets:3,muscles:'Quads, glutes and balance',variants:[
  {name:'Reverse lunge',pic:'a bl',gear:'none',cues:['Stand tall, step one foot backwards and bend both knees.','Keep your front foot flat and torso controlled.','Push through your front foot and return to standing. Alternate legs. Count reps per leg.']},
  {name:'Paused reverse lunge',pic:'a bl',gear:'none',cues:['Step back into a comfortable reverse lunge.','Pause for two seconds near the bottom while balanced.','Return to standing and alternate legs.']},
  {name:'Dumbbell reverse lunge',pic:'a bl',gear:'db',cues:['Hold a dumbbell in each hand by your sides.','Step back and bend both knees with your front foot flat.','Return to standing with control. Count reps per leg.']}]},
 bridge:{name:'Glute bridge',unit:'reps',base:12,sets:3,muscles:'Glutes and hamstrings',variants:[
  {name:'Glute bridge',pic:'a br',gear:'none',cues:['Lie on your back with knees bent and feet flat.','Press through your feet and lift your hips until shoulders, hips and knees form a line.','Lower your hips slowly without overarching your lower back.']},
  {name:'Single-leg glute bridge',pic:'a br',gear:'none',unit:'reps per leg',cues:['Start in the regular bridge position. Lift one foot off the floor.','Drive through the planted foot and keep the hips level.','Lower slowly. Complete the same number of reps on each side.']},
  {name:'Weighted glute bridge',pic:'a br',gear:'db',cues:['Place a dumbbell securely across your hips and hold it in place.','Drive through both feet to lift your hips.','Lower slowly and keep the weight controlled.']}]},
 plank:{name:'Plank',unit:'seconds',base:20,sets:2,muscles:'Core and shoulders',variants:[
  {name:'Forearm plank',pic:'b tl',gear:'none',cues:['Rest on your forearms and toes, with elbows under shoulders.','Keep your head, hips and heels in a straight line.','Breathe normally and stop the hold when you cannot maintain position.']}]},
 deadbug:{name:'Dead bug',unit:'reps per side',base:8,sets:2,muscles:'Core and trunk control',variants:[
  {name:'Dead bug',pic:'b tr',gear:'none',cues:['Lie on your back with arms pointing up and knees bent above your hips.','Slowly lower one arm and the opposite leg, keeping your lower back steady.','Return and alternate sides. Count reps per side.']}]},
 side:{name:'Side plank',unit:'seconds per side',base:15,sets:2,muscles:'Lateral core and shoulders',variants:[
  {name:'Knee side plank',pic:'b bl',gear:'none',cues:['Lie on your side with knees bent, elbow directly below your shoulder.','Lift your hips and make a straight line from shoulders to knees.','Hold while breathing normally, then repeat on the other side.']},
  {name:'Side plank',pic:'b bl',gear:'none',cues:['Lie on your side, elbow below your shoulder, with legs extended.','Lift your hips to create a straight line from head to feet.','Hold while breathing normally, then repeat on the other side.']}]},
 row:{name:'Band row',unit:'reps',base:10,sets:3,muscles:'Back and biceps',variants:[{name:'Seated band row',pic:null,gear:'band',cues:['Use a suitable long resistance band around the soles of both feet while seated.','Inspect the band, keep it securely positioned, and start with light tension.','Pull elbows back alongside your body with a tall torso. Slowly return. Stop if the band slips.']} ]}
};
const templates=[['squat','push','bridge','plank'],['lunge','push','bridge','deadbug'],['squat','push','bridge','side']];
const schedule=Array.from({length:18},(_,id)=>({id,week:Math.floor(id/3)+1,day:id%3,letter:'ABC'[id%3],moves:templates[id%3]}));
const empty=()=>({version:1,workouts:{},equipment:{band:false,db:false},createdAt:new Date().toISOString()});
let storageError=false;
function load(){try{const raw=localStorage.getItem(KEY);return raw?validate(JSON.parse(raw)):empty()}catch(e){storageError=true;return empty()}}
let data=load(),tab='today',current=null,progressMove='push',progressKey='',restEnd=0,restTicker=0,toastTimer=0;
const app=document.querySelector('#app'), modalRoot=document.querySelector('#modal-root');
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function save(){try{localStorage.setItem(KEY,JSON.stringify(data));storageError=false;return true}catch(e){storageError=true;showToast('Unable to save. Export a backup before leaving.');return false}}
function validate(d){
 if(!d||d.version!==1||!d.workouts||typeof d.workouts!=='object'||Array.isArray(d.workouts)||!d.equipment)throw Error('Invalid or unsupported backup');
 for(const [id,w] of Object.entries(d.workouts)){
  if(!/^\d+$/.test(id)||+id<0||+id>17||!w||!Array.isArray(w.items)||w.items.length!==4||!['started','complete','partial'].includes(w.status))throw Error('Invalid workout');
  for(const it of w.items){
   if(!ex[it.move]||!Number.isInteger(it.variant)||!ex[it.move].variants[it.variant]||!Number.isInteger(it.target)||it.target<1||it.target>60||!Number.isInteger(it.sets)||it.sets<1||it.sets>3||!Number.isInteger(it.rpe)||it.rpe<1||it.rpe>10||!Array.isArray(it.logs)||it.logs.length>it.sets||typeof it.level!=='string'||it.level.length>120)throw Error('Invalid exercise');
   for(const l of it.logs){if(l.skipped===true)continue;if(!Number.isInteger(l.count)||l.count<1||l.count>120||!Number.isInteger(l.rpe)||l.rpe<1||l.rpe>10||typeof l.level!=='string'||l.level.length>120)throw Error('Invalid set')}
  }
 }
 return {...d,equipment:{band:!!d.equipment.band,db:!!d.equipment.db}};
}
function showToast(msg){const el=document.querySelector('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3000)}
function unit(it){return ex[it.move].variants[it.variant].unit||ex[it.move].unit}
function timeUnit(it){return unit(it).startsWith('seconds')}
function maxTarget(it){return timeUnit(it)?45:15}
function label(it){return ex[it.move].variants[it.variant].name}
function valText(it,n){return n+' '+unit(it)}
function pic(it,size='large'){const v=ex[it.move].variants[it.variant];return v.pic?'<div class="photo '+v.pic+' '+size+'" role="img" aria-label="'+esc(v.name)+' demonstration (bodyweight form where applicable)"></div>':''}
function previous(move,id){
 for(let i=id-1;i>=0;i--){const w=data.workouts[i];if(!w)continue;const it=w.items.find(x=>x.move===move&&x.logs.some(l=>!l.skipped));if(it)return {it,id:i}}
 return null;
}
function prescription(move,id){
 const def=ex[move],week=schedule[id].week,prev=previous(move,id),base={move,variant:0,target:def.base,sets:def.sets,rpe:week===1?6:7,level:'Bodyweight',logs:[],hint:'Establish your starting point.'};
 if(!prev)return base;
 const old=prev.it,logs=old.logs.filter(l=>!l.skipped);
 if(ex[move].variants[old.variant]&&(ex[move].variants[old.variant].gear==='none'||(ex[move].variants[old.variant].gear==='band'&&data.equipment.band)||(ex[move].variants[old.variant].gear==='db'&&data.equipment.db))){base.variant=old.variant;base.level=old.level;base.target=old.target;}
 const comparable=logs.filter(l=>l.level===old.level);
 if(comparable.length===0)return base;
 const all=logs.length===old.sets&&old.logs.length===old.sets&&comparable.length===old.sets;
 const hardest=Math.max(...comparable.map(l=>l.rpe)),lowest=Math.min(...comparable.map(l=>l.count));
 const gear=ex[move].variants[base.variant].gear;
 base.hint='Repeat the target and aim for RPE '+base.rpe+'.';
 if(hardest>=base.rpe+2||lowest<old.target){base.target=Math.max(timeUnit(base)?10:5,Math.min(old.target,lowest)-(timeUnit(base)?5:1));base.hint='Reduce the target slightly and keep the effort comfortable.';}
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
function start(id){
 if(!data.workouts[id]){data.workouts[id]={status:'started',startedAt:new Date().toISOString(),items:schedule[id].moves.map(m=>prescription(m,id))};save();}
 current=id;tab='today';render();window.scrollTo(0,0);
}
function go(name){tab=name;current=null;render();window.scrollTo(0,0)}
function openModal(title,body){
 modalRoot.innerHTML='<div class="modal-back"><section class="modal" role="dialog" aria-modal="true" aria-label="'+esc(title)+'"><div class="modalhead"><h2>'+esc(title)+'</h2><button data-close aria-label="Close">×</button></div>'+body+'</section></div>';
 modalRoot.querySelector('[data-close]').onclick=closeModal;modalRoot.querySelector('.modal-back').onclick=e=>{if(e.target.classList.contains('modal-back'))closeModal()};
}
function closeModal(){modalRoot.innerHTML=''}
function render(){
 document.querySelectorAll('.nav button').forEach(b=>{b.classList.toggle('active',b.dataset.tab===tab);if(b.dataset.tab===tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 if(current!==null){renderWorkout();return}
 if(tab==='today')renderToday();if(tab==='plan')renderPlan();if(tab==='guide')renderGuide();if(tab==='progress')renderProgress();
}
function head(title,subtitle=''){return '<p class="eyebrow">Six-week programme</p><h1>'+title+'</h1>'+(subtitle?'<p class="sub">'+subtitle+'</p>':'')}
function errorBanner(){return storageError?'<p class="notice section">Local storage could not be read or saved. Export a backup before closing the app.</p>':''}
function renderToday(){
 const n=nextId(),done=completedCount(),s=n===null?null:schedule[n],w=n===null?null:data.workouts[n];
 app.innerHTML='<div class="page">'+head('Your training','Three 30-minute sessions each week.')+errorBanner()+
 '<section class="hero"><div class="row between"><p class="eyebrow">Programme progress</p><p class="small">'+done+' / 18 sessions</p></div><div class="bar"><i style="width:'+Math.round(done/18*100)+'%"></i></div>'+
 (s?'<div class="section"><p class="eyebrow">Week '+s.week+' of 6</p><h1>Session '+s.letter+'</h1><p class="sub">Full body · 30 min</p></div><button class="btn block section" id="start">'+(w?'Resume workout':'Start workout')+'</button>':'<div class="section"><h1>Programme complete</h1><p class="sub">Review your six weeks of progress.</p></div><button class="btn block section" id="view-progress">View progress</button>')+
 '</section>'+
 (s?'<section class="section"><div class="section-title"><h2>Next workout</h2><span class="small">4 exercises</span></div><div class="card list">'+(w?w.items:s.moves.map(m=>prescription(m,n))).map(it=>'<button class="listrow" data-guide="'+it.move+':'+it.variant+'">'+pic(it,'thumb')+'<div class="grow"><h3>'+esc(label(it))+'</h3><p class="small">'+it.sets+' sets × '+valText(it,it.target)+' · RPE '+it.rpe+'</p></div><span class="chev">›</span></button>').join('')+'</div></section>':'')+
 '<div class="section card"><h3>Training week</h3><p class="small" style="margin-top:6px">Aim for a rest day between sessions. Work through the sessions in order at your own pace.</p><button class="text-btn" id="planlink">View all 18 sessions ›</button></div>'+
 '<p class="footer-note">Take an easy start and breathe normally. Stop exercise if you develop a headache, dizziness, unusual pain or other concerning symptoms, and seek medical advice before resuming.</p></div>';
 document.querySelector('#start')?.addEventListener('click',()=>start(n));document.querySelector('#view-progress')?.addEventListener('click',()=>go('progress'));document.querySelector('#planlink').onclick=()=>go('plan');bindGuideButtons();
}
function renderPlan(){
 let html='<div class="page">'+head('Training plan','18 sessions. Four exercises per session.');
 for(let w=1;w<=6;w++){
  const ss=schedule.filter(s=>s.week===w);
  html+='<section class="card weekgroup"><div class="weekhead"><h2>Week '+w+'</h2><span class="pill '+(w===1?'gold':'')+'">'+(w===1?'Establish baseline':'RPE 7')+'</span></div>';
  for(const s of ss){const rec=data.workouts[s.id],status=rec?.status==='complete'?'Complete':rec?.status==='partial'?'Partial':rec?.status==='started'?'In progress':'Planned';
   html+='<button class="sessionline" data-session="'+s.id+'"><span class="dayletter">'+s.letter+'</span><div class="grow"><h3>Session '+s.letter+'</h3><p class="small">'+(rec?actualSets(rec)+' sets logged':s.moves.map(m=>ex[m].name).join(' · '))+'</p></div><span class="pill '+(status==='Planned'?'neutral':'')+'">'+status+'</span></button>';
  }html+='</section>';
 }
 app.innerHTML=html+'</div>';app.querySelectorAll('[data-session]').forEach(b=>b.onclick=()=>{const id=+b.dataset.session,w=data.workouts[id];if(w?.status==='complete'||w?.status==='partial')sessionDetail(id);else previewSession(id)});
}
function previewSession(id){
 const s=schedule[id],w=data.workouts[id],items=w?.items||s.moves.map(m=>prescription(m,id));
 openModal('Week '+s.week+' · Session '+s.letter,'<p class="sub">30 minutes · Full body</p><div class="card section">'+items.map(it=>'<div class="listrow">'+pic(it,'thumb')+'<div><h3>'+esc(label(it))+'</h3><p class="small">'+it.sets+' sets × '+valText(it,it.target)+' · RPE '+it.rpe+'</p></div></div>').join('')+'</div><div class="bottombuttons"><button class="btn block" id="start-preview">'+(w?'Resume workout':'Start workout')+'</button></div>');
 document.querySelector('#start-preview').onclick=()=>{closeModal();start(id)};
}
function renderWorkout(){
 const id=current,w=data.workouts[id],s=schedule[id],ix=currentItem(w);
 if(ix<0){renderFinish(w,s);return}
 const it=w.items[ix],count=it.logs.length+1,prev=previous(it.move,id),prior=prev?.it.logs.filter(l=>!l.skipped)||[],prevSummary=prior.length?esc(label(prev.it))+' · '+prior.map(l=>l.count).join(', ')+' '+unit(prev.it)+' · RPE '+prior.map(l=>l.rpe).join(', '):'No previous sets yet.';
 const showWarm=loggedSets(w)===0;
 app.innerHTML='<div class="page"><button class="text-btn backrow" id="leave">‹ Workout home</button><p class="eyebrow">Week '+s.week+' · Session '+s.letter+'</p><div class="row between"><h1>Workout</h1><span class="pill">'+loggedSets(w)+' / '+totalSets(w)+' sets</span></div><div class="bar"><i style="width:'+loggedSets(w)/totalSets(w)*100+'%"></i></div>'+
 (showWarm?'<div class="muted-box section"><strong>5-minute warm-up</strong><br>Easy marching, arm circles, gentle hip hinges and a few easy practice reps. Take your time.</div>':'')+
 '<div id="restslot"></div><div class="section-title section"><span class="eyebrow">Exercise '+(ix+1)+' of 4</span><button class="text-btn" id="details">Technique & variations ›</button></div>'+
 '<section class="card">'+pic(it)+'<div class="row between"><h2>'+esc(label(it))+'</h2><span class="pill">'+it.sets+' sets</span></div><p class="small">'+ex[it.move].muscles+'</p><div class="sets">'+Array.from({length:it.sets},(_,i)=>'<span class="'+(i<it.logs.length?(it.logs[i].skipped?'skipped':'done'):i===it.logs.length?'current':'')+'">'+(i<it.logs.length?(it.logs[i].skipped?'Skip':'✓ '+it.logs[i].count):'Set '+(i+1))+'</span>').join('')+'</div>'+
 '<div class="stats"><div class="stat"><span>Target '+(timeUnit(it)?'hold':'reps')+'</span><strong>'+it.target+'</strong><span>'+unit(it)+'</span></div><div class="stat"><span>Target RPE</span><strong>'+it.rpe+'</strong><span>'+ (timeUnit(it)?'Hold effort':(10-it.rpe)+' reps in reserve (approx.)')+'</span></div></div>'+
 '<div class="muted-box section"><strong>Previous performance</strong><br>'+prevSummary+'<div class="hr"></div>'+esc(it.hint)+'</div>'+
 '<div class="set-card"><h3>Record set '+count+'</h3><div class="field"><label for="count">Actual '+unit(it)+'</label><div class="stepper"><button id="minus" aria-label="Decrease">−</button><input id="count" type="number" min="1" max="120" inputmode="numeric" value="'+it.target+'" aria-label="Actual '+unit(it)+'"><button id="plus" aria-label="Increase">+</button></div></div>'+
 (ex[it.move].variants[it.variant].gear!=='none'?'<div class="field"><label for="level">'+(ex[it.move].variants[it.variant].gear==='db'?'Resistance, including units (e.g. 5 kg each)':'Band and tension (e.g. red, medium stretch)')+'</label><input id="level" maxlength="120" placeholder="Record resistance" value="'+esc(it.level==='Bodyweight'?'':it.level)+'"></div>':'')+
 '<div class="field"><div class="row between"><label>Actual RPE</label><button class="text-btn" id="rpehelp">What is RPE?</button></div><div class="rpe-grid">'+Array.from({length:10},(_,i)=>'<button type="button" data-rpe="'+(i+1)+'" '+'aria-pressed="false"'+'>'+(i+1)+'</button>').join('')+'</div><p class="small" id="rpe-description">'+'Choose your effort after finishing the set.'+'</p></div>'+
 '<button class="btn block" id="log">Save set</button><div class="row between"><button class="text-btn" id="skip">Skip set</button><button class="text-btn" id="adjust">Change target or variation</button></div></div></section>'+
 '<div class="section card"><h3>Workout progress</h3>'+w.items.map((m,i)=>'<div class="listrow"><div class="grow"><strong>'+esc(label(m))+'</strong><p class="small">'+m.logs.length+' of '+m.sets+' sets recorded</p></div><span class="pill '+(i===ix?'':'neutral')+'">'+(m.logs.length===m.sets?'Done':i===ix?'Current':'Next')+'</span></div>').join('')+
 '<div class="row between"><button class="text-btn" id="undo" '+(loggedSets(w)===0?'disabled':'')+'>Undo last set</button><button class="text-btn danger-link" id="finish-early">Finish early</button></div></div></div>';
 document.querySelector('#leave').onclick=()=>go('today');document.querySelector('#details').onclick=()=>guideModal(it.move,it.variant);document.querySelector('#rpehelp').onclick=rpeModal;document.querySelector('#adjust').onclick=()=>editItem(id,ix);
 const input=document.querySelector('#count');document.querySelector('#minus').onclick=()=>input.value=Math.max(1,(+input.value||1)-(timeUnit(it)?5:1));document.querySelector('#plus').onclick=()=>input.value=Math.min(120,(+input.value||1)+(timeUnit(it)?5:1));
 let rated=null;app.querySelectorAll('[data-rpe]').forEach(b=>b.onclick=()=>{rated=+b.dataset.rpe;app.querySelectorAll('[data-rpe]').forEach(k=>{k.classList.toggle('selected',k===b);k.setAttribute('aria-pressed',String(k===b))});document.querySelector('#rpe-description').textContent=rpeText(rated)});
 document.querySelector('#log').onclick=()=>{const number=+input.value;if(rated===null){showToast('Select your actual RPE.');return}if(!Number.isInteger(number)||number<1||number>120){showToast('Enter a valid number.');input.focus();return}const level=document.querySelector('#level')?.value.trim()||'Bodyweight';if(ex[it.move].variants[it.variant].gear!=='none'&&level==='Bodyweight'){showToast('Enter the resistance used.');document.querySelector('#level').focus();return}
  const oldBest=bestBefore(it.move,it.variant,level,id);it.level=level;it.logs.push({count:number,rpe:rated,level,target:it.target,targetRpe:it.rpe,at:new Date().toISOString()});const saved=save();if(saved&&oldBest!==null&&number>oldBest)showToast('New personal best!');else if(saved)showToast('Set saved');restEnd=Date.now()+60000;render();window.scrollTo({top:0,behavior:'smooth'});
 };
 document.querySelector('#skip').onclick=()=>{it.logs.push({skipped:true,target:it.target,targetRpe:it.rpe,at:new Date().toISOString()});save();renderWorkout()};
 document.querySelector('#undo').onclick=()=>{undoLast(w);renderWorkout()};
 document.querySelector('#finish-early').onclick=()=>{openModal('Finish this session?','<p class="sub">Your recorded sets will be kept. Unfinished sets will be marked as skipped.</p><div class="bottombuttons"><button id="confirm-early" class="btn">Finish early</button><button id="cancel-early" class="btn outline">Continue workout</button></div>');document.querySelector('#cancel-early').onclick=closeModal;document.querySelector('#confirm-early').onclick=()=>{for(const it of w.items)while(it.logs.length<it.sets)it.logs.push({skipped:true,target:it.target,targetRpe:it.rpe,at:new Date().toISOString()});save();closeModal();renderWorkout()}};
 paintRest();
}
function undoLast(w){for(let i=w.items.length-1;i>=0;i--)if(w.items[i].logs.length){w.items[i].logs.pop();restEnd=0;save();showToast('Last set removed');return}}
function paintRest(){clearInterval(restTicker);const slot=document.querySelector('#restslot');if(!slot||Date.now()>=restEnd)return;
 const paint=()=>{const left=Math.max(0,Math.ceil((restEnd-Date.now())/1000));if(!left){slot.innerHTML='';clearInterval(restTicker);showToast('Rest complete');return}slot.innerHTML='<div class="rest"><div><span class="small" style="color:#dce9df">Rest timer</span> <strong>'+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+'</strong></div><button id="skip-rest">Skip rest</button></div>';document.querySelector('#skip-rest').onclick=()=>{restEnd=0;slot.innerHTML='';clearInterval(restTicker)};};paint();restTicker=setInterval(paint,1000)
}
function editItem(id,ix){
 const w=data.workouts[id],it=w.items[ix],v=ex[it.move].variants[it.variant],started=it.logs.length>0,canSwap=data.equipment.band&&!started&&it.move==='bridge';
 const options=ex[it.move].variants.map((x,i)=>({x,i})).filter(({x,i})=>i===it.variant||x.gear==='none'||(x.gear==='band'&&data.equipment.band)||(x.gear==='db'&&data.equipment.db)).filter(({i})=>!(it.move==='push'&&schedule[id].week<=2&&i!==0));
 openModal('Adjust exercise','<p class="sub">Select a comfortable target. Changes apply to this workout.</p>'+
 (started?'<p class="notice section">The variation is locked after the first set to keep comparisons accurate. You can still adjust the remaining target.</p>':'<div class="field"><label for="variation">Variation</label><select id="variation">'+options.map(({x,i})=>'<option value="'+i+'" '+(i===it.variant?'selected':'')+'>'+esc(x.name)+'</option>').join('')+'</select></div>')+
 '<div class="field"><label for="target">Target '+unit(it)+'</label><input id="target" type="number" inputmode="numeric" min="1" max="'+maxTarget(it)+'" value="'+it.target+'"></div><div class="field"><label for="target-rpe">Target RPE (5–7)</label><select id="target-rpe">'+[5,6,7].map(r=>'<option '+(r===it.rpe?'selected':'')+'>'+r+'</option>').join('')+'</select></div>'+
 '<div class="bottombuttons"><button class="btn" id="save-adjust">Save changes</button>'+(canSwap?'<button class="btn secondary" id="swap-row">Replace glute bridge with band row</button>':'')+'</div><p class="small section">Use Settings to enable equipment variations when suitable equipment is available.</p>');
 document.querySelector('#variation')?.addEventListener('change',e=>{const v=+e.target.value;if(it.move==='push'&&v===1)document.querySelector('#target').value=5;if(it.move==='bridge'&&v===1)document.querySelector('#target').value=8;});
 document.querySelector('#save-adjust').onclick=()=>{let target=+document.querySelector('#target').value;const vari=started?it.variant:+document.querySelector('#variation').value;if(!Number.isInteger(target)||target<1||target>maxTarget(it)){showToast('Enter a target within the allowed range.');return}if(it.variant!==vari){it.variant=vari;it.level=ex[it.move].variants[vari].gear==='none'?'Bodyweight':'';it.hint='Establish a baseline for this variation.'}it.target=target;it.rpe=+document.querySelector('#target-rpe').value;save();closeModal();renderWorkout()};
 document.querySelector('#swap-row')?.addEventListener('click',()=>{w.items[ix]=prescription('row',id);save();closeModal();renderWorkout()});
}
function rpeText(n){return n===10?'Maximum effort: no more good reps.':n===9?'Very hard: about 1 more rep.':n===8?'Hard: about 2 more reps.':n===7?'Challenging: about 3 more reps.':n===6?'Moderate: about 4 more reps.':n===5?'Comfortable: about 5 more reps.':n===4?'Easy: plenty of reps remaining.':'Very easy: plenty of reps remaining.'}
function rpeModal(){openModal('Rate your effort','<p class="sub">Rate the final repetition of the set. For holds, rate how challenging the hold felt. Keep breathing and stop before your form breaks down.</p><div class="card section">'+[4,5,6,7,8,9,10].map(n=>'<div class="listrow"><span class="dayletter">'+n+'</span><p>'+rpeText(n)+'</p></div>').join('')+'</div><p class="small section">The programme generally targets RPE 6–7. There is no need to train to failure.</p>')}
function renderFinish(w,s){
 const partial=actualSets(w)<totalSets(w);
 app.innerHTML='<div class="page">'+head('Session finished','Week '+s.week+' · Session '+s.letter)+'<div class="hero"><p class="eyebrow">Sets recorded</p><h1>'+actualSets(w)+' / '+totalSets(w)+'</h1><p class="sub">'+(partial?'Partial session. Your results have been preserved.':'All planned sets completed.')+'</p></div><div class="section card"><h2>Cool-down</h2><p class="sub">Take a few minutes to settle your breathing and move gently.</p></div><div class="section card"><h2>Summary</h2>'+w.items.map(it=>'<div class="listrow"><div><strong>'+esc(label(it))+'</strong><p class="small">'+it.logs.filter(l=>!l.skipped).map(l=>l.count).join(', ')+(it.logs.some(l=>!l.skipped)?' '+unit(it):'Skipped')+'</p></div></div>').join('')+'<div class="field"><label for="notes">Optional notes</label><input id="notes" maxlength="300" placeholder="How did you feel?" value="'+esc(w.notes||'')+'"></div><button class="btn block" id="done">Save session</button><button class="text-btn" id="finish-undo">Undo last set</button></div></div>';
 document.querySelector('#done').onclick=()=>{w.notes=document.querySelector('#notes').value;w.finishedAt=new Date().toISOString();w.status=partial?'partial':'complete';restEnd=0;save();current=null;go('today');showToast('Session saved')};document.querySelector('#finish-undo').onclick=()=>{undoLast(w);renderWorkout()};
}
function bindGuideButtons(){app.querySelectorAll('[data-guide]').forEach(b=>b.onclick=()=>{const [move,v]=b.dataset.guide.split(':');guideModal(move,+v)})}
function guideContent(move,v){const def=ex[move],it={move,variant:v},variant=def.variants[v];return pic(it)+'<p class="small">'+def.muscles+'</p><ol class="guide-cues">'+variant.cues.map(c=>'<li>'+esc(c)+'</li>').join('')+'</ol>'+(variant.gear!=='none'||(move==='bridge'&&v===1)||(move==='side'&&v===1)?'<p class="small section">The photo shows the base exercise. Follow the variation-specific instructions.</p>':'')}
function guideModal(move,v){openModal(ex[move].variants[v].name,guideContent(move,v)+'<button class="btn block section" id="guideclose">Back to workout</button>');document.querySelector('#guideclose').onclick=closeModal}
function renderGuide(){app.innerHTML='<div class="page">'+head('Exercise guide','Simple technique cues and exercise demonstrations.')+'<section class="card section"><h2>Exercises</h2><div class="list">'+Object.entries(ex).filter(([m])=>m!=='row'||data.equipment.band).flatMap(([m,d])=>d.variants.map((v,i)=>({m,v,i}))).filter(({v})=>v.gear==='none'||(v.gear==='band'&&data.equipment.band)||(v.gear==='db'&&data.equipment.db)).map(({m,v,i})=>'<button class="listrow" data-guide="'+m+':'+i+'">'+pic({move:m,variant:i},'thumb')+'<div class="grow"><strong>'+esc(v.name)+'</strong><p class="small">'+ex[m].muscles+'</p></div><span class="chev">›</span></button>').join('')+'</div></section><div class="card section"><h2>How to use RPE</h2><p class="sub">Rate how challenging each set felt on a scale from 1 to 10.</p><button class="btn secondary block section" id="rpe-guide">View RPE scale</button></div><p class="footer-note">Exercise illustrations are generated instructional reference images. Follow the written technique cues and work at a comfortable level.</p></div>';bindGuideButtons();document.querySelector('#rpe-guide').onclick=rpeModal}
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
 app.innerHTML='<div class="page">'+head('Your progress','See your training results over time.')+'<div class="stats section"><div class="stat"><span>Sessions finished</span><strong>'+done+' / 18</strong></div><div class="stat"><span>Sets completed</span><strong>'+n+'</strong></div></div><div class="card section"><h2>Exercise progress</h2><div class="field"><label for="exercise-select">Exercise</label><select id="exercise-select">'+Object.entries(ex).filter(([m])=>m!=='row'||data.equipment.band||logs.some(x=>x.it.move==='row')).map(([k,v])=>'<option value="'+k+'" '+(k===progressMove?'selected':'')+'>'+v.name+'</option>').join('')+'</select></div>'+
 (series?'<div class="field"><label for="variant-select">Comparable variation and resistance</label><select id="variant-select">'+[...groups].map(([k,v])=>'<option value="'+esc(k)+'" '+(k===progressKey?'selected':'')+'>'+esc(v.label)+'</option>').join('')+'</select></div><div class="stats"><div class="stat"><span>First best set</span><strong>'+first.count+'</strong><span>'+unit(series.records[0].it)+'</span></div><div class="stat"><span>Personal best</span><strong>'+peak+'</strong><span>'+unit(series.records[0].it)+'</span></div></div><canvas class="chart" id="chart" aria-label="Best set per workout"></canvas><p class="small">Best set in each recorded session, compared at the same variation and resistance.</p><div class="tablewrap section"><table><thead><tr><th>Session</th><th>Best set</th><th>RPE</th></tr></thead><tbody>'+points.map(p=>'<tr><td>Week '+p.week+' · '+p.day+'</td><td>'+p.count+'</td><td>'+p.rpe+'</td></tr>').join('')+'</tbody></table></div>':'<div class="empty">Complete an exercise to start seeing your progress here.</div>')+'</div>'+
 '<div class="section-title section"><h2>Training history</h2><button class="text-btn" id="exportcsv">Export CSV</button></div><div class="card">'+(Object.values(data.workouts).some(w=>w.status!=='started')?schedule.filter(s=>data.workouts[s.id]&&data.workouts[s.id].status!=='started').reverse().map(s=>{const w=data.workouts[s.id];return '<button class="listrow" data-history="'+s.id+'"><span class="dayletter">'+s.letter+'</span><div class="grow"><strong>Week '+s.week+' · Session '+s.letter+'</strong><p class="small">'+actualSets(w)+' sets · '+(w.status==='complete'?'Complete':'Partial')+'</p></div><span class="chev">›</span></button>'}).join(''):'<p class="empty">Your completed sessions will appear here.</p>')+'</div></div>';
 document.querySelector('#exercise-select').onchange=e=>{progressMove=e.target.value;progressKey='';renderProgress()};
 document.querySelector('#variant-select')?.addEventListener('change',e=>{progressKey=e.target.value;renderProgress()});document.querySelector('#exportcsv').onclick=exportCSV;app.querySelectorAll('[data-history]').forEach(b=>b.onclick=()=>sessionDetail(+b.dataset.history));if(series)drawChart(points);
}
function drawChart(points){
 const c=document.querySelector('#chart');if(!c||!points.length)return;const rect=c.getBoundingClientRect(),dpr=Math.min(3,devicePixelRatio||1),W=rect.width,H=205;c.width=W*dpr;c.height=H*dpr;const ctx=c.getContext('2d');ctx.scale(dpr,dpr);const pad={l:40,r:12,t:15,b:32};let hi=Math.max(...points.map(p=>p.count)),lo=0,step=Math.max(1,Math.ceil(hi/4));hi=Math.max(step*4,hi);const x=i=>pad.l+(points.length===1?(W-pad.l-pad.r)/2:i/(points.length-1)*(W-pad.l-pad.r));const y=v=>pad.t+(hi-v)/(hi-lo)*(H-pad.t-pad.b);
 ctx.font='11px -apple-system, Arial';ctx.fillStyle='#657972';ctx.textAlign='right';for(let j=0;j<=4;j++){const v=step*j,yy=y(v);ctx.fillText(String(v),pad.l-7,yy+4);ctx.strokeStyle='#e1e8e1';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(pad.l,yy);ctx.lineTo(W-pad.r,yy);ctx.stroke()}
 ctx.strokeStyle='#236650';ctx.lineWidth=2.5;ctx.beginPath();points.forEach((p,i)=>i===0?ctx.moveTo(x(i),y(p.count)):ctx.lineTo(x(i),y(p.count)));ctx.stroke();points.forEach((p,i)=>{ctx.beginPath();ctx.arc(x(i),y(p.count),4,0,Math.PI*2);ctx.fillStyle='#236650';ctx.fill();if(i===0||i===points.length-1||points.length<=5){ctx.fillStyle='#657972';ctx.textAlign='center';ctx.fillText('W'+p.week+p.day,x(i),H-9)}})
}
function sessionDetail(id){
 const w=data.workouts[id],s=schedule[id];openModal('Week '+s.week+' · Session '+s.letter,'<p class="sub">'+actualSets(w)+' sets recorded · '+(w.status==='complete'?'Complete':'Partial')+'</p>'+w.items.map(it=>'<div class="card section"><h3>'+esc(label(it))+'</h3><p class="small">Target: '+it.sets+' × '+valText(it,it.target)+' · RPE '+it.rpe+'</p><table><thead><tr><th>Set</th><th>Actual</th><th>RPE</th><th>Resistance</th></tr></thead><tbody>'+it.logs.map((l,i)=>'<tr><td>'+(i+1)+'</td><td>'+ (l.skipped?'Skipped':l.count)+'</td><td>'+(l.skipped?'':l.rpe)+'</td><td>'+esc(l.level||'')+'</td></tr>').join('')+'</tbody></table></div>').join('')+(w.notes?'<p class="section"><strong>Notes:</strong> '+esc(w.notes)+'</p>':''));
}
function dl(name,content,type){const blob=new Blob([content],{type});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),15000);showToast('Export prepared')}
function exportCSV(){
 const rows=[['Week','Session','Date','Exercise','Variation','Set','Target reps or seconds','Unit','Target RPE','Actual reps or seconds','Actual RPE','Resistance','Set status','Session status','Notes']];
 for(const s of schedule){const w=data.workouts[s.id];if(!w)continue;for(const it of w.items){for(let i=0;i<it.sets;i++){const l=it.logs[i];if(!l)continue;rows.push([s.week,s.letter,l.at||'',ex[it.move].name,label(it),i+1,l.target??it.target,unit(it),l.targetRpe??it.rpe,l.skipped?'':l.count,l.skipped?'':l.rpe,l.level||'',l.skipped?'Skipped':'Recorded',w.status,w.notes||''])}}}
 const quote=x=>{let y=String(x??'');if(/^[=+\-@]/.test(y))y="'"+y;return '"'+y.replace(/"/g,'""')+'"'};dl('six-weeks-training.csv','\ufeff'+rows.map(r=>r.map(quote).join(',')).join('\r\n'),'text/csv;charset=utf-8');
}
function settings(){
 openModal('Settings','<div class="card"><h3>Equipment available</h3><p class="small section" style="margin-top:7px">Only enable equipment you have and can use safely. The default programme needs none.</p><div class="listrow"><div class="grow"><strong>Suitable resistance band</strong><p class="small">Enables optional band exercises</p></div><input type="checkbox" id="band" '+(data.equipment.band?'checked':'')+'></div><div class="listrow"><div class="grow"><strong>Dumbbells</strong><p class="small">Enables optional weighted variations</p></div><input type="checkbox" id="db" '+(data.equipment.db?'checked':'')+'></div></div>'+
 '<div class="card section"><h3>Data and backup</h3><p class="small" style="margin-top:8px">Your workout data is stored on this device. Export a backup regularly, especially before changing phones or deleting the app.</p><div class="bottombuttons"><button class="btn secondary" id="backup">Export backup (JSON)</button><button class="btn outline" id="restore">Restore backup</button><button class="btn outline" id="csv">Export training CSV</button><input type="file" id="file" accept=".json,application/json" hidden></div></div>'+
 '<div class="card section"><h3>Install on iPhone</h3><ol class="setup-steps"><li>Open this app in Safari.</li><li>Tap Share, then Add to Home Screen.</li><li>Enable Open as Web App if available, and tap Add.</li><li>Open the home screen icon online once before training offline.</li></ol><p class="small">Install before recording results; browser and installed app storage can be separate.</p></div><p class="footer-note">Six Weeks v'+VERSION+' · No account or remote workout database.</p>');
 document.querySelector('#band').onchange=e=>{data.equipment.band=e.target.checked;save()};
 document.querySelector('#db').onchange=e=>{data.equipment.db=e.target.checked;save()};
 document.querySelector('#backup').onclick=()=>dl('six-weeks-backup-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify(data,null,2),'application/json');
 document.querySelector('#csv').onclick=exportCSV;document.querySelector('#restore').onclick=()=>document.querySelector('#file').click();
 document.querySelector('#file').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>2e6)throw Error('File is too large');const parsed=validate(JSON.parse(await f.text()));if(!confirm('Replace the training data on this device with this backup?'))return;data=parsed;save();closeModal();go('today');showToast('Backup restored')}catch(e){showToast('This backup could not be restored.')}};
}
document.querySelectorAll('.nav button').forEach(b=>b.onclick=()=>go(b.dataset.tab));document.querySelector('#settings-button').onclick=settings;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
render();
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
if(navigator.storage?.persist)navigator.storage.persist().catch(()=>{});
