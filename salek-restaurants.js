
/* سالك: المطاعم عند العميل وحساب المطعم - استقلالية 75 وكل اللى اتفقنا عليه */
(function(){
var SEED=[
{id:'R1',name:'مطعم البركة',place:'حى النرجس',type:'مشويات',distance:0.6,open:true,openTo:'12:00 ص',rating:4.8,reviews:1240,currency:'ر.س',phone:'0550000001',wallet:'01710000001',balance:1250,img:'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800',offers:[{name:'عرض المشويات',total:76,before:95,from:'12:00 م',to:'11:00 م',state:'منشور',img:'https://images.unsplash.com/photo-1544025162-d76694265947?w=800'}],items:[{name:'كباب لحم',price:42,prep:20,on:true,img:'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800'},{name:'ريش ضأن',price:55,prep:25,on:true,img:'https://images.unsplash.com/photo-1544025162-d76694265947?w=800'}]},
{id:'R2',name:'مطبخ أم أحمد',place:'حى النرجس',type:'أكل بيتى',distance:1.1,open:true,openTo:'10:00 م',rating:4.9,reviews:860,currency:'ر.س',phone:'0550000002',wallet:'01710000002',balance:840,img:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800',offers:[{name:'وجبة بيتى',total:35,from:'12:00 م',to:'9:00 م',state:'منشور',img:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800'}],items:[{name:'محشى مشكل',price:30,prep:15,on:true,img:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800'}]},
{id:'R3',name:'بيتزا الحى',place:'حى الياسمين',type:'بيتزا',distance:1.8,open:false,openTo:'4:00 م',rating:4.5,reviews:430,currency:'ر.س',phone:'0550000003',wallet:'01710000003',balance:320,img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800',offers:[],items:[{name:'بيتزا خضار',price:38,prep:20,on:true,img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800'}]},
{id:'R4',name:'شاورما الشام',place:'حى الياسمين',type:'شاورما',distance:2.4,open:true,openTo:'2:00 ص',rating:4.7,reviews:2100,currency:'ر.س',phone:'0550000004',wallet:'01710000004',balance:2100,img:'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800',offers:[{name:'عرض الشاورما',total:25,from:'1:00 م',to:'12:00 ص',state:'منشور',img:'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800'}],items:[{name:'ساندويتش شاورما',price:16,prep:10,on:true,img:'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800'}]},
{id:'R5',name:'مأكولات البحر',place:'حى الروضة',type:'مأكولات بحرية',distance:3.2,open:true,openTo:'11:00 م',rating:4.6,reviews:690,currency:'ر.س',phone:'0550000005',wallet:'01710000005',balance:970,img:'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=800',offers:[],items:[{name:'سمك مشوى',price:65,prep:30,on:true,img:'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=800'}]}];
var KEY='SALEK_RESTAURANTS_V1',data;
try{data=JSON.parse(localStorage.getItem(KEY))||SEED}catch(e){data=SEED}
function save(){try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){salekChicBox('الصورة تقيلة وما اتحفظتش، اختار صورة أصغر')}}
save();
var cart={},current=null;
function distKm(a,b,c,d){var R=6371,x=(c-a)*Math.PI/180,y=(d-b)*Math.PI/180;
 var h=Math.sin(x/2)*Math.sin(x/2)+Math.cos(a*Math.PI/180)*Math.cos(c*Math.PI/180)*Math.sin(y/2)*Math.sin(y/2);
 return Math.round(2*R*Math.asin(Math.sqrt(h))*10)/10;}
function registeredRestaurants(){try{
 var users=JSON.parse(localStorage.getItem('salek_users')||'[]');
 var myLat=parseFloat(localStorage.getItem('salek_my_lat')),myLng=parseFloat(localStorage.getItem('salek_my_lng'));
 users.filter(function(u){return u.b3==='A1-B3-05'&&u.name}).forEach(function(u){
  var id='REG'+String(u.phone).replace(/\D/g,'').slice(-9);
  var dist=(u.lat&&u.lng&&myLat&&myLng)?distKm(myLat,myLng,u.lat,u.lng):(u.distance||0.6);
  var ex=data.find(function(x){return x.id===id});
  if(ex){ex.name=u.name;ex.phone=u.phone;if(u.address)ex.place=u.address;ex.address=u.address||ex.place;ex.distance=dist;ex.fields=u.fields||{};ex.fieldLabels=u.fieldLabels||{};ex.lat=u.lat;ex.lng=u.lng;ex.wallet=u.balanceNum||u.wallet||ex.wallet||'';if(u.fields){ex.type=u.fields.rest_type_other||u.fields.rest_type||ex.type;if(u.fields.open_to)ex.openTo=u.fields.open_to;}if(String(u.address||'').indexOf('مصر')>=0)ex.currency='ج.م';if(u.img)ex.img=u.img;return;}
  data.unshift({id:id,name:u.name,place:u.address||'',address:u.address||'',type:(u.fields&&(u.fields.rest_type_other||u.fields.rest_type))||'مطعم',distance:dist,lat:u.lat,lng:u.lng,open:true,openTo:(u.fields&&u.fields.open_to)||'12:00 ص',rating:0,reviews:0,currency:(String(u.address||'').indexOf('مصر')>=0?'ج.م':'ر.س'),phone:u.phone,wallet:u.balanceNum||'',balance:0,img:u.img||'',fields:u.fields||{},fieldLabels:u.fieldLabels||{},offers:[],items:[]});
 });save();}catch(e){}}
window.salekOwnRestId=function(){registeredRestaurants();
 var cur=null;try{cur=JSON.parse(localStorage.getItem('salek_current_user')||'null')}catch(e){}
 if(cur&&cur.b3==='A1-B3-05'){var id='REG'+String(cur.phone).replace(/\D/g,'').slice(-9);
  if(data.some(function(x){return x.id===id}))return id;}
 var reg=data.find(function(x){return x.id.indexOf('REG')===0});return reg?reg.id:data[0].id;};
function salekNearby(){var b=document.getElementById('nearby');if(!b)return;registeredRestaurants();
 data.filter(function(x){return x.distance<=15&&x.id!==salekOwnRestId()}).slice().reverse().forEach(function(x){
  if(b.querySelector('[data-rest="'+x.id+'"]'))return;
  var c=document.createElement('div');c.className='near';c.setAttribute('data-rest',x.id);
  c.innerHTML='<h3>'+x.name+'</h3><p>'+(x.type||'مطعم')+'</p><b>📍 '+x.distance+' كم</b>';
  c.onclick=function(){salekRestaurant(x.id)};b.insertBefore(c,b.firstChild);});}
