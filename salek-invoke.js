// استدعاء سالك العميق: نسخة كاملة ببياناتها وبصمة مكان صاحبها بس
function salekDeepCopy(x){return x==null?x:JSON.parse(JSON.stringify(x));}
window.callOriginal=function(name,toPlace,ownerId){
 var orig=SALEK_ORIGINALS[String(name).trim()];if(!orig)return null;
 SALEK_CALL_COUNT[name]=(SALEK_CALL_COUNT[name]||0)+1;
 var copy=salekDeepCopy(orig);
 copy.callNo=SALEK_CALL_COUNT[name];copy.toPlace=toPlace||"";copy.isCopy=1;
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
     if(copy.el.id)copy.el.id=copy.el.id+'-copy'+copy.callNo;}}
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
