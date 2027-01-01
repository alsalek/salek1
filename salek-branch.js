// إضافة فرع سالك: مطاعم ومحلات وكافيهات وصيدليات بنفس النظام
window.SALEK_BRANCH_TYPES={restaurant:'مطعم',shop:'محل',cafe:'كافيه',pharmacy:'صيدلية'};
function salekBranchKey(type){return 'salek_branches_'+type;}
window.salekBranches=function(type){
 return JSON.parse(localStorage.getItem(salekBranchKey(type))||'[]');};
function salekSaveBranches(type,list){
 localStorage.setItem(salekBranchKey(type),JSON.stringify(list));
 // نفس البيانات فى لوحة التحكم
 var dash=JSON.parse(localStorage.getItem('salek_dashboard')||'{}');
 dash[type+'_branches']=list;
 localStorage.setItem('salek_dashboard',JSON.stringify(dash));
 // يظهر فى زر المطاعم / قائمة النوع
 var places=JSON.parse(localStorage.getItem('salek_places_'+type)||'[]');
 list.forEach(function(b){
  if(!places.some(function(p){return p.phone===b.phone;}))
   places.push({name:b.name,phone:b.phone,photo:b.photo,address:b.address,type:type});});
 localStorage.setItem('salek_places_'+type,JSON.stringify(places));}