window.addEventListener('load',function(){setTimeout(salekNearby,300)});
var css=document.createElement('style');css.textContent='#salekRest{position:fixed;inset:0;background:#07182b;color:#fff;z-index:1006;overflow:auto;display:none;padding-bottom:90px}.sr-head{position:sticky;top:0;background:#07182b;display:flex;justify-content:space-between;align-items:center;padding:14px 16px;z-index:2}.sr-head h1{color:#22c55e;font-size:23px;margin:0}.sr-back{background:#22c55e;color:#fff;border:0;border-radius:12px;padding:10px 18px;font-weight:900}.sr-card{background:#fff;color:#111;margin:14px;border-radius:22px;padding:14px}.sr-card img{width:100%;height:190px;object-fit:cover;border-radius:16px}.sr-rest{display:flex;gap:12px;width:calc(100% - 28px);margin:14px;background:#fff;color:#111;border:0;border-radius:22px;padding:12px;text-align:right}.sr-rest img{width:105px;height:105px;object-fit:cover;border-radius:16px}.sr-green{color:#16a34a;font-weight:900}.sr-red{color:#dc2626;font-weight:900}.sr-rate{background:#16a34a;color:#fff;border:0;border-radius:10px;padding:6px 10px;font-weight:900}.sr-price{color:#16a34a;font-size:28px;font-weight:900}.sr-qty{display:flex;gap:14px;align-items:center}.sr-qty button{width:42px;height:42px;border-radius:50%;border:0;background:#16a34a;color:#fff;font-size:24px}.sr-btn{display:block;width:calc(100% - 28px);margin:10px 14px;background:#fff;color:#111;border:0;border-radius:16px;padding:16px;font-size:19px;font-weight:900;text-align:right}.sr-in{box-sizing:border-box;max-width:100%;width:100%;padding:12px;margin:6px 0;border-radius:12px;border:1px solid #ccc;font-size:17px}.sr-save{background:#22c55e;color:#fff;border:0;border-radius:14px;padding:13px 22px;font-weight:900;width:100%}.sr-center{text-align:center}';
document.head.appendChild(css);
var box=document.createElement('div');box.id='salekRest';document.body.appendChild(box);
function head(t,back){var all=(typeof current!=='undefined'&&current&&current.notifs)||[];var mine=all.filter(function(x){return !x.branch||x.branch===current.phone});var others=all.filter(function(x){return x.branch&&x.branch!==current.phone});var n=mine.filter(function(x){return !x.read}).length;var n2=others.filter(function(x){return !x.read}).length;var isMain=typeof current!=='undefined'&&current&&!current.main;function badge(c){return c?'<b style="background:red;color:#fff;border-radius:50%;padding:0 6px;font-size:13px">'+c+'</b>':''}return '<div class="sr-head"><button class="sr-back" onclick="'+back+'">← رجوع</button><span style="display:flex;flex-direction:column;align-items:center;gap:2px"><h1 style="white-space:nowrap;margin:0;font-size:22px">'+t+'</h1><span style="display:flex;align-items:center;gap:8px"><span onclick="salekRestNotifs(\'mine\')" title="إشعارات الفرع الرئيسى" style="cursor:pointer;font-size:30px">🔔'+badge(n)+'</span>'+(isMain?'<span onclick="salekRestNotifs(\'others\')" title="إشعارات الفروع التانية" style="cursor:pointer;font-size:19px">🔔'+badge(n2)+'</span>':'')+'</span></span><span style="width:74px"></span></div>'}
function clientHead(t,back){var list=[];try{list=JSON.parse(localStorage.getItem('salek_notifs_client')||'[]')}catch(e){}
 var n=list.filter(function(x){return !x.read}).length;
 return '<div class="sr-head"><button class="sr-back" onclick="'+back+'">← رجوع</button><span style="display:flex;flex-direction:column;align-items:center;gap:2px"><h1 style="white-space:nowrap;margin:0;font-size:22px">'+t+'</h1><span onclick="salekClientNotifs()" title="إشعاراتى" style="cursor:pointer;font-size:30px">🔔'+(n?'<b style="background:red;color:#fff;border-radius:50%;padding:0 6px;font-size:13px">'+n+'</b>':'')+'</span></span><span style="width:74px"></span></div>'}
window.salekClientNotifs=function(){var list=[];try{list=JSON.parse(localStorage.getItem('salek_notifs_client')||'[]')}catch(e){}
 salekChicBox(list.length?list.slice().reverse().map(function(x){return x.text+'\n'+x.at}).join('\n\n'):'لا يوجد إشعارات');
 list.forEach(function(x){x.read=1});localStorage.setItem('salek_notifs_client',JSON.stringify(list));};
function clientTail(on){document.querySelectorAll('.salek-new-tail').forEach(function(e){e.remove()});if(on){var so=document.getElementById('salekOrders');if(so)so.style.display='none';}
 var nav=document.getElementById('bottomNav');if(nav){nav.style.position='fixed';nav.style.bottom='0';nav.style.left='0';nav.style.right='0';nav.style.zIndex=on?'1004':'';
  nav.style.display=on?'flex':'';}}
window.salekRestNotifs=function(which){if(!current)return;window.__notifWhich=which||'mine';var list=(current.notifs||[]).filter(function(x){return which==='others'?(x.branch&&x.branch!==current.phone):(!x.branch||x.branch===current.phone)}).slice().reverse();var unread=list.filter(function(x){return !x.read}).length;
box.innerHTML=head(which==='others'?'إشعارات الفروع':'إشعاراتى','salekRestBack()')
+'<div style="background:#0b1c2c;color:#fff;border-radius:18px;padding:16px;margin:10px;text-align:center"><div style="font-size:34px">🔔</div><div style="font-size:20px;font-weight:900">صندوق الإشعارات</div><div style="color:#cbd5e1;margin-top:4px">'+(unread?unread+' إشعار جديد ما اتقراش':'كله مقروء ✓')+' · الكل '+list.length+'</div>'
+(unread?'<button onclick="salekRestNotifsReadAll()" style="margin-top:10px;background:#22c55e;color:#fff;border:0;border-radius:12px;padding:10px 22px;font-weight:900;font-size:16px">علّم الكل كمقروء</button>':'')+'</div>'
+(list.length?list.map(function(x){var pub=x.kind==='publish';return '<div style="position:relative;background:#fff;border-radius:18px;padding:14px;margin:10px;box-shadow:0 4px 16px rgba(0,0,0,.18);border-top:6px solid '+(pub?'#22c55e':'#ef4444')+';opacity:'+(x.read?'.75':'1')+'">'+(!x.read?'<span style="position:absolute;top:10px;left:12px;background:red;color:#fff;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:900">جديد</span>':'')+(x.img?'<img src="'+x.img+'" style="width:100%;height:160px;object-fit:cover;border-radius:14px">':'')+'<div style="font-size:20px;font-weight:900;text-align:center;margin:8px 0;color:'+(pub?'#16a34a':'#dc2626')+'">'+(x.title||x.text||'')+'</div>'+(x.name?'<div style="text-align:center;font-size:18px;font-weight:800">'+x.name+'</div>':'')+'<div style="text-align:center;color:#555;margin-top:4px">'+(x.branchName&&x.branch!==current.phone?'فرع '+x.branchName+' · ':'')+(x.private?'عرض خاص':'العروض القائمة')+(x.reason?' · السبب: '+x.reason:'')+'</div>'+(x.at?'<div style="text-align:center;color:#999;font-size:13px;margin-top:6px">'+x.at+'</div>':'')+'</div>'}).join('')
:'<div style="background:#fff;border-radius:18px;padding:34px 14px;margin:10px;text-align:center;box-shadow:0 4px 16px rgba(0,0,0,.15)"><div style="font-size:44px">📭</div><div style="font-size:19px;font-weight:900;margin-top:8px">لا يوجد إشعارات لسه</div><div style="color:#777;margin-top:4px">أول ما عرضك يتنشر هيوصلك هنا</div></div>');};
window.salekRestNotifsReadAll=function(){var w=window.__notifWhich;(current.notifs||[]).forEach(function(x){var other=x.branch&&x.branch!==current.phone;if(w==='others'?other:!other)x.read=1});save();salekRestNotifs(w);};
window.salekRestBack=function(){salekRemoveFloatingCart();box.style.display='none';if(typeof salekRestOrders==='function')salekRestOrders();};
window.salekCloseRest=function(){salekRemoveFloatingCart();box.style.display='none';clientTail(true);var so=document.getElementById('salekOrders');if(so)so.style.display='none';};
window.salekHideRestSheetAtClient=function(){var cur=null;try{cur=JSON.parse(localStorage.getItem('salek_current_user')||'null')}catch(e){}
 if(cur&&cur.b3&&cur.b3!=='A1-B3-05'){box.style.display='none';clientTail(true);}};
