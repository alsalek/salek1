
/* سالك: المطاعم عند العميل وحساب المطعم - استقلالية 75 وكل اللى اتفقنا عليه */
(function(){
var SEED=[
{id:'R1',name:'مطعم البركة',place:'حى النرجس',type:'مشويات',distance:0.6,open:true,openTo:'12:00 ص',rating:4.8,reviews:1240,currency:'ر.س',phone:'0550000001',wallet:'01710000001',balance:1250,img:'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800',offers:[{name:'عرض المشويات',total:76,from:'12:00 م',to:'11:00 م',state:'منشور',img:'https://images.unsplash.com/photo-1544025162-d76694265947?w=800'}],items:[{name:'كباب لحم',price:42,prep:20,on:true,img:'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800'},{name:'ريش ضأن',price:55,prep:25,on:true,img:'https://images.unsplash.com/photo-1544025162-d76694265947?w=800'}]},
{id:'R2',name:'مطبخ أم أحمد',place:'حى النرجس',type:'أكل بيتى',distance:1.1,open:true,openTo:'10:00 م',rating:4.9,reviews:860,currency:'ر.س',phone:'0550000002',wallet:'01710000002',balance:840,img:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800',offers:[{name:'وجبة بيتى',total:35,from:'12:00 م',to:'9:00 م',state:'منشور',img:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800'}],items:[{name:'محشى مشكل',price:30,prep:15,on:true,img:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800'}]},
{id:'R3',name:'بيتزا الحى',place:'حى الياسمين',type:'بيتزا',distance:1.8,open:false,openTo:'4:00 م',rating:4.5,reviews:430,currency:'ر.س',phone:'0550000003',wallet:'01710000003',balance:320,img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800',offers:[],items:[{name:'بيتزا خضار',price:38,prep:20,on:true,img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800'}]},
{id:'R4',name:'شاورما الشام',place:'حى الياسمين',type:'شاورما',distance:2.4,open:true,openTo:'2:00 ص',rating:4.7,reviews:2100,currency:'ر.س',phone:'0550000004',wallet:'01710000004',balance:2100,img:'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800',offers:[{name:'عرض الشاورما',total:25,from:'1:00 م',to:'12:00 ص',state:'منشور',img:'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800'}],items:[{name:'ساندويتش شاورما',price:16,prep:10,on:true,img:'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800'}]},
{id:'R5',name:'مأكولات البحر',place:'حى الروضة',type:'مأكولات بحرية',distance:3.2,open:true,openTo:'11:00 م',rating:4.6,reviews:690,currency:'ر.س',phone:'0550000005',wallet:'01710000005',balance:970,img:'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=800',offers:[],items:[{name:'سمك مشوى',price:65,prep:30,on:true,img:'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=800'}]}];
var KEY='SALEK_RESTAURANTS_V1',data;
try{data=JSON.parse(localStorage.getItem(KEY))||SEED}catch(e){data=SEED}
function save(){localStorage.setItem(KEY,JSON.stringify(data))}
save();
var cart={restId:null,restName:'',items:{}},current=null;try{cart=JSON.parse(localStorage.getItem('SALEK_CART_V1'))||cart}catch(e){} function saveCart(){localStorage.setItem('SALEK_CART_V1',JSON.stringify(cart))} function cartCount(){var n=0;for(var k in cart.items)n+=cart.items[k].qty;return n}
var css=document.createElement('style');css.textContent='#salekRest{position:fixed;inset:0;background:#07182b;color:#fff;z-index:1000;overflow:auto;display:none;padding-bottom:90px}.sr-head{position:sticky;top:0;background:#07182b;display:flex;justify-content:space-between;align-items:center;padding:14px 16px;z-index:2}.sr-head h1{color:#22c55e;font-size:23px;margin:0}.sr-back{background:#22c55e;color:#fff;border:0;border-radius:12px;padding:10px 18px;font-weight:900}.sr-card{background:#fff;color:#111;margin:14px;border-radius:22px;padding:14px}.sr-card img{width:100%;height:190px;object-fit:cover;border-radius:16px}.sr-rest{display:flex;gap:12px;width:calc(100% - 28px);margin:14px;background:#fff;color:#111;border:0;border-radius:22px;padding:12px;text-align:right}.sr-rest img{width:105px;height:105px;object-fit:cover;border-radius:16px}.sr-green{color:#16a34a;font-weight:900}.sr-red{color:#dc2626;font-weight:900}.sr-rate{background:#16a34a;color:#fff;border:0;border-radius:10px;padding:6px 10px;font-weight:900}.sr-price{color:#16a34a;font-size:28px;font-weight:900}.sr-qty{display:flex;gap:14px;align-items:center}.sr-qty button{width:42px;height:42px;border-radius:50%;border:0;background:#16a34a;color:#fff;font-size:24px}.sr-btn{display:block;width:calc(100% - 28px);margin:10px 14px;background:#fff;color:#111;border:0;border-radius:16px;padding:16px;font-size:19px;font-weight:900;text-align:right}.sr-in{width:100%;padding:12px;margin:6px 0;border-radius:12px;border:1px solid #ccc;font-size:17px}.sr-save{background:#22c55e;color:#fff;border:0;border-radius:14px;padding:13px 22px;font-weight:900;width:100%}.sr-center{text-align:center}.sr-tail{position:fixed;bottom:0;left:0;right:0;z-index:1001;background:#0b243d;display:flex;justify-content:space-around;padding:10px 4px;border-top:1px solid #132a40}.sr-tail button{background:none;border:0;color:#cbd5e1;font-size:13px;font-weight:800;line-height:1.5;flex:1}.sr-tail button.on{color:#22c55e}';
document.head.appendChild(css);
var box=document.createElement('div');box.id='salekRest';document.body.appendChild(box);
function head(t,back){return '<div class="sr-head"><button class="sr-back" onclick="'+back+'">← رجوع</button><h1>'+t+'</h1><span>🔔</span></div>'}
window.salekTail=function(on){return '<div class="sr-tail-slot" data-on="'+on+'"></div>'};
function mountTail(){var slot=box.querySelector('.sr-tail-slot');if(!slot)return;
 var orig=document.getElementById('bottomNav');if(!orig)return;
 var tail=orig.cloneNode(true);tail.removeAttribute('id');tail.style.zIndex='1001';
 var on=slot.getAttribute('data-on');
 tail.querySelectorAll('button').forEach(function(b){
  var name=b.textContent.replace(/[^؀-ۿ]/g,'').trim();
  b.classList.toggle('on',name===on);
  if(name==='السلة')b.innerHTML='🛒<br>السلة ('+cartCount()+')';
  b.onclick=function(){if(name==='الرئيسية')salekCloseRest();else if(name==='السلة')salekCart();else if(name==='حسابى')salekRestAccount();else alert('طلباتى');};
 });
 slot.replaceWith(tail);}
new MutationObserver(function(){mountTail();}).observe(box,{childList:true});
window.salekCloseRest=function(){box.style.display='none'};
window.salekRestaurants=function(){
 var sorted=data.slice().sort(function(a,b){return a.distance-b.distance});
 box.innerHTML=head('مطاعم','salekCloseRest()')+'<h2 class="sr-center">كل المطاعم فى منطقتك</h2>'+sorted.map(function(r){
 return '<button class="sr-rest" onclick="salekRestaurant(\''+r.id+'\')"><img src="'+r.img+'"><span><h3>'+r.name+'</h3><div>'+r.type+' · '+r.place+'</div><div>📍 '+r.distance+' كم</div><div class="'+(r.open?'sr-green':'sr-red')+'">'+(r.open?'مفتوح إلى ':'مغلق إلى ')+r.openTo+'</div><div>⭐ '+r.rating+' <span class="sr-rate">'+r.reviews+' تقييم</span></div></span></button>'}).join('');
 box.innerHTML+=salekTail('الرئيسية');box.style.display='block';box.scrollTop=0;};
window.salekQty=function(k,d){var r=current;if(!r)return;
 if(d>0&&cart.restId&&cart.restId!==r.id){if(!confirm('السلة فيها أصناف من '+cart.restName+'، والسلة لمطعم واحد بس. أفضى السلة وأبدأ من '+r.name+'؟'))return;cart={restId:null,restName:'',items:{}};}
 var idx=+k.slice(3),isOffer=k.charAt(2)==='o',src=isOffer?r.offers[idx]:r.items[idx];if(!src)return;
 if(!cart.items[k])cart.items[k]={name:src.name,price:isOffer?src.total:src.price,qty:0};
 cart.items[k].qty=Math.max(0,cart.items[k].qty+d);
 if(cart.items[k].qty===0)delete cart.items[k];
 if(cartCount()===0){cart.restId=null;cart.restName='';}else{cart.restId=r.id;cart.restName=r.name;}
 saveCart();var e=document.getElementById('q'+k);if(e)e.textContent=cart.items[k]?cart.items[k].qty:0;
 box.querySelectorAll('nav button').forEach(function(b){if(b.textContent.includes('السلة'))b.innerHTML='🛒<br>السلة ('+cartCount()+')';});
 if(typeof toast==='function')toast(d>0?'دخل السلة':'اتشال من السلة');};
window.salekRestaurant=function(id){current=data.find(function(r){return r.id===id});var r=current;
 box.innerHTML=head(r.name,'salekRestaurants()')+'<div class="sr-card"><img src="'+r.img+'"><h2>'+r.name+'</h2><div>'+r.type+' · '+r.place+' · 📍 '+r.distance+' كم</div><div class="'+(r.open?'sr-green':'sr-red')+'">'+(r.open?'مفتوح إلى ':'مغلق إلى ')+r.openTo+'</div><div>⭐⭐⭐⭐⭐ '+r.rating+' <button class="sr-rate" onclick="alert(\'تقييمات '+r.name+': '+r.reviews+' تقييم\')">'+r.reviews+' تقييم</button></div></div>'
 +'<h2 class="sr-center">العروض القائمة</h2>'+(r.offers.filter(function(o){return o.state==='منشور'}).length?r.offers.filter(function(o){return o.state==='منشور'}).map(function(o,i){return '<div class="sr-card"><img src="'+o.img+'"><h3>'+o.name+'</h3><div class="sr-price">'+o.total+' '+r.currency+'</div><p>من '+o.from+' إلى '+o.to+'</p><div class="sr-qty"><button onclick="salekQty(\''+r.id+'o'+i+'\',1)">+</button><b id="q'+r.id+'o'+i+'">'+(cart.items[r.id+'o'+i]?cart.items[r.id+'o'+i].qty:0)+'</b><button onclick="salekQty(\''+r.id+'o'+i+'\',-1)">−</button></div></div>'}).join(''):'<p class="sr-center">لا يوجد عروض الآن</p>')
 +'<h2 class="sr-center">الأصناف</h2>'+r.items.filter(function(it){return it.on}).map(function(it,i){return '<div class="sr-card"><img src="'+it.img+'"><h3>'+it.name+'</h3><div class="sr-price">'+it.price+' '+r.currency+'</div><p>وقت التجهيز '+it.prep+' دقيقة</p><div class="sr-qty"><button onclick="salekQty(\''+r.id+'i'+i+'\',1)">+</button><b id="q'+r.id+'i'+i+'">'+(cart.items[r.id+'i'+i]?cart.items[r.id+'i'+i].qty:0)+'</b><button onclick="salekQty(\''+r.id+'i'+i+'\',-1)">−</button></div></div>'}).join('')
 +'<button class="sr-btn" onclick="salekRestAccount()">حساب المطعم</button>'+salekTail('الرئيسية');
 box.style.display='block';box.scrollTop=0;};
window.salekRestAccount=function(){var r=current||data[0];current=r;
 box.innerHTML=head('حسابى','salekRestaurant(\''+r.id+'\')')
 +['بياناتى','العروض','الأصناف','المواعيد','الفروع','الإعدادات','رصيد التطبيق','إعلاناتى'].map(function(x){return '<button class="sr-btn" onclick="salekRestSection(\''+x+'\')">'+x+'</button>'}).join('');
 box.innerHTML+=salekTail('حسابى');box.style.display='block';};
window.salekRestSection=function(s){var r=current,h=head(s,'salekRestAccount()');
 if(s==='بياناتى')h+='<div class="sr-card"><h3>'+r.name+'</h3><p>النوع: '+r.type+'</p><p>المكان: '+r.place+'</p><p>الهاتف: '+r.phone+'</p><p>بيانات بس، مفيهاش تعديل</p></div>';
 else if(s==='الأصناف')h+=r.items.map(function(it,i){return '<div class="sr-card"><h3>'+it.name+'</h3><p>'+it.price+' '+r.currency+' · '+it.prep+' دقيقة</p><button class="sr-save" onclick="salekToggleItem('+i+')">'+(it.on?'إيقاف':'تشغيل')+'</button></div>'}).join('')
  +'<div class="sr-card"><h3>إضافة صنف</h3><input class="sr-in" id="itName" placeholder="اسم الصنف"><input class="sr-in" id="itPrice" type="number" placeholder="السعر"><select class="sr-in" id="itPrep">'+[5,10,15,20,25,30,45,60].map(function(x){return '<option>'+x+'</option>'}).join('')+'</select><button class="sr-save" onclick="salekAddItem()">حفظ الصنف</button></div>';
 else if(s==='العروض')h+=r.offers.map(function(o){return '<div class="sr-card"><h3>'+o.name+'</h3><p>'+o.total+' '+r.currency+' · من '+o.from+' إلى '+o.to+'</p><b>'+o.state+'</b></div>'}).join('')
  +'<div class="sr-card"><h3>إضافة عرض</h3><input class="sr-in" id="ofName" placeholder="اسم العرض"><input class="sr-in" id="ofTotal" type="number" placeholder="إجمالى العرض"><input class="sr-in" id="ofFrom" placeholder="من"><input class="sr-in" id="ofTo" placeholder="إلى"><button class="sr-save" onclick="salekAddOffer()">اتمام العرض</button></div>';
 else if(s==='المواعيد')h+='<div class="sr-card"><label><input type="radio" name="sch" checked> موعد واحد</label> <label><input type="radio" name="sch"> مواعيد متكررة</label><input class="sr-in" id="schFrom" placeholder="من"><input class="sr-in" id="schTo" placeholder="إلى"><div>'+['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'].map(function(d){return '<label><input type="checkbox"> '+d+'</label> '}).join('')+'</div><button class="sr-save" onclick="salekSaveSchedule()">حفظ المواعيد</button><div id="schCard"></div></div>';
 else if(s==='الفروع')h+='<div class="sr-card"><h3>'+r.name+' - '+r.place+'</h3><p>'+r.phone+'</p><button class="sr-save">تعديل</button></div><div class="sr-card"><h3>إضافة فرع جديد</h3><input class="sr-in" id="brName" placeholder="اسم الفرع"><input class="sr-in" id="brPhone" placeholder="هاتف الفرع"><input class="sr-in" id="brAddr" placeholder="عنوان الفرع"><button class="sr-save" onclick="salekSaveBranch()">حفظ الفرع</button><div id="brCard"></div></div>';
 else if(s==='الإعدادات')h+='<div class="sr-card"><p>السجل التجارى والبطاقة الضريبية والشهادة الصحية ورقم الهاتف والعنوان ثابتين ما يتعدلوش</p><input class="sr-in" placeholder="اسم المطعم" value="'+r.name+'"><input class="sr-in" type="password" placeholder="الباسورد الجديد"><button class="sr-save" onclick="alert(\'اتحفظ\')">حفظ</button></div>';
 else if(s==='رصيد التطبيق')h+='<div class="sr-card"><h3>حسابات المحفظة</h3><p>فرع '+r.place+'</p><p>رقم الحساب: '+r.wallet+'</p><div class="sr-price">'+r.balance+' '+r.currency+'</div></div>';
 else if(s==='إعلاناتى')h+=['جارية','منتهية','بانتظار الرد'].map(function(x){return '<div class="sr-card"><h3>'+x+'</h3><p>رد الإدارة هو السعر، تكمل للدفع أو تلغى</p></div>'}).join('');
 box.innerHTML=h+salekTail('حسابى');box.scrollTop=0;};
window.salekToggleItem=function(i){current.items[i].on=!current.items[i].on;save();salekRestSection('الأصناف')};
window.salekAddItem=function(){current.items.push({name:document.getElementById('itName').value,price:+document.getElementById('itPrice').value,prep:+document.getElementById('itPrep').value,on:true,img:current.img});save();salekRestSection('الأصناف')};
window.salekAddOffer=function(){current.offers.push({name:document.getElementById('ofName').value,total:+document.getElementById('ofTotal').value,from:document.getElementById('ofFrom').value,to:document.getElementById('ofTo').value,state:'بيتراجع',img:current.img});save();alert('عرضك بيتراجع وهيوصلك اشعار بعد المراجعة');salekRestSection('العروض')};
window.salekSaveSchedule=function(){document.getElementById('schCard').innerHTML='<div class="sr-card">من '+document.getElementById('schFrom').value+' إلى '+document.getElementById('schTo').value+'<button class="sr-save">تعديل</button></div>'};
window.salekSaveBranch=function(){document.getElementById('brCard').innerHTML='<div class="sr-card"><h3>'+document.getElementById('brName').value+'</h3><p>'+document.getElementById('brPhone').value+' · '+document.getElementById('brAddr').value+'</p><button class="sr-save">تعديل</button><button class="sr-save" style="background:#dc2626">حذف</button></div>'};
window.salekCart=function(){var total=0,rows='';for(var k in cart.items){var it=cart.items[k];total+=it.price*it.qty;rows+='<div class="sr-card"><h3>'+it.name+'</h3><p>'+it.qty+' × '+it.price+'</p><div class="sr-price">'+(it.price*it.qty)+'</div></div>';}
 box.innerHTML=head('السلة','salekRestaurants()')+(rows?'<h2 class="sr-center">'+cart.restName+'</h2>'+rows+'<div class="sr-card"><h3>الإجمالى</h3><div class="sr-price">'+total+'</div></div>':'<p class="sr-center">السلة فاضية</p>')+salekTail('السلة');box.style.display='block';box.scrollTop=0;};
/* استقلالية 75: ربط كل زرار بمكانه بالاسم، والمطاعم تفتح المطاعم */
document.querySelectorAll('.service').forEach(function(b){
 var name=b.textContent.replace(/[0-9🍽️☕👩‍🍳🏪💊🔧🚚🏗️🛍️🧺🧹🛺🥩🔩👷]/g,'').trim();
 b.onclick=function(){if(name==='مطاعم')salekRestaurants();else if(typeof goEmpty==='function')goEmpty(name);};
});
})();
