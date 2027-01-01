// استدعاء سالك العميق: نسخة كاملة ببياناتها وبصمة مكان صاحبها بس
function salekDeepCopy(x){return x==null?x:JSON.parse(JSON.stringify(x));}
window.SALEK_D_COUNTER=window.SALEK_D_COUNTER||(function(){var n=99;try{n=Math.max(n,parseInt(localStorage.getItem('salek_d_counter')||'0',10)||0);}catch(e){}
 document.querySelectorAll('[data-d]').forEach(function(e){var m=String(e.getAttribute('data-d')).match(/^D(\d+)$/);if(m)n=Math.max(n,parseInt(m[1],10));});return n;})();
window.salekNextD=function(){window.SALEK_D_COUNTER++;try{localStorage.setItem('salek_d_counter',String(window.SALEK_D_COUNTER));}catch(e){}
 return 'D'+window.SALEK_D_COUNTER;};
window.callOriginal=function(name,toPlace,ownerId){
 var orig=SALEK_ORIGINALS[String(name).trim()];if(!orig)return null;
 SALEK_CALL_COUNT[name]=(SALEK_CALL_COUNT[name]||0)+1;
 var copy=salekDeepCopy(orig);
 copy.name=String(name).trim();copy.callNo=SALEK_CALL_COUNT[name];copy.toPlace=toPlace||"";copy.isCopy=1;copy.dNo=salekNextD();
 copy.account={owner:ownerId||null};
 copy.data={fingerprint:{owner:ownerId||null,place:toPlace||"",lat:null,lng:null,address:""}};
 copy.setPlace=function(owner,lat,lng,address){
   if(!owner||owner!==copy.account.owner)return false;
   copy.data.fingerprint.lat=lat;copy.data.fingerprint.lng=lng;
   if(address!=null)copy.data.fingerprint.address=address;return true;};
 copy.getPlace=function(owner){
   if(!owner||owner!==copy.account.owner)return null;
   return salekDeepCopy(copy.data.fingerprint);};
 var drawing=(typeof SALEK_DRAWINGS!=='undefined')?SALEK_DRAWINGS[String(name).trim()]:null;
 if(drawing){var t=document.createElement('template');t.innerHTML=String(drawing).trim();
   var el=t.content.firstElementChild;
   if(el){copy.el=el.cloneNode(true);
     copy.el.querySelectorAll('[id]').forEach(function(n){n.id=n.id+'-copy'+copy.callNo;});
     if(copy.el.id)copy.el.id=copy.el.id+'-copy'+copy.callNo;copy.el.setAttribute('data-d',copy.dNo);copy.el.setAttribute('data-original',copy.name);copy.el.setAttribute('data-fingerprint',copy.name+':'+copy.dNo+':'+(ownerId||''));}}
 SALEK_CALLS.push(copy);return copy;};
window.salekTestOriginals=function(name){
 name=name||'PHONE';var orig=SALEK_ORIGINALS[name];if(!orig)return{ok:false};
 var before=JSON.stringify(orig.spec);
 var a=callOriginal(name,'test','owner-A'),b=callOriginal(name,'test','owner-B');
 a.spec.w=9999;a.data.value=111;a.setPlace('owner-A',30.5,31.5,'أ');
 if(a.el)a.el.setAttribute('data-test','changed');
 var r={name:name,original_w:orig.spec.w,copyA_w:a.spec.w,copyB_w:b.spec.w,
  original_unchanged:JSON.stringify(orig.spec)===before,
  sister_unchanged:b.spec.w!==9999&&b.data.value===undefined&&b.data.fingerprint.lat===null,
  denied_other_owner:a.setPlace('owner-B',0,0)===false&&a.getPlace('owner-B')===null,
  drawing_cloned:!!(a.el&&b.el&&a.el!==b.el),
  sister_drawing_unchanged:!b.el||!b.el.getAttribute('data-test')};
 r.ok=r.original_unchanged&&r.sister_unchanged&&r.denied_other_owner&&r.sister_drawing_unchanged&&r.drawing_cloned;
 return r;};



// بصمة الشاشة: الحاجة تاخدها وتروح بيها
window.salekScreenFingerprint=function(screen){
 if(!screen)return '';
 var host=(screen.closest&&screen.closest('[data-fingerprint]'))||screen;
 return [host.getAttribute&&host.getAttribute('data-original')||'',
         host.getAttribute&&host.getAttribute('data-d')||'',
         host.id||'',
         host.getAttribute&&host.getAttribute('data-owner')||''].join(':');};