window.salekBranchForm=function(type,mainPhone){
 var wrap=document.createElement('div');wrap.dir='rtl';
 wrap.innerHTML=
  '<div data-code="BRANCH_NAME"><input id="br-name" placeholder="اسم الفرع"></div>'
 +'<div data-code="BRANCH_PHOTO"><input id="br-photo" type="file" accept="image/*"></div>'
 // مكان محجوز لرقم الهاتف، وبييجى مستدعى من الأصول PHONE بخانة الكود والعداد
 +'<div data-code="BRANCH_PHONE" data-branch-phone></div>'
 // خانات كلمة السر المستدعاة
 +'<div data-code="BRANCH_PASSWORD"><input id="br-pass" type="password" maxlength="6" inputmode="numeric" placeholder="كلمة السر 6 أرقام"></div>'
 +'<div data-code="BRANCH_PASSWORD2"><input id="br-pass2" type="password" maxlength="6" inputmode="numeric" placeholder="تأكيد كلمة السر"></div>'
 // خانات رقم الأمان المستدعاة
 +'<div data-code="BRANCH_SECURITY"><input id="br-sec" type="password" maxlength="6" inputmode="numeric" placeholder="رقم الأمان 6 أرقام"></div>'
 +'<div data-code="BRANCH_SECURITY2"><input id="br-sec2" type="password" maxlength="6" inputmode="numeric" placeholder="تأكيد رقم الأمان"></div>'
 +'<div data-code="BRANCH_ADDRESS"><input id="br-address" placeholder="العنوان"></div>'
 +'<button data-code="BRANCH_CONFIRM" id="br-confirm">تأكيد إضافة الفرع</button>'
 +'<button data-code="BRANCH_SAVE" id="br-save">حفظ</button>'
 +'<div id="br-msg"></div><h3>فروعى</h3><div id="br-list"></div>';
 var phoneCopy=(typeof salekInvokeInto==='function')
  ?salekInvokeInto(wrap.querySelector('[data-branch-phone]'),'PHONE',mainPhone||type,'branch-phone',wrap):null;
 if(phoneCopy&&phoneCopy.el&&phoneCopy.el.parentElement){
  phoneCopy.el.parentElement.style.height='auto';}
 var phoneEl=phoneCopy&&phoneCopy.el?phoneCopy.el:wrap;
 var phone=phoneEl.querySelector('input[type="tel"]')||phoneEl.querySelector('input');
 var codeEl=phoneEl.querySelector('[id^="codeTxt"]');
 var flagEl=phoneEl.querySelector('[id^="codeFlag"]');
 var nameEl=phoneEl.querySelector('[id^="codeName"]');
 var countryEl=phoneEl.querySelector('[id^="A1-2"]');
 var counter=phoneEl.querySelector('[id^="phoneCounter"]');
 var acctCountry=(window.SALEK_ACCOUNT&&SALEK_ACCOUNT.country)||{};
 if(codeEl&&!codeEl.textContent.trim())codeEl.textContent=acctCountry.dial||'+20';
 if(flagEl&&acctCountry.flag)flagEl.textContent=acctCountry.flag;
 if(nameEl&&acctCountry.name)nameEl.textContent=acctCountry.name;
 if(countryEl&&acctCountry.name)countryEl.textContent=acctCountry.name;
 function updPhoneCounter(){
  if(!phone)return;
  phone.value=phone.value.replace(/\D/g,'');
  var allowed=(typeof getAllowedPhoneLength==='function')
   ?getAllowedPhoneLength(phone.value,codeEl?codeEl.textContent.trim():''):10;
  if(phone.value.length>allowed)phone.value=phone.value.slice(0,allowed);
  phone.maxLength=allowed;
  if(counter)counter.textContent=phone.value.length+' / '+allowed;}
 if(phone)phone.addEventListener('input',updPhoneCounter);
 updPhoneCounter();
 function render(){
  var list=salekBranches(type),box=wrap.querySelector('#br-list');box.innerHTML='';
  list.forEach(function(b,i){
   var card=document.createElement('div');
   card.style.cssText='border:1px solid #e2e8f0;border-radius:14px;padding:10px;margin:8px 0;background:#fff';
   card.innerHTML='<b>'+b.name+'</b> <small>'+b.addedAt+'</small> <button data-edit="'+i+'">تعديل</button>'
    +'<div class="br-body" style="display:none">'
    +(b.photo?'<img src="'+b.photo+'" style="width:80px;height:80px;object-fit:cover;border-radius:12px">':'')
    +'<div>'+b.code+b.phone+'</div><div>'+b.address+'</div>'
    +'<div>حساب الفرع تحت الرئيسى: '+mainPhone+'</div>'
    +'<button data-edit="'+i+'">تعديل</button></div>';
   card.addEventListener('click',function(e){
    if(e.target.dataset.edit!==undefined)return;
    var body=card.querySelector('.br-body');
    body.style.display=body.style.display==='none'?'block':'none';});
   card.querySelector('[data-edit]').addEventListener('click',function(){
    wrap.querySelector('#br-name').value=b.name;
    if(codeEl)codeEl.textContent=b.code||'+20';
    phone.value=b.phone;updPhoneCounter();
    wrap.querySelector('#br-address').value=b.address;
    wrap.dataset.editing=i;
    wrap.querySelector('#br-confirm').textContent='تأكيد التعديل';});
   box.appendChild(card);});}
 function doSaveBranch(){
  var msg=wrap.querySelector('#br-msg');
  var data={name:wrap.querySelector('#br-name').value.trim(),
   code:(codeEl?codeEl.textContent.trim():'')||'+20',phone:phone.value,
   pass:wrap.querySelector('#br-pass').value,pass2:wrap.querySelector('#br-pass2').value,
   sec:wrap.querySelector('#br-sec').value,sec2:wrap.querySelector('#br-sec2').value,
   address:wrap.querySelector('#br-address').value.trim(),main:mainPhone,type:type};
  if(data.pass!==data.pass2){msg.textContent='كلمة السر مش زى تأكيدها';return;}
  if(data.sec!==data.sec2){msg.textContent='رقم الأمان مش زى تأكيده';return;}
  var owner=salekPhoneOwner(data.code+data.phone,type+'_branch');
  if(!owner.ok){msg.textContent=owner.msg;return;}
  var file=wrap.querySelector('#br-photo').files[0];
  function finish(photo){
   data.photo=photo||'';
   var list=salekBranches(type);
   if(wrap.dataset.editing!==undefined&&wrap.dataset.editing!==''){
    data.addedAt=list[+wrap.dataset.editing].addedAt;
    list[+wrap.dataset.editing]=data;delete wrap.dataset.editing;
    wrap.querySelector('#br-confirm').textContent='تأكيد إضافة الفرع';
   }else{
    data.addedAt=new Date().toLocaleString('ar-EG');
    list.push(data);}
   salekSaveBranches(type,list);
   // عسكرى التسجيل: يظهر فى مكانه وفى الشيت
   var sheet=salekRegistrationSheet(data);
   var check=salekCheckRegistration(data,sheet,null);
   msg.textContent=check.ok?'تم تأكيد الفرع':'العسكرى وقف: '+check.fails.join('، ');
   render();}
  if(file){var r=new FileReader();r.onload=function(){finish(r.result);};r.readAsDataURL(file);}
  else finish('');}
 wrap.querySelector('#br-confirm').addEventListener('click',doSaveBranch);
 wrap.querySelector('#br-save').addEventListener('click',doSaveBranch);
 render();
 return wrap;};
