// تجربة إعلانات المطعم فى التى 1: رد ونشر وأرشفة
(function(){
 function load(k){try{return JSON.parse(localStorage.getItem(k)||'[]');}catch(e){return[];}}
 function save(k,a){localStorage.setItem(k,JSON.stringify(a));}
 var cbox=document.createElement('div');cbox.id='t1ChargeCodes';
 cbox.style.cssText='margin:14px;background:#fff;color:#111;border-radius:16px;padding:14px';
 cbox.innerHTML='<h2 style="text-align:center">أكواد شحن رصيد التطبيق</h2>'+
  '<b>مبلغ الكود</b><input type="number" id="t1CodeAmount" style="width:100%;padding:12px;margin:6px 0">'+
  '<b>كام كود</b><input type="number" id="t1CodeCount" value="1" min="1" style="width:100%;padding:12px;margin:6px 0">'+
  '<button id="t1MakeCodes" style="width:100%;padding:14px;border-radius:14px;border:0;background:#22c55e;color:#fff;font-weight:900">اعمل أكواد الشحن</button>'+
  '<div id="t1CodesList"></div>';
 document.body.appendChild(cbox);
 function codesLoad(){try{return JSON.parse(localStorage.getItem('salekChargeCodes')||'[]');}catch(e){return[];}}
 function codesSave(a){localStorage.setItem('salekChargeCodes',JSON.stringify(a));}
 function codesRender(){var list=cbox.querySelector('#t1CodesList');list.innerHTML='';
  var codes=codesLoad();
  if(!codes.length){list.innerHTML='<p>لا يوجد أكواد شحن</p>';return;}
  codes.forEach(function(c){var d=document.createElement('div');
   d.style.cssText='border:1px solid #ddd;border-radius:12px;padding:10px;margin:8px 0';
   d.innerHTML='<b dir="ltr">'+c.code+'</b> : '+c.amount+'<br>'+
    (c.used?'مستعمل'+(c.usedBy?' عند '+c.usedBy:'')+(c.usedAt?' فى '+c.usedAt:''):'لسه ما استعملش');
   list.appendChild(d);});}
 cbox.querySelector('#t1MakeCodes').onclick=function(){
  var amount=+cbox.querySelector('#t1CodeAmount').value;
  var count=+cbox.querySelector('#t1CodeCount').value||1;
  if(!(amount>0)){salekChicBox('اكتب مبلغ الكود');return;}
  var codes=codesLoad();
  for(var i=0;i<count;i++){var code='';
   for(var j=0;j<14;j++)code+=Math.floor(Math.random()*10);
   codes.push({code:code,amount:amount,used:false,createdAt:new Date().toISOString()});}
  codesSave(codes);codesRender();salekChicBox('اتعملت أكواد الشحن 14 رقم');};
 codesRender();
 var box=document.createElement('div');box.id='t1RestaurantAds';
 box.style.cssText='margin:14px;background:#fff;color:#111;border-radius:16px;padding:14px';
 box.innerHTML='<h2 style="text-align:center">إعلانات المطعم فى التى 1</h2><div id="t1RestList"></div>';
 document.body.appendChild(box);
 var names={awaiting:'منتظرة الرد',priced:'اترد بالسعر',rejected:'مرفوضة',
  ongoing:'جارية بعد الدفع',published:'منشورة فى الحاوية',ended:'منتهية مؤرشفة بكل بياناتها',cancelled:'ملغية'};
 function render(){
  var list=box.querySelector('#t1RestList');list.innerHTML='';
  var ads=load('salekRestaurantAds');
  if(!ads.length){list.innerHTML='<p>لا يوجد إعلانات مطعم لسه</p>';return;}
  ads.forEach(function(a,i){
   var d=document.createElement('div');
   d.style.cssText='border:1px solid #ddd;border-radius:12px;padding:10px;margin:8px 0';
   d.innerHTML='<b></b><br>'+(names[a.status]||a.status)+'<br>'+
    (a.days||1)+' يوم، '+(a.timesPerDay||1)+' مرة فى اليوم، '+(a.seconds||7)+' ثانية'+
    (a.price!=null?'<br>السعر: '+a.price:'')+
    (a.rejectReason?'<br>سبب الرفض: '+a.rejectReason:'')+'<br>';
   d.querySelector('b').textContent=a.text||'إعلان مطعم';
   function btn(t,fn){var b=document.createElement('button');b.textContent=t;
    b.style.cssText='margin:4px;padding:10px 16px;border-radius:12px;border:0;background:#123a5c;color:#fff;font-weight:900';
    b.onclick=fn;d.appendChild(b);}
   if(a.status==='awaiting'){
    btn('رد بالسعر',function(){var p=prompt('السعر');if(p==null)return;
     ads[i].price=p;ads[i].status='priced';save('salekRestaurantAds',ads);render();});
    btn('رفض',function(){var r=prompt('سبب الرفض');if(r==null)return;
     ads[i].rejectReason=r;ads[i].status='rejected';save('salekRestaurantAds',ads);render();});}
   if(a.status==='ongoing')
    btn('نشر فى حاوية الإعلانات',function(){ads[i].status='published';
     ads[i].publishedAt=new Date().toISOString();save('salekRestaurantAds',ads);render();});
   if(a.status==='published')
    btn('انهاء وأرشفة بكل البيانات',function(){ads[i].status='ended';
     ads[i].endedAt=new Date().toISOString();save('salekRestaurantAds',ads);render();});
   list.appendChild(d);});}
 render();
 window.t1RestaurantAdsRender=render;
})();

