// عساكر سالك: كود حقيقى على كل حاجة مهمة
window.SALEK_GUARDS={};
function salekGuard(name,fn){SALEK_GUARDS[name]=fn;}
salekGuard('عسكرى الاستدعاء',function(f){
 if(typeof callOriginal!=='function'){f.push('الاستدعاء مش موجود');return;}
 var a=callOriginal('PHONE','فحص','owner-A'),b=callOriginal('PHONE','فحص','owner-B');
 if(!a||!b){f.push('الاستدعاء ما رجعش نسخ');return;}
 a.spec.w=9999;a.data.value=1;
 if(SALEK_ORIGINALS.PHONE.spec.w===9999)f.push('الأصل اتأثر');
 if(b.spec.w===9999||b.data.value===1)f.push('النسخة الأخت اتأثرت');
 if(!a.el||!b.el||a.el===b.el)f.push('رسمة النسخة مش مستقلة');
});
salekGuard('عسكرى الأصول والرسومات',function(f){
 Object.keys(SALEK_ORIGINALS||{}).forEach(function(n){
  if(!SALEK_DRAWINGS||!SALEK_DRAWINGS[n])f.push('أصل مالوش رسمة: '+n);});
 Object.keys(SALEK_DRAWINGS||{}).forEach(function(n){
  var d=String(SALEK_DRAWINGS[n]);
  if(d.indexOf('>'+n+'</div>')>-1)f.push('أصل كرت فاضى: '+n);});
 ['A104_RESTAURANT_PAGE','SPECIAL_OFFERS','RESTAURANT_ACCOUNT'].forEach(function(n){
  if(!SALEK_DRAWINGS||!SALEK_DRAWINGS[n])f.push('شاشة مش فى الأصول: '+n);});
});
salekGuard('الجندى الثالث اختبار كل أصل',function(f){
 if(typeof salekTestOriginals!=='function'){f.push('اختبار الأصول مش موجود');return;}
 Object.keys(SALEK_ORIGINALS||{}).forEach(function(n){
  if(!salekTestOriginals(n).ok)f.push('اختبار فشل: '+n);});
});
salekGuard('عسكرى بصمة المكان',function(f){
 var a=callOriginal('MAP','فحص','owner-A');
 if(!a||!a.setPlace){f.push('بصمة المكان مش موجودة');return;}
 a.setPlace('owner-A',30.5,31.5,'عنوان');
 if(a.setPlace('owner-B',0,0)!==false)f.push('غير صاحبها غير البصمة');
 if(a.getPlace('owner-B')!==null)f.push('غير صاحبها شاف البصمة');
});
salekGuard('عسكرى الهيدر والذيل',function(f){
 if(document.title.indexOf('T1')>-1||document.title.indexOf('Login')>-1)return;
 if(!document.querySelector('header,.salek-header,[data-header],.A2_header'))f.push('مفيش هيدر فى الشاشة');
 var noTail=document.title.indexOf('تسجيل')>-1;
 if(!noTail&&!document.querySelector('footer,nav,.salek-footer,[data-footer]'))f.push('مفيش ذيل فى الشاشة');
});
salekGuard('عسكرى رقم الهاتف حساب واحد',function(f){
 if(typeof salekPhoneOwner!=='function'&&typeof SALEK_PHONE_OWNER==='undefined')
  f.push('ربط الرقم بنوع واحد مش موجود فى الكود');
});
salekGuard('عسكرى ترقيم رصيد التطبيق',function(f){
 if(typeof salekNextWallet!=='function'&&typeof SALEK_WALLET_SERIES==='undefined')
  f.push('ترقيم 016 ثم 017 مش موجود فى الكود');
});
salekGuard('عسكرى حالات الطلب',function(f){
 var need=['جديد','جارى التجهيز','فى الطريق','تم التسليم','ملغى','مرفوض','مرتجع'];
 var all=document.body?document.body.innerText:'';
 if(typeof SALEK_ORDER_STATES!=='undefined')all+=SALEK_ORDER_STATES.join(' ');
 need.forEach(function(s){if(all.indexOf(s)<0)f.push('حالة طلب ناقصة: '+s);});
});
salekGuard('عسكرى الجرسين',function(f){
 if(typeof salekBells!=='function'&&!document.querySelector('[data-bell-general]'))
  f.push('الجرس العام والخاص مش موجودين فى الكود');
});
window.salekGuards=function(){
 var report={},fails=[];
 Object.keys(SALEK_GUARDS).forEach(function(name){
  var f=[];try{SALEK_GUARDS[name](f);}catch(e){f.push('خطأ: '+e.message);}
  report[name]={ok:f.length===0,fails:f};fails=fails.concat(f);});
 return{ok:fails.length===0,guards:report,fails:fails,
  originals:Object.keys(SALEK_ORIGINALS||{}).length,
  drawings:Object.keys(SALEK_DRAWINGS||{}).length};
};
window.salekGuardBlock=function(){
 var r=salekGuards();
 if(!r.ok){alert('العساكر وقفوا:\n'+r.fails.slice(0,10).join('\n'));throw new Error('guards');}
 return r;};
salekGuard('عسكرى الترقيم',function(f){
 var last=99;
 (window.SALEK_CALLS||[]).filter(function(c){return c.isCopy&&c.toPlace!=='فحص'&&c.toPlace!=='test'&&!(c.account&&(c.account.owner==='owner-A'||c.account.owner==='owner-B'));}).forEach(function(c){
  if(!c.dNo){f.push('نسخة مالها رقم دى: '+(c.name||'؟'));return;}
  var n=parseInt(String(c.dNo).replace('D',''),10);
  if(!(n>last))f.push(c.dNo+' مش بعد الرقم الأخير للتسلسل D'+last);
  else last=n;});
 window.SALEK_D_LAST=last;});

salekGuard('عسكرى ختم الظابط',function(f){
 var st=(window.SALEK_OFFICER_STAMPS||{}).REST_TAIL;
 if(!st||!st.sealed)f.push('REST_TAIL مش متسجل بختم الظابط');
 if(!SALEK_ORIGINALS.REST_TAIL)f.push('REST_TAIL مش فى الأصول');
 if(!SALEK_DRAWINGS||!SALEK_DRAWINGS.REST_TAIL)f.push('REST_TAIL مالوش رسمة فى الأصول');});
salekGuard('عسكرى عداد الدى لا يتكرر',function(f){
 var seen={};(window.SALEK_CALLS||[]).forEach(function(c){
  if(!c.dNo){f.push('نسخة من غير رقم دى: '+(c.name||'؟'));return;}
  if(seen[c.dNo])f.push('رقم دى اتكرر: '+c.dNo);seen[c.dNo]=1;});});