// إعلاناتى: الإعلان بحجم حاوية العميل 330x90، والنوع صورة أو فيديو أو كتابة
window.salekMyAds=function(phone){
 var key='salek_ads_'+phone;
 var ads=JSON.parse(localStorage.getItem(key)||'[]');
 var tab='awaiting';
 var copy=callOriginal('MY_ADS','my-ads',phone);
 var wrap=document.createElement('div');wrap.dir='rtl';
 if(copy&&copy.el)wrap.appendChild(copy.el);
 function save(){localStorage.setItem(key,JSON.stringify(ads));}
 function render(){
  var listEl=wrap.querySelector('.ad-list');listEl.innerHTML='';
  var list=ads.filter(function(a){return a.status===tab;});
  if(!list.length){listEl.textContent='لا يوجد إعلانات';return;}
  list.forEach(function(a){
   var card=callOriginal('AD_CARD','my-ads',phone);
   if(!card||!card.el)return;
   var el=card.el;
   if(a.type==='image'&&a.media){var im=el.querySelector('.ad-img');im.src=a.media;im.style.display='block';}
   if(a.type==='video'&&a.media){var v=el.querySelector('.ad-video');v.src=a.media;v.style.display='block';}
   if(a.type==='text'){var t=el.querySelector('.ad-text');t.textContent=a.text||a.title;t.style.display='block';}
   el.querySelector('.ad-title').textContent=a.title;
   el.querySelector('.ad-type').textContent={image:'صورة',video:'فيديو',text:'كتابة'}[a.type]||'';
   el.querySelector('.ad-status').textContent=
    a.status==='rejected'?'مرفوض'+(a.reason?' : '+a.reason:''):
    a.status==='cancelled'?'ملغى':
    (a.status==='awaiting'&&a.price?'السعر: '+a.price:'');
   if(a.status==='awaiting'&&a.price){
    el.querySelector('.ad-actions').innerHTML=
     '<button data-act="continue">أكمل للدفع</button> <button data-act="cancel">إلغاء</button>';
    el.querySelectorAll('[data-act]').forEach(function(btn){
     btn.addEventListener('click',function(){
      if(btn.getAttribute('data-act')==='cancel'){a.status='cancelled';tab='ended';}
      else{a.status='ongoing';tab='ongoing';}
      save();render();});});}
   listEl.appendChild(el);});}
 wrap.querySelectorAll('[data-tab]').forEach(function(btn){
  btn.addEventListener('click',function(){tab=btn.getAttribute('data-tab');render();});});
 wrap.querySelector('.ad-add').addEventListener('click',function(){
  var form=wrap.querySelector('.ad-form');
  form.innerHTML='<input id="ad-title" placeholder="عنوان الإعلان">'
   +'<div>نوع الإعلان: '
   +'<label><input type="radio" name="ad-type" value="image" checked> صورة</label> '
   +'<label><input type="radio" name="ad-type" value="video"> فيديو</label> '
   +'<label><input type="radio" name="ad-type" value="text"> كتابة</label></div>'
   +'<input id="ad-media" type="file" accept="image/*,video/*">'
   +'<textarea id="ad-text" placeholder="اكتب الإعلان" style="display:none"></textarea>'
   +'<button id="ad-send">إرسال</button>';
  form.querySelectorAll('[name=ad-type]').forEach(function(r){
   r.addEventListener('change',function(){
    form.querySelector('#ad-text').style.display=r.value==='text'?'block':'none';
    form.querySelector('#ad-media').style.display=r.value==='text'?'none':'block';});});
  form.querySelector('#ad-send').addEventListener('click',function(){
   var title=form.querySelector('#ad-title').value.trim();if(!title)return;
   var type=form.querySelector('[name=ad-type]:checked').value;
   var ad={title:title,type:type,status:'awaiting',price:null,phone:phone,at:Date.now(),
    text:form.querySelector('#ad-text').value.trim()};
   var file=form.querySelector('#ad-media').files[0];
   function finish(media){
    if(media)ad.media=media;
    ads.push(ad);save();tab='awaiting';render();
    wrap.querySelector('.ad-msg').textContent='إعلانك بانتظار الرد';}
   if(file&&type!=='text'){var r=new FileReader();r.onload=function(){finish(r.result);};r.readAsDataURL(file);}
   else finish('');});});
 render();
 return wrap;};