window.addEventListener('popstate',function(){salekHideRestSheetAtClient();});
window.addEventListener('pageshow',function(){salekHideRestSheetAtClient();});
window.salekRestaurants=function(){registeredRestaurants();
 var ownId=salekOwnRestId();var sorted=data.filter(function(r){return r.id!==ownId}).sort(function(a,b){return a.distance-b.distance});
 clientTail(true);box.innerHTML=clientHead('مطاعم','salekCloseRest()');
 var copy=(typeof salekInvokeInto==='function')?salekInvokeInto(box,'REST_LIST','restaurants','rest-list',box):null;
 if(copy&&copy.el)copy.el.querySelector('[data-rest-list]').innerHTML=sorted.map(function(r){
 return '<button class="sr-rest" onclick="salekRestaurant(\''+r.id+'\')"><img src="'+r.img+'"><span><h3>'+r.name+'</h3><div>'+r.type+' · '+r.place+'</div><div>📍 '+r.distance+' كم</div><div class="'+(r.open?'sr-green':'sr-red')+'">'+(r.open?'مفتوح إلى ':'مغلق إلى ')+r.openTo+'</div><div>⭐ '+r.rating+' <span class="sr-rate">'+r.reviews+' تقييم</span></div></span></button>'}).join('');
 box.style.display='block';box.scrollTop=0;};
window.salekQty=function(k,d){cart[k]=Math.max(0,(cart[k]||0)+d);try{localStorage.setItem('salek_client_cart',JSON.stringify({restId:current?current.id:'',cart:cart}))}catch(e){}var e=document.getElementById('q'+k);if(e)e.textContent=cart[k];var fc=document.querySelector('[data-floating-cart] button,[data-floating-cart] .salek-copy');if(fc){var tot=Object.keys(cart).reduce(function(a,key){return a+(cart[key]||0)},0);fc.textContent='🛒 السلة'+(tot?' ('+tot+')':'');}if(typeof toast==='function'&&d>0)toast('اتضاف للسلة')};
window.salekAddToCart=function(k,btn){cart[k]=(cart[k]||0)+1;
 try{localStorage.setItem('salek_client_cart',JSON.stringify({restId:current?current.id:'',cart:cart}))}catch(e){}
 if(btn)btn.textContent='🛒 أضف للسلة ('+cart[k]+')';
 var fc=document.querySelector('[data-floating-cart] button');
 if(fc){var tot=Object.keys(cart).reduce(function(a,key){return a+(cart[key]||0)},0);fc.textContent='🛒 السلة'+(tot?' ('+tot+')':'');}
 if(typeof toast==='function')toast('اتضاف للسلة');};

window.salekMountOffers=function(list,cur){
 document.querySelectorAll('.salek-offer-slot').forEach(function(slot,i){
  var o=list[i];if(!o)return;
  var copy=(typeof callOriginal==='function')?callOriginal('OFFER_CARD','restaurant-offers',cur.id):null;
  var el=copy&&copy.el?copy.el:document.createElement('div');
  el.className='sr-card';el.style.width='auto';el.style.minHeight='0';el.style.textAlign='right';
  el.setAttribute('data-invoked','OFFER_CARD');
  el.innerHTML=((o.imgs&&o.imgs.length)?o.imgs.map(function(im){return '<img src="'+im+'" style="width:100%;border-radius:14px;margin:6px 0">'}).join(''):'<img src="'+(o.img||'logo.jpg')+'">')+'<h3>'+o.name+'</h3><p>'+(o.specs||'')+'</p><div class="sr-price">'+(o.before?'قبل الخصم <s>'+o.before+'</s> · بعد الخصم ':'')+o.total+' '+cur.currency+'</div><p>من '+o.from+' إلى '+o.to+'</p>'+(o.state?'<b>'+o.state+'</b>':'')+'<button class="sr-btn" style="width:100%;padding:18px;font-size:22px;font-weight:900;background:#16a34a;color:#fff;border:0;border-radius:16px" onclick="salekAddToCart(\''+cur.id+'o'+i+'\',this)">🛒 أضف للسلة</button>';
  slot.appendChild(el);
 });
};
window.salekRestaurant=function(id,fromMyRest){registeredRestaurants();if(!fromMyRest&&id===salekOwnRestId()){salekRestaurants();return;}current=data.find(function(r){return r.id===id})||data.find(function(r){return r.id===salekOwnRestId()})||data[0];var r=current;r.offers=r.offers||[];r.items=r.items||[];window.salekViewingOwnRest=!!fromMyRest;
 box.innerHTML=fromMyRest?head(r.name,'salekRestBack()'):clientHead(r.name,'salekRestaurants()');
 var copy=(typeof salekInvokeInto==='function')?salekInvokeInto(box,'A104_RESTAURANT_PAGE',r.id,'restaurant-page',box):null;
 if(copy&&copy.el){var el=copy.el;
  el.querySelector('[data-rp-img]').innerHTML='<img src="'+r.img+'">';
  el.querySelector('[data-rp-name]').textContent=r.name;
  el.querySelector('[data-rp-meta]').textContent=r.type+' · '+r.place+' · 📍 '+r.distance+' كم';
  var op=el.querySelector('[data-rp-open]');op.className=r.open?'sr-green':'sr-red';op.textContent=(r.open?'مفتوح إلى ':'مغلق إلى ')+r.openTo;
  el.querySelector('[data-rp-rate]').innerHTML='⭐⭐⭐⭐⭐ '+r.rating+' <button class="sr-rate" onclick="salekChicBox(\'تقييمات '+r.name+': '+r.reviews+' تقييم\')">'+r.reviews+' تقييم</button>';
  var pub=r.offers.filter(function(o){return o.state==='منشور'});
  el.querySelector('[data-rp-offers]').innerHTML=pub.length?pub.map(function(){return '<div class="salek-offer-slot"></div>'}).join(''):'<p class="sr-center">لا يوجد عروض الآن</p>';
  var priv=r.offers.filter(function(o){return o.private});
  el.querySelector('[data-rp-private]').innerHTML=priv.length?'<h2 class="sr-center">عروض خاصة</h2>'+priv.map(function(o){return '<div class="sr-card"><h3>'+o.name+'</h3>'+(o.imgs||[]).map(function(im){return '<img src="'+im+'" style="width:100%;border-radius:14px;margin:6px 0">'}).join('')+'<p>'+(o.specs||'')+'</p></div>'}).join(''):'';
  var itemsBox=el.querySelector('[data-rp-items]');if(!r.items.filter(function(it){return it.on}).length)itemsBox.innerHTML='<p class="sr-center">لا يوجد أصناف لسه، ضيفها من حسابى ← الأصناف</p>';
  r.items.filter(function(it){return it.on}).forEach(function(it,idx){
   var ic=(typeof salekInvokeInto==='function')?salekInvokeInto(itemsBox,'REST_ITEM_CARD',r.id,'rest-item',box):null;
   if(ic&&ic.el){
    ic.el.querySelector('[data-ic-img]').innerHTML='<img src="'+it.img+'">';
    ic.el.querySelector('[data-ic-name]').textContent=it.name;
    ic.el.querySelector('[data-ic-price]').innerHTML=(it.before?'قبل الخصم <s>'+it.before+'</s> · بعد الخصم ':'')+it.price+' '+r.currency;
    ic.el.querySelector('[data-ic-prep]').textContent='وقت التجهيز '+it.prep+' دقيقة';
    ic.el.querySelector('[data-ic-qty]').innerHTML='<button class="sr-btn" style="width:100%;padding:18px;font-size:22px;font-weight:900;background:#16a34a;color:#fff;border:0;border-radius:16px" onclick="salekAddToCart(\''+r.id+'i'+idx+'\',this)">🛒 أضف للسلة</button>';
   }});
 }
 if(fromMyRest){clientTail(false);if(typeof salekNewTail==='function')salekNewTail(box,r.id,'my');}else clientTail(true);
 if(fromMyRest)salekInvokeFloatingCart(r.id);else salekRemoveFloatingCart();
 box.style.display='block';box.scrollTop=0;salekMountOffers(r.offers.filter(function(o){return o.state==='منشور'}),r);};
