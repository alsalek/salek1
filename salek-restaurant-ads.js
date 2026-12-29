// استدعاء الإعلانات للمطعم من الأصول، نسخ مستقلة ببيانات المطعم
(function(){
 function load(){try{return JSON.parse(localStorage.getItem('salekRestaurantAds')||'[]');}catch(e){return[];}}
 function save(a){localStorage.setItem('salekRestaurantAds',JSON.stringify(a));}
 function walletLoad(){try{return JSON.parse(localStorage.getItem('salekWalletRestaurant')||'null');}catch(e){return null;}}
 function walletSave(w){localStorage.setItem('salekWalletRestaurant',JSON.stringify(w));}
 var wallet=walletLoad()||{number:'01600000001',balance:0,moves:[]};walletSave(wallet);
 function walletRender(){var el=document.getElementById('restWalletInfo');if(!el)return;
  el.innerHTML='رقم رصيد التطبيق: <b dir="ltr">'+wallet.number+'</b><br>الرصيد: <b>'+wallet.balance+'</b>'+
  (wallet.moves.length?'<br>'+wallet.moves.slice(-5).map(function(m){
   return (m.type==='charge'?'شحن بالكود +':'دفع إعلان -')+m.amount+' ('+m.at+')';}).join('<br>'):'');}
 window.salekWalletChargeCode=function(code){
  var codes;try{codes=JSON.parse(localStorage.getItem('salekChargeCodes')||'[]');}catch(e){codes=[];}
  var c=null;codes.forEach(function(x){if(x.code===String(code).trim())c=x;});
  if(!c)return 'الكود مش موجود';
  if(c.used)return 'الكود مستعمل قبل كده';
  c.used=true;c.usedBy='المطعم '+wallet.number;c.usedAt=new Date().toLocaleString();
  localStorage.setItem('salekChargeCodes',JSON.stringify(codes));
  wallet.balance+=+c.amount;
  wallet.moves.push({type:'charge',amount:+c.amount,code:c.code,at:new Date().toLocaleString()});
  walletSave(wallet);walletRender();return true;};
 window.salekWalletPayAd=function(amount){amount=+amount;
  if(!(amount>0))return 'السعر مش مظبوط';
  if(wallet.balance<amount)return 'رصيد التطبيق مش مكفى، اشحن بالكود الأول';
  wallet.balance-=amount;
  wallet.moves.push({type:'payAd',amount:amount,at:new Date().toLocaleString()});
  walletSave(wallet);walletRender();return true;};
 var copies={};
 ['CLIENT_ACCOUNT_ADS','CLIENT_MAKE_AD','CLIENT_MY_ADS','AD_ARCHIVE_FULL'].forEach(function(n){
  if(typeof callOriginal==='function')copies[n]=callOriginal(n,'حساب المطعم','restaurant');});
 var box=document.createElement('div');box.id='restaurantAccountAds';
 box.style.cssText='display:none;position:fixed;inset:0;background:#0b1b2e;color:#fff;z-index:1005;overflow:auto;padding:16px';
 box.innerHTML='<h2 style="text-align:center">حساب المطعم</h2>'+
  '<button id="restAdsBack" style="padding:12px 28px;border-radius:14px;border:0;background:#22c55e;color:#fff;font-weight:900">رجوع</button>'+
  '<div style="background:#fff;color:#111;border-radius:16px;padding:14px;margin:14px 0">'+
  '<b>💰 رصيد التطبيق</b><div id="restWalletInfo"></div>'+
  '<input id="restChargeCode" placeholder="كود الشحن" dir="ltr" style="width:100%;padding:12px;margin:8px 0;text-align:center">'+
  '<button id="restChargeBtn" style="width:100%;padding:14px;border-radius:14px;border:0;background:#22c55e;color:#fff;font-weight:900">اشحن بالكود</button></div>'+
  '<button id="restMakeAd" style="display:block;width:100%;margin:14px 0;padding:16px;border-radius:16px;border:0;background:#f59e0b;color:#111;font-size:18px;font-weight:900">📣 اعمل إعلان</button>'+
  '<div id="restAdForm" style="display:none;background:#fff;color:#111;border-radius:16px;padding:14px">'+
  '<b>نص الإعلان</b><input id="restAdText" style="width:100%;padding:12px;margin:6px 0">'+
  '<b>نوع الإعلان</b><select id="restAdType" style="width:100%;padding:12px;margin:6px 0"><option value="writing">كتابة</option><option value="image">صورة</option><option value="video">فيديو</option></select>'+
  '<b>وقت الإعلان</b><select id="restAdStartType" style="width:100%;padding:12px;margin:6px 0"><option value="now">يبدأ الآن بعد الموافقة والدفع</option><option value="scheduled">يبدأ فى وقت أختاره</option></select>'+
  '<input type="datetime-local" id="restAdStartAt" style="display:none;width:100%;padding:12px;margin:6px 0">'+
  '<b>كام يوم</b><input type="number" id="restAdDays" min="1" value="1" style="width:100%;padding:12px;margin:6px 0">'+
  '<b>كام مرة هيظهر فى اليوم</b><input type="number" id="restAdTimes" min="1" value="1" style="width:100%;padding:12px;margin:6px 0">'+
  '<b>وقته بالثانية كل مرة</b><input type="number" id="restAdSeconds" min="1" value="7" style="width:100%;padding:12px;margin:6px 0">'+
  '<button id="restSendAd" style="width:100%;padding:14px;border-radius:14px;border:0;background:#22c55e;color:#fff;font-weight:900">ابعت للإدارة</button></div>'+
  '<button id="restMyAdsBtn" style="display:block;width:100%;margin:14px 0;padding:16px;border-radius:16px;border:0;background:#123a5c;color:#fff;font-size:18px;font-weight:900">📣 إعلاناتى</button>'+
  '<div id="restMyAds" style="display:none"></div>';
 document.body.appendChild(box);
 var open=document.createElement('button');open.id='restaurantAccountBtn';
 open.textContent='حساب المطعم';
 open.style.cssText='position:fixed;top:12px;left:12px;z-index:996;padding:10px 18px;border-radius:14px;border:0;background:#123a5c;color:#fff;font-weight:900';
 open.onclick=function(){box.style.display='block';};
 document.body.appendChild(open);
 box.querySelector('#restAdsBack').onclick=function(){box.style.display='none';};
 box.querySelector('#restChargeBtn').onclick=function(){
  var r=salekWalletChargeCode(box.querySelector('#restChargeCode').value);
  alert(r===true?'اتشحن رصيد التطبيق بالكود':r);};
 walletRender();
 box.querySelector('#restMakeAd').onclick=function(){
  var f=box.querySelector('#restAdForm');
  f.style.display=f.style.display==='block'?'none':'block';};
 box.querySelector('#restAdStartType').onchange=function(){
  box.querySelector('#restAdStartAt').style.display=this.value==='scheduled'?'block':'none';};
 box.querySelector('#restSendAd').onclick=function(){
  var ads=load();
  ads.push({text:box.querySelector('#restAdText').value,
   type:box.querySelector('#restAdType').value,owner:'restaurant',
   startAt:box.querySelector('#restAdStartType').value==='scheduled'?box.querySelector('#restAdStartAt').value:null,
   days:+box.querySelector('#restAdDays').value,
   timesPerDay:+box.querySelector('#restAdTimes').value,
   seconds:+box.querySelector('#restAdSeconds').value,
   status:'awaiting',createdAt:new Date().toISOString()});
  save(ads);alert('اتسجل إعلان المطعم ومنتظر رد الإدارة من التى 1');};
 var names={awaiting:'منتظرة الرد',priced:'منتظرة ردك على السعر',rejected:'مرفوضة',
  ongoing:'جارية',published:'منشورة',ended:'منتهية مؤرشفة بكل بياناتها',cancelled:'ملغية'};
 function render(){
  var list=box.querySelector('#restMyAds');list.innerHTML='';var ads=load();
  if(!ads.length){list.innerHTML='<p>لا يوجد إعلانات</p>';return;}
  ads.forEach(function(a,i){
   var d=document.createElement('div');
   d.style.cssText='background:#fff;color:#111;border-radius:12px;padding:10px;margin:8px 0';
   d.innerHTML='<b></b><br>'+(names[a.status]||a.status)+'<br>'+
    (a.days||1)+' يوم، '+(a.timesPerDay||1)+' مرة فى اليوم، '+(a.seconds||7)+' ثانية'+
    (a.price!=null?'<br>السعر: '+a.price:'')+
    (a.rejectReason?'<br>سبب الرفض: '+a.rejectReason:'');
   d.querySelector('b').textContent=a.text||'إعلان';
   if(a.status==='priced'){
    var go=document.createElement('button');go.textContent='ادفع من رصيد التطبيق';
    go.onclick=function(){var r=salekWalletPayAd(a.price);
     if(r!==true){alert(r);return;}
     ads[i].status='ongoing';ads[i].paidFrom='رصيد التطبيق';
     ads[i].paidAt=new Date().toISOString();save(ads);render();
     alert('اتدفع من رصيد التطبيق وبقى الإعلان جارى');};
    var no=document.createElement('button');no.textContent='إلغاء';
    no.onclick=function(){ads[i].status='cancelled';save(ads);render();};
    d.appendChild(go);d.appendChild(no);}
   list.appendChild(d);});}
 box.querySelector('#restMyAdsBtn').onclick=function(){
  var l=box.querySelector('#restMyAds');
  l.style.display=l.style.display==='block'?'none':'block';render();};
 window.SALEK_RESTAURANT_AD_COPIES=copies;
 window.salekOpenRestAds=function(){box.style.display='block';walletRender();render();};
 box.querySelector('#restAdsBack').onclick=function(){box.style.display='none';};
})();
