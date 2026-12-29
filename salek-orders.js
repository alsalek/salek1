
/* سالك: طلبات المطعم - اتفاقات 1 الى 89 */
(function(){
var KEY='SALEK_ORDERS_V1';
var seed=[{id:'طلب 1001',country:'السعودية',currency:'ر.س',customer:'عميل تجريبى',cphone:'0551111111',caddr:'حى النرجس',rest:'مطعم البركة',branch:'الأساسى',rphone:'0550000001',raddr:'حى النرجس',driver:'',dphone:'',items:[{name:'كباب لحم',qty:2,price:42}],food:84,delivery:12,pay:'أونلاين',prep:20,status:'جديد',reason:'',times:{طلب:new Date().toISOString()},ccode:'123456',dcode:'654321',walletC:'01720000001',walletR:'01710000001',codeC:'C100',codeR:'R1',distRD:'',distRC:'2.1 كم'}];
var orders;try{orders=JSON.parse(localStorage.getItem(KEY))||seed}catch(e){orders=seed}
function save(){localStorage.setItem(KEY,JSON.stringify(orders))}
function now(){return new Date().toLocaleString('ar-EG')}
function stamp(o,k){o.times[k]=now();save()}
var colors={'جديد':'#fee2e2','جارى التجهيز':'#fef9c3','فى الطريق':'#dbeafe','تم التسليم':'#dcfce7','ملغى':'#e5e7eb','مرفوض':'#e5e7eb','مرتجع':'#ffedd5'};
var css=document.createElement('style');css.textContent='#salekOrders{position:fixed;inset:0;background:#07182b;color:#fff;z-index:1001;overflow:auto;display:none;padding-bottom:100px;font-family:sans-serif}.so-head{position:sticky;top:0;background:#07182b;display:flex;justify-content:space-between;align-items:center;padding:14px}.so-head h1{color:#22c55e;font-size:22px}.so-card{background:#fff;color:#111;margin:14px;border-radius:22px;padding:16px}.so-btn{background:#22c55e;color:#fff;border:0;border-radius:14px;padding:13px 20px;font-weight:900;margin:5px}.so-red{background:#dc2626}.so-in{width:100%;padding:12px;margin:6px 0;border-radius:12px;border:1px solid #ccc}.so-badge{display:inline-block;min-width:24px;text-align:center;border-radius:50%;color:#fff;font-weight:900}.so-tail{position:fixed;bottom:0;left:0;right:0;background:#fff;display:flex;justify-content:space-around;padding:12px;z-index:3}.so-tail button{background:none;border:0;font-weight:900;font-size:16px}.so-float{position:fixed;bottom:90px;left:16px;background:#22c55e;color:#fff;border:0;border-radius:50%;width:64px;height:64px;font-size:26px;z-index:4}';
document.head.appendChild(css);
var box=document.createElement('div');box.id='salekOrders';document.body.appendChild(box);
var view='جديد',branchView=false;
function head(t){var all=orders.filter(function(o){return o.status==='جديد'}).length;var mine=orders.filter(function(o){return o.status==='جديد'&&o.branch==='الأساسى'}).length;
return '<div class="so-head"><button class="so-btn" onclick="salekOrdersClose()">← رجوع</button><h1>'+t+' 🔔<span class="so-badge" style="background:red">'+mine+'</span></h1><span>🔔<span class="so-badge" style="background:green">'+all+'</span></span></div>'}
function tail(){return '<div class="so-tail"><button onclick="salekRestOrders(\'جديد\')">الرئيسية</button><button onclick="salekMyRest()">مطعمى</button><button onclick="salekRestOrders(\'طلباتى\')">طلباتى</button><button onclick="salekRestAccountView()">حسابى</button></div>'}
function card(o,i){var h='<div class="so-card" style="background:'+colors[o.status]+'"><h3>'+o.id+' · '+o.status+'</h3><p>'+o.customer+' · '+o.cphone+'</p>'+o.items.map(function(x){return '<p>'+x.name+' × '+x.qty+' = '+(x.qty*x.price)+' '+o.currency+'</p>'}).join('')+'<p><b>اللى هيدفعه للمطعم: '+o.food+' '+o.currency+'</b></p><p>وقت التجهيز '+o.prep+' دقيقة · '+o.pay+'</p>';
Object.keys(o.times).forEach(function(k){h+='<p>'+k+': '+o.times[k]+'</p>'});
if(o.reason)h+='<p>'+o.reason+'</p>';
if(o.status==='جديد')h+='<button class="so-btn" onclick="salekOrderAccept('+i+')">قبول</button><button class="so-btn so-red" onclick="salekOrderReject('+i+')">رفض</button>';
if(o.status==='جارى التجهيز')h+='<button class="so-btn" onclick="salekOrderReady('+i+')">اكتمل التجهيز</button><div id="ready'+i+'"></div>';
if(o.status==='فى الطريق')h+='<button class="so-btn" onclick="salekOrderReturn('+i+')">مرتجع</button><div id="ret'+i+'"></div>';
return h+'</div>'}
window.salekRestOrders=function(v){view=v;var list=orders.map(function(o,i){return [o,i]}).filter(function(x){return v==='جديد'?x[0].status==='جديد':x[0].status!=='جديد'});
var tabs=v==='طلباتى'?['جارى التجهيز','فى الطريق','تم التسليم','ملغى','مرفوض','مرتجع'].map(function(s){return '<button class="so-btn" onclick="salekRestOrdersTab(\''+s+'\')">'+s+'</button>'}).join(''):'';
box.innerHTML=head(v==='جديد'?'الطلبات الجديدة':'طلباتى')+tabs+(list.length?list.map(function(x){return card(x[0],x[1])}).join(''):'<p style="text-align:center">لا يوجد طلبات</p>')+tail();box.style.display='block'};
window.salekRestOrdersTab=function(s){var list=orders.map(function(o,i){return[o,i]}).filter(function(x){return x[0].status===s});box.innerHTML=head(s)+(list.length?list.map(function(x){return card(x[0],x[1])}).join(''):'<p style="text-align:center">لا يوجد</p>')+tail()};
window.salekOrdersClose=function(){salekRestOrders('جديد')};
window.salekOrderAccept=function(i){if(branchView){alert('القبول والرفض من الفرع');return}var o=orders[i];o.status='جارى التجهيز';stamp(o,'موافقة المطعم');o.driver='سائق تجريبى';o.dphone='0552222222';stamp(o,'موافقة السائق');salekRestOrders('طلباتى')};
window.salekOrderReject=function(i){if(branchView){alert('القبول والرفض من الفرع');return}var r=prompt('سبب الرفض: انتهت الكمية / صنف مش متوفر / ضغط طلبات / المطعم هيقفل / مشكلة فى المطعم');if(!r)return;orders[i].status='مرفوض';orders[i].reason=r;stamp(orders[i],'الرفض');salekRestOrders('طلباتى')};
window.salekOrderReady=function(i){document.getElementById('ready'+i).innerHTML='<input class="so-in" id="dc'+i+'" maxlength="6" placeholder="رقم تسليم الطلب للسائق 6 أرقام"><button class="so-btn" onclick="salekOrderHandover('+i+')">تسليم</button>'};
window.salekOrderHandover=function(i){if(document.getElementById('dc'+i).value!==orders[i].dcode){alert('الرقم غلط حط براحتك');return}orders[i].status='فى الطريق';stamp(orders[i],'استلام السائق من المطعم');salekRestOrders('طلباتى')};
window.salekOrderReturn=function(i){alert('خلى المطعم يأكد من زر المرتجع بعد استلام الطلب منك ✕');document.getElementById('ret'+i).innerHTML='<button class="so-btn" onclick="salekOrderReturnOk('+i+')">استلام المرتجع</button>'};
window.salekOrderReturnOk=function(i){orders[i].status='مرتجع';stamp(orders[i],'المرتجع');salekRestOrders('طلباتى')};
window.salekMyRest=function(){box.style.display='none';
 if(typeof salekRestaurant==='function'&&typeof salekOwnRestId==='function')salekRestaurant(salekOwnRestId(),true);};
window.salekCartFloat=function(){document.getElementById('cartBox').innerHTML='<button class="so-float" onclick="salekCartOpen()">🛒</button><button class="so-btn so-red" onclick="document.getElementById(\'cartBox\').innerHTML=\'\'">✕</button>'};
window.salekCartOpen=function(){alert('مينفعش تطلب من نفسك')};
window.salekRestAccountView=function(){box.style.display='none';
 if(typeof salekRestAccount==='function'){salekRestAccount();
  var rb=document.getElementById('salekRest');
  if(rb&&rb.innerHTML.indexOf('شيت الطلب')<0)rb.innerHTML+='<button class="sr-btn" onclick="document.getElementById(\'salekRest\').style.display=\'none\';salekOrderSheet()">شيت الطلب</button>';
 }else{box.innerHTML=head('حسابى')+tail();box.style.display='block'}};
window.salekBranchView=function(){branchView=true;salekRestOrders('جديد')};
window.salekOrderSheet=function(){box.innerHTML=head('شيت الطلب')+orders.map(function(o){return '<div class="so-card"><pre style="white-space:pre-wrap">'+JSON.stringify(o,null,1)+'</pre></div>'}).join('')+tail()};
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
