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
 sc.src=document.title.indexOf('T1')>-1?'salek-t1-restaurant-ads.js':'salek-restaurant-ads.js';
 document.body.appendChild(sc);},800);});
if(typeof SALEK_ORIGINALS!=='undefined'){
 window.SALEK_DRAWINGS=window.SALEK_DRAWINGS||{};
 Object.keys(SALEK_ORIGINALS).forEach(function(n){
  if(!SALEK_DRAWINGS[n]){
   var sp=(SALEK_ORIGINALS[n]&&SALEK_ORIGINALS[n].spec)||{w:360,h:640};
   SALEK_DRAWINGS[n]='<div data-original="'+n+'" style="width:'+(sp.w||360)+
    'px;max-width:100%;min-height:'+Math.min(sp.h||640,640)+'px">'+n+'</div>';}});}
window.addEventListener('load',function(){setTimeout(function(){
 if(typeof salekGuards!=='function')return;
 var r=salekGuards();
 var bar=document.createElement('div');bar.id='salekGuardsBar';
 bar.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:9999;padding:8px;text-align:center;font-weight:900;color:#fff;background:'+(r.ok?'#12c94f':'#e02020');
 bar.textContent=r.ok?'العساكر صاحيين وكل حاجة تمام':'العساكر واقفين: '+r.fails.slice(0,3).join(' | ');
 bar.onclick=function(){bar.remove();};document.body.appendChild(bar);},300);});

// القائد فوق العساكر والظباط، بكرباج يوقف الشغل عند الغلط الخطر
window.salekCommander=function(){
 if(typeof salekGuards!=='function')return{ok:false,fails:['العساكر مش محملين']};
 var r=salekGuards();
 var critical=['عسكرى الاستدعاء','عسكرى الأصول والرسومات','الجندى الثالث اختبار كل أصل','عسكرى بصمة المكان','عسكرى الترقيم'];
 var whip=[];
 critical.forEach(function(n){if(r.guards[n]&&!r.guards[n].ok)whip=whip.concat(r.guards[n].fails);});
 var whip2=[];['عسكرى الهيدر والذيل','عسكرى رقم الهاتف حساب واحد','عسكرى ترقيم رصيد التطبيق','عسكرى حالات الطلب','عسكرى الجرسين'].forEach(function(n){if(r.guards[n]&&!r.guards[n].ok)whip2=whip2.concat(r.guards[n].fails);});
 window.SALEK_COMMANDER={ok:r.ok,whip:whip,whip2:whip2,whips:2,report:r,at:new Date().toLocaleString()};
 var old=document.getElementById('salekCommanderBar');if(old)old.remove();
 var bar=document.createElement('div');bar.id='salekCommanderBar';
 bar.style.cssText='position:fixed;top:0;left:0;right:0;z-index:10000;padding:8px;text-align:center;font-weight:900;color:#fff;background:'+(whip.length?'#e02020':(r.ok?'#12c94f':'#f59e0b'));
 bar.textContent=whip.length?('القائد وقف الشغل بالكرباج الأول: '+whip.slice(0,3).join(' | ')):(whip2.length?('القائد ضرب بالكرباج التانى: '+whip2.slice(0,3).join(' | '))
  :(r.ok?'القائد أبو كرباجين: العساكر صاحيين وكل حاجة تمام':'القائد أبو كرباجين: العساكر صاحيين، فيه ملاحظات: '+r.fails.slice(0,3).join(' | ')));
 document.body.appendChild(bar);
 bar.onclick=function(){bar.remove();};
 return window.SALEK_COMMANDER;
};
window.addEventListener('load',function(){setTimeout(function(){salekCommander();},500);});