window.salekRestAccount=function(){registeredRestaurants();var r=data.find(function(x){return x.id===salekOwnRestId()})||current||data[0];current=r;
 box.innerHTML=head('حسابى','salekRestBack()');
 var copy=(typeof salekInvokeInto==='function')?salekInvokeInto(box,'RESTAURANT_ACCOUNT',r.id,'restaurant-account',box):null;
 if(copy&&copy.el){
  copy.el.querySelector('[data-rest-img]').innerHTML=r.img?'<img src="'+r.img+'">':'';
  copy.el.querySelector('[data-rest-name]').textContent=r.name;
  copy.el.querySelector('[data-account-sections]').innerHTML=['بياناتى','العروض','عروض خاصة','الأصناف','المواعيد','الفروع','الإعدادات','رصيد التطبيق','إعلاناتى','مشاركة المطعم'].map(function(x){return '<button class="sr-btn" onclick="salekRestSection(\''+x+'\')">'+x+'</button>'}).join('');
 }
 if(!copy||!copy.el){box.innerHTML+=['بياناتى','العروض','عروض خاصة','الأصناف','المواعيد','الفروع','الإعدادات','رصيد التطبيق','إعلاناتى','مشاركة المطعم'].map(function(x){return '<button class="sr-btn" onclick="salekRestSection(\''+x+'\')">'+x+'</button>'}).join('');}
 if(typeof salekNewTail==='function')salekNewTail(box,r.id,'account');
 box.style.display='block';};
