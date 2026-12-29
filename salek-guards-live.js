// عساكر سالك صاحيين: أنظمة + فحص + زعيق فى الشاشة
window.SALEK_ORDER_STATES=['جديد','جارى التجهيز','فى الطريق','تم التسليم','ملغى','مرفوض','مرتجع'];
window.SALEK_PHONE_OWNER=window.SALEK_PHONE_OWNER||{};
window.salekPhoneOwner=function(phone,type){
 var cur=SALEK_PHONE_OWNER[phone];
 if(cur&&cur!==type)return false;
 SALEK_PHONE_OWNER[phone]=type;return true;};
window.SALEK_WALLET_SERIES=window.SALEK_WALLET_SERIES||{prefix:16,seq:0};
window.salekNextWallet=function(){
 SALEK_WALLET_SERIES.seq++;
 if(SALEK_WALLET_SERIES.seq>99999999){SALEK_WALLET_SERIES.prefix++;SALEK_WALLET_SERIES.seq=1;}
 return '0'+SALEK_WALLET_SERIES.prefix+String(SALEK_WALLET_SERIES.seq).padStart(8,'0');};
window.salekBells=function(){return{general:true,private:true};};
window.addEventListener('load',function(){setTimeout(function(){
 var sc=document.createElement('script');
 if(document.title.indexOf('T1')>-1)return;sc.src='salek-restaurant-ads.js';
 document.body.appendChild(sc);},800);});
if(typeof SALEK_ORIGINALS!=='undefined'){
 window.SALEK_DRAWINGS=window.SALEK_DRAWINGS||{};
 Object.keys(SALEK_ORIGINALS).forEach(function(n){
  if(!SALEK_DRAWINGS[n]){
   var sp=(SALEK_ORIGINALS[n]&&SALEK_ORIGINALS[n].spec)||{w:360,h:640};
   SALEK_DRAWINGS[n]='<div data-auto-filled="1" data-original="'+n+'" style="width:'+(sp.w||360)+
    'px;max-width:100%;min-height:'+Math.min(sp.h||640,640)+'px">'+n+'</div>';}});}


// القائد فوق العساكر والظباط، بكرباج يوقف الشغل عند الغلط الخطر
window.salekCommander=function(){
 if(typeof salekGuards!=='function')return{ok:false,fails:['العساكر مش محملين']};
 var r=salekGuards();
 var critical=['عسكرى الاستدعاء','عسكرى الأصول والرسومات','الجندى الثالث اختبار كل أصل','عسكرى بصمة المكان','عسكرى الترقيم','عسكرى ختم الظابط','عسكرى عداد الدى لا يتكرر'];
 var whip=[];
 critical.forEach(function(n){if(r.guards[n]&&!r.guards[n].ok)whip=whip.concat(r.guards[n].fails);});
 var off=salekOriginalsOfficer();whip=whip.concat(off.whip1.map(function(x){return 'ظابط الأصول بالكرباج الأول: '+x;}));
 var whip2=[];['عسكرى الهيدر والذيل','عسكرى رقم الهاتف حساب واحد','عسكرى ترقيم رصيد التطبيق','عسكرى حالات الطلب','عسكرى الجرسين'].forEach(function(n){if(r.guards[n]&&!r.guards[n].ok)whip2=whip2.concat(r.guards[n].fails);});
 window.SALEK_COMMANDER={ok:r.ok,whip:whip,whip2:whip2,whips:2,report:r,at:new Date().toLocaleString()};
 var old=document.getElementById('salekCommanderBar');if(old)old.remove();
 if(document.title.indexOf('T1')<0)return window.SALEK_COMMANDER;
 var bar=document.createElement('div');bar.id='salekCommanderBar';
 bar.style.cssText='position:fixed;top:0;left:0;right:0;z-index:10000;padding:8px;text-align:center;font-weight:900;color:#fff;background:'+(whip.length?'#e02020':(r.ok?'#12c94f':'#f59e0b'));
 var offLine=off.ok?('ظابط الأصول أبو كرباجين: الأصول '+Object.keys(SALEK_DRAWINGS).length+' وكلها مليانة ومحدش عمل حاجة من ورايا'):('ظابط الأصول أبو كرباجين: '+(off.whip1[0]||'')+(off.whip2[0]?' | '+off.whip2[0]:''));
 bar.innerHTML='';
 var l1=document.createElement('div');l1.textContent=whip.length?('القائد وقف الشغل بالكرباج الأول: '+whip.slice(0,3).join(' | ')):(whip2.length?('القائد ضرب بالكرباج التانى: '+whip2.slice(0,3).join(' | '))
  :(r.ok?'القائد أبو كرباجين: العساكر صاحيين وكل حاجة تمام':'القائد أبو كرباجين: العساكر صاحيين، فيه ملاحظات: '+r.fails.slice(0,3).join(' | ')));
 var l2=document.createElement('div');l2.id='salekOriginalsOfficerLine';l2.textContent=offLine;
 bar.appendChild(l1);bar.appendChild(l2);
 document.body.appendChild(bar);
 bar.onclick=function(){bar.remove();};
 return window.SALEK_COMMANDER;
};
window.addEventListener('load',function(){if(document.title.indexOf('T1')>-1)setTimeout(function(){salekCommander();},500);});

