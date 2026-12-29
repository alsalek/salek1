// خريطة سالك: أصل واحد، وكل استدعاء نسخة ببياناتها وبصمة مكان صاحبها بس
window.salekInvokeMap=function(ownerId,container,lat,lng,address){
 var copy=callOriginal('MAP','map',ownerId);
 if(!copy||!copy.el)return null;
 copy.setPlace(ownerId,lat==null?30.0444:lat,lng==null?31.2357:lng,address||'');
 var el=copy.el,tiles=el.querySelector('.salek-map-tiles'),addr=el.querySelector('.salek-map-address');
 if(addr)addr.value=copy.data.fingerprint.address;
 var x=0,y=0,drag=null;
 el.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY};});
 el.addEventListener('pointermove',function(e){if(!drag)return;
   x+=e.clientX-drag.x;y+=e.clientY-drag.y;drag={x:e.clientX,y:e.clientY};
   tiles.style.transform='translate('+x+'px,'+y+'px)'; // الخريطة بتتحرك والدبوس ثابت
   var f=copy.data.fingerprint;
   copy.setPlace(ownerId,f.lat-y/100000,f.lng-x/100000,addr?addr.value:f.address);});
 el.addEventListener('pointerup',function(){drag=null;});
 var gps=el.querySelector('.salek-map-gps');
 if(gps)gps.onclick=function(){if(navigator.geolocation)navigator.geolocation.getCurrentPosition(function(p){
   copy.setPlace(ownerId,p.coords.latitude,p.coords.longitude,addr?addr.value:'');});};
 if(container)container.appendChild(el);
 return copy;
};
window.salekTestMap=function(){
 var a=salekInvokeMap('owner-A',null,30.0,31.0,'مكان أ');
 var b=salekInvokeMap('owner-B',null,29.0,32.0,'مكان ب');
 a.setPlace('owner-A',30.5,31.5,'مكان أ اتحرك');
 var denied=a.setPlace('owner-B',0,0,'سرقة')===false && a.getPlace('owner-B')===null;
 var r={a:a.getPlace('owner-A'),b:b.getPlace('owner-B'),denied_other_owner:denied,
   sister_unchanged:b.data.fingerprint.lat===29.0&&b.data.fingerprint.address==='مكان ب',
   drawing_cloned:!!(a.el&&b.el&&a.el!==b.el)};
 r.ok=r.sister_unchanged&&denied&&r.drawing_cloned&&a.data.fingerprint.lat===30.5;
 return r;
};
