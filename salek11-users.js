function salekNormPhone(p){
p=String(p||'').replace(/\D/g,'');
return p.startsWith('0')?p.slice(1):p;
}
function salekGetUsers(){
try{ return JSON.parse(localStorage.getItem('salek_users')||'[]'); }catch(e){ return []; }
}
function salekSaveUser(u){
u.phone=salekNormPhone(u.phone);
var a=salekGetUsers();
var i=a.findIndex(function(x){ return salekNormPhone(x.phone)===u.phone; });
if(i>=0) a[i]=u; else a.push(u);
localStorage.setItem('salek_users',JSON.stringify(a));
return u;
}
function salekFindUser(phone){
phone=salekNormPhone(phone);
var a=salekGetUsers();
for(var i=0;i<a.length;i++){ if(salekNormPhone(a[i].phone)===phone) return a[i]; }
return null;
}
if(!salekFindUser('0554865120')) salekSaveUser({phone:'0554865120',pass:'123456'});