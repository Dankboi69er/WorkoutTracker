'use strict'
// Public workout API
const endpoint='https://nuc-server.tail550a7b.ts.net'
const guestKey='six-weeks-v1',sessionKey='tracker.account.161'
let account=readSession161()
window.trackerKey=account?'tracker.profile.'+account.id:guestKey
function finishTransfer162(){
 if(localStorage.getItem('tracker.transfer')===trackerKey&&!meta().dirty&&meta().rev>0){
 localStorage.removeItem(guestKey)
 localStorage.removeItem('tracker.transfer')
 }
}
const metaKey=window.trackerKey+'.sync'
const meta=()=>JSON.parse(localStorage.getItem(metaKey)||'{"rev":0,"dirty":false}')
let timer161,busy161=false,message161='',announcement=''
window.accountLabel=()=>account?.name||'On this device'
window.hasAccount161=()=>!!account
window.refreshSync161=()=>syncMessage(message161||'Checking sync…')
function syncMessage(text){
 message161=text
 for(const el of document.querySelectorAll('#syncStatus,#syncDetail'))el.textContent=[text,announcement].filter(Boolean).join(' · ')
}
async function rpc(action,body={},session=account?.session){
 if(endpoint.includes('YOUR-NUC'))throw Error('Server address has not been configured.')
 const r=await fetch(endpoint+'/'+action,{method:'POST',credentials:'omit',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(15000),headers:{'Content-Type':'application/json',...(session?{Authorization:'Bearer '+session}:{})},body:JSON.stringify(body)})
 const obj=await r.json()
 if(!r.ok)throw Error(obj.error||'Request failed')
 return obj
}
function guard161(){
 if(readSession161()?.session!==account?.session)throw Error('Account changed. Reload this tab.')
}
window.guard161=guard161
window.queueUpload=()=>{
 if(!account)return
 guard161()
 localStorage.setItem(metaKey,JSON.stringify({...meta(),dirty:true}));syncMessage('Changes pending')
 clearTimeout(timer161);timer161=setTimeout(()=>sync161(),1500)
}
async function sync161(manual=false){
 if(!account||busy161||typeof readBlocked==='undefined'||readBlocked||storageError)return
 busy161=true
 try{
 guard161()
 const m=meta(),raw=localStorage.getItem(trackerKey)
 if(!raw)throw Error('Missing local data. Sign in again.')
 const remote=await rpc('pull',{rev:m.rev})
 guard161()
 announcement=remote.notice;window.badge17?.(remote.unread||0)
 if(localStorage.getItem(trackerKey)!==raw||m.rev!==meta().rev)throw Error('Changes pending')
 if(remote.rev!==m.rev){
 if(JSON.stringify(remote.body)===raw){
 localStorage.setItem(metaKey,JSON.stringify({rev:remote.rev,dirty:false}))
 finishTransfer162();return syncMessage('Synced · '+account.name)
 }
 if(current!==null||(!manual&&(m.dirty||document.body.classList.contains('modal-open'))))throw Error('Newer server copy. Review Account in Settings.')
 if(m.dirty)return conflict162(remote,raw)
 if(localStorage.getItem(trackerKey)!==raw)throw Error('Data changed. Retry.')
 
 if(!remote.body||remote.body.version!==1)throw Error('Invalid server copy')
 localStorage.setItem(trackerKey,JSON.stringify(remote.body))
 localStorage.setItem(metaKey,JSON.stringify({rev:remote.rev,dirty:false}))
 location.reload();return
 }
 if(m.dirty){
 const saved=await rpc('push',{rev:m.rev,body:JSON.parse(raw)})
 guard161()
 localStorage.setItem(metaKey,JSON.stringify({rev:saved.rev,dirty:localStorage.getItem(trackerKey)!==raw}))
 }
 finishTransfer162();syncMessage(meta().dirty?'Changes pending':'Synced · '+account.name)
 }catch(e){syncMessage(!navigator.onLine?'Offline · saved on device':e instanceof TypeError||e.name==='TimeoutError'?'Sync unavailable · will retry':e.message)}
 finally{busy161=false}
}
function accountPanel(mode='login'){
 if(current!==null)return showToast('Leave the workout screen to manage accounts.')
 if(account){
 openModal('Account · '+esc(account.name),'<p id="syncDetail"></p>'+btn('Sync now','sync161(true)')+(sessionStorage.getItem('recovery.'+account.id)?button('Show recovery code','recovery162()'):'')+button('Download server copy','downloadRemote161()')+button('Renew sign-in','renew161()')+button('Download local copy',"dl('workouts.json',localStorage.getItem(trackerKey),'application/json')")+btn('Sign out','signout161()')+note15('Signing out clears this account’s synced copy from this device.'))
 syncMessage(message161||'Checking…');return
 }
 const recovery=mode==='recover',register=mode==='register'
 openModal(register?'Create account':recovery?'Recover account':'Sign in',
 field('Username','user161','','text','autocomplete="username" maxlength="32"')+
 (recovery?field('One-time recovery code','code161','','password'):'')+
 field(recovery?'New password':'Password','pwd161','','password','autocomplete="'+(mode==='login'?'current':'new')+'-password"')+
 (mode==='login'?'':field('Confirm password','confirm161','','password','autocomplete="new-password"')+note15('Use 15 to 128 characters.'))+
 '<p id="err161" role="status"></p>'+btn(register?'Create account':recovery?'Reset password':'Sign in',"enter161('"+mode+"')")+
 '<div class="row between">'+['login','register','recover'].filter(k=>k!==mode).map(k=>button(({login:'Sign in',register:'Create account',recover:'Recover access'})[k],"accountPanel('"+k+"')")).join('')+'</div>'+button('Privacy','privacy162()'))
}
async function enter161(mode){
 if(busy161)return
 const error=$('#err161')
 busy161=true
 try{
 const password=$('#pwd161').value
 if(mode!=='login'&&password!==$('#confirm161').value)throw Error('Passwords differ.')
 const a=await rpc(mode,{name:$('#user161').value,password,code:$('#code161')?.value})
 if(a.recovery){sessionStorage.setItem('recovery.'+a.id,a.recovery);delete a.recovery}
 const remote=await rpc('pull',{},a.session)
 guard161()
 if(!error.isConnected)return
 const key='tracker.profile.'+a.id
 const guest=localStorage.getItem(guestKey)
 if(readBlocked||storageError)throw Error('Local records need attention before signing in.')
 const migrating=!remote.body
 const raw=migrating?JSON.stringify({...data,plan:schedule}):JSON.stringify(remote.body)
 if(JSON.parse(raw).version!==1)throw Error('Unsupported workout data.')
 localStorage.setItem(key,raw)
 localStorage.setItem(key+'.sync',JSON.stringify({rev:remote.rev,dirty:migrating}))
 if(migrating&&guest)localStorage.setItem('tracker.transfer',key)
 try{localStorage.setItem(sessionKey,JSON.stringify(a))}catch(e){localStorage.removeItem('tracker.transfer');throw e}
 readBlocked=true
 location.reload()
 }catch(e){error.textContent=e.message}finally{busy161=false}
}
async function signout161(){
 if(busy161)return showToast('Sync in progress. Try again shortly.')
 if(meta().dirty){await sync161();if(meta().dirty){syncMessage('Unsynced changes are preserved. Sync successfully before signing out.');return}}
 busy161=true
 try{guard161();await rpc('logout')}catch(e){if(!confirm('Server sign-out unavailable. Clear this device anyway?')){busy161=false;return}}
 guard161();await window.detach17?.();finishTransfer162();readBlocked=true;sessionStorage.removeItem('recovery.'+account.id);localStorage.removeItem(sessionKey);localStorage.removeItem(trackerKey);localStorage.removeItem(metaKey);location.reload()
}