// حجز مكان الحاجة على الشاشة قبل استدعائها: بمقاسها وحجمها وبصمتها لمكان صاحبها
window.salekReservePlace=function(container,name,ownerId,toPlace,screen){
 if(!container)return null;
 name=String(name).trim();
 var orig=(window.SALEK_ORIGINALS||{})[name];
 if(!orig||!orig.spec)return null;var spec=orig.spec;
 var slot=document.createElement('div');
 slot.className='salek-reserved-place';
 slot.setAttribute('data-reserved-for',name);
 slot.setAttribute('data-owner',ownerId||'');
 slot.setAttribute('data-place',toPlace||'');
 slot.setAttribute('data-screen-fingerprint',salekScreenFingerprint(screen||container));
 slot.setAttribute('data-fingerprint',name+':'+(ownerId||'')+':'+(toPlace||'')+':'+salekScreenFingerprint(screen||container));
 slot.style.width=spec.w+'px';
 slot.style.maxWidth='100%';
 slot.style.height='auto';slot.style.minHeight=spec.h+'px';slot.style.flex='none';
 slot.style.boxSizing='border-box';
 container.appendChild(slot);
 return slot;};
// الاستدعاء بينزل في المكان المحجوز على طول، عارف رايح فين
window.salekInvokeInto=function(container,name,ownerId,toPlace,screen){
 var slot=salekReservePlace(container,name,ownerId,toPlace,screen);
 if(!slot||typeof callOriginal!=='function')return null;
 var copy=callOriginal(name,toPlace||'',ownerId||'');
 if(copy&&copy.el){
  slot.setAttribute('data-d',copy.dNo);
  var sf=salekScreenFingerprint(screen||container);
  copy.screenFingerprint=sf;
  if(copy.data&&copy.data.fingerprint)copy.data.fingerprint.screen=sf;
  slot.setAttribute('data-screen-fingerprint',sf);
  slot.setAttribute('data-fingerprint',name+':'+copy.dNo+':'+(ownerId||'')+':'+sf);
  copy.el.setAttribute('data-screen-fingerprint',sf);
  copy.fingerprint=name+':'+copy.dNo+':'+(ownerId||'')+':'+sf;
  copy.el.setAttribute('data-fingerprint',copy.fingerprint);
  copy.el.setAttribute('data-d',copy.dNo);
  copy.el.style.position='static';copy.el.style.width='100%';copy.el.style.height='100%';copy.el.style.boxSizing='border-box';
  slot.appendChild(copy.el);
 }
 return copy;};

window.salekTailGo=function(v){if(typeof salekNewTail==='function')salekNewTail(null,null,v);
 var r=document.getElementById('salekRest');if(r)r.style.display='none';
 if(v==='home')salekRestOrders('جديد');else if(v==='orders')salekRestOrders('طلباتى');
 else if(v==='my')salekMyRest();else if(v==='account')salekRestAccountView();};
window.salekNewTail=function(container,ownerId,active){
 if(active)window.__salekTailActive=active;
 var cur=window.__salekTailActive||'home';
 document.querySelectorAll('.salek-new-tail').forEach(function(e){e.remove()});
 var items=[['home','🏠','الرئيسية'],['my','🍽️','مطعمى'],['orders','🧾','طلباتى'],['account','👤','حسابى']];
 var nav=document.createElement('nav');nav.className='salek-new-tail';
 nav.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:1007;background:#fff;display:flex;justify-content:space-around;padding:6px 4px calc(6px + env(safe-area-inset-bottom));box-shadow:0 -2px 12px rgba(0,0,0,.18);box-sizing:border-box';
 nav.innerHTML=items.map(function(it){var on=it[0]===cur;
  return '<button data-tail="'+it[0]+'" onclick="salekTailGo(\''+it[0]+'\')" style="flex:1;background:'+(on?'#dcfce7':'transparent')+';border:0;border-radius:14px;padding:5px 2px;color:'+(on?'#16a34a':'#94a3b8')+';font-weight:900;font-size:14px"><span style="display:block;font-size:22px;line-height:1.1">'+it[1]+'</span>'+it[2]+'</button>';}).join('');
 document.body.appendChild(nav);
 var pad='calc(84px + env(safe-area-inset-bottom))';
 if(container&&container.style)container.style.paddingBottom=pad;
 document.body.style.paddingBottom=pad;
 return nav;};
