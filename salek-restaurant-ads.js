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
 ['REST_ACCOUNT_ADS'].forEach(function(n){
  if(typeof callOriginal==='function')copies[n]=callOriginal(n,'حساب المطعم','restaurant');});
 var box=document.createElement('div');box.id='restaurantAccountAds';
 box.style.cssText='display:none;position:fixed;inset:0;background:#0b1b2e;color:#fff;z-index:1005;overflow:auto;padding:16px;box-sizing:border-box';
 box.innerHTML=(window.SALEK_DRAWINGS&&SALEK_DRAWINGS.REST_ACCOUNT_ADS)||'';
 document.body.appendChild(box);var _st=document.createElement('style');_st.textContent='#restaurantAccountAds *{box-sizing:border-box}#restaurantAccountAds input,#restaurantAccountAds select,#restaurantAccountAds textarea{width:100%;max-width:100%}';document.head.appendChild(_st);
 var open=document.createElement('button');open.id='restaurantAccountBtn';
 open.textContent='حساب المطعم';
 open.style.cssText='position:fixed;top:12px;left:12px;z-index:996;padding:10px 18px;border-radius:14px;border:0;background:#123a5c;color:#fff;font-weight:900';
 open.onclick=function(){box.style.display='block';};
 window.salekRestAdsOpen=function(){box.style.display='block';};
 box.querySelector('#restAdsBack').onclick=function(){box.style.display='none';};
 box.querySelector('#restChargeBtn').onclick=function(){
  var r=salekWalletChargeCode(box.querySelector('#restChargeCode').value);
  alert(r===true?'اتشحن رصيد التطبيق بالكود':r);};
 walletRender();
 box.querySelector('#restMakeAd').onclick=function(){
  var f=box.querySelector('#restAdForm');
  f.style.display=f.style.display==='block'?'none':'block';};
 box.querySelector('#restAdType').onchange=function(){
  box.querySelector('#restAdImageBox').style.display=this.value==='image'?'block':'none';
  box.querySelector('#restAdVideoBox').style.display=this.value==='video'?'block':'none';
  box.querySelector('#restAdWriteBox').style.display=this.value==='writing'?'block':'none';};
 function readMedia(input,prev,isVideo){
  input.onchange=function(){var f=input.files[0];if(!f)return;
   var r=new FileReader();r.onload=function(){window.__restAdMedia=r.result;
    prev.src=r.result;prev.style.display='block';};r.readAsDataURL(f);};}
 readMedia(box.querySelector('#restAdImage'),box.querySelector('#restAdImagePrev'));
 readMedia(box.querySelector('#restAdVideo'),box.querySelector('#restAdVideoPrev'),1);
 window.__restAdTpl='أخضر سالك';
 box.querySelectorAll('[data-tpl]').forEach(function(b){b.onclick=function(){
  window.__restAdTpl=b.getAttribute('data-tpl');
  var p=box.querySelector('#restAdWritePrev');
  p.style.background=b.getAttribute('data-bg');p.style.color=b.getAttribute('data-fg');
  box.querySelectorAll('[data-tpl]').forEach(function(x){x.style.borderColor='transparent';});
  b.style.borderColor='#f59e0b';};});
 box.querySelector('#restAdText').oninput=function(){
  box.querySelector('#restAdWritePrev').textContent=this.value||'إعلانك هيظهر هنا';};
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
   media:window.__restAdMedia||null,template:window.__restAdTpl||null,status:'awaiting',createdAt:new Date().toISOString()});window.__restAdMedia=null;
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
