function salekNormPhone(p){
p=String(p||'').replace(/\D/g,'');
if(p.startsWith('00'))p=p.slice(2);
if(p.startsWith('966')&&p.length>9)p=p.slice(3);
if(p.startsWith('20')&&p.length>10)p=p.slice(2);
if(p.startsWith('0'))p=p.slice(1);
return p;
}
function salekGetUsers(){
try{ return JSON.parse(localStorage.getItem('salek_users')||'[]'); }catch(e){ return []; }
}
function salekAccountKey(u){
var country=String(u.countryCode||u.country||'').toUpperCase();
if(!country){ try{ country=String(localStorage.getItem('salek_country')||'').toUpperCase(); }catch(e){} }
var type=String(u.b3||u.reg||u.type||'');
u.countryCode=country;
if(type&&!u.b3) u.b3=type;
u.accountKey=country+'|'+salekNormPhone(u.phone)+'|'+type;
return u.accountKey;
}
function salekSaveUser(u){
u.phone=salekNormPhone(u.phone);
salekAccountKey(u);
var a=salekGetUsers();
var i=a.findIndex(function(x){ return salekAccountKey(x)===u.accountKey; });
var isNew=i<0;
if(i>=0){ var old=a[i]; for(var k in old){ if(u[k]===undefined) u[k]=old[k]; } }
salekEnsureThree(u);
if(isNew) salekApplyInvite(u,a);
if(i>=0) a[i]=u; else a.push(u);
localStorage.setItem('salek_users',JSON.stringify(a));
try{ window.__salekLastAccount=u; }catch(e){}
return u;
}
function salekFindUser(phone,countryCode,b3){
phone=salekNormPhone(phone);
var a=salekGetUsers();
for(var i=0;i<a.length;i++){
if(salekNormPhone(a[i].phone)!==phone) continue;
if(countryCode&&String(a[i].countryCode||a[i].country||'').toUpperCase()!==String(countryCode).toUpperCase()) continue;
if(b3&&String(a[i].b3||a[i].reg||a[i].type||'')!==String(b3)) continue;
return a[i];
}
return null;
}
if(!salekFindUser('0554865120')) salekSaveUser({phone:'0554865120',pass:'123456'});

// الكود الشخصي: حرف و6 أرقام - الستة يخلصوا ياخد الحرف اللي بعده ويعد
// A000000 لحد A999999 ثم B000000 وهكذا، وبعد Z يكمل AA ثم AB
function salekCodePrefix(i){
var s='';
i=i+1;
while(i>0){ i=i-1; s=String.fromCharCode(65+(i%26))+s; i=Math.floor(i/26); }
return s;
}
function salekGenPersonalCode(){
var c=parseInt(localStorage.getItem('salek_code_counter')||'0',10);
var users=salekGetUsers();
while(true){
var code=salekCodePrefix(Math.floor(c/1000000))+String(c%1000000).padStart(6,'0');
c=c+1;
if(!users.some(function(x){return x.personalCode===code;})) break;
}
localStorage.setItem('salek_code_counter',String(c));
return code;
}

// ===== التلاتة اللي بيتولدوا مع كل تسجيل =====
// 1- لنك دعوات خاص  2- كود شخصي حرف و6 أرقام  3- رقم رصيد تطبيق 11 رقم
var SALEK_INVITE_BASE='https://salek.app/i/';
function salekEnsureThree(u){
if(!u.balanceNo) u.balanceNo=salekGenBalanceNo();
if(!u.personalCode) u.personalCode=salekGenPersonalCode();
if(!u.inviteCode) u.inviteCode=salekGenInviteCode();
u.inviteLink=SALEK_INVITE_BASE+u.inviteCode;
if(!u.team) u.team=[];
return u;
}
// رقم رصيد التطبيق: سلسلة 016 تخلص تكمل 017 ثم 018 ثم 019 وهكذا
function salekGenBalanceNo(){
var c=parseInt(localStorage.getItem('salek_balance_counter')||'0',10);
var users=salekGetUsers();
while(true){
var no=String(16+Math.floor(c/100000000)).padStart(3,'0')+String(c%100000000).padStart(8,'0');
c=c+1;
if(!users.some(function(x){return x.balanceNo===no;})) break;
}
localStorage.setItem('salek_balance_counter',String(c));
return no;
}
// كود اللنك: عدّاد مبيعيدش، حروف وأرقام، يكفي أكتر من 8 مليار
function salekGenInviteCode(){
var c=parseInt(localStorage.getItem('salek_invite_counter')||'0',10);
var users=salekGetUsers();
while(true){
var code=c.toString(36).toUpperCase().padStart(8,'0');
c=c+1;
if(!users.some(function(x){return x.inviteCode===code;})) break;
}
localStorage.setItem('salek_invite_counter',String(c));
return code;
}
// اللي يفتح من لنك دعوات: نحفظ صاحب اللنك لحد ما يسجل
function salekCaptureInvite(){
try{
var q=new URLSearchParams(location.search);
var code=q.get('invite')||q.get('i');
if(!code && location.pathname.indexOf('/i/')>=0) code=location.pathname.split('/i/')[1].split('/')[0];
if(code) localStorage.setItem('salek_pending_invite',String(code).toUpperCase());
}catch(e){}
}
// أول ما يسجل: يضاف لفريق صاحب اللنك - فريقي جوه حسابي
function salekApplyInvite(u,users){
var code=localStorage.getItem('salek_pending_invite');
if(!code) return;
localStorage.removeItem('salek_pending_invite');
for(var i=0;i<users.length;i++){
if(users[i].inviteCode===code && salekAccountKey(users[i])!==u.accountKey){
u.invitedBy=users[i].phone; u.invitedByKey=users[i].accountKey;
if(!users[i].team) users[i].team=[];
if(users[i].team.indexOf(u.phone)<0) users[i].team.push(u.phone);
break;
}
}
}
salekCaptureInvite();
