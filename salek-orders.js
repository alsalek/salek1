
/* سالك: طلبات المطعم - اتفاقات 1 الى 89 */
(function(){
var KEY='SALEK_ORDERS_V1';
var seed=[{id:'طلب 1001',country:'السعودية',currency:'ر.س',customer:'عميل تجريبى',cphone:'0551111111',caddr:'حى النرجس',rest:'مطعم البركة',branch:'الأساسى',rphone:'0550000001',raddr:'حى النرجس',driver:'',dphone:'',items:[{name:'كباب لحم',qty:2,price:42}],food:84,delivery:12,pay:'أونلاين',prep:20,status:'جديد',reason:'',times:{طلب:new Date().toISOString()},ccode:'123456',dcode:'654321',walletC:'01720000001',walletR:'01710000001',codeC:'C100',codeR:'R1',distRD:'',distRC:'2.1 كم'}];
var orders;try{orders=JSON.parse(localStorage.getItem(KEY))||seed}catch(e){orders=seed}
function save(){localStorage.setItem(KEY,JSON.stringify(orders))}
function now(){return new Date().toLocaleString('ar-EG',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'})}
function stamp(o,k){o.times[k]=now();save()}
var colors={'جديد':'#fee2e2','جارى التجهيز':'#fef9c3','فى الطريق':'#dbeafe','تم التسليم':'#dcfce7','ملغى':'#e5e7eb','مرفوض':'#e5e7eb','مرتجع':'#ffedd5'};
var css=document.createElement('style');css.textContent='#salekOrders{position:fixed;inset:0;background:#07182b;color:#fff;z-index:1001;overflow:auto;display:none;padding-bottom:100px;font-family:sans-serif}.so-head{position:sticky;top:0;background:#07182b;display:flex;justify-content:space-between;align-items:center;padding:14px}.so-head h1{color:#22c55e;font-size:22px}.so-card{background:#fff;color:#111;margin:14px;border-radius:22px;padding:16px}.so-btn{background:#22c55e;color:#fff;border:0;border-radius:14px;padding:13px 20px;font-weight:900;margin:5px}.so-red{background:#dc2626}.so-in{width:100%;padding:12px;margin:6px 0;border-radius:12px;border:1px solid #ccc}.so-badge{display:inline-block;min-width:24px;text-align:center;border-radius:50%;color:#fff;font-weight:900}.so-tail{position:fixed;bottom:0;left:0;right:0;background:#fff;display:flex;justify-content:space-around;padding:12px;z-index:3}.so-tail button{background:none;border:0;font-weight:900;font-size:16px}.so-float{position:fixed;bottom:90px;left:16px;background:#22c55e;color:#fff;border:0;border-radius:50%;width:64px;height:64px;font-size:26px;z-index:4}';
document.head.appendChild(css);
var box=document.createElement('div');box.id='salekOrders';document.body.appendChild(box);
var view='جديد',branchView=false;
var headData={t:'',mine:0,all:0};
function head(t){headData={t:t,mine:orders.filter(function(o){return o.status==='جديد'&&o.branch==='الأساسى'}).length,all:orders.filter(function(o){return o.status==='جديد'}).length};return ''}
function fixHomeHead(root){if(!root||headData.t!=='الطلبات الجديدة')return;var h=root.querySelector('.so-head')||root;h.innerHTML='<span style="font-size:32px;cursor:pointer" onclick="salekRestNotifs&&salekRestNotifs(\'mine\')">🔔<span class="so-badge" data-head-mine style="background:red;border-radius:999px;padding:0 8px;font-size:15px;vertical-align:top">'+headData.mine+'</span></span><h1 style="color:#22c55e;font-size:22px;margin:0;white-space:nowrap">'+headData.t+'</h1><span style="font-size:19px;cursor:pointer" onclick="salekRestNotifs&&salekRestNotifs(\'others\')">🔔<span class="so-badge" data-head-all style="background:green;border-radius:999px;padding:0 8px;font-size:13px;vertical-align:top">'+headData.all+'</span></span>';}
function mountHead(){if(typeof salekInvokeInto!=='function')return;var old=box.querySelector('.salek-reserved-place[data-reserved-for="REST_HEAD"]');if(old)old.remove();
var copy=salekInvokeInto(box,'REST_HEAD','restaurant','restaurant-head',box);
if(copy&&copy.el){box.insertBefore(copy.el.parentElement,box.firstChild);copy.el.querySelector('[data-head-title]').textContent=headData.t;copy.el.querySelector('[data-head-mine]').textContent=headData.mine;copy.el.querySelector('[data-head-all]').textContent=headData.all;fixHomeHead(copy.el);}}
function tail(){return ''}
function mountTail(){if(typeof salekNewTail==='function')salekNewTail(box,'restaurant',view==='طلباتى'?'orders':'home');}
var pendingCards=[];
function card(o,i){pendingCards.push([o,i]);return ''}
function mountCards(){if(typeof salekInvokeInto!=='function')return;pendingCards.forEach(function(p){var o=p[0],i=p[1];
var copy=salekInvokeInto(box,'ORDER_CARD','restaurant','order-card',box);if(!copy||!copy.el)return;var el=copy.el;
el.style.background=colors[o.status]||'#fff';
el.querySelector('[data-oc-title]').textContent=o.id+' · '+o.status;
el.querySelector('[data-oc-customer]').textContent=o.customer+' · '+o.cphone;
el.querySelector('[data-oc-items]').innerHTML=o.items.map(function(x){return '<p>'+x.name+' × '+x.qty+' = '+(x.qty*x.price)+' '+o.currency+'</p>'}).join('');
el.querySelector('[data-oc-pay]').innerHTML='<b>اللى هيدفعه للمطعم: '+o.food+' '+o.currency+'</b>';
el.querySelector('[data-oc-prep]').textContent='وقت التجهيز '+o.prep+' دقيقة · '+o.pay;
el.querySelector('[data-oc-times]').innerHTML=Object.keys(o.times).map(function(k){return '<p>'+k+': '+o.times[k]+'</p>'}).join('');
el.querySelector('[data-oc-reason]').textContent=o.reason||'';
var a='';if(o.status==='جديد')a='<button class="so-btn" onclick="salekOrderAccept('+i+')">قبول</button><button class="so-btn so-red" onclick="salekOrderReject('+i+')">رفض</button>';
if(o.status==='جارى التجهيز')a='<button class="so-btn" onclick="salekOrderReady('+i+')">تم التجهيز</button><div id="ready'+i+'"></div>';
if(o.status==='فى الطريق')a='<button class="so-btn" onclick="salekDriverFinish('+i+')">إنهاء الطلب</button><div id="fin'+i+'"></div>'+(o.returnState==='بانتظار استلام المطعم'?'<div style="font-weight:900;color:#c2410c">السائق طلب مرتجع · اطلب رقم المرتجع من السائق '+(o.driver||'')+'</div>'+salekCode6('rc'+i+'_')+'<button class="so-btn so-red" onclick="salekOrderReturnOk('+i+')">مرتجع عند المطعم · استلمت الطلب</button>':'<button class="so-btn so-red" onclick="salekOrderReturn('+i+')">مرتجع عند السائق</button>')+'<div id="ret'+i+'"></div>';
el.querySelector('[data-oc-actions]').innerHTML=a;});pendingCards=[];}

function a11Place(n){return document.getElementById('place-A1-B3-05-A11-'+n)}
function fillCardEl(el,o,i){el.style.background=colors[o.status]||'#fff';
el.querySelector('[data-oc-title]').textContent=o.id+' · '+o.status;
el.querySelector('[data-oc-customer]').textContent=o.customer+' · '+o.cphone;
el.querySelector('[data-oc-items]').innerHTML=o.items.map(function(x){return '<p>'+x.name+' × '+x.qty+' = '+(x.qty*x.price)+' '+o.currency+'</p>'}).join('');
el.querySelector('[data-oc-pay]').innerHTML='<b>اللى هيدفعه للمطعم: '+o.food+' '+o.currency+'</b>';
el.querySelector('[data-oc-prep]').textContent='وقت التجهيز '+o.prep+' دقيقة · '+o.pay;
el.querySelector('[data-oc-times]').innerHTML=Object.keys(o.times).map(function(k){return '<p>'+k+': '+o.times[k]+'</p>'}).join('');
el.querySelector('[data-oc-reason]').textContent=o.reason||'';
var a='';if(o.status==='جديد')a='<button class="so-btn" onclick="salekOrderAccept('+i+')">قبول</button><button class="so-btn so-red" onclick="salekOrderReject('+i+')">رفض</button>';
if(o.status==='جارى التجهيز')a='<button class="so-btn" onclick="salekOrderReady('+i+')">تم التجهيز</button><div id="ready'+i+'"></div>';
if(o.status==='فى الطريق')a='<button class="so-btn" onclick="salekDriverFinish('+i+')">إنهاء الطلب</button><div id="fin'+i+'"></div>'+(o.returnState==='بانتظار استلام المطعم'?'<div style="font-weight:900;color:#c2410c">السائق طلب مرتجع · اطلب رقم المرتجع من السائق '+(o.driver||'')+'</div>'+salekCode6('rc'+i+'_')+'<button class="so-btn so-red" onclick="salekOrderReturnOk('+i+')">مرتجع عند المطعم · استلمت الطلب</button>':'<button class="so-btn so-red" onclick="salekOrderReturn('+i+')">مرتجع عند السائق</button>')+'<div id="ret'+i+'"></div>';
el.querySelector('[data-oc-actions]').innerHTML=a;}
function fillA11(title,list,tabsHtml){
 var p1=a11Place(1),p2=a11Place(2),p3=a11Place(3);if(!p1||!p2||!p3)return false;
 [p1,p2,p3].forEach(function(p){box.appendChild(p)});box.style.display='block';
 head(title);
 if(title!=='الطلبات الجديدة')p1.innerHTML='';if(!p1.innerHTML.trim()&&typeof drawOriginal==='function')drawOriginal('REST_HEAD',p1.id);
 var ht=p1.querySelector('[data-head-title]');if(ht)ht.textContent=headData.t;
 var hm=p1.querySelector('[data-head-mine]');if(hm)hm.textContent=headData.mine;
 var ha=p1.querySelector('[data-head-all]');if(ha)ha.textContent=headData.all;fixHomeHead(p1);
 p2.innerHTML=tabsHtml||'';
 if(!list.length){p2.innerHTML+='<p style="text-align:center">لا يوجد طلبات</p>';}
 list.forEach(function(x,k){var o=x[0],i=x[1];
  var slot=document.createElement('div');slot.id='place-A1-B3-05-A11-2-'+(k+1);
  slot.setAttribute('data-num','A1-B3-05-A11-2-'+(k+1));slot.setAttribute('data-d','D88');
  slot.setAttribute('data-original','ORDER_CARD');
  slot.setAttribute('data-fingerprint','A11:A1-B3-05-A11-2-'+(k+1)+':'+slot.id);
  p2.appendChild(slot);
  if(typeof drawOriginal==='function')drawOriginal('ORDER_CARD',slot.id);
  if(slot.firstElementChild)fillCardEl(slot.firstElementChild,o,i);});
 if(typeof salekNewTail==='function')salekNewTail(box,'restaurant',view==='طلباتى'?'orders':'home');
 return true;}
window.salekRestOrders=function(v){if(typeof salekRemoveFloatingCart==='function')salekRemoveFloatingCart();v=v||'جديد';view=v;try{orders=JSON.parse(localStorage.getItem(KEY))||orders}catch(e){}pendingCards=[];var list=orders.map(function(o,i){return [o,i]}).filter(function(x){return v==='جديد'?(x[0].status==='جديد'||x[0].status==='جارى التجهيز'):(x[0].status!=='جديد'&&x[0].status!=='جارى التجهيز')});
var tabs=v==='طلباتى'?'<div style="text-align:center;font-weight:900;font-size:19px;color:#22c55e;margin:8px">مراحل الطلبات</div>'+['جارى التجهيز','فى الطريق','تم التسليم','ملغى','مرفوض','مرتجع'].map(function(s){return '<button class="so-btn" onclick="salekRestOrdersTab(\''+s+'\')">'+s+'</button>'}).join(''):'';
if(fillA11(v==='جديد'?'الطلبات الجديدة':'طلباتى',list,tabs))return;box.innerHTML=head(v==='جديد'?'الطلبات الجديدة':'طلباتى')+tabs+(list.length?list.map(function(x){return card(x[0],x[1])}).join(''):'<p style="text-align:center">لا يوجد طلبات</p>')+tail();box.style.display='block';try{mountTail()}catch(e){}try{mountCards()}catch(e){}try{mountHead()}catch(e){}};
window.salekRestOrdersTab=function(s){pendingCards=[];var list=orders.map(function(o,i){return[o,i]}).filter(function(x){return x[0].status===s});if(fillA11(s,list,''))return;box.innerHTML=head(s)+(list.length?list.map(function(x){return card(x[0],x[1])}).join(''):'<p style="text-align:center">لا يوجد</p>')+tail();try{mountTail()}catch(e){}try{mountCards()}catch(e){}try{mountHead()}catch(e){}};
window.salekOrdersClose=function(){salekRestOrders('جديد')};
window.salekOrderAccept=function(i){if(branchView){salekChicBox('القبول والرفض من الفرع');return}var o=orders[i];o.status='جارى التجهيز';stamp(o,'موافقة المطعم');o.driver='سائق تجريبى';o.dphone='0552222222';stamp(o,'موافقة السائق');salekRestOrders('جديد')};
window.salekOrderReject=function(i){if(branchView){salekChicBox('القبول والرفض من الفرع');return}var r=prompt('سبب الرفض: انتهت الكمية / صنف مش متوفر / ضغط طلبات / المطعم هيقفل / مشكلة فى المطعم');if(!r)return;orders[i].status='مرفوض';orders[i].reason=r;stamp(orders[i],'الرفض');salekRestOrders('طلباتى')};
window.salekCode6=function(id){return '<div dir="ltr" style="display:flex;gap:6px;justify-content:center;margin:8px 0">'+[0,1,2,3,4,5].map(function(k){return '<input id="'+id+k+'" maxlength="1" inputmode="numeric" style="width:42px;height:52px;text-align:center;font-size:24px;font-weight:900;border-radius:12px;border:2px solid #22c55e" oninput="this.value=this.value.replace(/\\D/g,\'\');if(this.value&&'+k+'<5)document.getElementById(\''+id+(k+1)+'\').focus()">'}).join('')+'</div>'};
window.salekCode6Val=function(id){return [0,1,2,3,4,5].map(function(k){return document.getElementById(id+k).value}).join('')};
window.salekOrderReady=function(i){var o=orders[i];
 if(!o.times['تم تجهيز الطلب']){stamp(o,'تم تجهيز الطلب');
  var t=o.times['تم تجهيز الطلب'];
  [['salek_notifs_client','طلبك اتجهز فى المطعم '+o.id+' · '+t],
   ['salek_notifs_driver','الطلب اتجهز، روح استلم من المطعم '+o.id+' · '+t]].forEach(function(n){
   var a=[];try{a=JSON.parse(localStorage.getItem(n[0])||'[]')}catch(e){}
   a.push({text:n[1],order:o.id,at:t,read:0});localStorage.setItem(n[0],JSON.stringify(a));});}
 document.getElementById('ready'+i).innerHTML='<div style="text-align:center;font-weight:900;color:#16a34a">تم تجهيز الطلب · '+o.times['تم تجهيز الطلب']+'<br>وصل إشعار للعميل وللسائق</div><div style="text-align:center;font-weight:900">اطلب رقم تسليم الطلب من السائق '+(o.driver||'')+'</div>'+salekCode6('dc'+i+'_')+'<button class="so-btn" onclick="salekOrderHandover('+i+')">تسليم</button>'};
window.salekOrderHandover=function(i){if(salekCode6Val('dc'+i+'_')!==orders[i].dcode){salekChicBox('الرقم غلط حط براحتك');return}orders[i].status='فى الطريق';stamp(orders[i],'استلام السائق من المطعم');salekRestOrders('طلباتى')};
window.salekDriverFinish=function(i){document.getElementById('fin'+i).innerHTML='<div style="text-align:center;font-weight:900">اطلب كود إنهاء الطلب من العميل</div>'+salekCode6('cc'+i+'_')+'<button class="so-btn" onclick="salekDriverFinishOk('+i+')">تأكيد إنهاء الطلب</button>'};
window.salekDriverFinishOk=function(i){var o=orders[i];if(salekCode6Val('cc'+i+'_')!==o.ccode){salekChicBox('الكود غلط حط براحتك');return}o.status='تم التسليم';stamp(o,'إنهاء الطلب');save();
 function pushNotif(key,text){var a=[];try{a=JSON.parse(localStorage.getItem(key)||'[]')}catch(e){}a.push({text:text,order:o.id,at:now(),read:0});localStorage.setItem(key,JSON.stringify(a));}
 pushNotif('salek_notifs_client','تم إنهاء طلبك '+o.id);pushNotif('salek_notifs_driver','طلب منتهى '+o.id);
 var rests=[];try{rests=JSON.parse(localStorage.getItem('salek_restaurants')||'[]')}catch(e){}
 rests.forEach(function(r){if(r.phone===o.rphone||r.name===o.rest){r.notifs=r.notifs||[];r.notifs.push({kind:'delivered',title:'تم تسليم الطلب ✅',name:o.id,at:now(),branch:r.phone,branchName:r.name,read:0});}});
 localStorage.setItem('salek_restaurants',JSON.stringify(rests));
 var dash={};try{dash=JSON.parse(localStorage.getItem('salek_dashboard')||'{}')}catch(e){}
 dash.orders=orders;dash.client_orders=dash.client_orders||{};dash.client_orders[o.cphone]=orders.filter(function(x){return x.cphone===o.cphone});
 dash.restaurant_orders=dash.restaurant_orders||{};dash.restaurant_orders[o.rphone]=orders.filter(function(x){return x.rphone===o.rphone});
 dash.driver_orders=dash.driver_orders||{};dash.driver_orders[o.dphone]=orders.filter(function(x){return x.dphone===o.dphone});
 localStorage.setItem('salek_dashboard',JSON.stringify(dash));
 salekChicBox('تم إنهاء الطلب');salekRestOrders('طلباتى')};
function returnNotify(o){
 function pushNotif(key,text){var a=[];try{a=JSON.parse(localStorage.getItem(key)||'[]')}catch(e){}a.push({text:text,order:o.id,at:now(),read:0});localStorage.setItem(key,JSON.stringify(a));}
 pushNotif('salek_notifs_driver','مرتجع '+o.id);pushNotif('salek_notifs_client','مرتجع '+o.id);
 var rests=[];try{rests=JSON.parse(localStorage.getItem('salek_restaurants')||'[]')}catch(e){}
 rests.forEach(function(r){if(r.phone===o.rphone||r.name===o.rest){r.notifs=r.notifs||[];r.notifs.push({kind:'return',title:'مرتجع ↩️',name:o.id+' · السائق '+(o.driver||''),at:now(),branch:r.phone,branchName:r.name,read:0});}});
 localStorage.setItem('salek_restaurants',JSON.stringify(rests));
 var dash={};try{dash=JSON.parse(localStorage.getItem('salek_dashboard')||'{}')}catch(e){}
 dash.orders=orders;
 dash.client_orders=dash.client_orders||{};dash.client_orders[o.cphone]=orders.filter(function(x){return x.cphone===o.cphone});
 dash.restaurant_orders=dash.restaurant_orders||{};dash.restaurant_orders[o.rphone]=orders.filter(function(x){return x.rphone===o.rphone});
 dash.driver_orders=dash.driver_orders||{};dash.driver_orders[o.dphone]=orders.filter(function(x){return x.dphone===o.dphone});
 localStorage.setItem('salek_dashboard',JSON.stringify(dash));
}
window.salekOrderReturn=function(i){var o=orders[i];o.returnState='بانتظار استلام المطعم';o.returnCode=String(Math.floor(100000+Math.random()*900000));stamp(o,'طلب المرتجع من السائق');save();returnNotify(o);salekChicBox('رقم المرتجع بتاعك: '+o.returnCode+'\nاديه للمطعم لما ترجع الطلب، وهو يحطه فى خانته');salekRestOrders('طلباتى')};
window.salekOrderReturnOk=function(i){var o=orders[i];if(salekCode6Val('rc'+i+'_')!==o.returnCode){salekChicBox('رقم المرتجع غلط حط براحتك');return}o.status='مرتجع';o.returnState='استلمه المطعم';stamp(o,'استلام المطعم للمرتجع');stamp(o,'إقفال الطلب مرتجع');save();returnNotify(o);salekChicBox('المطعم استلم المرتجع');salekRestOrders('طلباتى')};
window.salekMyRest=function(){box.style.display='none';document.querySelectorAll('.salek-new-tail').forEach(function(e){e.remove()});if(typeof salekRestaurant==='function'&&typeof salekOwnRestId==='function'){salekRestaurant(salekOwnRestId(),true);var rb=document.getElementById('salekRest');if(rb)rb.style.display='block';}};
window.salekCartFloat=function(){document.getElementById('cartBox').innerHTML='<button class="so-float" onclick="salekCartOpen()">🛒</button><button class="so-btn so-red" onclick="document.getElementById(\'cartBox\').innerHTML=\'\'">✕</button>'};
window.salekCartOpen=function(){salekChicBox('مينفعش تطلب من نفسك')};
window.salekRestAccountView=function(){box.style.display='none';
 if(typeof salekRestAccount==='function'){salekRestAccount();
  var rb=document.getElementById('salekRest');
  if(rb&&rb.innerHTML.indexOf('شيت الطلب')<0)rb.innerHTML+='<button class="sr-btn" onclick="document.getElementById(\'salekRest\').style.display=\'none\';salekOrderSheet()">شيت الطلب</button>';
 }else{box.innerHTML=head('حسابى')+tail();box.style.display='block'}};
window.salekBranchView=function(){branchView=true;salekRestOrders('جديد')};
window.salekOrderSheet=function(){box.style.display='block';box.innerHTML=head('شيت الطلب')+orders.map(function(o){return '<div class="so-card"><pre style="white-space:pre-wrap">'+JSON.stringify(o,null,1)+'</pre></div>'}).join('')+tail();try{mountTail()}catch(e){}try{mountCards()}catch(e){}try{mountHead()}catch(e){}};
save();
})();

(function(){if(window.__salekBackGuard2)return;window.__salekBackGuard2=1;
 function push(){try{history.pushState({salek:1},'',location.href);}catch(e){}}
 push();push();
 window.addEventListener('popstate',function(){push();
  var r=document.getElementById('salekRest');
  if(r&&r.style.display!=='none'&&r.innerHTML){r.style.display='none';
   if(typeof salekRestOrders==='function')salekRestOrders('جديد');return;}
  if(typeof salekRestOrders==='function')salekRestOrders('جديد');});
})();