// عروض المطاعم فى التى 1: الجديدة والرد على المطعم
(function(){
 var box=document.createElement('div');box.id='t1RestaurantOffers';
 box.style.cssText='margin:14px;background:#fff;color:#111;border-radius:16px;padding:14px';
 box.innerHTML='<h2 style="text-align:center">عروض المطاعم</h2><div id="t1OffersList"></div>';
 document.body.appendChild(box);
 function loadR(){try{return JSON.parse(localStorage.getItem('SALEK_RESTAURANTS_V1')||'[]');}catch(e){return[];}}
 function saveR(a){localStorage.setItem('SALEK_RESTAURANTS_V1',JSON.stringify(a));}
 function render(){
  var list=box.querySelector('#t1OffersList');list.innerHTML='';
  var rests=loadR(),any=false;
  rests.forEach(function(rest,ri){
   (rest.offers||[]).forEach(function(o,oi){
    any=true;
    var d=document.createElement('div');
    d.style.cssText='border:1px solid #ddd;border-radius:12px;padding:10px;margin:8px 0';
    d.innerHTML='<b>'+rest.name+'</b> · '+(o.private?'عرض خاص':'عروض قائمة')+'<br>'+(o.img?'<img src="'+o.img+'" style="width:100%;border-radius:12px">':'')+'<b>'+o.name+'</b>'+(o.specs?'<br>'+o.specs:'')+'<br>من '+o.from+' إلى '+o.to+'<br><b>'+o.state+'</b>'+(o.rejectReason?'<br>سبب الرفض: '+o.rejectReason:'')+'<br>';
    function btn(txt,fn){var b=document.createElement('button');b.textContent=txt;
     b.style.cssText='margin:4px;padding:10px 16px;border-radius:12px;border:0;background:#123a5c;color:#fff;font-weight:900';
     b.onclick=fn;d.appendChild(b);}
    if(o.state==='بيتراجع'){
     btn('وافق وانشر',function(){o.state='منشور';rest.notifs=rest.notifs||[];rest.notifs.push({kind:'publish',title:'تم نشر عرضك 🎉',name:o.name,img:o.img||'',private:o.private?1:0,at:new Date().toLocaleString('ar-EG'),branch:rest.phone,branchName:rest.name,read:0});if(rest.main){var mn=rests.filter(function(r){return r.phone===rest.main})[0];if(mn){mn.notifs=mn.notifs||[];mn.notifs.push({kind:'publish',title:'تم نشر عرضك 🎉',name:o.name,img:o.img||'',private:o.private?1:0,at:new Date().toLocaleString('ar-EG'),branch:rest.phone,branchName:rest.name,read:0});}};saveR(rests);render();});
     btn('رفض',function(){var x=prompt('سبب الرفض');if(x==null)return;o.state='مرفوض';o.rejectReason=x;rest.notifs=rest.notifs||[];rest.notifs.push({kind:'reject',title:'اترفض عرضك',name:o.name,img:o.img||'',private:o.private?1:0,reason:x,at:new Date().toLocaleString('ar-EG'),branch:rest.phone,branchName:rest.name,read:0});if(rest.main){var mn=rests.filter(function(r){return r.phone===rest.main})[0];if(mn){mn.notifs=mn.notifs||[];mn.notifs.push({kind:'reject',title:'اترفض عرضك',reason:o.rejectReason,name:o.name,img:o.img||'',private:o.private?1:0,at:new Date().toLocaleString('ar-EG'),branch:rest.phone,branchName:rest.name,read:0});}};saveR(rests);render();});
    }
    if(o.state==='منشور')btn('وقف',function(){o.state='موقوف';saveR(rests);render();});
    if(o.state==='موقوف')btn('شغل',function(){o.state='منشور';saveR(rests);render();});
    btn('حذف',function(){rest.offers.splice(oi,1);saveR(rests);render();});
    list.appendChild(d);
   });
  });
  if(!any)list.innerHTML='<p>لا يوجد عروض مطاعم لسه</p>';
 }
 render();
})();
