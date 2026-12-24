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
 return [String(u.countryCode||u.country||''),salekNormPhone(u.phone),String(u.b3||u.screen||'')].join('|');
}
function salekCollectRegistration(u){
 try{
  var acc=(typeof salekMyAccount==='function')?salekMyAccount():null;
  if(acc&&acc.country){u.country=acc.country.name||acc.country.code||u.country;u.countryCode=acc.country.code||u.countryCode;u.dial=acc.country.dial||u.dial;}
  if(!u.countryCode){var cc=null;try{cc=salekStoreGet('salek_country');}catch(e){} if(cc)u.countryCode=cc;}
  if(acc&&acc.lang&&acc.lang.code)u.lang=acc.lang.code;
  if(!u.lang){try{u.lang=salekStoreGet('salek_lang')||u.lang;}catch(e){}}
  var all={};
  document.querySelectorAll('[data-field] input,[data-field] select,[data-field] textarea,#A2_4,#A2_3_file,#phoneInput,#A2_6,#A1_5_Check').forEach(function(inp){
   if(inp.closest('[id^="termsSheet"]'))return;
   var key=inp.id||inp.name;if(!key)return;
   if(inp.type==='file'){var f=inp.files&&inp.files[0];all[key]=f?{file:f.name,size:f.size,type:f.type}:'';}
   else if(inp.type==='checkbox')all[key]=!!inp.checked;
   else all[key]=inp.value;
  });
  u.registration=all;
  u.termsAgreed=!!((document.getElementById('A1_5_Check')||{}).checked);
 }catch(e){}
 if(!u.ordersRequested)u.ordersRequested=[];
 if(!u.ordersExecuted)u.ordersExecuted=[];
 u.updatedAt=new Date().toISOString();
 return u;
}
function salekServerQueue(u){
 // البيانات تروح للسرفر ومنه للوحة التحكم - لحد ما السرفر ييجي بتتحفظ فى طابور الإرسال
 try{
  var q=JSON.parse(localStorage.getItem('salek_server_queue')||'[]');
  q.push({accountKey:u.accountKey,at:u.updatedAt,data:u});
  localStorage.setItem('salek_server_queue',JSON.stringify(q.slice(-200)));
 }catch(e){}
}
function salekSaveUser(u){
 u=salekCollectRegistration(u);
 u.phone=salekNormPhone(u.phone);
 u.accountKey=salekAccountKey(u);
 var a=salekGetUsers();
 var i=a.findIndex(function(x){ return (x.accountKey||salekAccountKey(x))===u.accountKey; });
 var isNew=i<0;
 if(i>=0){ var old=a[i]; for(var k in old){ if(u[k]===undefined) u[k]=old[k]; } }
 salekEnsureThree(u);
 if(isNew) salekApplyInvite(u,a);
 if(i>=0) a[i]=u; else a.push(u);
 localStorage.setItem('salek_users',JSON.stringify(a));
 salekServerQueue(u);
 window.__salekLastAccount=u;
 try{localStorage.setItem('salek_current_user',JSON.stringify({phone:u.phone,countryCode:u.countryCode||'',b3:u.b3||'',screen:u.screen||'',accountKey:u.accountKey}));}catch(e){}
 return u;
}
function salekFindUser(phone,pass){
 phone=salekNormPhone(phone);
 var cc='';try{var acc=(typeof salekMyAccount==='function')?salekMyAccount():null;cc=(acc&&acc.country&&acc.country.code)||salekStoreGet('salek_country')||'';}catch(e){}
 var a=salekGetUsers().filter(function(x){return salekNormPhone(x.phone)===phone;});
 if(cc){var byCountry=a.filter(function(x){return !x.countryCode||x.countryCode===cc;});if(byCountry.length)a=byCountry;}
 if(pass!==undefined){var byPass=a.filter(function(x){return String(x.pass||x.password||'')===String(pass);});if(byPass.length)return byPass[0];}
 return a[0]||null;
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
if(code) salekStoreSet('salek_pending_invite',String(code).toUpperCase());
}catch(e){}
}
// أول ما يسجل: يضاف لفريق صاحب اللنك - فريقي جوه حسابي
function salekApplyInvite(u,users){
var code=salekStoreGet('salek_pending_invite');
if(!code) return;
salekStoreRemove('salek_pending_invite');
for(var i=0;i<users.length;i++){
if(users[i].inviteCode===code && salekNormPhone(users[i].phone)!==u.phone){
u.invitedBy=users[i].phone;
if(!users[i].team) users[i].team=[];
if(users[i].team.indexOf(u.phone)<0) users[i].team.push(u.phone);
break;
}
}
}
salekCaptureInvite();
