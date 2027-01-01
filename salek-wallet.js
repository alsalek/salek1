
(function(){
var LS=localStorage;
function J(k,d){try{return JSON.parse(LS.getItem(k))||d}catch(e){return d}}
function S(k,v){LS.setItem(k,JSON.stringify(v))}
function now(){return new Date().toISOString()}
function me(){var u=J('salek_current_user',{});return{id:u.personalCode||u.appCode||u.code||u.id||u.phone||u.name||'me',name:u.name||'حسابى',cat:u.type||u.cat||u.role||'restaurant',country:u.countryCode||u.country||LS.getItem('salek_country')||'+20',phone:u.phone||'',dial:u.countryCode||'+20'}}
window.salekCfg=function(key,person){person=person||me();var c=J('salek_cfg',{});
 var def={minCharge:50,presets:[50,100,200],commissionPct:10,debtLimit:500,currency:'ج.م',wallets:[{name:'فودافون كاش',number:''}],methods:[{name:'فودافون كاش',number:''},{name:'انستاباى',number:''},{name:'حساب بنكى',number:''}],gatewayLinked:false,gatewayApi:'',banks:[{name:'حساب بنكى',number:''}],instas:[{name:'انستاباى',number:''}]};
 var _ca={'EG':['+20','مصر'],'+20':['EG','مصر'],'مصر':['EG','+20']};var layers=[c.global||{}];(_ca[person.country]||[]).forEach(function(k){layers.push((c.country||{})[k]||{})});layers.push((c.country||{})[person.country]||{},(c.category||{})[person.cat]||{},(c.person||{})[person.id]||{});
 var v=def[key];layers.forEach(function(l){if(l[key]!==undefined)v=l[key]});return v};
window.salekCfgSet=function(scope,scopeId,key,val){var c=J('salek_cfg',{});c[scope]=c[scope]||{};if(scope==='global'){c.global[key]=val}else{c[scope][scopeId]=c[scope][scopeId]||{};c[scope][scopeId][key]=val}S('salek_cfg',c)};
function wallets(){return J('salek_wallets',{})} function fmtAt(t){var d=new Date(t);return isNaN(d)?(t||''):d.toLocaleString('ar-EG')}

function enrich(p){try{var users=J('salek_users',[]),u=users.filter(function(x){return String(x.phone||'').replace(/\D/g,'').slice(-9)===String(p.phone||p.id||'').replace(/\D/g,'').slice(-9)})[0]||{};
 var rests=J('salek_restaurants',[]),r=rests.filter(function(x){return x.id===p.id||String(x.phone||'').replace(/\D/g,'').slice(-9)===String(p.phone||'').replace(/\D/g,'').slice(-9)})[0]||{};
 var f=u.fields||{};p.name=p.name&&p.name!=='حسابى'?p.name:(u.name||f.name||f['الاسم']||r.name||p.name||'حسابى');
 p.photo=p.photo||u.img||u.photo||f.img||f.photo||r.img||'';
 p.appCode=u.personalCode||p.appCode||u.code||r.id||p.id;p.inviteLink=u.inviteLink||p.inviteLink||'';
 p.walletNum=u.balanceNo||p.walletNum||u.balanceNum||r.wallet||'';}catch(e){}return p}
function wallet(p){p=p||me();enrich(p);if(p.appCode)p.id=p.appCode;var w=wallets();
 var keys=Object.keys(w).filter(function(k){return k===p.id||k===p.appCode||(p.name&&w[k].name===p.name)||(p.walletNum&&w[k].number===p.walletNum)||(p.name==='سالك'&&(k==='سالك'||/^A0*35$/.test(k)))});
 if(!keys.length){w[p.id]={id:p.id,name:p.name,cat:p.cat,country:p.country,charged:0,settlement:0,debt:0,ledger:[],stopped:false,deleted:false,archived:null};keys=[p.id]}
 var main=w[keys[0]];main.id=p.id;main.name=p.name||main.name;
 keys.slice(1).forEach(function(k){var x=w[k];main.charged+=x.charged||0;main.settlement+=x.settlement||0;main.debt+=x.debt||0;
  (x.ledger||[]).forEach(function(l){if(!main.ledger.some(function(y){return y.at===l.at&&y.type===l.type&&y.amount===l.amount}))main.ledger.push(l)});
  if(!main.number||(p.walletNum&&x.number===p.walletNum))main.number=x.number;delete w[k]});
 if(p.walletNum)main.number=p.walletNum;
 if(!main.number){var seq=+(LS.getItem('salek_wallet_seq')||0)+1;LS.setItem('salek_wallet_seq',seq);main.number='016'+String(seq).padStart(8,'0')}
 w[p.id]=main;S('salek_wallets',w);return main}
 function saveW(w){var all=wallets();all[w.id]=w;S('salek_wallets',all)}
function ledger(w,type,amount,note){var dir=/مرتجع|تصفية بتاريخ/.test(type)?'زيرو':(/عمولة|دفع إعلان|خصم/.test(type)?'عليه':'ليه');w.ledger.push({type:type,amount:amount,dir:dir,note:note||'',at:now(),charged:w.charged,settlement:w.settlement,debt:w.debt})}
function notify(to,title,body){var n=J('salek_notifs_'+to,[]);n.unshift({title:title,body:body,at:now(),read:false});S('salek_notifs_'+to,n)}
window.salekRequireLocation=function(cb){var p=me();if(LS.getItem('salek_loc_done_'+p.id)){cb&&cb();return}
 if(!confirm('اقبل إذن الموقع لتحديد خدماتك فى بلدك'))return;
 if(!navigator.geolocation){alert('اقبل إذن الموقع لتحديد خدماتك فى بلدك');return}
 navigator.geolocation.getCurrentPosition(function(pos){LS.setItem('salek_my_lat',pos.coords.latitude);LS.setItem('salek_my_lng',pos.coords.longitude);LS.setItem('salek_loc_done_'+p.id,'1');cb&&cb()},function(){alert('اقبل إذن الموقع لتحديد خدماتك فى بلدك')})};
var selAmount=0,selMethod=0,selM=null,imgData='';
window.salekOpenWallet=function(){renderWallet()};
function renderWallet(){var host=document.createElement('div');host.id='salekWalletScr';host.style.cssText='position:fixed;inset:0;z-index:99999;overflow:auto';document.body.appendChild(host);renderWalletInto(host,me(),null)}var p=me(),w=wallet(p),cur=salekCfg('currency',p),min=salekCfg('minCharge',p),presets=salekCfg('presets',p),methods=salekCfg('methods',p).slice(),linked=salekCfg('gatewayLinked',p);
function renderWalletInto(host,pp,onDone){var p=pp||me(),w=wallet(p),cur=salekCfg('currency',p),min=salekCfg('minCharge',p),presets=salekCfg('presets',p),methods=salekCfg('methods',p).slice(),linked=salekCfg('gatewayLinked',p);var CUR={'+20':'ج.م','+966':'ر.س','+971':'د.إ','+965':'د.ك','+974':'ر.ق','+973':'د.ب','+968':'ر.ع','+962':'د.أ','+964':'د.ع','+963':'ل.س','+961':'ل.ل','+970':'₪','+967':'ر.ي','+218':'د.ل','+216':'د.ت','+213':'د.ج','+212':'د.م','+249':'ج.س','+1':'$','+44':'£','+49':'€','+33':'€'};if(CUR[p.country]&&!(J('salek_cfg',{}).country||{})[p.country])cur=CUR[p.country];
 
 if(!methods.some(function(m){return /بنك/.test(m.name)}))methods.push({name:'تحويل بنكى',number:''});
 var d=host;d.dir='rtl';
 d.style.cssText='background:#f4fbf7;border-radius:20px;padding:14px;margin:12px 0;color:#123';
 var debtBox=(w.debt>0)?'<div style="background:#fff1f2;border:1px solid #fda4af;border-radius:16px;padding:14px;margin:12px 0"><b>دين العمولة: '+w.debt+' '+cur+'</b><div>اللمت: '+salekCfg('debtLimit',p)+' '+cur+'</div></div>':'';
 d.innerHTML='<button onclick="document.getElementById(\'salekWalletScr\').remove()" style="float:left;border:0;background:#fff;border-radius:50%;width:42px;height:42px;font-size:20px">›</button><h2 style="text-align:center">شحن رصيد</h2>'
 +'<div style="background:linear-gradient(135deg,#059669,#10b981);color:#fff;border-radius:22px;padding:22px"><div>رصيد المحفظة الحالى</div><div style="font-size:38px;font-weight:900">'+w.charged+' '+cur+'</div><span style="background:#fff;color:#059669;border-radius:20px;padding:3px 12px">متاح للاستخدام</span></div>'
 +(p.cat==='restaurant'?'<div style="background:#fff;border-radius:16px;padding:14px;margin:12px 0"><b>تصفية الطلبات: '+w.settlement+' '+cur+'</b><div>المشحون للإعلانات وميدخلش التصفية</div></div>':'')
 +debtBox
 +'<h3 style="text-align:center">اختر طريقة الشحن المناسبة لك</h3>'
 +'<div style="background:#fff;border-radius:20px;padding:18px;margin:12px 0;opacity:'+(linked?1:.55)+'"><span style="background:#dcfce7;border-radius:12px;padding:2px 10px">فورى</span><h3>شحن أونلاين '+(linked?'':'🔒 قريبًا')+'</h3><p>ادفع والرصيد ينزل لوحده</p><p>VISA · Mastercard · ميزة · محفظة إلكترونية</p></div>'
 +'<div style="background:#fff;border-radius:20px;padding:18px;margin:12px 0"><span style="background:#ffedd5;border-radius:12px;padding:2px 10px">يدوى</span><h3>شحن بالتحويل</h3><p>حوّل على محفظتنا واحنا نأكد الطلب</p>'
 +'<label><b>* مبلغ الشحن</b> (الحد الأدنى '+min+' '+cur+')</label><input id="swAmt" type="number" placeholder="أدخل المبلغ" style="width:100%;padding:14px;border-radius:14px;border:2px solid #10b981;font-size:22px;text-align:center">'
 +'<div style="display:flex;gap:10px;margin:10px 0">'+presets.map(function(x){return '<button class="swPreset" data-v="'+x+'" style="flex:1;padding:16px;border-radius:16px;border:2px solid #d1fae5;background:#fff;font-size:22px;font-weight:900">'+x+'<br><small>'+cur+'</small></button>'}).join('')+'</div>'
 +'<b>* هتحول فين</b><div id="swMethods">'
 +'<button id="swWalletGroup" style="width:100%;text-align:right;padding:14px;margin:6px 0;border-radius:14px;border:2px solid #e5e7eb;background:#fff"><b>محفظة إلكترونية</b><br>اختار المحفظة اللى هتحول عليها ▾</button>'
 +'<div id="swWalletList" style="display:none">'+salekCfg('wallets',p).map(function(m,i){return '<button class="swMethod" data-kind="wallet" data-i="'+i+'" style="width:100%;text-align:right;padding:14px;margin:6px 0;border-radius:14px;border:2px solid #e5e7eb;background:#fff"><b>'+m.name+'</b><br>'+(m.number||'الرقم من لوحة التحكم')+'</button>'}).join('')+'</div>'
 +'<button id="swInstaGroup" style="width:100%;text-align:right;padding:14px;margin:6px 0;border-radius:14px;border:2px solid #e5e7eb;background:#fff"><b>انستاباى</b><br>اختار حساب الانستا اللى هتحول عليه ▾</button>'
 +'<div id="swInstaList" style="display:none">'+salekCfg('instas',p).map(function(m,i){return '<button class="swMethod" data-kind="insta" data-i="'+i+'" style="width:100%;text-align:right;padding:14px;margin:6px 0;border-radius:14px;border:2px solid #e5e7eb;background:#fff"><b>'+m.name+'</b><br>'+(m.number||'الرقم من لوحة التحكم')+'</button>'}).join('')+'</div>'
 +'<button id="swBankGroup" style="width:100%;text-align:right;padding:14px;margin:6px 0;border-radius:14px;border:2px solid #e5e7eb;background:#fff"><b>حساب بنكى</b><br>اختار البنك اللى هتحول عليه ▾</button>'
 +'<div id="swBankList" style="display:none">'+salekCfg('banks',p).map(function(m,i){return '<button class="swMethod" data-kind="bank" data-i="'+i+'" style="width:100%;text-align:right;padding:14px;margin:6px 0;border-radius:14px;border:2px solid #e5e7eb;background:#fff"><b>'+m.name+'</b><br>'+(m.number||'الرقم من لوحة التحكم')+'</button>'}).join('')+'</div>'
 +'<button id="swCopy" style="padding:10px 18px;border-radius:12px;border:0;background:#dcfce7">نسخ الرقم</button>'
 +'<div style="margin:12px 0"><b id="swFromLabel">* الرقم اللى حولت منه</b><input id="swFrom" placeholder="01xxxxxxxxx" style="width:100%;padding:14px;border-radius:14px;border:1px solid #ccc"></div>'
 +(window.salekImgUpload?salekImgUpload('* إرفاق صورة التحويل','swImg'):'<div><b>* إرفاق صورة التحويل</b><input id="swImg" type="file" accept="image/*" style="width:100%;padding:12px"></div>')
 +'<input id="swNote" placeholder="ملاحظات (اختيارى)" style="width:100%;padding:12px;border-radius:12px;border:1px solid #ccc;margin:8px 0">'
 +'<button id="swSend" style="width:100%;padding:16px;border:0;border-radius:16px;background:#10b981;color:#fff;font-size:20px;font-weight:900">إرسال</button>'
 +'<p style="text-align:center">سيتم مراجعة طلبك وإضافة المبلغ خلال دقائق فى أوقات العمل</p></div>'
 +'<div style="background:#fffbeb;border-radius:16px;padding:14px;margin:12px 0"><b>عندى كوبون رصيد</b><input id="swCoupon" placeholder="كود الكوبون" style="width:100%;padding:12px;border-radius:12px;border:1px solid #ccc;margin:8px 0"><button id="swCouponBtn" style="width:100%;padding:14px;border:0;border-radius:14px;background:#f59e0b;color:#fff;font-weight:900">استخدم الكوبون</button></div>'
 +'<div style="background:#fff;border-radius:16px;padding:14px"><b>حركاتى</b>'+w.ledger.slice().reverse().map(function(x){return '<div style="border-top:1px solid #eee;padding:8px">'+fmtAt(x.at)+'<br>'+x.type+' '+x.amount+' '+cur+' '+x.note+'</div>'}).join('')+'</div>';
 selAmount=0;selMethod=0;imgData='';
 d.querySelectorAll('.swPreset').forEach(function(b){b.onclick=function(){selAmount=+b.dataset.v;d.querySelector('#swAmt').value=selAmount;d.querySelectorAll('.swPreset').forEach(function(x){x.style.borderColor='#d1fae5'});b.style.borderColor='#10b981';var bank=/بنك/.test((selM||{}).name||'');d.querySelector('#swFromLabel').textContent=bank?'* رقم حسابك البنكى اللى حولت منه':'* الرقم اللى حولت منه';d.querySelector('#swFrom').placeholder=bank?'رقم الحساب البنكى':'01xxxxxxxxx';d.querySelector('#swCopy').textContent=bank?'نسخ رقم الحساب البنكى':'نسخ الرقم'}});
 d.querySelector('#swAmt').oninput=function(){selAmount=+this.value||0;d.querySelectorAll('.swPreset').forEach(function(x){x.style.borderColor=(+x.dataset.v===selAmount?'#10b981':'#d1fae5')})};
 [['#swWalletGroup','#swWalletList'],['#swInstaGroup','#swInstaList'],['#swBankGroup','#swBankList']].forEach(function(g){var b=d.querySelector(g[0]);if(b)b.onclick=function(){var l=d.querySelector(g[1]);l.style.display=l.style.display==='none'?'block':'none'}});
 d.querySelectorAll('.swMethod').forEach(function(b){b.onclick=function(){selMethod=+b.dataset.i;selM=salekCfg(b.dataset.kind==='wallet'?'wallets':b.dataset.kind==='bank'?'banks':'instas',p)[selMethod];d.querySelectorAll('.swMethod').forEach(function(x){x.style.borderColor='#e5e7eb'});b.style.borderColor='#10b981';var bank=/بنك/.test((selM||{}).name||'');d.querySelector('#swFromLabel').textContent=bank?'* رقم حسابك البنكى اللى حولت منه':'* الرقم اللى حولت منه';d.querySelector('#swFrom').placeholder=bank?'رقم الحساب البنكى':'01xxxxxxxxx';d.querySelector('#swCopy').textContent=bank?'نسخ رقم الحساب البنكى':'نسخ الرقم'}});
 var cb=d.querySelector('#swCouponBtn');if(cb)cb.onclick=function(){var code=d.querySelector('#swCoupon').value.trim().toUpperCase(),a=J('salek_coupons',[]),c=a.filter(function(x){return x.code===code&&!x.used})[0];if(!c){alert('الكوبون ده مش موجود أو اتستخدم');return}c.used=true;c.usedBy=p.id;S('salek_coupons',a);var ww=wallet(p);ww.charged+=c.amount;ledger(ww,'كوبون رصيد',c.amount,code);saveW(ww);alert('اتضاف '+c.amount+' لرصيدك');renderWalletInto(host,pp,onDone)};
 d.querySelector('#swCopy').onclick=function(){var n=(selM||{}).number||'';if(n&&navigator.clipboard)navigator.clipboard.writeText(n);alert(n?'اتنسخ الرقم':'الرقم لسه متحطش من لوحة التحكم')};
 d.querySelector('#swImg').onchange=function(){if(window.salekImgPreview)salekImgPreview(this);var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){imgData=r.result};r.readAsDataURL(f)};
 d.querySelector('#swSend').onclick=function(){var amt=+d.querySelector('#swAmt').value||0,from=d.querySelector('#swFrom').value.trim();
  var isLimit=(p.cat!=='restaurant'&&p.cat!=='client'&&w.debt>=salekCfg('debtLimit',p));
  if(isLimit&&amt!==salekCfg('debtLimit',p)){alert('لازم تشحن قيمة اللمت مرة واحدة: '+salekCfg('debtLimit',p));return}
  if(amt<min){alert('الحد الأدنى للشحن '+min+' '+cur);return}
  if(!selM){alert('اختار هتحول فين، ولو محفظة إلكترونية اختار المحفظة اللى هتحول عليها');return}if(!from||!imgData){alert('كمل الرقم اللى حولت منه وصورة التحويل، الصورة لازمة');return}
  var reqs=J('salek_charge_reqs',[]);enrich(p);p.walletNum=wallet(p).number;reqs.unshift({id:Date.now(),person:p,name:p.name,photo:p.photo,appCode:p.appCode,walletNum:p.walletNum,inviteLink:p.inviteLink||'',amount:amt,method:selM,from:from,fromNum:from,toNum:selM.number||'',img:imgData,note:d.querySelector('#swNote').value,status:'جديد',at:now(),limitPay:isLimit});S('salek_charge_reqs',reqs);
  alert('اتبعت طلب الشحن للمراجعة، الرصيد هيزيد بعد ما الإدارة تأكد');if(onDone)onDone()};}


// ربط كرت D423 بنظام الشحن D425 فى نفس الشاشة
window.salekWalletBind=function(box,r){
 var p=me();if(r){p.id=r.id||p.id;p.cat='restaurant';p.country=r.countryCode||r.dial||p.country}
 var w=wallet(p);
 // توحيد الرصيد مع رصيد الإعلانات القديم عشان الشحن والدفع يبقوا على رقم واحد
 var old=J('salekWalletRestaurant',null);
 if(old&&!w._synced){if(!w.charged&&old.balance)w.charged=old.balance;w._synced=1;saveW(w)}
 function sync(){var o=J('salekWalletRestaurant',{number:w.number,balance:0,moves:[]});o.number=w.number;o.balance=w.charged;S('salekWalletRestaurant',o);
  var info=box.querySelector('[id^="restWalletInfo"]');
  if(info){var cur=salekCfg('currency',p),leek=w.charged+w.settlement,aleek=w.debt;
   var period=w.ledger.filter(function(x){return !w.periodStart||x.at>w.periodStart});
   var signed=function(x){var d=x.dir||(/مرتجع|تصفية بتاريخ/.test(x.type)?'زيرو':(/عمولة|دفع/.test(x.type)?'عليه':'ليه'));return d==='عليه'?-x.amount:(d==='زيرو'?0:x.amount)};
   var isAd=function(x){return /شحن|دفع إعلان/.test(x.type)};var running=(leek-aleek)-period.filter(function(x){return !isAd(x)}).reduce(function(a,x){return a+signed(x)},0);var adRun=w.charged-period.filter(isAd).reduce(function(a,x){return a+signed(x)},0);
   var rows=period.map(function(x){if(isAd(x)){adRun+=signed(x)}else{running+=signed(x)}var after=isAd(x)?'<span style="color:#2563eb">رصيد إعلاناتك بقى '+adRun+' '+cur+' لوحده</span>':(running>0?'<span style="color:#059669">فى الطلبات بقى ليك '+running+' '+cur+'</span>':(running<0?'<span style="color:#dc2626">فى الطلبات بقى عليك '+(-running)+' '+cur+'</span>':'<span style="color:#6b7280">بقى زيرو</span>'));var dir=x.dir||(/مرتجع|تصفية بتاريخ/.test(x.type)?'زيرو':(/عمولة|دفع/.test(x.type)?'عليه':'ليه'));
    var col=dir==='عليه'?'#dc2626':(dir==='زيرو'?'#6b7280':'#059669');
    var sign=dir==='عليه'?'-':(dir==='زيرو'?'':' +');
    var dt=new Date(x.at);var when=isNaN(dt)?x.at:dt.toLocaleDateString('ar-EG')+'، '+dt.toLocaleTimeString('ar-EG',{hour:'numeric',minute:'2-digit'});
    return '<div style="display:flex;justify-content:space-between;gap:8px;border-top:1px solid #eee;padding:10px 2px"><div><b>'+x.type+'</b><div style="color:#6b7280;font-size:13px">'+when+(x.note?'<br>'+x.note:'')+'</div></div><b style="color:'+col+';font-size:19px;white-space:nowrap">'+sign+x.amount+' '+cur+'<div style="font-size:12px;text-align:center">'+dir+'</div></b></div>'}).join('');
   var pend=J('salek_charge_reqs',[]).filter(function(r){return r.person&&r.person.id===p.id&&r.status==='جديد'}).map(function(r){return '<div style="border-top:1px dashed #f59e0b;padding:10px 2px;color:#b45309"><b>شحن مستنى تأكيد الإدارة: '+r.amount+' '+cur+'</b><div style="font-size:13px">'+new Date(r.at).toLocaleString('ar-EG')+'</div></div>'}).join('');
   info.innerHTML='رقم رصيد التطبيق: <b dir="ltr">'+(o.number||'')+'</b>'
   +'<div style="display:flex;gap:10px;margin:12px 0"><div style="flex:1;background:#ecfdf5;border-radius:14px;padding:12px;text-align:center">ليك<br><b style="color:#059669;font-size:24px">'+leek+' '+cur+'</b><div style="font-size:13px">مشحون إعلانات '+w.charged+' · تصفية '+w.settlement+'</div><div style="font-size:12px">مشحون إعلانات وتصفية، كل واحد لوحده تحت</div></div>'
   +'<div style="flex:1;background:#fef2f2;border-radius:14px;padding:12px;text-align:center">عليك<br><b style="color:#dc2626;font-size:24px">'+aleek+' '+cur+'</b><div style="font-size:12px">دين عمولة</div></div></div>'
   +'<div style="text-align:center;font-size:18px">صافى التصفية: <b style="color:'+((w.settlement-aleek)<0?'#dc2626':'#059669')+'">'+(w.settlement-aleek)+' '+cur+'</b> (المشحون للإعلانات بره التصفية)</div>'
   +(w.lastSettle?'<div style="text-align:center;color:#374151;margin-top:8px">آخر تصفية: <b>'+new Date(w.lastSettle).toLocaleString('ar-EG')+'</b>، وبدأ حساب جديد ومعاك رصيد إعلاناتك المشحون بس</div>':'')+'<h4 style="margin:14px 0 4px">الحساب حركة حركة</h4>'+(pend+rows||'<p>لسه مفيش حركات</p>');}}
 sync();
 var codeBtn=box.querySelector('[id^="restChargeBtn"]');
 if(codeBtn)codeBtn.onclick=function(){var inp=box.querySelector('[id^="restChargeCode"]');
  var res=(typeof salekWalletChargeCode==='function')?salekWalletChargeCode(inp.value):'نظام الكود مش محمل';
  if(res===true){var o=J('salekWalletRestaurant',{});var diff=o.balance-w.charged;w.charged=o.balance;ledger(w,'شحنت بالكود',diff,'');saveW(w);sync();alert('اتشحن رصيد التطبيق بالكود، الرصيد بقى '+w.charged)}else alert(res)};
 var slot=box.querySelector('[data-charge-slot]');
 if(slot){var host=document.createElement('div');slot.appendChild(host);
  var keep=document.getElementById('salekWalletScr');
  renderWalletInto(host,p,function(){w=wallet(p);sync()});}
 window._salekWalletSync=sync;};

window.salekWalletOrderCompleted=function(o){if(!o||o._walletDone)return;o._walletDone=1;if(/مرتجع|returned/i.test(o.status||'')){var rw=wallet({id:o.restId||o.restaurantId||o.restName||'restaurant',cat:'restaurant',country:me().country});ledger(rw,'طلب مرتجع',0,'طلب '+(o.id||'')+' لا ليه ولا عليه');saveW(rw);if(window._salekWalletSync)window._salekWalletSync();return}
 var rp={id:o.restId||o.restaurantId||o.restName||'restaurant',cat:'restaurant',country:me().country};var w=wallet(rp);
 var total=+(o.total||o.price||o.amount||0);var pct=salekCfg('commissionPct',rp);var comm=Math.round(total*pct/100*100)/100;
 if(o.pay==='wallet'||o.pay==='balance'||o.payment==='رصيد'){w.settlement+=total-comm;ledger(w,'طلب من محفظة العميل',total-comm,'طلب '+(o.id||'')+' قيمة '+total+' عمولة '+pct+'% = '+comm)}
 else{w.debt+=comm;var pay=Math.min(w.settlement,w.debt);w.settlement-=pay;w.debt-=pay;ledger(w,'طلب كاش، عمولتنا',comm,'طلب '+(o.id||'')+' اتخصم من التصفية '+pay)}
 saveW(w)};
setInterval(function(){try{var orders=J('SALEK_ORDERS_V1',[]);var ch=false;orders.forEach(function(o){if((o.status==='تم التسليم'||/مرتجع/.test(o.status||''))&&!o._walletDone){salekWalletOrderCompleted(o);ch=true}});if(ch)S('SALEK_ORDERS_V1',orders)}catch(e){}},3000);

// T1 panel
window.salekT1Wallet=function(){var d=document.createElement('div');d.dir='rtl';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#f8fafc;overflow:auto;padding:16px;color:#111';
 var reqs=J('salek_charge_reqs',[]);if(!Array.isArray(reqs))reqs=[];reqs=reqs.map(function(r){r=r||{};r.person=r.person||{};r.method=r.method||{};return r});
 var rests=J('salek_restaurants',[]);if(!Array.isArray(rests))rests=[];
 var _all=(J('salek_users',[])||[]).concat([J('salek_current_user',{})]);
 _all.filter(function(u){return u&&(/restaurant|مطعم/.test((u.type||'')+(u.cat||'')+(u.role||''))||u.name)}).forEach(function(u){
  if(!/restaurant|مطعم/.test((u.type||'')+(u.cat||'')+(u.role||''))&&u.name!=='سالك')return;
  u.id=u.id||u.phone||u.name;
  if(!rests.some(function(r){return r&&(r.id===u.id||(u.phone&&r.phone===u.phone))}))rests.push(u)});
 rests=rests.map(function(r){r=r||{};r.id=r.id||r.phone||r.name||'restaurant';r.name=r.name||r.id;return r});
 var ws=wallets();
 d.innerHTML='<button onclick="this.parentNode.remove()" style="float:left">✕</button><h2>رصيد التطبيق والتحكم</h2>'
 +'<div style="background:#fff;padding:14px;border-radius:16px"><h3>إعدادات تتغير للكل / فئة / بلد / شخص</h3>'
 +'النطاق <select id="cfgScope"><option value="global">الكل</option><option value="category">فئة</option><option value="country">بلد</option><option value="person">شخص بعينه</option></select> '
 +'الاسم/الرقم <input id="cfgId" placeholder="restaurant / EG / رقم الشخص"> '
 +'الحاجة <select id="cfgKey"><option value="commissionPct">عمولة %</option><option value="debtLimit">حد اللمت</option><option value="minCharge">الحد الأدنى للشحن</option><option value="currency">العملة</option><option value="gatewayLinked">ربط بوابة الشحن API</option><option value="gatewayApi">مفتاح API</option></select> '
 +'القيمة <input id="cfgVal"> <button id="cfgSave">حفظ</button>'
 +'<div style="margin-top:10px">بلد المحافظ والبنوك والانستا اللى تحت:'
 +'<input type="hidden" id="mCountry" value="'+(localStorage.getItem('salek_t1_add_country')||'EG')+'">'
 +'<div id="t1CountryCopy"></div></div></div>'
 +'<div style="margin-top:14px;background:#f0fdf4;border-radius:16px;padding:14px"><h3>المحافظ الإلكترونية</h3><div id="walList"></div>اسم المحفظة <input id="walName" placeholder="اسم المحفظة"> <input id="walNum"> <button id="walAdd">إضافة محفظة</button><div style="font-size:12px">المحافظ دى هى اللى تفتح جوه محفظة إلكترونية فى التطبيق، لبلد الطرق اللى فوق</div></div>'
 +'<div style="margin-top:14px;background:#eff6ff;border-radius:16px;padding:14px"><h3>حسابات البنوك</h3><div id="bankList"></div>اسم البنك <input id="bankName" placeholder="اسم البنك"> رقم الحساب <input id="bankNum"> <button id="bankAdd">إضافة بنك</button></div>'
 +'<div style="margin-top:14px;background:#fdf4ff;border-radius:16px;padding:14px"><h3>حسابات انستاباى</h3><div id="instaList"></div>اسم الحساب <input id="instaName" placeholder="انستاباى"> رقمه <input id="instaNum"> <button id="instaAdd">إضافة انستا</button></div>'
 +'<div style="margin-top:14px;background:#eff6ff;border-radius:16px;padding:14px"><h3>إضافة رصيد بدون طلب</h3>رقم رصيد التطبيق أو كوده أو موبايله <input id="directId"> المبلغ <input id="directAmt" type="number"> <button id="directAdd">ضيف الرصيد</button></div>'
 +'<div style="margin-top:14px;background:#fffbeb;border-radius:16px;padding:14px"><h3>كوبونات رصيد</h3><div id="coupList"></div>قيمة الكوبون <input id="coupAmt" type="number"> <button id="coupAdd">اعمل كوبون</button></div>'
 +'<h3>تحويلات جديدة</h3>'+(reqs.map(function(r,i){return '<div data-req-status="'+r.status+'" style="background:#fff;padding:14px;border-radius:16px;margin:8px 0"><b>'+r.amount+'</b> '+(r.photo?'<img src="'+r.photo+'" style="width:64px;height:64px;object-fit:cover;border-radius:50%;vertical-align:middle"> ':'')+'<b>'+(r.name||r.person.name)+'</b> ('+r.person.cat+')<br>رقم رصيد التطبيق: <b dir="ltr">'+(r.walletNum||'')+'</b><br>كوده فى التطبيق: <b dir="ltr">'+(r.appCode||r.person.id||'')+'</b><br>'+(r.inviteLink?''+(r.person.cat==='restaurant'?'لينك مطعمه:':'لينك فريقه:')+' <span dir="ltr">'+r.inviteLink+'</span><br>':'')+'الشحن اللى طالبه: <b>'+r.amount+'</b><br><b>حركاتى</b><br>'+r.method.name+'<br>'+(/بنك/.test(r.method.name)?'حول من حساب بنكى رقم:':'بعت من رقم:')+' <b dir="ltr">'+(r.fromNum||r.from||'')+'</b><br>'+'تم التحويل على حسابنا رقم ('+r.method.name+'):'+' <b dir="ltr">'+(r.toNum||(r.method&&r.method.number)||'الرقم مكنش محطوط فى لوحة التحكم وقت الطلب')+'</b><br>'+r.at+' الحالة: '+r.status+(r.reason?'<br>السبب: '+r.reason:'')+'<br>صورة التحويل:<br><img src="'+r.img+'" style="max-width:220px;border-radius:12px"><br>'+(r.status==='جديد'?'<button style="background:#dc2626;color:#fff;border:0;border-radius:12px;padding:12px 20px;font-weight:900" onclick="salekChargeDecide('+i+',true)">موافقة على الشحن، ينزل الرصيد مباشر</button> <button onclick="salekChargeDecide('+i+',false)">ارفض بسبب</button>':'<button disabled style="background:#059669;color:#fff;border:0;border-radius:12px;padding:12px 20px;font-weight:900">'+(r.status==='مقبول'?'✓ تمت الموافقة ونزل الرصيد':'تم الرفض بسبب')+'</button>')+'</div>'}).join('')||'لا يوجد')
 +'<h3>المطاعم: النسبة والتصفية ووقف / تشغيل</h3>'+(rests.length?'':'لا يوجد مطاعم مسجلة لسه')+rests.map(function(r,i){var person={id:r.id,cat:'restaurant',country:r.countryCode||r.dial||'+20'};var w=ws[r.id]||{charged:0,settlement:0,debt:0};var pct=salekCfg('commissionPct',person);
 return '<div style="background:#fff;padding:12px;border-radius:14px;margin:6px 0"><b>'+(r.name||r.id)+'</b> '+(r.stopped?'موقوف ':'')+(r.deleted?'محذوف مؤرشف':'')
 +'<div style="margin:8px 0">نسبة التطبيق من الطلبات اللى عليه: <input id="comm-'+r.id+'" type="number" min="0" max="100" value="'+pct+'" style="width:80px;padding:10px;font-size:18px;text-align:center"> % <button onclick="salekSetCommission(\''+r.id+'\')">حفظ النسبة</button></div>'
 +'<div><span style="color:#059669"><b>ليه '+(w.charged+w.settlement)+'</b></span> (مشحون إعلانات '+w.charged+' + تصفية '+w.settlement+') · <span style="color:#dc2626"><b>عليه '+w.debt+'</b></span>'+(w.lastSettle?' · آخر تصفية '+new Date(w.lastSettle).toLocaleString('ar-EG'):'')+'</div>'+'<div style="margin-top:8px"><b>طلبات تحويلاته</b>'+(reqs.filter(function(q){return q.name===r.name||(q.person&&q.person.id===r.id)}).map(function(q){return '<div style="border-top:1px solid #eee;padding:6px 0"><b>حركاتى</b><br>'+q.amount+' · '+q.method.name+' · الحالة: '+q.status+'<br>تم التحويل على حسابنا رقم: <b dir="ltr">'+(q.toNum||'')+'</b><br>من رقم: <b dir="ltr">'+(q.fromNum||'')+'</b></div>'}).join('')||'<div>لسه مفيش تحويلات</div>')+'</div>'
 +'<div style="margin-top:8px"><button onclick="salekSettle(\''+r.id+'\')" style="background:#059669;color:#fff;border:0;border-radius:12px;padding:12px 20px;font-weight:900">اعمل تصفية</button> '
 +'<button onclick="salekRestControl('+i+',\'stop\')">وقف</button> <button onclick="salekRestControl('+i+',\'start\')">تشغيل</button> <button onclick="salekRestControl('+i+',\'delete\')">حذف وأرشفة</button> <button onclick="salekRestControl('+i+',\'restore\')">رجوع من الأرشفة</button></div></div>'}).join('');
 document.body.appendChild(d);
 d.querySelector('#cfgSave').onclick=function(){var k=d.querySelector('#cfgKey').value,v=d.querySelector('#cfgVal').value;if(['commissionPct','debtLimit','minCharge'].indexOf(k)>-1)v=+v;if(k==='gatewayLinked')v=(v==='1'||v==='true'||v==='نعم');salekCfgSet(d.querySelector('#cfgScope').value,d.querySelector('#cfgId').value.trim(),k,v);alert('اتحفظ')};
 (function(){var cards=[].slice.call(d.querySelectorAll('[data-req-status]'));
 var news=cards.filter(function(x){return x.dataset.reqStatus==='جديد'}),done=cards.filter(function(x){return x.dataset.reqStatus!=='جديد'});
 if(cards.length){var parent=cards[0].parentNode,anchor=cards[0];
  news.forEach(function(x){parent.insertBefore(x,anchor);anchor=x.nextSibling});
  var h=document.createElement('h3');h.textContent='تحويلات سابقة';parent.insertBefore(h,anchor);anchor=h.nextSibling;
  done.forEach(function(x){parent.insertBefore(x,anchor);anchor=x.nextSibling})}})();
 function walCountry(){return d.querySelector('#mCountry').value.trim()||'EG'}
 function walGet(){var c=J('salek_cfg',{});return ((c.country||{})[walCountry()]||{}).wallets||[]}
 function walDraw(){var l=d.querySelector('#walList');if(!l)return;l.innerHTML=walGet().map(function(m,i){return '<div style="background:#fff;border-radius:12px;padding:10px;margin:6px 0"><b>'+m.name+'</b> <span dir="ltr">'+(m.number||'')+'</span> <button data-wal-del="'+i+'" style="float:left;color:#dc2626">حذف</button></div>'}).join('')||'لسه مفيش محافظ';
  l.querySelectorAll('[data-wal-del]').forEach(function(b){b.onclick=function(){var a=walGet().slice();a.splice(+b.dataset.walDel,1);salekCfgSet('country',walCountry(),'wallets',a);walDraw()}})}
 walDraw();d.querySelector('#mCountry').onchange=walDraw;
/* نسخة مستقلة من دول الأصول: لا تؤثر ولا تتأثر ببيانات حد تانى، بدون رقم */
(function(){
 var box=d.querySelector('#t1CountryCopy');if(!box)return;
 var codes=JSON.parse(JSON.stringify(typeof SALEK_CODES!=='undefined'?SALEK_CODES:[]));
 var names=(typeof SALEK_COUNTRIES_TR!=='undefined')?SALEK_COUNTRIES_TR:{};
 var savedC=localStorage.getItem('salek_t1_add_country')||'EG';
 var mine=codes.filter(function(x){return x.code===savedC})[0]||codes.filter(function(x){return x.code==='EG'})[0]||codes[0]||{code:'EG',dial:'+20',flag:'🇪🇬',len:10};
 function nm(c){return (names[c.code]&&(names[c.code].ar||names[c.code].en))||c.code}
 function allowed(v){return (v&&v.charAt(0)==='0')?(mine.len||10)+1:(mine.len||10)}
 function draw(){
  box.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><span style="font-weight:700">'+nm(mine)+'</span></div>'
  +'<div style="display:flex;gap:8px;align-items:center;direction:rtl">'
  +'<button type="button" id="t1cBtn" style="background:#22c55e;border:0;padding:10px 12px;border-radius:10px;font-weight:800;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;width:100px;height:54px"><span>'+(mine.flag||'')+'</span><span dir="ltr">'+mine.dial+'</span></button>'
  +'</div><div id="t1cWarn"></div>'
  +'<div id="t1cList" style="display:none;background:#fff;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.18);margin-top:6px;overflow:hidden">'
  +'<input id="t1cSearch" placeholder="ابحث عن بلد" style="width:100%;box-sizing:border-box;padding:12px;border:0;border-bottom:1px solid #eee">'
  +'<div id="t1cItems" style="max-height:300px;overflow-y:auto"></div></div>';
  var warn=box.querySelector('#t1cWarn');
  function acctCode(){try{var u=JSON.parse(localStorage.getItem('salek_current_user')||'{}');var c=u.countryCode||u.country||localStorage.getItem('salek_country')||'';
   var hit=codes.filter(function(x){return x.code===c||x.dial===c})[0];return hit?hit.code:c}catch(e){return ''}}
  var ac=acctCode(),diff=ac&&ac!==mine.code;
  warn.innerHTML=diff?'<div style="background:#fff1f2;border:2px solid #f43f5e;color:#9f1239;border-radius:14px;padding:12px;margin-top:8px;font-weight:800">⚠️ تنبيه: بلد الإضافة '+nm(mine)+' وبلد الحساب اللى بتجرب بيه '+nm(codes.filter(function(x){return x.code===ac})[0]||{code:ac})+'، اللى هتضيفه مش هيظهر للحساب ده</div>':'';
  d.__t1Warn=function(){return !diff||confirm('تنبيه: بلد الإضافة '+nm(mine)+' وبلد الحساب اللى بتجرب بيه مختلف، اللى هتضيفه مش هيظهر للحساب ده. أكمل؟')};
  var phoneBox=d.querySelector('#t1cPhoneBox');
  if(!phoneBox){phoneBox=document.createElement('span');phoneBox.id='t1cPhoneBox';
   var wn=d.querySelector('#walNum');if(wn)wn.replaceWith(phoneBox)}
  var oldVal=(phoneBox.querySelector('#t1cPhone')||{}).value||'';
  phoneBox.innerHTML='<div style="font-weight:700;margin:6px 0 4px">رقم الهاتف</div><input id="t1cPhone" type="tel" inputmode="numeric" dir="ltr" placeholder="'+('0'+'x'.repeat(mine.len||10))+'" value="'+oldVal+'" style="height:54px;font-size:24px;border-radius:12px;border:1px solid #ddd;background:#fff;box-sizing:border-box;vertical-align:middle">'
   +'<div id="t1cCounter" dir="ltr" style="text-align:left;margin-top:4px">'+oldVal.length+' / '+allowed(oldVal)+'</div>';
  var phone=phoneBox.querySelector('#t1cPhone'),cnt=phoneBox.querySelector('#t1cCounter');
  phone.oninput=function(){var v=phone.value.replace(/\D/g,'');var a=allowed(v);if(v.length>a)v=v.slice(0,a);phone.value=v;phone.maxLength=a;cnt.textContent=v.length+' / '+a};
  var list=box.querySelector('#t1cList'),items=box.querySelector('#t1cItems'),search=box.querySelector('#t1cSearch');
  function render(q){items.innerHTML=codes.filter(function(c){return !q||nm(c).indexOf(q)>-1||c.code.toLowerCase().indexOf(q.toLowerCase())>-1||c.dial.indexOf(q)>-1})
   .map(function(c){return '<button type="button" data-t1c="'+c.code+'" style="display:flex;gap:8px;align-items:center;width:100%;padding:10px 12px;border:0;background:#fff;cursor:pointer;text-align:right"><span>'+(c.flag||'')+'</span><span style="flex:1">'+nm(c)+'</span><span dir="ltr">'+c.dial+'</span></button>'}).join('');
   [].slice.call(items.querySelectorAll('[data-t1c]')).forEach(function(b){b.onclick=function(){
    mine=JSON.parse(JSON.stringify(codes.filter(function(x){return x.code===b.dataset.t1c})[0]));
    var h=d.querySelector('#mCountry');h.value=mine.code;draw();
    h.dispatchEvent(new Event('change'));}}) }
  box.querySelector('#t1cBtn').onclick=function(){list.style.display=list.style.display==='none'?'block':'none';render('')};
  search.oninput=function(){render(search.value.trim())};
 }
 draw();
})();

 d.querySelector('#walAdd').onclick=function(){if(d.__t1Warn&&!d.__t1Warn())return;var n=d.querySelector('#walName').value.trim(),num=d.querySelector('#t1cPhone').value.trim();if(!n){alert('اكتب اسم المحفظة');return}var a=walGet().slice();a.push({name:n,number:num});salekCfgSet('country',walCountry(),'wallets',a);d.querySelector('#walName').value='';d.querySelector('#t1cPhone').value='';d.querySelector('#t1cCounter').textContent='0 / '+(d.querySelector('#t1cCounter').textContent.split('/')[1]||'').trim();walDraw();alert('اتضافت المحفظة وهتظهر فى التطبيق')};
  [['banks','#bankList','#bankName','#bankNum','#bankAdd','البنك'],['instas','#instaList','#instaName','#instaNum','#instaAdd','الانستا']].forEach(function(g){
   function get(){var c=J('salek_cfg',{});return ((c.country||{})[walCountry()]||{})[g[0]]||[]}
   function draw(){var l=d.querySelector(g[1]);if(!l)return;l.innerHTML=get().map(function(m,i){return '<div style="background:#fff;border-radius:12px;padding:10px;margin:6px 0"><b>'+m.name+'</b> <span dir="ltr">'+(m.number||'')+'</span> <button data-del="'+i+'" style="float:left;color:#dc2626">حذف</button></div>'}).join('')||'لسه مفيش';
    l.querySelectorAll('[data-del]').forEach(function(b){b.onclick=function(){var a=get().slice();a.splice(+b.dataset.del,1);salekCfgSet('country',walCountry(),g[0],a);draw()}})}
   draw();d.querySelector('#mCountry').addEventListener('change',draw);
   d.querySelector(g[4]).onclick=function(){if(d.__t1Warn&&!d.__t1Warn())return;var n=d.querySelector(g[2]).value.trim(),num=d.querySelector(g[3]).value.trim();if(!n){alert('اكتب الاسم');return}var a=get().slice();a.push({name:n,number:num});salekCfgSet('country',walCountry(),g[0],a);d.querySelector(g[2]).value='';d.querySelector(g[3]).value='';draw();alert('اتضاف '+g[5]+' وهيظهر فى التطبيق')}});
 d.querySelector('#directAdd').onclick=function(){var id=d.querySelector('#directId').value.trim(),amt=+d.querySelector('#directAmt').value||0;if(!id||amt<=0){alert('اكتب الرقم أو الكود والمبلغ');return}var u=J('salek_users',[]).filter(function(x){return x.balanceNo===id||x.personalCode===id||String(x.phone||'').replace(/\D/g,'').slice(-9)===id.replace(/\D/g,'').slice(-9)})[0];var person=u?{id:u.phone||u.id,name:u.name,cat:u.type||u.cat||'client',country:u.countryCode||u.country}:null;if(!person){alert('مش لاقى صاحب الرقم أو الكود ده');return}var ww=wallet(person);ww.charged+=amt;ledger(ww,'إضافة رصيد من لوحة التحكم',amt,'بدون طلب');saveW(ww);notify(person.id,'اتضاف رصيد',amt);alert('اتضاف '+amt+' ل'+(person.name||id))};
 function coupDraw(){var l=d.querySelector('#coupList');if(!l)return;var a=J('salek_coupons',[]);l.innerHTML=a.map(function(c,i){return '<div style="background:#fff;border-radius:12px;padding:10px;margin:6px 0"><b dir="ltr">'+c.code+'</b> قيمته '+c.amount+' '+(c.used?'اتستخدم':'لسه')+' <button data-coup-del="'+i+'" style="float:left;color:#dc2626">حذف</button></div>'}).join('')||'لسه مفيش كوبونات';
  l.querySelectorAll('[data-coup-del]').forEach(function(b){b.onclick=function(){var a=J('salek_coupons',[]);a.splice(+b.dataset.coupDel,1);S('salek_coupons',a);coupDraw()}})}
 coupDraw();
 d.querySelector('#coupAdd').onclick=function(){var amt=+d.querySelector('#coupAmt').value||0;if(amt<=0){alert('اكتب قيمة الكوبون');return}var a=J('salek_coupons',[]);var code='SALEK-'+Math.random().toString(36).slice(2,8).toUpperCase();a.unshift({code:code,amount:amt,used:false,at:now()});S('salek_coupons',a);coupDraw();alert('الكوبون: '+code)};
 };
 
window.salekChargeDecide=function(i,ok){var reqs=J('salek_charge_reqs',[]),r=reqs[i];if(!r||r.status!=='جديد')return;
 if(!ok){var reason=prompt('سبب الرفض');if(!reason){alert('أى رفض بسبب');return}r.status='مرفوض';r.reason=reason;notify(r.person.id,'اترفض طلب الشحن',reason)}
 else{r.status='مقبول';var w=wallet(r.person);if(r.limitPay){w.debt=0;ledger(w,'شحن اللمت',r.amount,'الدين رجع صفر واتفتح الشغل')}else{w.charged+=r.amount;ledger(w,'شحن بالتحويل',r.amount,r.method.name)}saveW(w);notify(r.person.id,'اتشحن رصيدك','نزل '+r.amount)}
 S('salek_charge_reqs',reqs);alert(ok?'✓ تمت الموافقة ونزل الرصيد':'اترفض بسبب ووصل لصاحبه');salekT1Wallet()};

window.salekSettle=function(id){var rests=J('salek_restaurants',[]),r=rests.filter(function(x){return x.id===id})[0]||{id:id};
 var person={id:id,cat:'restaurant',country:r.countryCode||r.dial||'+20'},w=wallet(person);
 var net=w.settlement-w.debt;
 if(!confirm('تصفية '+(r.name||id)+'؟ ليه تصفية '+w.settlement+'، عليه عمولة '+w.debt+'، الصافى '+(net>0?'ياخد '+net:(net<0?'يفضل عليه '+(-net):'زيرو'))+'، ورصيد إعلاناته المشحون '+w.charged+' لوحده ما يدخلش التصفية ويفضل معاه'))return;
 w.periods=w.periods||[];w.periods.push({at:now(),settlement:w.settlement,debt:w.debt,net:net,chargedCarry:w.charged});
 ledger(w,'تصفية بتاريخ '+new Date().toLocaleDateString('ar-EG'),net,'ليه '+w.settlement+' ناقص عليه '+w.debt+'، وبدأ من جديد برصيد إعلاناته '+w.charged);
 w.debt=net<0?-net:0;w.settlement=0;w.lastSettle=now();w.periodStart=w.lastSettle;saveW(w);
 notify(id,'اتعملت تصفيتك','الصافى '+net+' وبدأ حساب جديد');alert('اتعملت التصفية واتكتب تاريخها');salekT1Wallet();};
window.salekSetCommission=function(id){var inp=document.getElementById('comm-'+id);var v=+inp.value;
 if(!(v>=0&&v<=100)){alert('حط نسبة من 0 ل 100');return}
 salekCfgSet('person',id,'commissionPct',v);alert('اتحفظت نسبته '+v+'%');salekT1Wallet();};
window.salekRestControl=function(i,act){var rests=J('salek_restaurants',[]),r=rests[i];if(!r)return;
 if(act==='stop')r.stopped=true;if(act==='start')r.stopped=false;
 if(act==='delete'){r.deleted=true;r.stopped=true;r.archivedAt=now();var a=J('salek_archive',[]);a.unshift({restaurant:r,at:now()});S('salek_archive',a)}
 if(act==='restore'){r.deleted=false;r.stopped=false}
 S('salek_restaurants',rests);salekT1Wallet()};
if(/T1\.html/.test(location.pathname)){var b=document.createElement('button');b.textContent='💰 رصيد التطبيق والتحكم';b.style.cssText='position:fixed;bottom:16px;left:16px;z-index:99998;padding:14px 18px;border-radius:16px;border:0;background:#059669;color:#fff;font-weight:900';b.onclick=salekT1Wallet;document.body.appendChild(b)}
})();