window.salekRestSection=function(s){var r=current,h=head(s,'salekRestBack()');

 if(s==='الفروع'){box.innerHTML=h;
  var copy=(typeof salekInvokeInto==='function')?salekInvokeInto(box,'BRANCH_FORM',r.id,'rest-branches',box):null;
  if(copy&&copy.el&&typeof salekBranchForm==='function')
   copy.el.querySelector('[data-branch-form]').appendChild(salekBranchForm('restaurant',r.phone));
  if(typeof salekNewTail==='function')salekNewTail(box,r.id,'account');
  box.scrollTop=0;return;}
 if(s==='رصيد التطبيق'){box.innerHTML=h;
  var wc=(typeof salekInvokeInto==='function')?salekInvokeInto(box,'WALLET_CARD',r.id,'rest-wallet-card',box):null;
  var cc=(typeof salekInvokeInto==='function')?salekInvokeInto(box,'CHARGE_SYSTEM',r.id,'rest-charge-system',box):null;
  if(typeof salekWalletBind==='function')salekWalletBind(box,r);
  if(typeof salekNewTail==='function')salekNewTail(box,r.id,'account');
  box.scrollTop=0;return;}
 var secMap={'العروض':'REST_OFFERS','عروض خاصة':'REST_PRIVATE_OFFERS','المواعيد':'REST_SCHEDULE','الإعدادات':'REST_SETTINGS','مشاركة المطعم':'REST_SHARE','إعلاناتى':'REST_ADS_SLOT'};
 if(secMap[s]){box.innerHTML=h;
  var copy=(typeof salekInvokeInto==='function')?salekInvokeInto(box,secMap[s],r.id,'rest-section',box):null;
  if(copy&&copy.el){var el=copy.el;
   var offerList=function(priv){var list=r.offers.filter(function(o){return priv?o.private:!o.private});
    return list.length?list.map(function(o){return '<div class="sr-card"><h3>'+o.name+'</h3>'+(o.imgs||[]).map(function(im){return '<img src="'+im+'" style="width:100%;border-radius:14px;margin:6px 0">'}).join('')+'<p>'+(o.specs||'')+'</p><p>'+(o.type==='hours'?('بالساعات من '+o.from+' إلى '+o.to):('بالأيام من '+o.from+' إلى '+o.to))+'</p><b>'+(o.state||'')+'</b></div>'}).join(''):'<p class="sr-center">لا يوجد عروض الآن</p>'};
   if(s==='العروض'){el.querySelector('[data-of-title]').textContent='العروض القائمة';el.querySelector('[data-of-list]').innerHTML=offerList(0);}
   if(s==='عروض خاصة'){el.querySelector('[data-of-title]').textContent='عروض خاصة';el.querySelector('[data-of-list]').innerHTML='<p>دى بتوصل بس للعملاء اللى اشتروا من مطعمك، وبتظهر عندهم فى عروض خاصة وفى شاشة مطعمك</p>'+offerList(1);}
   if(s==='المواعيد')el.querySelector('[data-sch-days]').innerHTML=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'].map(function(d){return '<label><input type="checkbox"> '+d+'</label> '}).join('');
   if(s==='الفروع')el.querySelector('[data-br-main]').innerHTML='<div class="sr-card"><h3>'+r.name+' - '+r.place+'</h3><p>'+r.phone+'</p><button class="sr-save">تعديل</button></div>';
   if(s==='الإعدادات')el.querySelector('[data-set-name]').value=r.name;
   if(s==='مشاركة المطعم')el.querySelector('[data-share-link]').value='salek://restaurant/'+r.id;
   if(s==='إعلاناتى'){el.style.display='none';setTimeout(function(){if(typeof salekRestAdsOpen==='function')salekRestAdsOpen();},50);}
  }
  if(typeof salekNewTail==='function')salekNewTail(box,r.id,'account');
  box.scrollTop=0;return;}
 if(s==='الأصناف'){box.innerHTML=h;
  var copy=(typeof salekInvokeInto==='function')?salekInvokeInto(box,'REST_ITEMS',r.id,'rest-items',box):null;
  if(copy&&copy.el){
   copy.el.querySelector('[data-ri-list]').innerHTML=r.items.map(function(it,i){return '<div class="sr-card">'+(it.img?'<img src="'+it.img+'" style="width:100%;border-radius:14px">':'')+'<h3>'+it.name+'</h3><p>'+(it.before?'قبل الخصم <s>'+it.before+'</s> · بعد الخصم ':'')+it.price+' '+r.currency+' · '+it.prep+' دقيقة</p><button class="sr-save" onclick="salekToggleItem('+i+')">'+(it.on?'إيقاف':'تشغيل')+'</button></div>'}).join('');
   copy.el.querySelector('[data-it-prep]').innerHTML='<option value="">اختر وقت التجهيز</option>'+[5,10,15,20,25,30,45,60].map(function(x){return '<option value="'+x+'">'+x+' دقيقة</option>'}).join('');if(typeof salekItemCheck==='function')salekItemCheck();
  }
  if(typeof salekNewTail==='function')salekNewTail(box,r.id,'account');
  box.scrollTop=0;return;}
 if(s==='بياناتى'){box.innerHTML=h;
  var copy=(typeof salekInvokeInto==='function')?salekInvokeInto(box,'REST_DATA',r.id,'rest-data',box):null;
  if(copy&&copy.el){
   copy.el.querySelector('[data-rd-img]').innerHTML=r.img?'<img src="'+r.img+'" style="width:100%;border-radius:14px">':'';
   copy.el.querySelector('[data-rd-name]').textContent=r.name;
   copy.el.querySelector('[data-rd-type]').textContent='النوع: '+r.type;
   copy.el.querySelector('[data-rd-address]').textContent='العنوان: '+(r.address||r.place||'');
   copy.el.querySelector('[data-rd-phone]').textContent='الهاتف: '+r.phone;
   copy.el.querySelector('[data-rd-wallet]').textContent=r.wallet?('رقم رصيد التطبيق: '+r.wallet):'';
   copy.el.style.height='auto';copy.el.style.minHeight='0';
   var f=r.fields||{},lb=r.fieldLabels||{},fh='';
   var ar={rest_type:'نوع المطعم',rest_type_other:'نوع المطعم',open_from:'يفتح من',open_to:'يقفل',reg_num:'رقم السجل التجارى',reg_photo:'صورة السجل التجارى',tax_num:'الرقم الضريبى',tax_photo:'صورة البطاقة الضريبية',health_num:'رقم الشهادة الصحية',health_photo:'صورة الشهادة الصحية',phone:'الهاتف',address:'العنوان',name:'الاسم'};
   Object.keys(f).forEach(function(k){if(!f[k])return;if(k==='rest_type'||k==='phone'||k==='address'||k==='name')return;var v=String(f[k]),t=ar[k]||lb[k]||k;
    if(v.slice(0,5)==='dat'+'a:')fh+='<p><b>'+t+'</b></p><img src="'+v+'" style="width:100%;border-radius:14px">';
    else if(/photo|img|image/.test(k))fh+='<p>'+t+': الصورة متسجلة</p>';
    else fh+='<p>'+t+': '+v+'</p>';});
   copy.el.querySelector('[data-rd-fields]').innerHTML=fh;
  }
  if(typeof salekNewTail==='function')salekNewTail(box,r.id,'account');
  box.scrollTop=0;return;}
 if(s==='بياناتى'){h+='<div class="sr-card">'+(r.img?'<img src="'+r.img+'" style="width:100%;border-radius:14px">':'')+'<h3>'+r.name+'</h3><p>النوع: '+r.type+'</p><p>العنوان: '+(r.address||r.place||'')+'</p><p>الهاتف: '+r.phone+'</p>'+(r.wallet?'<p>رقم رصيد التطبيق: '+r.wallet+'</p>':'');var f=r.fields||{},lb=r.fieldLabels||{};Object.keys(f).forEach(function(k){if(!f[k])return;var v=String(f[k]);h+=(v.slice(0,5)==='dat'+'a:'?'<img src="'+v+'" style="width:100%;border-radius:14px">':'<p>'+(lb[k]||k)+': '+v+'</p>')});h+='<p>بيانات بس، مفيهاش تعديل</p></div>'}
 else if(s==='الأصناف')h+=r.items.map(function(it,i){return '<div class="sr-card">'+(it.img?'<img src="'+it.img+'" style="width:100%;border-radius:14px">':'')+'<h3>'+it.name+'</h3><p>'+(it.before?'قبل الخصم <s>'+it.before+'</s> · بعد الخصم ':'')+it.price+' '+r.currency+' · '+it.prep+' دقيقة</p><button class="sr-save" onclick="salekToggleItem('+i+')">'+(it.on?'إيقاف':'تشغيل')+'</button></div>'}).join('')
  +'<div class="sr-card"><h3>إضافة صنف</h3><input class="sr-in" id="itName" placeholder="اسم الصنف"><input class="sr-in" id="itPrice" type="number" placeholder="السعر"><select class="sr-in" id="itPrep">'+[5,10,15,20,25,30,45,60].map(function(x){return '<option>'+x+'</option>'}).join('')+'</select><button class="sr-save" onclick="salekAddItem()">حفظ الصنف</button></div>';
 else if(s==='العروض')h+='<h2 class="sr-center">العروض القائمة</h2>'+(r.offers.filter(function(o){return !o.private}).length?r.offers.filter(function(o){return !o.private}).map(function(o){return '<div class="sr-card"><h3>'+o.name+'</h3>'+(o.imgs||[]).map(function(im){return '<img src="'+im+'" style="width:100%;border-radius:14px;margin:6px 0">'}).join('')+'<p>'+(o.specs||'')+'</p><p>'+(o.type==='hours'?('بالساعات من '+o.from+' إلى '+o.to):('بالأيام من '+o.from+' إلى '+o.to))+'</p><b>'+(o.state||'')+'</b></div>'}).join(''):'<p class="sr-center">لا يوجد عروض الآن</p>')+'<div class="sr-card"><h3>إضافة عرض</h3><b>صور العرض</b><input class="sr-in" data-offer-kind="qo" id="qoImgs" data-salek-file="1" type="file" style="display:none" onchange="salekPreviewImgs(this,\'qoPrev\')" accept="image/*" multiple><div data-offer-kind="qo" id="qoPrev" onclick="this.previousElementSibling.click()" style="height:180px;border:2px dashed #22c55e;border-radius:14px;overflow:hidden;display:flex;align-items:center;justify-content:center;color:#16a34a;font-weight:900;font-size:20px;margin:6px 0;cursor:pointer">اضغط هنا لاختيار صورة العرض</div><input class="sr-in" id="qoName" placeholder="اسم العرض"><textarea class="sr-in" id="qoSpecs" placeholder="مواصفات العرض"></textarea><b>اختار نوع العرض</b><div><label><input type="radio" name="qoType" value="days" checked onchange="salekQoType()"> بالأيام</label> <label><input type="radio" name="qoType" value="hours" onchange="salekQoType()"> بالساعات</label></div><div id="qoDays"><b>من</b><select class="sr-in" id="qoFromDay">'+ ['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'].map(function(d){return '<option>'+d+'</option>'}).join('')+'</select><b>إلى</b><select class="sr-in" id="qoToDay">'+ ['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'].map(function(d){return '<option>'+d+'</option>'}).join('')+'</select></div><div id="qoHours" style="display:none"><b>من</b><input class="sr-in" id="qoFromHour" type="time"><b>إلى</b><input class="sr-in" id="qoToHour" type="time"></div><button class="sr-save" onclick="salekAddQOffer()">اتمام العرض</button></div>';
 else if(s==='عروض خاصة')h+='<div class="sr-card"><h3>عروض خاصة</h3><p>دى بتوصل بس للعملاء اللى اشتروا من مطعمك، وبتظهر عندهم فى عروض خاصة وفى شاشة مطعمك</p></div>'+(r.offers.filter(function(o){return o.private}).length?r.offers.filter(function(o){return o.private}).map(function(o){return '<div class="sr-card"><h3>'+o.name+'</h3>'+(o.imgs||[]).map(function(im){return '<img src="'+im+'" style="width:100%;border-radius:14px;margin:6px 0">'}).join('')+'<p>'+(o.specs||'')+'</p><p>'+(o.type==='hours'?('بالساعات من '+o.from+' إلى '+o.to):('بالأيام من '+o.from+' إلى '+o.to))+'</p></div>'}).join(''):'<p class="sr-center">لا يوجد عروض الآن</p>')+'<div class="sr-card"><h3>إضافة عرض خاص</h3><b>صور العرض</b><input class="sr-in" data-offer-kind="po" id="poImgs" data-salek-file="1" type="file" style="display:none" onchange="salekPreviewImgs(this,\'poPrev\')" accept="image/*" multiple><div data-offer-kind="po" id="poPrev" onclick="this.previousElementSibling.click()" style="height:180px;border:2px dashed #22c55e;border-radius:14px;overflow:hidden;display:flex;align-items:center;justify-content:center;color:#16a34a;font-weight:900;font-size:20px;margin:6px 0;cursor:pointer">اضغط هنا لاختيار صورة العرض</div><input class="sr-in" id="poName" placeholder="اسم العرض"><textarea class="sr-in" id="poSpecs" placeholder="مواصفات العرض"></textarea><b>اختار نوع العرض</b><div><label><input type="radio" name="poType" value="days" checked onchange="salekPoType()"> بالأيام</label> <label><input type="radio" name="poType" value="hours" onchange="salekPoType()"> بالساعات</label></div><div id="poDays"><b>من</b><select class="sr-in" id="poFromDay">'+ ['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'].map(function(d){return '<option>'+d+'</option>'}).join('')+'</select><b>إلى</b><select class="sr-in" id="poToDay">'+ ['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'].map(function(d){return '<option>'+d+'</option>'}).join('')+'</select></div><div id="poHours" style="display:none"><b>من</b><input class="sr-in" id="poFromHour" type="time"><b>إلى</b><input class="sr-in" id="poToHour" type="time"></div><button class="sr-save" onclick="salekAddPrivateOffer()">اتمام العرض الخاص</button></div>';
 else if(s==='المواعيد')h+='<div class="sr-card"><label><input type="radio" name="sch" checked> موعد واحد</label> <label><input type="radio" name="sch"> مواعيد متكررة</label><input class="sr-in" id="schFrom" type="time"><input class="sr-in" id="schTo" type="time"><div>'+['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'].map(function(d){return '<label><input type="checkbox"> '+d+'</label> '}).join('')+'</div><button class="sr-save" onclick="salekSaveSchedule()">حفظ المواعيد</button><div id="schCard"></div></div>';
 else if(s==='الفروع')h+='<div class="sr-card"><h3>'+r.name+' - '+r.place+'</h3><p>'+r.phone+'</p><button class="sr-save">تعديل</button></div><div class="sr-card"><h3>إضافة فرع جديد</h3><input class="sr-in" id="brName" placeholder="اسم الفرع"><input class="sr-in" id="brPhone" placeholder="هاتف الفرع"><input class="sr-in" id="brAddr" placeholder="عنوان الفرع"><input class="sr-in" id="brPass" type="password" maxlength="6" placeholder="باسورد الفرع 6 أرقام"><input class="sr-in" id="brSec" type="password" maxlength="4" placeholder="رقم أمان الفرع 4 أرقام"><button class="sr-save" onclick="salekSaveBranch()">حفظ الفرع</button><div id="brCard"></div></div>';
 else if(s==='الإعدادات')h+='<div class="sr-card"><p>السجل التجارى والبطاقة الضريبية والشهادة الصحية ورقم الهاتف والعنوان ثابتين ما يتعدلوش</p><button class="sr-save" style="background:#dc2626;color:#fff" onclick="salekDeleteMyAccount()">حذف الحساب وفك الرقم والهاتف</button><input class="sr-in" placeholder="اسم المطعم" value="'+r.name+'"><input class="sr-in" type="password" placeholder="الباسورد الجديد"><button class="sr-save" onclick="salekChicBox(\'اتحفظ\')">حفظ</button></div>';
 else if(s==='إعلاناتى'){setTimeout(function(){if(typeof salekRestAdsOpen==='function')salekRestAdsOpen();},50);}
 else if(s==='مشاركة المطعم')h+='<div class="sr-card"><h3>مشاركة المطعم</h3><p>رابط مطعمك اللى بيبنى فريقك</p><input class="sr-in" id="shareLink" readonly value="salek://restaurant/'+r.id+'"><button class="sr-save" onclick="navigator.clipboard&&navigator.clipboard.writeText(document.getElementById(\'shareLink\').value);salekChicBox(\'اتنسخ الرابط\')">نسخ الرابط</button></div>';
 box.innerHTML=h;if(typeof salekNewTail==='function')salekNewTail(box,r.id,'account');box.scrollTop=0;if((s==='العروض'||s==='عروض خاصة')&&typeof salekMountOffers==='function')salekMountOffers(r.offers,r);};
