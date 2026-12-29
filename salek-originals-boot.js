// توليد الأصول قبل ملف الأصول
window.SALEK_ORIGINALS=window.SALEK_ORIGINALS||{};
window.SALEK_DRAWINGS=window.SALEK_DRAWINGS||{};
window.SALEK_CALL_COUNT=window.SALEK_CALL_COUNT||{};
window.SALEK_CALLS=window.SALEK_CALLS||[];
if(!window.__salekSetOriginalReal){
 window.__salekSetOriginalReal=1;
 window.setOriginal=function(name,spec){
  if(SALEK_ORIGINALS[name])return SALEK_ORIGINALS[name];
  SALEK_ORIGINALS[name]={name:name,spec:spec||{w:360,h:640}};
  return SALEK_ORIGINALS[name];};}
