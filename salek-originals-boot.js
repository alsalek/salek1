// توليد الأصول قبل ملف الأصول
window.SALEK_ORIGINALS=window.SALEK_ORIGINALS||{};
window.SALEK_DRAWINGS=window.SALEK_DRAWINGS||{};
window.SALEK_CALL_COUNT=window.SALEK_CALL_COUNT||{};
window.SALEK_CALLS=window.SALEK_CALLS||[];
window.SALEK_OFFICER_STAMPS=window.SALEK_OFFICER_STAMPS||{};
window.SALEK_OFFICER_REGISTRY=window.SALEK_OFFICER_REGISTRY||[];
window.salekOfficerStamp=function(name){
 if(!SALEK_OFFICER_STAMPS[name]){
  SALEK_OFFICER_STAMPS[name]={officer:'ظابط الأصول',soldier:'عسكرى الأصول والرسومات',at:'2026-12-29',sealed:true};
  SALEK_OFFICER_REGISTRY.push(name);
 }
 return SALEK_OFFICER_STAMPS[name];};
if(!window.__salekSetOriginalReal){
 window.__salekSetOriginalReal=1;
 window.setOriginal=function(name,spec){
  if(SALEK_ORIGINALS[name])return SALEK_ORIGINALS[name];
  SALEK_ORIGINALS[name]={name:name,spec:spec||{w:360,h:640}};
  salekOfficerStamp(name);
  return SALEK_ORIGINALS[name];};}