window.salekReadImgs=function(files,cb){var imgs=[];if(!files.length){cb(imgs);return;}var n=0;for(var i=0;i<files.length;i++){(function(f){var rd=new FileReader();rd.onload=function(){var im=new Image();im.onload=function(){var c=document.createElement('canvas');var sc=Math.min(1,800/Math.max(im.width,im.height));c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);imgs.push(c.toDataURL('image/jpeg',0.7));if(++n===files.length)cb(imgs);};im.onerror=function(){if(++n===files.length)cb(imgs);};im.src=rd.result;};rd.readAsDataURL(f);})(files[i]);}};
if(!window.__salekPrevHook){window.__salekPrevHook=1;
 document.addEventListener('change',function(ev){
  var inp=ev.target;
  if(inp&&inp.type==='file'&&(inp.hasAttribute('data-offer-kind')||inp.hasAttribute('data-qo-imgs')||inp.hasAttribute('data-po-imgs')||inp.id==='qoImgs'||inp.id==='poImgs')){
   var card=inp.closest('.sr-card')||inp.parentElement;
   var p=card?card.querySelector('[data-prev],#qoPrev,#poPrev'):null;
   if(p&&inp.files&&inp.files.length){p.innerHTML='تم اختيار الصورة';
    var rd=new FileReader();rd.onload=function(){window.__salekOfferImg=rd.result;
     document.querySelectorAll('[data-prev],#qoPrev,#poPrev').forEach(function(q){
      q.innerHTML='<img src="'+rd.result+'" style="width:100%;height:180px;object-fit:cover;border-radius:14px;display:block">';});};
    rd.readAsDataURL(inp.files[0]);}}},true);
 /* المعاينة فى مربع نفس الكرت بس */
window.salekChicBox=function(msg,cb){var holder=document.createElement('div');
holder.innerHTML=SALEK_DRAWINGS.CHIC_BOX;var o=holder.firstElementChild;
o.querySelector('[data-chic-msg]').textContent=msg;
o.querySelector('[data-chic-ok]').onclick=function(){o.remove();if(cb)cb();};
o.onclick=function(e){if(e.target===o)o.remove();};
document.body.appendChild(o);};
window.salekPreviewImgs=function(inp,id){
 var kind=inp.getAttribute('data-offer-kind')||'';var card=inp.closest('.sr-card')||inp.parentElement;var p=(inp.nextElementSibling&&(inp.nextElementSibling.hasAttribute('data-prev')||inp.nextElementSibling.getAttribute('data-offer-kind')===kind))?inp.nextElementSibling:(card?card.querySelector('[data-prev][data-offer-kind="'+kind+'"]'):null);if(!p||!inp.files||!inp.files.length)return;
 p.style.display='block';p.innerHTML='';
 Array.prototype.forEach.call(inp.files,function(f){
  var rd=new FileReader();
  rd.onload=function(){var im=document.createElement('img');im.src=rd.result;
   im.style.cssText='width:100%;height:180px;object-fit:cover;border-radius:14px;display:block';p.appendChild(im);};
  rd.readAsDataURL(f);});};
window.salekPoType=function(){var t=document.querySelector('input[name=poType]:checked').value;document.querySelector('[data-po-days]').style.display=t==='days'?'block':'none';document.querySelector('[data-po-hours]').style.display=t==='hours'?'block':'none';};
window.salekAddPrivateOffer=function(){var _n=Array.prototype.filter.call(document.querySelectorAll('[data-po-name]'),function(e){return e.offsetParent!==null;})[0]||document.querySelector('[data-po-name]');var card=(_n&&_n.closest('.sr-card'))||document;var _t=card.querySelector('input[name=poType]:checked');var _f=card.querySelector('[data-po-imgs]');var _from=_t&&_t.value==='hours'?card.querySelector('[data-po-from-hour]').value:card.querySelector('[data-po-from-day]').value;var _to=_t&&_t.value==='hours'?card.querySelector('[data-po-to-hour]').value:card.querySelector('[data-po-to-day]').value;if(!_f||!_f.files||!_f.files.length||!_n.value.trim()||!card.querySelector('[data-po-specs]').value.trim()||!_from||!_to){salekChicBox('كمل الأربع حاجات الأول: صورة العرض واسم العرض ومواصفات العرض ووقت العرض');return;}var t=card.querySelector('input[name=poType]:checked').value;var files=card.querySelector('[data-po-imgs]').files;var imgs=[];var done=function(){current.offers.push({private:1,name:card.querySelector('[data-po-name]').value,specs:card.querySelector('[data-po-specs]').value,type:t,from:t==='days'?card.querySelector('[data-po-from-day]').value:card.querySelector('[data-po-from-hour]').value,to:t==='days'?card.querySelector('[data-po-to-day]').value:card.querySelector('[data-po-to-hour]').value,imgs:imgs,img:imgs[0]||'',total:0,state:'بيتراجع'});save();salekChicBox('عرضك الخاص اتبعت للإدارة وبيتراجع');salekRestSection('عروض خاصة');};salekReadImgs(files,function(list){imgs=list;done();});};
window.salekQoType=function(){var t=document.querySelector('input[name=qoType]:checked').value;document.querySelector('[data-qo-days]').style.display=t==='days'?'block':'none';document.querySelector('[data-qo-hours]').style.display=t==='hours'?'block':'none';};
window.salekAddQOffer=function(){var _n=Array.prototype.filter.call(document.querySelectorAll('[data-qo-name]'),function(e){return e.offsetParent!==null;})[0]||document.querySelector('[data-qo-name]');var card=(_n&&_n.closest('.sr-card'))||document;var _t=card.querySelector('input[name=qoType]:checked');var _f=card.querySelector('[data-qo-imgs]');var _from=_t&&_t.value==='hours'?card.querySelector('[data-qo-from-hour]').value:card.querySelector('[data-qo-from-day]').value;var _to=_t&&_t.value==='hours'?card.querySelector('[data-qo-to-hour]').value:card.querySelector('[data-qo-to-day]').value;if(!_f||!_f.files||!_f.files.length||!_n.value.trim()||!card.querySelector('[data-qo-specs]').value.trim()||!_from||!_to){salekChicBox('كمل الأربع حاجات الأول: صورة العرض واسم العرض ومواصفات العرض ووقت العرض');return;}var t=card.querySelector('input[name=qoType]:checked').value;var files=card.querySelector('[data-qo-imgs]').files;var imgs=[];var done=function(){current.offers.push({private:0,name:card.querySelector('[data-qo-name]').value,specs:card.querySelector('[data-qo-specs]').value,type:t,from:t==='days'?card.querySelector('[data-qo-from-day]').value:card.querySelector('[data-qo-from-hour]').value,to:t==='days'?card.querySelector('[data-qo-to-day]').value:card.querySelector('[data-qo-to-hour]').value,imgs:imgs,img:imgs[0]||'',total:0,state:'بيتراجع'});save();salekChicBox('عرضك اتبعت للإدارة وبيتراجع');salekRestSection('العروض');};salekReadImgs(files,function(list){imgs=list;done();});};
window.salekToggleItem=function(i){current.items[i].on=!current.items[i].on;save();salekRestSection('الأصناف')};
window.salekItemImgPreview=function(inp){var box=inp.parentElement.querySelector('[data-it-img-prev]');if(inp.files&&inp.files[0]){var r=new FileReader();r.onload=function(){box.innerHTML='<img src="'+r.result+'" style="width:100%;height:180px;object-fit:cover;border-radius:14px;display:block">';inp.setAttribute('data-img-data',r.result);if(typeof salekItemCheck==='function')salekItemCheck()};r.readAsDataURL(inp.files[0])}};
window.window.salekItemCheck=function(){
 var img=document.querySelector('[data-it-img]'),name=document.querySelector('[data-it-name]'),
 price=document.querySelector('[data-it-price]'),prep=document.querySelector('[data-it-prep]'),
 btn=document.querySelector('[data-it-save]');if(!btn)return;
 var hasImg=!!(img&&(img.getAttribute('data-img-data')||(img.files&&img.files[0])));
 var ok=hasImg&&name&&name.value.trim()&&price&&+price.value>0&&prep&&prep.value;
 btn.disabled=!ok;btn.style.opacity=ok?'1':'.45';};
window.salekAddItem=function(){var imgIn=document.querySelector('[data-it-img]');var _n=document.querySelector('[data-it-name]'),_p=document.querySelector('[data-it-price]'),_t=document.querySelector('[data-it-prep]');if(!(imgIn&&(imgIn.getAttribute('data-img-data')||(imgIn.files&&imgIn.files[0])))){salekChicBox('حط صورة الصنف الأول');return}if(!(_n&&_n.value.trim())){salekChicBox('اكتب اسم الصنف');return}if(!(_p&&+_p.value>0)){salekChicBox('اكتب السعر');return}if(!(_t&&_t.value)){salekChicBox('اختر وقت التجهيز');return}
 var done=function(img){current.items.push({name:document.querySelector('[data-it-name]').value,price:+document.querySelector('[data-it-price]').value,prep:+document.querySelector('[data-it-prep]').value,on:true,img:img||current.img});save();salekRestSection('الأصناف')};
 if(imgIn&&imgIn.getAttribute('data-img-data'))done(imgIn.getAttribute('data-img-data'));
 else if(imgIn&&imgIn.files&&imgIn.files[0]){var r=new FileReader();r.onload=function(){done(r.result)};r.readAsDataURL(imgIn.files[0])}
 else done('');};
window.salekAddOffer=function(priv){current.offers.push({private:priv?1:0,name:document.getElementById('ofName').value,total:+document.getElementById('ofTotal').value,from:document.getElementById('ofFrom').value,to:document.getElementById('ofTo').value,state:'بيتراجع',img:current.img});save();salekChicBox('عرضك بيتراجع وهيوصلك اشعار بعد المراجعة');salekRestSection('العروض')};
window.salekSaveSchedule=function(){document.querySelector('[data-sch-card]').innerHTML='<div class="sr-card">من '+document.querySelector('[data-sch-from]').value+' إلى '+document.querySelector('[data-sch-to]').value+'<button class="sr-save">تعديل</button></div>'};
window.salekSaveBranch=function(){var ph=document.querySelector('[data-br-phone]').value,ps=document.querySelector('[data-br-pass]').value,sc=document.querySelector('[data-br-sec]').value;var all=JSON.parse(localStorage.getItem('SALEK_BRANCHES')||'[]');if(data.some(function(x){return x.phone===ph})||all.some(function(x){return x.phone===ph})){salekChicBox('الرقم ده مربوط بحساب آخر');return}if(!/^\d{6}$/.test(ps)||!/^\d{4}$/.test(sc)){salekChicBox('باسورد الفرع 6 أرقام ورقم الأمان 4 أرقام');return}all.push({name:document.querySelector('[data-br-name]').value,phone:ph,addr:document.querySelector('[data-br-addr]').value,pass:ps,sec:sc,parent:current.id,parentName:current.name});localStorage.setItem('SALEK_BRANCHES',JSON.stringify(all));document.querySelector('[data-br-card]').innerHTML='<div class="sr-card"><h3>'+document.querySelector('[data-br-name]').value+'</h3><p>'+document.querySelector('[data-br-phone]').value+' · '+document.querySelector('[data-br-addr]').value+'</p><button class="sr-save">تعديل</button><button class="sr-save" style="background:#dc2626">حذف</button></div>'};
/* استقلالية 75: ربط كل زرار بمكانه بالاسم، والمطاعم تفتح المطاعم */
document.querySelectorAll('.service').forEach(function(b){
 var name=b.textContent.replace(/[0-9🍽️☕👩‍🍳🏪💊🔧🚚🏗️🛍️🧺🧹🛺🥩🔩👷]/g,'').trim();
 b.onclick=function(){if(b.textContent.includes('مطاعم'))salekRestaurants();else if(typeof goEmpty==='function')goEmpty(name);};
});

if(typeof salekDeleteMyAccount!=='function')window.salekDeleteMyAccount=function(){
 if(!confirm('حذف الحساب وفك الرقم والهاتف؟'))return;
 var cur=null;try{cur=JSON.parse(localStorage.getItem('salek_current_user')||'null');}catch(e){}
 function norm(q){q=String(q||'').replace(/\D/g,'');if(q.startsWith('00'))q=q.slice(2);if(q.startsWith('966')&&q.length>9)q=q.slice(3);if(q.startsWith('0'))q=q.slice(1);return q;}
 if(cur){var a=[];try{a=JSON.parse(localStorage.getItem('salek_users')||'[]');}catch(e){}
  a=a.filter(function(x){return !(norm(x.phone)===norm(cur.phone)&&String(x.b3||'')===String(cur.b3||''));});
  localStorage.setItem('salek_users',JSON.stringify(a));}
 localStorage.removeItem('salek_device_reg');localStorage.removeItem('salek_current_user');
 salekChicBox('اتحذف الحساب واتفك الرقم والهاتف');if(typeof salekT1Logout==='function')salekT1Logout('A11');else location.replace('A1.html');};

window.salekCopyShare=function(){var i=document.querySelector('[data-share-link]');if(navigator.clipboard&&i)navigator.clipboard.writeText(i.value);salekChicBox('اتنسخ الرابط')};

window.salekCompleteOrder=function(){
 var cur=null;try{cur=JSON.parse(localStorage.getItem('salek_current_user')||'null')}catch(e){}
 var isOwner=window.salekViewingOwnRest||(cur&&cur.b3==='A1-B3-05'&&current&&current.id===salekOwnRestId());
 var n=Object.keys(cart).reduce(function(a,k){return a+(cart[k]||0)},0);
 if(isOwner&&n>0){salekChicBox('مينفعش تطلب من نفسك',function(){cart={};try{localStorage.removeItem('salek_client_cart')}catch(e){}if(typeof salekRestaurant==='function')salekRestaurant(current.id,true);});return;}
 if(!n){salekChicBox('حط حاجة فى السلة الأول');return;}
 var onItems=(current.items||[]).filter(function(it){return it.on});
  var items=[],food=0;onItems.forEach(function(it,idx){var q=cart[current.id+'i'+idx]||0;if(q>0){items.push({name:it.name,qty:q,price:+it.price||0});food+=q*(+it.price||0);}});
  var all=[];try{all=JSON.parse(localStorage.getItem('SALEK_ORDERS_V1')||'[]')}catch(e){}
  var oid='طلب '+(1000+all.length+1);
  all.push({id:oid,country:current.country||'',currency:current.currency||'',customer:(cur&&cur.name)||'عميل',cphone:(cur&&cur.phone)||'',caddr:(cur&&cur.address)||'',rest:current.name,branch:current.main?'فرع':'الأساسى',rphone:current.phone||'',raddr:current.address||'',driver:'',dphone:'',items:items,food:food,delivery:current.delivery||0,pay:'كاش',prep:20,status:'جديد',reason:'',times:{طلب:new Date().toLocaleString('ar-EG')},ccode:String(Math.floor(100000+Math.random()*900000)),dcode:String(Math.floor(100000+Math.random()*900000))});
  localStorage.setItem('SALEK_ORDERS_V1',JSON.stringify(all));
  current.notifs=current.notifs||[];current.notifs.push({kind:'order',title:'طلب جديد 🔔',name:oid+' · '+food+' '+(current.currency||''),img:current.img||'',at:new Date().toLocaleString('ar-EG'),branch:current.phone,branchName:current.name,read:0});save();
  cart={};salekChicBox('تم إكمال الطلب '+oid+' ووصل للمطعم\nكود إنهاء طلبك: '+all[all.length-1].ccode);};

window.salekRemoveFloatingCart=function(){
 document.querySelectorAll('[data-floating-cart]').forEach(function(e){e.remove()});};
window.salekInvokeFloatingCart=function(ownerId){
 salekRemoveFloatingCart();
 var holder=document.createElement('div');
 holder.setAttribute('data-floating-cart','1');
 holder.style.cssText='position:fixed;bottom:112px;left:16px;z-index:1008';
 (document.getElementById('salekRest')||document.body).appendChild(holder);
 var copy=(typeof salekInvokeInto==='function')
  ?salekInvokeInto(holder,'CART_BTN',ownerId,'my-restaurant-floating-cart',document.getElementById('salekRest')||holder):null;
 if(copy&&copy.el){
  copy.el.textContent='🛒 السلة';
  copy.el.style.cssText+=';border-radius:50%;width:72px;height:72px;background:#22c55e;color:#fff;font-size:15px;box-shadow:0 4px 14px rgba(0,0,0,.3)';
  copy.el.onclick=function(){salekShowPurchases();};}
 return copy;};

window.salekClientCart=function(){
 registeredRestaurants();
 var saved={};try{saved=JSON.parse(localStorage.getItem('salek_client_cart')||'{}')}catch(e){}
 if(saved.cart)cart=saved.cart;
 var r=data.find(function(x){return x.id===saved.restId})||current;
 if(!r){salekChicBox('السلة فاضية');return}
 current=r;window.salekViewingOwnRest=false;
 var lines=[],total=0;
 r.items.filter(function(it){return it.on}).forEach(function(it,i){var q=cart[r.id+'i'+i]||0;if(q){lines.push('<p>'+it.name+' × '+q+' = '+(q*it.price)+' '+r.currency+'</p>');total+=q*it.price;}});
 clientTail(true);box.innerHTML=clientHead('السلة','salekRestaurant(\''+r.id+'\')')
 +'<div style="background:#fff;color:#111;margin:14px;border-radius:22px;padding:16px"><h3>'+r.name+'</h3>'
 +(lines.length?lines.join('')+'<hr><b>الإجمالى: '+total+' '+r.currency+'</b>':'<p>السلة فاضية، حط حاجة من المطعم الأول</p>')
 +'</div>'
 +(lines.length?'<button class="sr-btn" style="display:block;width:calc(100% - 28px);margin:14px" onclick="salekCompleteOrder()">إكمال الطلب</button>':'');
 salekRemoveFloatingCart();box.style.display='block';box.scrollTop=0;
};
window.salekShowPurchases=function(){
  registeredRestaurants();
  try{var sv=JSON.parse(localStorage.getItem('salek_client_cart')||'{}');if(sv.cart)cart=sv.cart;}catch(e){}
  var r=current||data.find(function(x){return x.id===salekOwnRestId()})||data[0];if(!r)return;
  current=r;window.salekViewingOwnRest=true;
  var lines=[],total=0;
  r.items.filter(function(it){return it.on}).forEach(function(it,i){
   var q=cart[r.id+'i'+i]||0;if(q){lines.push('<div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid #eee"><span><b>'+it.name+'</b> × '+q+'</span><b>'+(q*it.price)+' '+r.currency+'</b></div>');total+=q*it.price;}});
  (r.offers||[]).filter(function(o){return o.state==='منشور'}).forEach(function(o,i){
   var q=cart[r.id+'o'+i]||0;if(q){lines.push('<div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid #eee"><span><b>'+o.name+'</b> × '+q+'</span><b>عرض</b></div>');}});
  box.innerHTML=head('مشترياتى',"salekRestaurant('"+r.id+"',true)")
   +'<div style="background:#fff;color:#111;margin:14px;border-radius:22px;padding:18px;box-shadow:0 6px 20px rgba(0,0,0,.25)"><h3 style="margin:0 0 8px">🛒 '+r.name+'</h3>'
   +(lines.length?lines.join('')+'<div style="display:flex;justify-content:space-between;padding:14px 0 4px;font-size:20px"><span>الإجمالى</span><b style="color:#16a34a">'+total+' '+r.currency+'</b></div>':'<p style="text-align:center;padding:20px 0">المشتريات فاضية، حط حاجة من مطعمك الأول</p>')
   +'</div>'
   +(lines.length?'<button class="sr-btn" style="display:block;width:calc(100% - 28px);margin:14px;padding:18px;font-size:22px;font-weight:900;background:#16a34a;color:#fff;border:0;border-radius:16px" onclick="salekCompleteOrder()">إكمال الطلب</button>':'');
  box.style.display='block';box.scrollTop=0;};
}})();
