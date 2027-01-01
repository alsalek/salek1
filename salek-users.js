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
localStorage.setItem('salek_users',JSON.stringify(a)); if(u.img){try{localStorage.removeItem('salek_reg_photo');}catch(e){}}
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
function salekBalanceNoFromCode(code){
var m=String(code||'').match(/^([A-Z]+)(\d{6})$/); if(!m) return '';
var block=0; for(var i=0;i<m[1].length;i++) block=block*26+(m[1].charCodeAt(i)-64);
var n=(block-1)*1000000+parseInt(m[2],10);
return String(16+Math.floor(n/100000000)).padStart(3,'0')+String(n%100000000).padStart(8,'0');
}
function salekEnsureThree(u){
if(!u.personalCode) u.personalCode=salekGenPersonalCode();
u.balanceNo=salekBalanceNoFromCode(u.personalCode)||u.balanceNo;
if(!u.inviteCode) u.inviteCode=salekGenInviteCode();
u.inviteLink=SALEK_INVITE_BASE+u.inviteCode;
if(!u.team) u.team=[];
return u;
}
// رقم رصيد التطبيق: سلسلة 016 تخلص تكمل 017 ثم 018 ثم 019 وهكذا
function salekGenBalanceNo(code){ return salekBalanceNoFromCode(code); }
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

// ===== الرقم نوع واحد، والهاتف يسجل أكتر من نوع، ما عدا الحساب التجريبى =====
var SALEK_TRIAL_PHONE='554865120';
try{localStorage.removeItem('salek_device_reg');}catch(e){} // الهاتف مش مربوط، الرقم بس هو المربوط
function salekHomeUrl(b3){var n=parseInt(String(b3||'').slice(-2),10)||1;if(n===1)return 'A1-B3-01-A2-A3.html';if(n===5)return 'A1-B3-05-A11.html';return 'salek-home.html?b3='+encodeURIComponent(b3);}
function salekRegMsg(msg){if(typeof salekMsg==='function'){salekMsg(msg);return;}var d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;z-index:1000010';d.innerHTML='<div style="background:#fff;border-radius:16px;padding:24px;width:82%;max-width:340px;text-align:center;font-size:18px;font-weight:700;color:#111">'+msg+'<br><button onclick="this.parentNode.parentNode.remove()" style="margin-top:18px;width:100%;padding:12px;border:0;border-radius:10px;background:#0b5cff;color:#fff;font-size:16px;font-weight:800">حسنًا</button></div>';document.body.appendChild(d);}
var _salekSaveOrig=salekSaveUser;
salekSaveUser=function(u){
 var phone=salekNormPhone(u.phone),b3=String(u.b3||'');
 if(b3&&phone!==SALEK_TRIAL_PHONE){
  var ex=salekGetUsers().find(function(x){return salekNormPhone(x.phone)===phone&&x.b3&&String(x.b3)!==b3;});
  if(ex){setTimeout(function(){salekRegMsg('الرقم ده مسجل قبل كده فى نوع تانى، كل رقم له نوع واحد بس');},50);return {blocked:true,phone:phone,b3:b3};}
 }
 var saved=_salekSaveOrig(u);
 if(b3){
  try{localStorage.setItem('salek_current_user',JSON.stringify({phone:saved.phone,b3:b3,countryCode:saved.countryCode||'',accountKey:saved.accountKey}));}catch(e){}
  var n=parseInt(b3.slice(-2),10)||1;
  var linked=(typeof salekT1Linked!=='function')||salekT1Linked('A'+(n*2),'A'+(n*2+1),'front');
  setTimeout(function(){salekRegMsg(linked?'تم التسجيل':'تم التسجيل، بس رئيسيتك لسه مش مربوطة فى T1');if(linked)setTimeout(function(){location.href=salekHomeUrl(b3);},1400);},50);
 }
 return saved;
};

// تصليح أرقام الرصيد القديمة من رقم الحساب نفسه، من غير ما الرصيد يضيع
(function(){
try{ localStorage.removeItem('salek_balance_counter'); localStorage.removeItem('salek_wallet_seq'); }catch(e){}
try{
var users=salekGetUsers(),changed=false,fix={};
users.forEach(function(x){ var no=salekBalanceNoFromCode(x.personalCode);
 if(no&&x.balanceNo!==no){ fix[x.balanceNo]=no; x.balanceNo=no; changed=true; } });
if(changed) localStorage.setItem('salek_users',JSON.stringify(users));
var cur=JSON.parse(localStorage.getItem('salek_current_user')||'null');
if(cur){ var cno=salekBalanceNoFromCode(cur.personalCode||cur.appCode||cur.code);
 if(cno&&cur.balanceNo!==cno){ fix[cur.balanceNo]=cno; cur.balanceNo=cno;
  localStorage.setItem('salek_current_user',JSON.stringify(cur)); } }
var w=JSON.parse(localStorage.getItem('salek_wallets')||'{}'),wch=false;
Object.keys(w).forEach(function(k){ var no=salekBalanceNoFromCode(k)||fix[w[k].number];
 if(no&&w[k].number!==no){ w[k].number=no; wch=true; } });
if(wch) localStorage.setItem('salek_wallets',JSON.stringify(w));
var rw=JSON.parse(localStorage.getItem('salekWalletRestaurant')||'null');
if(rw){ var rno=(cur&&salekBalanceNoFromCode(cur.personalCode||cur.appCode||cur.code))||fix[rw.number];
 if(rno&&rw.number!==rno){ rw.number=rno;
  localStorage.setItem('salekWalletRestaurant',JSON.stringify(rw)); } }
}catch(e){}
})();
