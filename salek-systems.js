// أنظمة سالك المهمة
window.SALEK_PHONE_OWNER=JSON.parse(localStorage.getItem('salek_phone_owner')||'{}');
window.salekPhoneOwner=function(phone,type){
 phone=String(phone).replace(/\s/g,'');
 var owner=SALEK_PHONE_OWNER[phone];
 if(owner&&owner!==type)return{ok:false,msg:'الرقم ده مربوط بحساب آخر',owner:owner};
 SALEK_PHONE_OWNER[phone]=type;
 localStorage.setItem('salek_phone_owner',JSON.stringify(SALEK_PHONE_OWNER));
 return{ok:true,owner:type};};
window.SALEK_WALLET_SERIES={series:16,next:1};
window.salekNextWallet=function(){
 var s=String(SALEK_WALLET_SERIES.series).padStart(3,'0');
 var n=String(SALEK_WALLET_SERIES.next).padStart(8,'0');
 SALEK_WALLET_SERIES.next++;
 if(SALEK_WALLET_SERIES.next>99999999){SALEK_WALLET_SERIES.series++;SALEK_WALLET_SERIES.next=1;}
 return s+n;};
window.SALEK_ORDER_STATES=['جديد','جارى التجهيز','فى الطريق','تم التسليم','ملغى','مرفوض','مرتجع'];
window.salekBells=function(general,priv){
 return '<span data-bell-general>🔔<b style="color:green">'+(general||0)+'</b></span>'
       +'<span data-bell-private>🔔<b style="color:red">'+(priv||0)+'</b></span>';};
window.SALEK_LINKS={A103:['A104'],A104:['A103']};
window.salekLink=function(from,to){
 if(from==='A103'&&to==='A105')return false;
 return (SALEK_LINKS[from]||[]).indexOf(to)>=0;};
window.SALEK_LANGS=['ar','en','fr','de','es','it','pt','ru','tr','fa','ur','hi','bn','id','ms','zh','ja','ko','nl','pl','sv','uk','el','he','th'];
window.SALEK_DICTS=window.SALEK_DICTS||{};
SALEK_LANGS.forEach(function(l){SALEK_DICTS[l]=SALEK_DICTS[l]||{};});
window.salekCollectWords=function(){
 var found={};
 document.querySelectorAll('button,a,label,h1,h2,h3,span,div,p').forEach(function(el){
  if(el.children.length)return;var t=(el.innerText||'').trim();
  if(t&&t.length<60)found[t]=1;});
 var added=[];
 Object.keys(found).forEach(function(w){
  if(SALEK_DICTS.ar[w]!==undefined)return;
  SALEK_LANGS.forEach(function(l){
   if(SALEK_DICTS[l][w]===undefined)SALEK_DICTS[l][w]=(l==='ar'?w:'__NEED_TRANSLATE__'+w);});
  added.push(w);});
 return{collected:added,count:added.length};};
window.salekRegistrationSheet=function(data){
 var sheet={};Object.keys(data||{}).forEach(function(k){sheet[k]=data[k];});return sheet;};
window.salekCheckRegistration=function(data,sheet,places){
 var fails=[];
 Object.keys(data||{}).forEach(function(k){var v=data[k];
  if(v===null||v===undefined||v==='')fails.push('خانة فاضية: '+k);
  if(sheet&&JSON.stringify(sheet[k])!==JSON.stringify(v))fails.push('مش فى الشيت: '+k);
  if(places&&places[k]!==undefined&&String(places[k])!==String(v))fails.push('مش فى مكانه: '+k);});
 return{ok:!fails.length,fails:fails};};
window.salekCollectRegistration=function(root){
 root=root||document;var data={};
 root.querySelectorAll('input,select,textarea').forEach(function(el){
  var k=el.getAttribute('data-code')||el.id||el.name;if(!k)return;
  if(el.type==='file')data[k]=el.files&&el.files[0]?el.files[0].name:'';
  else if(el.type==='checkbox'||el.type==='radio'){if(el.checked)data[k]=el.value;}
  else data[k]=el.value;});
 return data;};