addEventListener('online',()=>sync161())
addEventListener('DOMContentLoaded',()=>{if(account){sync161();setInterval(()=>{if(!document.hidden)sync161()},60000)}})

function renew161(){
 openModal('Renew sign-in',field('Password for '+esc(account.name),'renewPass','','password','autocomplete="current-password"')+btn('Sign in again','doRenew161()')+'<p id="syncDetail"></p>')
}
async function doRenew161(){
 try{
 const a=await rpc('login',{name:account.name,password:$('#renewPass').value})
 if(a.id!==account.id)throw Error('Different account. Export unsynced records.')
 guard161();localStorage.setItem(sessionKey,JSON.stringify(a));location.reload()
 }catch(e){syncMessage(e.message)}
}

function readSession161(){
 try{return JSON.parse(localStorage.getItem(sessionKey)||'null')}catch{return null}
}

async function downloadRemote161(){
 try{const remote=await rpc('pull');guard161();dl('server-workouts.json',JSON.stringify(remote.body),'application/json')}
 catch(e){syncMessage(e.message)}
}

function privacy162(){
 openModal('Privacy',note15('Creating or signing into an empty account automatically transfers this browser’s workout history, programmes, goals, bodyweight, notes and settings. Existing accounts with records keep their own history. Signed-in changes sync automatically. Guest use stays on this device.')+note15('The app operator can view, export and correct records. Accepted friends can see your display name and photo. Choose what training results to share in Friends. Optional phone alerts use your browser’s push service. Contact the operator to request deletion. The server keeps seven rotating backup copies and up to 90 days of activity logs. Sign out on shared devices.')+btn('Back','accountPanel()'))
}
function recovery162(){
 const k='recovery.'+account.id
 openModal('Recovery code',note15('Save this single-use code privately before closing this tab.')+'<p style="overflow-wrap:anywhere">'+esc(sessionStorage.getItem(k))+'</p>'+btn('I’ve saved it','dismiss162()'))
}
function conflict162(remote,raw){
 openModal('Two versions',note15('This device and your account both changed. Download both copies before choosing which one to use. This replaces the other version.')+button('Download device copy',"dl('device.json',localStorage.getItem(trackerKey),'application/json')")+button('Download account copy','downloadRemote161()')+btn('Use device version','resolve162(true)')+btn('Use account version','resolve162(false)')+'<p id="syncDetail"></p>')
 window.resolve162=async local=>{
 if(busy161||!confirm('Replace the '+(local?'account':'device')+' version?'))return
 busy161=true
 try{
 guard161()
 if(localStorage.getItem(trackerKey)!==raw)throw Error('Changes detected. Review again.')
 const r=local?await rpc('push',{rev:remote.rev,body:JSON.parse(raw)}):await rpc('pull')
 guard161()
 if(!local&&(remote.rev!==r.rev||!r.body))throw Error('Account changed. Review again.')
 if(localStorage.getItem(trackerKey)!==raw)throw Error('Device changed. Review again.')
 if(!local)localStorage.setItem(trackerKey,JSON.stringify(r.body))
 localStorage.setItem(metaKey,JSON.stringify({rev:r.rev,dirty:false}))
 location.reload()
 }catch(e){syncMessage(e.message)}finally{busy161=false}
 }
}
function dismiss162(){sessionStorage.removeItem('recovery.'+account.id);accountPanel()}