// ظابط الأصول أبو كرباجين: مش مرتشى وعنده ضمير، يفحص بنفسه ومش بيصدق التغطية
window.salekOriginalsOfficer=function(){
 var whip1=[],whip2=[];
 Object.keys(SALEK_DRAWINGS||{}).forEach(function(n){
  var d=String(SALEK_DRAWINGS[n]);
  if(d.indexOf('data-auto-filled')>-1)whip1.push('رسمة متصنعة تغطية: '+n);
  if(d.indexOf('>'+n+'</div>')>-1)whip1.push('كرت فاضى: '+n);});
 ['A104_RESTAURANT_PAGE','SPECIAL_OFFERS','RESTAURANT_ACCOUNT'].forEach(function(n){
  if(!SALEK_DRAWINGS[n])whip2.push('شاشة مش فى الأصول: '+n);});
 var st=(window.SALEK_OFFICER_STAMPS||{}).REST_TAIL;
 if(!st||!st.sealed)whip1.push('REST_TAIL مش مختوم بختم الظابط');
 window.SALEK_ORIGINALS_OFFICER={whips:2,bribed:false,conscience:true,whip1:whip1,whip2:whip2,ok:!whip1.length&&!whip2.length,at:new Date().toLocaleString()};
 return window.SALEK_ORIGINALS_OFFICER;};

// ختم ظابط الأصول: محدش يعمل حاجة من وراه
window.SALEK_OFFICER_LOG=[];
window.salekOfficerApproveAdd=function(name,drawing,who){
 SALEK_DRAWINGS[name]=drawing;
 SALEK_OFFICER_LOG.push({name:name,who:who||'؟',at:new Date().toLocaleString()});
 window.__officerSeal=JSON.stringify(Object.keys(SALEK_DRAWINGS).sort())+'|'+Object.keys(SALEK_DRAWINGS).length;
 return true;};
window.addEventListener('load',function(){setTimeout(function(){
 window.__officerSeal=JSON.stringify(Object.keys(SALEK_DRAWINGS||{}).sort())+'|'+Object.keys(SALEK_DRAWINGS||{}).length;
 setInterval(function(){
  var now=JSON.stringify(Object.keys(SALEK_DRAWINGS||{}).sort())+'|'+Object.keys(SALEK_DRAWINGS||{}).length;
  if(now!==window.__officerSeal){
   var bar=document.getElementById('salekCommanderBar');
   if(bar){bar.style.background='#e02020';bar.textContent='ظابط الأصول: حد عمل حاجة من ورايا فى الأصول، الشغل واقف';}
   window.SALEK_OFFICER_ALARM={at:new Date().toLocaleString(),seal:window.__officerSeal,now:now};
  }},2000);},600);});
