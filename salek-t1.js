// T1 - جدول الربط والفك: الربط كله هنا، مفيش شاشة بتتربط من جواها
// القواعد: A1 قدامها 48 تسجيل و48 رئيسية، ووراها لا شيء
// كل تسجيل من الـ48: قبل التسجيل يرجع لـA1، وبعد التسجيل يروح لرئيسيته مرة واحدة بس
// الرئيسية ما ترجعش لشاشة التسجيل تانى، والتسجيل ما يرجعش لـA1 غير قبل التسجيل
// ومفيش رجوع لـA1 بعد الدخول غير بتسجيل الخروج من الرئيسية
// الرئيسية A11 لقدام تروح كل الأماكن اللى فى حسابى، وكل الأماكن ترجع ليها لورى، وهى نفسها ملهاش رجوع
window.SALEK_T1_ROWS=[];
(function(){var r=1,d=90;
 function row(from,to,fein,stage,once,logout){SALEK_T1_ROWS.push({id:r,r:'R'+r,from:from,to:to,fein:fein,stage:stage||'none',once:!!once,logout:!!logout,state:'linked',d:'D'+d});r++;d++;}
 row('A1','NONE','back','none');
 for(var i=1;i<=48;i++){var reg='A'+(i*2),home='A'+(i*2+1);
  row('A1',reg,'front','before');
  row(reg,'A1','back','before');
  row(reg,home,'front','after',true);
  row('A1',home,'front','after');row(home,'A1','back','after',false,true);}
 // كل رجوع عند المطعم يرجع الرئيسية A11
 ['حسابى','بياناتى','العروض','عروض خاصة','الأصناف','المواعيد','الفروع','مطعمى','طلباتى','إشعاراتى','إشعارات الفروع','رصيد التطبيق','إعلاناتى'].forEach(function(scr){row('A11',scr,'front','after');row(scr,'A11','back','after');});
 row('A11','NONE','back','after');
})();
window.salekT1Rows=function(){
 try{var saved=JSON.parse(localStorage.getItem('salek_t1_rows')||'[]');
  // السطور القديمة من غير مرحلة ما تنفعش، نرجع لربط القواعد المكتوب هنا
  if(saved&&saved.length&&saved.some(function(x){return x.stage;}))return saved;}catch(e){}
 return SALEK_T1_ROWS;};
window.salekT1Linked=function(from,to,fein){
 return salekT1Rows().some(function(x){return x.from===from&&x.to===to&&x.fein===fein&&x.state==='linked';});};
window.salekT1Block=function(msg){salekChicBox(msg||'الطريق ده مش مربوط فى T1');};
function salekT1Num(code){var n=parseInt(String(code||'').replace('A',''),10);return isNaN(n)?0:n;}
function salekT1IsReg(code){var n=salekT1Num(code);return n>=2&&n<=96&&n%2===0;}
function salekT1IsHome(code){var n=salekT1Num(code);return n>=3&&n<=97&&n%2===1;}
window.salekT1Registered=function(reg){
 try{return localStorage.getItem('salek_registered_'+reg)==='1';}catch(e){return false;}};
function salekT1MarkRegistered(reg){
 try{localStorage.setItem('salek_registered_'+reg,'1');}catch(e){}}
window.salekT1File=function(code){
 if(code==='A1')return 'A1.html';
 var n=salekT1Num(code);
 if(n>=2&&n<=97){var i=Math.floor(n/2);var b3='A1-B3-'+String(i).padStart(2,'0');
  if(n%2===0)return b3+'-A'+n+'.html';
  if(n===3)return 'A1-B3-01-A2-A3.html';
  if(n===11)return 'A1-B3-05-A11.html';
  return 'salek-home.html?b3='+b3;}
 return null;};
// الشاشة تطلب بس، وT1 يقول مربوط ولا لا ويوديها
window.salekT1Go=function(from,fein,to){
 // الرئيسية ما ترجعش لشاشة تسجيلها تانى أبدا
 if(salekT1IsHome(from)&&salekT1IsReg(to)&&salekT1Num(to)===salekT1Num(from)-1){
  salekT1Block('الرئيسية ما ترجعش لشاشة التسجيل تانى');return false;}
 // مفيش رجوع لـA1 من الرئيسية غير بتسجيل الخروج
 if(salekT1IsHome(from)&&to==='A1'&&!window.__salekLoggingOut){
  salekT1Block('مفيش رجوع لـA1 غير بتسجيل الخروج');return false;}
 // التسجيل ما يرجعش لـA1 غير قبل التسجيل
 if(salekT1IsReg(from)&&fein==='back'&&to==='A1'&&salekT1Registered(from)){
  salekT1Block('شاشة التسجيل ما ترجعش لـA1 غير قبل التسجيل');return false;}
 // A1 قدامها التسجيل قبل التسجيل، والرئيسية بعد التسجيل
 if(from==='A1'&&fein==='front'&&salekT1IsReg(to)&&salekT1Registered(to)){
  return salekT1Go('A1','front','A'+(salekT1Num(to)+1));}
 if(!salekT1Linked(from,to,fein)){salekT1Block();return false;}
 var f=salekT1File(to);if(!f){salekT1Block();return false;}
 // التسجيل يروح لرئيسيته مرة واحدة بس بعد التسجيل
 if(salekT1IsReg(from)&&fein==='front'&&salekT1Num(to)===salekT1Num(from)+1){
  if(salekT1Registered(from)){salekT1Block('شاشة التسجيل راحت لرئيسيتها مرة واحدة خلاص');return false;}
  salekT1MarkRegistered(from);
  location.replace(f);return true;}
 if(from==='A1'&&salekT1IsHome(to)){location.replace(f);return true;}
 location.href=f;return true;};
// تسجيل الخروج هو الطريق الوحيد للرجوع لـA1 بعد الدخول
window.salekT1Logout=function(from){
 if(!salekT1IsHome(from)){salekT1Block('تسجيل الخروج من الرئيسية بس');return false;}
 try{localStorage.removeItem('salek_current_user');
     localStorage.removeItem('salek_device_reg');}catch(e){}
 window.__salekLoggingOut=true;
 location.replace('A1.html');return true;};
