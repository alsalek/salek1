var SALEK_ACCOUNT = (typeof SALEK_ACCOUNT !== 'undefined' ? SALEK_ACCOUNT : (window.SALEK_ACCOUNT || { country: null }));
window.SALEK_ORIGINALS=window.SALEK_ORIGINALS||{};
window.SALEK_DRAWINGS=window.SALEK_DRAWINGS||{};
window.SALEK_CALL_COUNT=window.SALEK_CALL_COUNT||{};
window.SALEK_CALLS=window.SALEK_CALLS||[];
window.SALEK_OFFICER_STAMPS=window.SALEK_OFFICER_STAMPS||{};
window.SALEK_OFFICER_REGISTRY=window.SALEK_OFFICER_REGISTRY||[];
window.salekOfficerStamp=window.salekOfficerStamp||function(name){
 if(!SALEK_OFFICER_STAMPS[name]){
  SALEK_OFFICER_STAMPS[name]={officer:'ظابط الأصول',soldier:'عسكرى الأصول والرسومات',at:'2026-12-29',sealed:true};
  SALEK_OFFICER_REGISTRY.push(name);}
 return SALEK_OFFICER_STAMPS[name];};
if(!window.__salekSetOriginalReal){
 window.__salekSetOriginalReal=1;
 window.setOriginal=function(name,spec){
  if(SALEK_ORIGINALS[name])return SALEK_ORIGINALS[name];
  SALEK_ORIGINALS[name]={name:name,spec:spec||{w:360,h:640}};
  salekOfficerStamp(name);
  return SALEK_ORIGINALS[name];};}
// salek-originals.js
// الاصلي بس - مفيش called هنا

setOriginal("A1", { w: 360, h: 640 });

setOriginal("MY_ACCOUNT", { w: 360, h: 640 });
setOriginal("SETTINGS", { w: 360, h: 640 });
setOriginal("MY_ADDRESSES", { w: 360, h: 640 });
setOriginal("MY_TEAM", { w: 360, h: 640 });
setOriginal("WALLET_SCREEN", { w: 360, h: 640 });
setOriginal("CART_SCREEN", { w: 360, h: 640 });
setOriginal("ORDERS_SCREEN", { w: 360, h: 640 });
setOriginal("FORGOT_PASSWORD", { w: 360, h: 640 });
setOriginal("TERMS_SCREEN", { w: 360, h: 640 });
setOriginal("DASHBOARD", { w: 1200, h: 800 });
setOriginal("R01_CLIENT", { w: 360, h: 640 });
setOriginal("R02_ADVERTISE_NEED", { w: 360, h: 640 });
setOriginal("R03_DRIVER", { w: 360, h: 640 });
setOriginal("R04_BIKE", { w: 360, h: 640 });
setOriginal("R05_RESTAURANT", { w: 360, h: 640 });
setOriginal("R06_CAFE", { w: 360, h: 640 });
setOriginal("R07_SHOP", { w: 360, h: 640 });
setOriginal("R08_CRAFTSMAN", { w: 360, h: 640 });
setOriginal("R09_WINCH_FIXED", { w: 360, h: 640 });
setOriginal("R10_WINCH_MOBILE", { w: 360, h: 640 });
setOriginal("R11_TUKTUK", { w: 360, h: 640 });
setOriginal("R12_TRICYCLE", { w: 360, h: 640 });
setOriginal("R13_LIGHT_TRANSPORT", { w: 360, h: 640 });
setOriginal("R14_BOX_TRUCK", { w: 360, h: 640 });
setOriginal("R15_SOIL_LOADER", { w: 360, h: 640 });
setOriginal("R16_PLUMBER", { w: 360, h: 640 });
setOriginal("R17_ELECTRICIAN", { w: 360, h: 640 });
setOriginal("R18_CARPENTER", { w: 360, h: 640 });
setOriginal("R19_AC_TECH", { w: 360, h: 640 });
setOriginal("R20_SHOE_STORE", { w: 360, h: 640 });
setOriginal("R21_LEGUMES", { w: 360, h: 640 });
setOriginal("R22_PHARMACY", { w: 360, h: 640 });
setOriginal("R23_DELEGATE", { w: 360, h: 640 });
setOriginal("R24_INFLUENCER", { w: 360, h: 640 });
setOriginal("R25_GUEST", { w: 360, h: 640 });
setOriginal("R26_WORK_TEAM", { w: 360, h: 640 });
setOriginal("R27_INVITE_TEAM", { w: 360, h: 640 });
setOriginal("R28_ADMIN", { w: 360, h: 640 });
setOriginal("PHONE", { w: 300, h: 50, counter: 1 });
setOriginal("PASSWORD", { w: 300, h: 50 });
setOriginal("SECURITY_NUM", { w: 300, h: 50 });
setOriginal("CODE_CELL", { w: 50, h: 50, counter: 1 });
setOriginal("OTP_CODE", { w: 300, h: 50, counter: 1 });
setOriginal("BUTTON", { w: 120, h: 40 });
setOriginal("FIELD", { w: 300, h: 50 });
setOriginal("LABEL", { w: 200, h: 30 });
setOriginal("MAP", { w: 360, h: 300, gps: 1 });
setOriginal("COUNTER", { w: 50, h: 20, counter: 1 });
setOriginal("GPS", { w: 40, h: 40, gps: 1 });
setOriginal("FLAG", { w: 40, h: 30 });
setOriginal("COUNTRY_CODE", { w: 100, h: 54 });
setOriginal("LANG_BTN", { w: 120, h: 40 });
setOriginal("TERMS_CHECK", { w: 30, h: 30 });
setOriginal("FORGOT_LINK", { w: 150, h: 30 });
setOriginal("CREATE_ACCOUNT", { w: 150, h: 30 });
setOriginal("LOGO", { w: 120, h: 120 });
setOriginal("PROFILE_IMG", { w: 100, h: 100 });
setOriginal("PHOTO_UPLOAD", { w: 300, h: 100 });
setOriginal("ID_PHOTO", { w: 300, h: 100 });
setOriginal("LICENSE_FIELD", { w: 300, h: 50 });
setOriginal("NAME_FIELD", { w: 300, h: 50 });
setOriginal("ADDRESS_FIELD", { w: 300, h: 50 });
setOriginal("HOME_BTN", { w: 80, h: 40 });
setOriginal("WORK_BTN", { w: 80, h: 40 });
setOriginal("OTHER_BTN", { w: 80, h: 40 });
setOriginal("WALLET_NUM", { w: 200, h: 40 });
setOriginal("BALANCE", { w: 200, h: 40 });
setOriginal("TEAM_EARNINGS", { w: 200, h: 40 });
setOriginal("REFERRAL_LINK", { w: 300, h: 40 });
setOriginal("SHARE_BTN", { w: 120, h: 40 });
setOriginal("FAV_HEART", { w: 40, h: 40 });
setOriginal("CART_BTN", { w: 80, h: 40 });
setOriginal("BACK_BTN", { w: 40, h: 40 });
setOriginal("SEARCH_FIELD", { w: 300, h: 50 });
setOriginal("REST_OFFERS", { w: 360, h: 640 });
setOriginal("REST_PRIVATE_OFFERS", { w: 360, h: 640 });
setOriginal("REST_SCHEDULE", { w: 360, h: 640 });
setOriginal("REST_BRANCHES", { w: 360, h: 640 });
setOriginal("REST_SETTINGS", { w: 360, h: 640 });
setOriginal("REST_SHARE", { w: 360, h: 640 });
setOriginal("REST_ADS_SLOT", { w: 360, h: 640 });
setOriginal("REST_ACCOUNT_ADS", { w: 360, h: 640 });
setOriginal("REST_MAKE_AD", { w: 360, h: 640 });
setOriginal("REST_LIST", { w: 360, h: 640 });
setOriginal("REST_ITEM_CARD", { w: 360, h: 640 });
setOriginal("A104_RESTAURANT_PAGE", { w: 360, h: 640 });
setOriginal("BRANCH_FORM", { w: 360, h: 640 });
setOriginal("REST_ITEMS", { w: 360, h: 640 });
setOriginal("REST_DATA", { w: 360, h: 640 });
setOriginal("REST_HEAD", { w: 360, h: 70 });

setOriginal("OFFER_CARD", { w: 300, h: 120 });
setOriginal("PRODUCT_CARD", { w: 300, h: 120 });
setOriginal("ORDER_CARD", { w: 300, h: 120 });
setOriginal("PIN", { w: 30, h: 40, gps: 1 });
setOriginal("LIVE_TRACK", { w: 360, h: 300, gps: 1, liveTrack: 1 });
setOriginal("PICK_PLACE", { w: 300, h: 50 });
setOriginal("DROP_PLACE", { w: 300, h: 50 });
// رسومات الاصول - منقوله طبق الاصل من النسخ
window.SALEK_DRAWINGS=window.SALEK_DRAWINGS||{};
SALEK_DRAWINGS.TERMSHEET="<div id=\"termsSheet\"><div id=\"termsText\" style=\"padding-bottom:90px\"></div><div style=\"position:fixed !important;left:0 !important;right:0 !important;bottom:0 !important;z-index:10000 !important;background:#fff !important;border-top:1px solid #ddd !important;padding:14px 16px !important;box-sizing:border-box !important;display:flex !important;align-items:center !important;justify-content:space-between !important\"><div style=\"display:flex;gap:8px;align-items:center;flex-wrap:wrap;flex:1;min-width:0;white-space:normal;overflow-wrap:break-word\"><input type=\"checkbox\" id=\"A1_4_Check\" onchange=\"salekAgreeToggle(this);if(this.checked)this.closest('[id^=termsSheet]').classList.remove('open')\" style=\"width:20px;height:20px\"><span data-i18n=\"agree\">موافق على</span><span data-i18n=\"terms\">الشروط والأحكام</span></div><button data-num=\"A1-4-C1\" data-i18n=\"close\" onclick=\"document.getElementById('termsSheet').classList.remove('open')\" style=\"background:red !important;color:#fff !important;border:0 !important;padding:10px 18px !important;border-radius:10px !important;font-size:15px !important;font-weight:700 !important;cursor:pointer !important;flex-shrink:0 !important\">إغلاق</button></div></div>";
SALEK_DRAWINGS.GUEST="<button id=\"A1-12\" onclick=\"guestLogin()\" style=\"display:block;background:none;border:0;color:#ff3b30;text-decoration:none !important;border-bottom:0 !important;box-shadow:none !important;font-size:20px;cursor:pointer;padding:0;margin:12px 0 30px 0;width:100%;text-align:center\">دخول كضيف</button><div id=\"guestBox\" style=\"display:none;position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:9999\"><div style=\"position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:85%;max-width:320px;background:#0f2233;border:2px solid #22c55e;border-radius:16px;padding:20px;box-sizing:border-box;text-align:center;color:#fff;box-shadow:0 10px 30px rgba(0,0,0,.5)\"><div id=\"guestTitle\" style=\"font-size:22px;font-weight:800;margin-bottom:12px\"></div><div id=\"guestMsg\" style=\"font-size:16px;line-height:1.8;margin-bottom:16px\"></div><button class=\"greenBtn\" onclick=\"enterGuestGo()\" style=\"width:100%;padding:12px;font-size:18px;font-weight:800;border-radius:10px;background:#22c55e;color:#000;border:0;cursor:pointer\">دخول</button></div></div>";
SALEK_DRAWINGS.ENTER="<button id=\"A1-11\" onclick=\"loginBtnClick()\" data-i18n=\"enter\" style=\"display:block;width:200px;padding:6px 0;font-size:16px;border-radius:10px;margin:12px auto;background:#22c55e;color:#000;border:none;cursor:pointer\">دخول</button>";
SALEK_DRAWINGS.TERMSCHK="<div id=\"A1-5\" style=\"display:flex;gap:8px;align-items:center;flex-wrap:wrap;width:100%;margin-top:20px;max-width:100%;box-sizing:border-box;color:#fff;padding-right:2mm;box-sizing:border-box\">\n<input type=\"checkbox\" id=\"A1_5_Check\" onclick=\"salekAgreeToggle(this)\" style=\"width:20px;height:20px\">\n<span data-i18n=\"agree\">موافق على</span>\n<button data-i18n=\"terms\" type=\"button\" onclick=\"openTermsModal(this)\" style=\"user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;background:none;border:0;color:#22c55e !important;text-decoration:none;font-size:15px;font-weight:700;cursor:pointer;padding:0\">الشروط والأحكام</button>\n</div>";
SALEK_DRAWINGS.NEWACC="<button id=\"A1-10\" onclick=\"openList('B3')\" data-i18n=\"newAccount\" style=\"background:none;border:0;color:#22c55e;text-decoration:underline;font-size:15px;font-weight:700;cursor:pointer;padding:0;padding-right:3mm;margin-top:12px;width:100%;text-align:right;display:block;box-sizing:border-box\">إنشاء حساب جديد</button>";
SALEK_DRAWINGS.FORGOT="<button id=\"A1-9\" onclick=\"forgotPass()\" data-i18n=\"forgot\" style=\"background:none;border:0;color:#22c55e;text-decoration:underline;font-size:15px;font-weight:700;:pointer;padding:0;transform:translateX(3mm)\">نسيت الباسورد</button>";
SALEK_DRAWINGS.PASS="<div style=\"display:flex;justify-content:space-between;align-items:center;margin:10px 0 6px;\">\n<button id=\"showPass\" type=\"button\" onmousedown=\"event.preventDefault()\" onclick=\"toggleShowPass(this)\" data-i18n=\"show\" style=\"margin-right:2mm\">إظهار</button>\n<label data-i18n=\"password\" style=\"color:#22c55e;text-align:left;margin-left:2mm\">كلمة السر</label>\n</div>\n<div  id=\"A1-7\" style=\"display:flex;gap:8px;align-items:center;justify-content:center\">\n  <div dir=\"ltr\" style=\"display:flex;gap:8px\">\n    <input class=\"a1-pass-box\" style=\"height:52px;box-sizing:border-box;text-align:center;font-size:20px;background:#fff;color:#000;padding:0;box-sizing:border-box\" type=\"password\" inputmode=\"numeric\" maxlength=\"1\" oninput=\"passNext(this)\" onkeydown=\"passBack(this,event)\">\n    <input class=\"a1-pass-box\" style=\"height:52px;box-sizing:border-box;text-align:center;font-size:20px;background:#fff;color:#000;padding:0;box-sizing:border-box\" type=\"password\" inputmode=\"numeric\" maxlength=\"1\" oninput=\"passNext(this)\" onkeydown=\"passBack(this,event)\">\n    <input class=\"a1-pass-box\" style=\"height:52px;box-sizing:border-box;text-align:center;font-size:20px;background:#fff;color:#000;padding:0;box-sizing:border-box\" type=\"password\" inputmode=\"numeric\" maxlength=\"1\" oninput=\"passNext(this)\" onkeydown=\"passBack(this,event)\">\n    <input class=\"a1-pass-box\" style=\"height:52px;box-sizing:border-box;text-align:center;font-size:20px;background:#fff;color:#000;padding:0;box-sizing:border-box\" type=\"password\" inputmode=\"numeric\" maxlength=\"1\" oninput=\"passNext(this)\" onkeydown=\"passBack(this,event)\">\n    <input class=\"a1-pass-box\" style=\"height:52px;box-sizing:border-box;text-align:center;font-size:20px;background:#fff;color:#000;padding:0;box-sizing:border-box\" type=\"password\" inputmode=\"numeric\" maxlength=\"1\" oninput=\"passNext(this)\" onkeydown=\"passBack(this,event)\">\n    <input class=\"a1-pass-box\" style=\"height:52px;box-sizing:border-box;text-align:center;font-size:20px;background:#fff;color:#000;padding:0;box-sizing:border-box\" type=\"password\" inputmode=\"numeric\" maxlength=\"1\" oninput=\"passNext(this)\" onkeydown=\"passBack(this,event)\">\n\n  </div>\n\n</div>";
SALEK_DRAWINGS.SECURITY_NUM="<div style=\"display:flex;justify-content:space-between;align-items:center;margin:10px 0 6px\">\n<button type=\"button\" data-num=\"A1-B3-01-A2-5-C1\" data-original=\"SECURITY_SHOW\" onclick=\"toggleShowAman(this)\" style=\"background:none;border:0;color:#22c55e;font-size:15px;font-weight:700;cursor:pointer;padding:0;margin-right:2mm\">إظهار</button>\n<label data-i18n=\"auto\" style=\"color:#22c55e;text-align:left;margin-left:2mm\">رقم الأمان</label>\n</div>\n<div id=\"A1-B3-01-A2-5\" data-num=\"A1-B3-01-A2-5\" style=\"display:flex;gap:8px;align-items:center;justify-content:center\">\n<div dir=\"ltr\" style=\"display:flex;gap:8px;width:100%\">\n<input class=\"a1-aman-box\" style=\"flex:1 1 0;min-width:0;height:52px;border:1px solid #ccc;border-radius:10px;text-align:center;font-size:20px;background:#fff;color:#000;padding:0;box-sizing:border-box\" type=\"password\" inputmode=\"numeric\" maxlength=\"1\" oninput=\"amanNext(this)\" onkeydown=\"amanBack(this,event)\">\n<input class=\"a1-aman-box\" style=\"flex:1 1 0;min-width:0;height:52px;border:1px solid #ccc;border-radius:10px;text-align:center;font-size:20px;background:#fff;color:#000;padding:0;box-sizing:border-box\" type=\"password\" inputmode=\"numeric\" maxlength=\"1\" oninput=\"amanNext(this)\" onkeydown=\"amanBack(this,event)\">\n<input class=\"a1-aman-box\" style=\"flex:1 1 0;min-width:0;height:52px;border:1px solid #ccc;border-radius:10px;text-align:center;font-size:20px;background:#fff;color:#000;padding:0;box-sizing:border-box\" type=\"password\" inputmode=\"numeric\" maxlength=\"1\" oninput=\"amanNext(this)\" onkeydown=\"amanBack(this,event)\">\n<input class=\"a1-aman-box\" style=\"flex:1 1 0;min-width:0;height:52px;border:1px solid #ccc;border-radius:10px;text-align:center;font-size:20px;background:#fff;color:#000;padding:0;box-sizing:border-box\" type=\"password\" inputmode=\"numeric\" maxlength=\"1\" oninput=\"amanNext(this)\" onkeydown=\"amanBack(this,event)\">\n</div>\n</div>";
SALEK_DRAWINGS.PHONE="<div id=\"A1-6\" style=\"width:100%;margin:0;box-sizing:border-box\">\n<div style=\"display:flex;align-items:center;width:100%;margin-bottom:1mm;direction:rtl;gap:8px\">\n<div id=\"A1-2\" style=\"width:100px;flex:0 0 100px;box-sizing:border-box;text-align:center;font-size:14px;font-weight:600;height:20px;line-height:20px;white-space:nowrap\">مصر</div>\n<label data-i18n=\"phone\" style=\"flex:1;text-align:left;margin-left:2mm;color:#22c55e;font-weight:700\">رقم الهاتف</label>\n</div> \n  <div class=\"phone-row\" style=\"display:flex;gap:8px;width:100%;margin:0;box-sizing:border-box;align-items:center;direction:rtl;justify-content:flex-start\">\n    <button id=\"A1-B2\" onclick=\"_pickTarget='main';window._pickPlace=this.closest('[data-fingerprint]');openList('B2')\" style=\"background:#22c55e;border:0;padding:10px 12px;border-radius:10px;font-weight:800;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;flex:0 0 auto;min-width:90px;max-width:100px;box-sizing:border-box;margin-right:0;width:100px;height:54px\">\n      <span id=\"codeFlag\"></span>\n      <span id=\"codeTxt\"></span>\n      <span id=\"codeName\" style=\"display:none\"></span>\n      <span></span>\n    </button>\n<input id=\"phoneInput\" type=\"tel\" inputmode=\"numeric\" dir=\"ltr\" style=\"flex:1 1 auto;min-width:0;width:100%;box-sizing:border-box;height:54px;font-size:24px;border-radius:12px;border:0;appearance:none;-webkit-appearance:none;background:#fff;outline:none\">   \n\n</div><!-- A1-7 - Password - 6 خانات -->\n<div id=\"phoneCounter\" class=\"a1-counter\" dir=\"ltr\" style=\"flex:0 0 100%;text-align:left;margin:2mm 0 0 2mm\">0 / 10</div>";
SALEK_DRAWINGS.SHEET="</div><div id=\"sheet\" style=\"position:fixed !important;top:10px !important;left:16.66% !important;width:66.66% !important;background:#fff;color:#000;z-index:9999 !important;border-radius:18px;overflow:hidden;box-shadow:0 14px 32px rgba(0,0,0,.35);box-sizing:border-box\">\n<button\ndata-num=\"A1-B1,B2,B3-C1\" data-i18n=\"close\" onclick=\"closeList()\" style=\"background:#22c55e;color:#0;border:10;padding:12px 10px;border-radius:5px;width:100%;display:block\">إغلاق</button>\n  <div id=\"sheetTitle\"></div>\n  <input id=\"sheetSearch\" oninput=\"renderList()\" style=\"width:100%;box-sizing:border-box;padding:12px\">\n <div id=\"sheetList\" style=\"max-height:340px !important; overflow-y:auto !important; overscroll-behavior:contain !important; touch-action:pan-y !important;\"></div>\n \n</div>";
SALEK_DRAWINGS.TOP="<div id=\"A1-1\" style=\"display:flex;align-items:center;gap:6px;box-sizing:border-box\"><span id=\"topFlag\"></span> <span id=\"topName\" style=\"font-size:17px;font-weight:700;color:#fff;white-space:nowrap;flex:none\"></span></div>";
SALEK_DRAWINGS.LANG="<button id=\"langBtn\" onclick=\"openList('B1')\" style=\"background:#22c55e;border:0;padding:6px 18px;border-radius:50px;font-weight:800;color:#fff;z-index:99\">عربى</button>";
SALEK_DRAWINGS.LOGO="<img id=\"A1-0\" src=\"logo.jpg\" onerror=\"var i=this;setTimeout(function(){i.src='logo.jpg?'+Date.now();},500);\" style=\"width:200px;display:block;margin:0 auto;height:130px;object-fit:contain\">";
SALEK_DRAWINGS.A2NAME="<div class=\"A2_4_wrap\">\n<div class=\"A2_4_label\" data-i18n=\"name\">الاسم</div>\n<input class=\"A2_4\" id=\"A2_4\" data-num=\"A1-B3-01-A2-4\" type=\"text\">\n</div>";
SALEK_DRAWINGS.A2PHOTO="<div class=\"A2_3\" data-num=\"A1-B3-01-A2-3\" onclick=\"document.getElementById('A2_3_file').click()\">📷</div>\n<div class=\"A2_3_text\" data-i18n=\"auto\">مكان الصورة اختياري، دوس على الدايرة</div>\n<input type=\"file\" id=\"A2_3_file\" accept=\"image/*\" style=\"display:none\" onchange=\"A2_3_show(this)\">";
SALEK_DRAWINGS.A2HEAD="<div class=\"A2_header\">\n<div class=\"A2_1\" data-num=\"A1-B3-01-A2-1\" data-i18n=\"auto\">تسجيل عميل</div>\n<button class=\"A2_2\" data-num=\"A1-B3-01-A2-2\" onclick=\"salekBackA2()\">&gt;</button>\n</div>";

function salekBackA2(){
var rows=[];try{rows=JSON.parse(localStorage.getItem('salek_t1_rows')||'[]');}catch(e){}
var ok=rows.some(function(x){return x.from==='A2'&&x.to==='A1'&&x.fein==='back'&&x.state==='linked';});
if(typeof salekT1Go==='function'){salekT1Go('A2','back','A1');return;}
var d=document.createElement('div');
d.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;z-index:9999';
d.innerHTML='<div style="background:#fff;border-radius:16px;padding:24px 20px;width:82%;max-width:340px;text-align:center;font-size:18px;font-weight:700;color:#c00">لسه مش مربوطة في T1<br><button onclick="this.parentNode.parentNode.remove()" style="margin-top:18px;width:100%;padding:12px;border:0;border-radius:10px;background:#0b5cff;color:#fff;font-size:16px;font-weight:800">حسنًا</button></div>';
document.body.appendChild(d);
}
function salekEl(placeId, id){ var p=document.getElementById(placeId); if(!p) return document.getElementById(id); var el=p.querySelector('#'+CSS.escape(id)) || p.querySelector('[data-orig-id="'+id+'"]'); return el || document.getElementById(id); }
function drawOriginal(name,placeId){var p=document.getElementById(placeId);if(!p||typeof SALEK_DRAWINGS==='undefined'||!SALEK_DRAWINGS[name])return false;p.innerHTML=SALEK_DRAWINGS[name];var safe=String(placeId).replace(/[^A-Za-z0-9_-]/g,'_');var nodes=p.querySelectorAll('[id]');nodes.forEach(function(el){var orig=el.getAttribute('id');el.setAttribute('data-orig-id',orig);var exists=document.querySelectorAll('[data-orig-id="'+orig+'"]');if(exists.length>1){el.setAttribute('id',orig+'--'+safe);} });if(p.firstElementChild){p.firstElementChild.setAttribute('data-place',placeId);p.firstElementChild.setAttribute('data-num',p.getAttribute('data-num')||'');p.firstElementChild.setAttribute('data-fingerprint',p.getAttribute('data-fingerprint')||('A1:'+(p.getAttribute('data-num')||'')+':'+placeId));p.firstElementChild.setAttribute('data-original',name);if(/^D\d+$/.test(placeId))p.firstElementChild.setAttribute('data-d',placeId);}if(typeof salekBindCopy==='function')salekBindCopy(p);return true;}



function salekAgreeToggle(chk){
 var place=chk.closest('[data-fingerprint]');
 var acc=place?salekCopyAccount(place.parentNode&&place.parentNode.getAttribute&&place.parentNode.getAttribute('data-fingerprint')?place.parentNode:place):null;
 if(acc)acc.agree=chk.checked;
 document.querySelectorAll('#A1_5_Check,#A1_4_Check').forEach(function(c){
  var cp=c.closest('[data-fingerprint]');
  if(cp&&place&&cp.getAttribute('data-fingerprint').split(':')[0]===place.getAttribute('data-fingerprint').split(':')[0])c.checked=chk.checked;
 });
 if(chk.checked&&String(chk.id).indexOf('A1_4_Check')===0){var _sh=chk.closest('[id^=termsSheet]');if(_sh)_sh.classList.remove('open');} // تعلم من جوه تقفل لوحدها
 if(typeof A1_5_toggleAgree==='function')A1_5_toggleAgree();
}

// حساب خاص لكل نسخة مستدعاة: بياناتها لمكانها بس
window.SALEK_COPY_ACCOUNTS=window.SALEK_COPY_ACCOUNTS||{};
function salekCopyAccount(place){
 if(!place)return null;
 var fp=place.getAttribute('data-fingerprint')||('A1:'+(place.getAttribute('data-num')||'')+':'+place.id);
 if(!SALEK_COPY_ACCOUNTS[fp])SALEK_COPY_ACCOUNTS[fp]={fingerprint:fp,place:place.id,num:place.getAttribute('data-num')||'',d:place.getAttribute('data-d')||'',original:place.getAttribute('data-original')||'',data:{}};
 return SALEK_COPY_ACCOUNTS[fp];
}
function salekBindCopy(place){
 var acc=salekCopyAccount(place);if(!acc||place._copyBound)return;place._copyBound=1;
 place.querySelectorAll('*').forEach(function(el){el.setAttribute('data-copy',acc.fingerprint);});
 function save(){
  acc.data={};
  place.querySelectorAll('input,textarea,select').forEach(function(el,i){
   var k=el.getAttribute('data-orig-id')||el.id||(el.className+'#'+i);
   acc.data[k]=el.type==='checkbox'?el.checked:el.value;
  });
  acc.text={};
  place.querySelectorAll('[id]').forEach(function(el){if(el.children.length===0&&el.textContent.trim())acc.text[el.getAttribute('data-orig-id')||el.id]=el.textContent.trim();});
 }
 place.addEventListener('input',save);place.addEventListener('change',save);place.addEventListener('click',function(){setTimeout(save,50);});
 save();
}

// تشغيل أصل الهاتف والباسورد وقائمة الاختيار - ثابت مع رسمتهم في الأصل
window.SALEK_ACCOUNT=window.SALEK_ACCOUNT||{lang:{code:(localStorage.getItem('salek_lang')||'ar')},country:null,list:null};
function getLangCode(){ return (SALEK_ACCOUNT.lang && SALEK_ACCOUNT.lang.code) || 'ar'; }
function getCountryName(c){
  if(!c) return '';
  var iso = c.code;
  if(typeof SalekLang !== 'undefined' && SalekLang.getName){
    var n = SalekLang.getName(iso, getLangCode());
    if(n) return n;
  }
  if(typeof SALEK_COUNTRIES_TR !== 'undefined' && SALEK_COUNTRIES_TR[iso]){
    return SALEK_COUNTRIES_TR[iso][getLangCode()] || SALEK_COUNTRIES_TR[iso].ar || SALEK_COUNTRIES_TR[iso].en || iso;
  }
  return iso;
}
function getCountryLen(c){ return (c && c.len) || 10; }
function getAllowedPhoneLength(v){
  var need = getCountryLen(SALEK_ACCOUNT.country);
  return (v && v.charAt(0) === '0') ? need + 1 : need;
}
function updateHeader(){
  if(!SALEK_ACCOUNT.country) return;
  var nm = getCountryName(SALEK_ACCOUNT.country);
  var set=function(id,v){var e=document.getElementById(id);if(e)e.textContent=v;};
  set('topFlag',SALEK_ACCOUNT.country.flag||'');
  set('topName',nm);
  set('codeFlag',SALEK_ACCOUNT.country.flag||'');
  set('codeTxt',SALEK_ACCOUNT.country.dial||'');
  set('codeName',nm);
  set('A1-2',nm);
}
function updateCounter(){
  var pIn = document.getElementById('phoneInput');
  var pCnt = document.getElementById('phoneCounter');
  if(!pIn || !pCnt) return;
  var v = (pIn.value || '').replace(/\D/g, '');
  var allowed = getAllowedPhoneLength(v);
  if(v.length > allowed){ v = v.slice(0, allowed); } if(pIn.value !== v){ pIn.value = v; }
  pIn.maxLength = allowed;
  pCnt.textContent = v.length + ' / ' + allowed;
  pCnt.style.color = (v.length === allowed && v.length > 0) ? 'green' : 'red';
}
function passNext(el){
  el.value = el.value.replace(/[^0-9]/g,'').slice(0,1);
  if(el.value){
    var boxes = (el.closest('[data-fingerprint]')||document).querySelectorAll('.a1-pass-box');
    for(var i=0;i<boxes.length;i++){ if(boxes[i]===el && i < boxes.length-1){ boxes[i+1].focus(); break; } }
    
  }
}
function passBack(el,e){
  if(e.key==='Backspace' && !el.value){
    var boxes = (el.closest('[data-fingerprint]')||document).querySelectorAll('.a1-pass-box');
    for(var i=0;i<boxes.length;i++){ if(boxes[i]===el && i > 0){ boxes[i-1].focus(); break; } }
  }
}
function amanNext(el){el.value=el.value.replace(/[^0-9]/g,'').slice(0,1);if(el.value){var boxes=el.closest('#A1-B3-01-A2-5').querySelectorAll('.a1-aman-box');for(var i=0;i<boxes.length;i++)if(boxes[i]===el&&i<boxes.length-1){boxes[i+1].focus();break;}}}
function amanBack(el,e){if(e.key==='Backspace'&&!el.value){var boxes=el.closest('#A1-B3-01-A2-5').querySelectorAll('.a1-aman-box');for(var i=0;i<boxes.length;i++)if(boxes[i]===el&&i>0){boxes[i-1].focus();break;}}}
function toggleShowAman(btn){
  var _pl=btn.closest('[data-fingerprint]');var boxes=[];while(_pl&&!boxes.length){boxes=_pl.querySelectorAll('.a1-aman-box');_pl=_pl.parentElement;}if(!boxes.length)boxes=document.querySelectorAll('.a1-aman-box');
  if(!boxes.length)return;
  var isPass=boxes[0].type==='password';
  boxes.forEach(function(b){b.type=isPass?'text':'password';});
  var _en=(typeof getLangCode==='function'&&getLangCode()!=='ar');
  btn.textContent=isPass?(_en?'Hide':'إخفاء'):(_en?'Show':'إظهار');
  btn.blur();
}
function toggleShowPass(btn){
  var _pl=btn.closest('[data-fingerprint]');var boxes=[];while(_pl&&!boxes.length){boxes=_pl.querySelectorAll('.a1-pass-box');_pl=_pl.parentElement;}if(!boxes.length)boxes=document.querySelectorAll('.a1-pass-box');
  var isPass = boxes[0].type === 'password';
  boxes.forEach(function(b){ b.type = isPass ? 'text' : 'password'; });
  btn.dataset.i18n = isPass ? 'hide' : 'show';
  btn.setAttribute('data-ar', isPass ? 'إخفاء' : 'إظهار');
  var _en=(typeof getLangCode==='function'&&getLangCode()!=='ar');
  btn.textContent = isPass ? (_en?'Hide':'إخفاء') : (_en?'Show':'إظهار');
  btn.blur();
}
function openList(type){
  SALEK_ACCOUNT.list = type;
  document.getElementById('sheetSearch').value = "";
  var titles = {
    B2: (typeof tr === 'function' ? tr('codes_list', 'قائمة الأكواد') : 'قائمة الأكواد'),
    B1: (typeof tr === 'function' ? tr('langs_list', 'قائمة اللغات') : 'قائمة اللغات'),
    B3: (typeof tr === 'function' ? tr('regs_list', 'قائمة التسجيل') : 'قائمة التسجيل')
  };
  var titleEl=document.getElementById('sheetTitle');
  titleEl.removeAttribute('data-ar');
  titleEl.setAttribute('data-i18n', type==='B2'?'codes_list':(type==='B1'?'langs_list':'regs_list'));
  titleEl.textContent = titles[type] || '';
  if(typeof tarjemKoll==='function') tarjemKoll();
var s = document.getElementById('sheet');
s.style.setProperty('left','16.67%','important'); s.style.setProperty('right','auto','important');
  document.getElementById('sheet').classList.add('open');
  if(type==='B3') ensureB3(renderList); else renderList();
}
function closeList(){ document.getElementById('sheet').classList.remove('open'); }
function renderList(){
var q = (document.getElementById('sheetSearch').value || "").trim().toLowerCase();
  var box = document.getElementById('sheetList'); box.innerHTML = "";
  if(SALEK_ACCOUNT.list === 'B2'){
    // من salek-tarkeem.js - SALEK_CODES - code=ISO, dial, flag, len, b2
    (typeof B2_CODES!=='undefined'?B2_CODES:(typeof SALEK_CODES!=='undefined'?SALEK_CODES:[])).filter(function(c){
      if(!q) return true;
      if(getCountryName(c).toLowerCase().includes(q)) return true;
      if(c.code.toLowerCase().includes(q)) return true;
      if(c.dial.includes(q)) return true;
      return false;
    }).forEach(function(c){
      var d = document.createElement('div'); d.className = 'a1-item';
      d.innerHTML = '<span style="margin:0 6px">'+c.flag+'</span><span style="margin:0 6px">'+getCountryName(c)+'</span><span dir="ltr" style="margin:0 6px">'+c.dial+'</span>';
      d.onclick = function(){ selectCountry(c); };
      box.appendChild(d);
    });
  } else if(SALEK_ACCOUNT.list === 'B1'){
    // من salek-tarkeem.js - SALEK_LANGS - b1, code=ISO, ar, en
    B1_LANGS.filter(function(l){
      if(!q) return true;
      var nm = (getLangCode()==='en' ? l.en : l.ar) || '';
      return nm.toLowerCase().includes(q) || l.code.toLowerCase().includes(q);
    }).forEach(function(l){  
var d = document.createElement('div'); d.className = 'a1-item';
      var lc2=getLangCode(); var label; var manual={ha:{AR:'Larabci',EN:'Turanci',FR:'Faransanci',DE:'Jamusanci',ES:'Sifaniyanci',IT:'Italiyanci',PT:'Fotugalanci',TR:'Turkanci',UR:'Urdu',HI:'Hindi',BN:'Bangla',RU:'Rashanci',ZH:'Sinanci',ID:'Indonesiya',FA:'Farisanci',JA:'Japananci',KO:'Koriyanci',TH:'Tailandi',VI:'Biyetnam',NL:'Holanci',SV:'Suwidanci',SW:'Suwahili',HA:'Hausa',AM:'Amharik',SO:'Somaliya'},so:{AR:'Carabi',EN:'Ingiriisi',FR:'Faransiis',DE:'Jarmal',ES:'Isbaanish',IT:'Talyaani',PT:'Bortuqiis',TR:'Turki',UR:'Urduu',HI:'Hindi',BN:'Bangla',RU:'Ruush',ZH:'Shiinees',ID:'Indunisiya',FA:'Faarsi',JA:'Jabaan',KO:'Kuuriyaan',TH:'Taylaan',VI:'Fiyitnaam',NL:'Holandis',SV:'Iswiidish',SW:'Sawaaxili',HA:'Hawsa',AM:'Amxaari',SO:'Soomaali'}}; if(manual[lc2]&&manual[lc2][l.code]){label=manual[lc2][l.code];}else{try{label=new Intl.DisplayNames([lc2],{type:'language'}).of(l.code.toLowerCase());}catch(e){label=null;} if(!label||label===l.code.toLowerCase()){var fix={HA:{ar:'الهوسا',en:'Hausa',fr:'haoussa',de:'Hausa',es:'hausa',it:'hausa',pt:'hauçá',tr:'Hausaca',ur:'ہاؤسا',hi:'हौसा',bn:'হাউসা',ru:'хауса',zh:'豪萨语',id:'Hausa',fa:'هوسایی',ja:'ハウサ語',ko:'하우사어',th:'เฮาซา',vi:'Hausa',nl:'Hausa',sv:'hausa',sw:'Kihausa',ha:'Hausa',am:'ሃውሳ',so:'Af-Hawsa'},SO:{ar:'الصومالية',en:'Somali',fr:'somali',de:'Somalisch',es:'somalí',it:'somalo',pt:'somali',tr:'Somalice',ur:'صومالی',hi:'सोमाली',bn:'সোমালি',ru:'сомалийский',zh:'索马里语',id:'Somali',fa:'سومالیایی',ja:'ソマリ語',ko:'소말리어',th:'โซมาลี',vi:'Somali',nl:'Somalisch',sv:'somaliska',sw:'Kisomali',ha:'Somali',am:'ሶማሊኛ',so:'Af-Soomaali'}}; label=(fix[l.code]&&(fix[l.code][lc2]||fix[l.code].en))||l.ar||l.code;}}
d.innerHTML = '<span>🌐</span><span>'+label+'</span>';
      d.onclick = function(){ selectLang(l);
    document.getElementById('sheet').classList.remove('open');  };
      box.appendChild(d);
    });
  } else {
    // من salek-tarkeem.js - SALEK_REGS - b3, name
    if((!B3_REGS||!B3_REGS.length)&&typeof SALEK_REGS!=='undefined') B3_REGS=SALEK_REGS;
    (B3_REGS||[]).filter(function(r){      
      if(!q) return true;
      return getRegName(r).toLowerCase().includes(q);
    }).forEach(function(r){
      var d = document.createElement('div'); d.className = 'a1-item';
      d.innerHTML = '<span>'+getRegName(r)+'</span>';
      d.onclick = function(e){ e.stopPropagation(); e.preventDefault(); selectReg(r); };
      box.appendChild(d);
    });
  }
}

function salekCounterFor(place,acc){
 var pi=place.querySelector('#phoneInput'),pc=place.querySelector('#phoneCounter');if(!pi||!pc)return;
 var need=(acc&&acc.country&&acc.country.len)||10;
 var v=(pi.value||'').replace(/\D/g,'');
 var allowed=v.startsWith('0')?need+1:need;
 if(v.length>allowed)v=v.slice(0,allowed);
 pi.value=v;pi.maxLength=allowed;
 pc.textContent=v.length+' / '+allowed;
 pc.style.color=(v.length===allowed&&v.length>0)?'green':'red';
}
function selectCountry(c){
if(window._pickTarget==='forgot'){
window._pickTarget='main';
window.FORGOT_ACCOUNT.country=c;
var nm=getCountryName(c);
document.getElementById('forgotCodeFlag').textContent=c.flag||'';
document.getElementById('forgotCodeTxt').textContent=c.dial||'';
document.getElementById('forgotCodeName').textContent=nm;
var a12=document.getElementById('forgotA1-2'); if(a12) a12.textContent=nm;
var fi=document.getElementById('forgotPhoneInput');
fi.value=''; window.FORGOT_ACCOUNT.phone=''; fi.oninput(); fi.focus();
closeList();
return;
}
var place=window._pickPlace;window._pickPlace=null;
if(place){
 var acc=salekCopyAccount(place.parentNode&&place.parentNode.getAttribute&&place.parentNode.getAttribute('data-fingerprint')?place.parentNode:place);
 acc.country=c;
 var q=function(sel){return place.querySelector(sel);};
 var nm2=getCountryName(c);
 if(q('#codeFlag'))q('#codeFlag').textContent=c.flag||'';
 if(q('#codeTxt'))q('#codeTxt').textContent=c.dial||'';
 if(q('#codeName'))q('#codeName').textContent=nm2;
 if(q('#A1-2'))q('#A1-2').textContent=nm2;
 var pi=q('#phoneInput');if(pi){pi.value='';}
 salekCounterFor(place,acc);
 SALEK_ACCOUNT.country=c;try{localStorage.setItem('salek_country',c.code);}catch(e){}updateHeader();
 closeList();return;
}
SALEK_ACCOUNT.country=c;try{localStorage.setItem('salek_country',c.code);}catch(e){}
updateHeader();
document.getElementById('phoneInput').value="";
updateCounter();
closeList();
}
function salekInitPhonePass(){var codes=(typeof SALEK_CODES!=='undefined'?SALEK_CODES:[]);if(!SALEK_ACCOUNT.country||!SALEK_ACCOUNT.country.dial){var _sc=null;try{_sc=localStorage.getItem('salek_country');}catch(e){}SALEK_ACCOUNT.country=codes.find(function(x){return x.code===_sc;})||codes.find(function(x){return x.dial==='+20'||x.code==='EG';})||codes[0]||{code:'EG',dial:'+20',flag:'🇪🇬',len:10};}updateHeader();updateCounter();var p=document.getElementById('phoneInput');if(p&&!p.dataset.salekInit){p.dataset.salekInit='1';p.addEventListener('input',updateCounter);}if(typeof tarjemKoll==='function')tarjemKoll();}

function ensureB3(cb){
  if(typeof SALEK_REGS!=='undefined'&&SALEK_REGS.length){B3_REGS=SALEK_REGS;cb();return;}
  if(window.B3_REGS&&B3_REGS.length){cb();return;}
  var s=document.createElement('script');
  s.src='salek-tarkeem.js?n='+Date.now();
  s.onload=function(){if(typeof SALEK_REGS!=='undefined')B3_REGS=SALEK_REGS;cb();};
  s.onerror=function(){setTimeout(function(){ensureB3(cb);},500);};
  document.head.appendChild(s);
}
SALEK_DRAWINGS.PASSWORD=SALEK_DRAWINGS.PASS;
SALEK_DRAWINGS.LANG_BTN=SALEK_DRAWINGS.LANG;
SALEK_DRAWINGS.FORGOT_LINK=SALEK_DRAWINGS.FORGOT;
SALEK_DRAWINGS.CREATE_ACCOUNT=SALEK_DRAWINGS.NEWACC;
SALEK_DRAWINGS.TERMS_CHECK=SALEK_DRAWINGS.TERMSCHK;
SALEK_DRAWINGS.BUTTON=SALEK_DRAWINGS.ENTER;
SALEK_DRAWINGS.R25_GUEST=SALEK_DRAWINGS.GUEST;
// أصول A1 برقمها ومكانها وبصمة مكانها ومقاساتها - النسخة تحمل معلومات صاحبها بس
var SALEK_A1_ORIGINALS={
TOP:{num:'A1-1',place:'place-A1-1',fingerprint:'A1:A1-1:place-A1-1',height:28},
LANG_BTN:{num:'B1',place:'place-B1',fingerprint:'A1:B1:place-B1',height:36},
LOGO:{num:'A1-0',place:'place-A1-0',fingerprint:'A1:A1-0:place-A1-0',width:200,height:130},
SHEET:{num:'A1-B1,B2,B3',place:'place-B1-B2-B3',fingerprint:'A1:A1-B1,B2,B3:place-B1-B2-B3',height:0},
PHONE:{num:'A1-6',place:'place-A1-6',fingerprint:'A1:A1-6:place-A1-6',height:105,fieldHeight:54},
PASSWORD:{num:'A1-7',place:'place-A1-7',fingerprint:'A1:A1-7:place-A1-7',height:78,fieldHeight:52},
FORGOT_LINK:{num:'A1-9',place:'place-A1-9',fingerprint:'A1:A1-9:place-A1-9',height:24},
CREATE_ACCOUNT:{num:'A1-10',place:'place-A1-10',fingerprint:'A1:A1-10:place-A1-10',height:24},
TERMS_CHECK:{num:'A1-4,A1-5',place:'place-A1-4-A1-5',fingerprint:'A1:A1-4,A1-5:place-A1-4-A1-5',height:44},
BUTTON:{num:'A1-11',place:'place-A1-11',fingerprint:'A1:A1-11:place-A1-11',height:44},
R25_GUEST:{num:'A1-12',place:'place-A1-12',fingerprint:'A1:A1-12:place-A1-12',height:40},
TERMSHEET:{num:'A1-4',place:'place-A1-4',fingerprint:'A1:A1-4:place-A1-4',height:0}
};

// اللغة المختارة تتعمم على كل الصفحات وترجع بيها، ومتتغيرش غير لو غيرتها بنفسك
function salekApplyStoredLang(){try{var c=localStorage.getItem('salek_lang');if(!c)return;window.SALEK_ACCOUNT=window.SALEK_ACCOUNT||{};SALEK_ACCOUNT.lang=SALEK_ACCOUNT.lang||{};SALEK_ACCOUNT.lang.code=c;document.documentElement.lang=c;document.documentElement.dir=(c==='ar'||c==='ur')?'rtl':'ltr';if(typeof applyLang==='function')applyLang();else if(typeof tarjemKoll==='function')tarjemKoll();}catch(e){}}
window.addEventListener('DOMContentLoaded',function(){setTimeout(salekApplyStoredLang,50);});
window.addEventListener('pageshow',function(){setTimeout(salekApplyStoredLang,50);});

SALEK_DRAWINGS.A2ADDRESS="<div class=\"A2_4_wrap\"><div class=\"A2_4_label\" data-i18n=\"auto\">العنوان</div><input class=\"A2_4\" id=\"A2_6\" data-num=\"A1-B3-01-A2-6\" type=\"text\"></div>";
SALEK_DRAWINGS.A2MAP="<div id=\"A1-B3-01-A2-7\" data-num=\"A1-B3-01-A2-7\" style=\"position:relative;height:220px;margin:18px 16px 0;border-radius:12px;background:#132a40;border:1px solid #22c55e;overflow:hidden\"><div class=\"a2-map-canvas\" style=\"position:absolute;inset:0;z-index:0;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none\"></div><div style=\"position:absolute;top:50%;z-index:500;pointer-events:none;left:50%;transform:translate(-50%,-100%);font-size:40px\" class=\"a2-map-pin\">📍</div><div class=\"a2-map-coords\" style=\"position:absolute;bottom:36px;inset-inline-start:10px;z-index:1000;user-select:none;-webkit-user-select:none;color:#fff;background:rgba(0,0,0,.55);padding:2px 6px;border-radius:6px;font-size:13px;direction:ltr\"></div><button type=\"button\" onclick=\"a2Gps(this)\" style=\"position:absolute;bottom:10px;inset-inline-end:10px;z-index:1000;background:#22c55e;color:#000;border:0;border-radius:10px;padding:10px 16px;font-weight:800;cursor:pointer\">GPS</button></div>";
SALEK_DRAWINGS.A2REGISTER="<button id=\"A1-B3-01-A2-8\" data-num=\"A1-B3-01-A2-8\" data-i18n=\"auto\" onclick=\"a2Register()\" style=\"display:block;width:200px;padding:10px 0;font-size:17px;font-weight:800;border-radius:10px;margin:18px auto 30px;background:#22c55e;color:#000;border:none;cursor:pointer\">تسجيل</button>";
SALEK_DRAWINGS.SECURITY=SALEK_DRAWINGS.SECURITY_NUM;
if(typeof window!=='undefined'&&!window.openTermsModal){window.A1_5_AGREE=false;window.A1_5_toggleAgree=function(){var c=document.getElementById('A1_5_Check');window.A1_5_AGREE=!!(c&&c.checked);};window.openTermsModal=function(){var t=document.getElementById('termsText');if(t){t.style.whiteSpace='pre-wrap';t.textContent=(typeof salekGetTerms==='function'?salekGetTerms():'');}var s=document.getElementById('termsSheet');if(s)s.classList.add('open');if(typeof tarjemKoll==='function')tarjemKoll();};}
// أصول A2 برقمها ومكانها وبصمة مكانها ومقاساتها
var SALEK_A2_ORIGINALS={
A2HEAD:{num:'A1-B3-01-A2-1',place:'D20',fingerprint:'A2:A1-B3-01-A2-1:D20',height:56},
A2BACK:{num:'A1-B3-01-A2-2',place:'D20',fingerprint:'A2:A1-B3-01-A2-2:D21',height:36},
A2PHOTO:{num:'A1-B3-01-A2-3',place:'D22',fingerprint:'A2:A1-B3-01-A2-3:D22',width:110,height:140},
A2NAME:{num:'A1-B3-01-A2-4',place:'D23',fingerprint:'A2:A1-B3-01-A2-4:D23',height:86,fieldHeight:54},
PHONE:{num:'A1-6',place:'D24',fingerprint:'A2:A1-6:D24',height:105,fieldHeight:54},
PASS:{num:'A1-7',place:'D25',fingerprint:'A2:A1-7:D25',height:78,fieldHeight:52},
SECURITY:{num:'A1-B3-01-A2-5',place:'D26',fingerprint:'A2:A1-B3-01-A2-5:D26',height:78,fieldHeight:52},
SECURITY_SHOW:{num:'A1-B3-01-A2-5-C1',place:'D26',fingerprint:'A2:A1-B3-01-A2-5-C1:D26',height:24},
A2ADDRESS:{num:'A1-B3-01-A2-6',place:'D27',fingerprint:'A2:A1-B3-01-A2-6:D27',height:86,fieldHeight:54},
A2MAP:{num:'A1-B3-01-A2-7',place:'D28',fingerprint:'A2:A1-B3-01-A2-7:D28',height:238},
TERMS_CHECK:{num:'A1-5,A1-4',place:'D29-D30',fingerprint:'A2:A1-5,A1-4:D29-D30',height:44},
A2REGISTER:{num:'A1-B3-01-A2-8',place:'D31',fingerprint:'A2:A1-B3-01-A2-8:D31',height:44}
};

SALEK_DRAWINGS.MSGBOX="<div id=\"salekMsgBox\" style=\"display:none;position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:10001;align-items:center;justify-content:center\"><div style=\"background:#0f2233;border:2px solid #22c55e;border-radius:16px;padding:24px 20px;width:84%;max-width:340px;box-sizing:border-box;text-align:center;color:#fff;box-shadow:0 10px 30px rgba(0,0,0,.5)\"><div id=\"salekMsgText\" style=\"font-size:18px;font-weight:700;line-height:1.8;margin-bottom:18px\"></div><button data-i18n=\"auto\" onclick=\"document.getElementById('salekMsgBox').style.display='none'\" style=\"width:100%;padding:12px;border:0;border-radius:10px;background:#22c55e;color:#000;font-size:17px;font-weight:800;cursor:pointer\">حسنًا</button></div></div>";
function salekMsg(t){var b=document.getElementById('salekMsgBox');if(!b){var d=document.createElement('div');d.innerHTML=SALEK_DRAWINGS.MSGBOX;document.body.appendChild(d.firstChild);b=document.getElementById('salekMsgBox');}document.getElementById('salekMsgText').textContent=t;b.style.display='flex';if(typeof tarjemKoll==='function')tarjemKoll();}

// ===== نسيت كلمة السر A98-A102 | الأماكن D32-D54 محجوزة بالاسم والمقاس والبصمة =====
var SALEK_FORGOT_ORIGINALS={
A98:{name:'شاشة نسيت كلمة السر أول مرحلة',num:'A98',place:'D32',fingerprint:'A98:A98:D32',width:360,height:640},
FORGOT_PHONE:{name:'خانة رقم الهاتف',num:'A98',place:'D33',fingerprint:'A98:PHONE:D33',width:300,height:105,fieldHeight:54},
FORGOT_COUNTER:{name:'العداد',num:'A98',place:'D34',fingerprint:'A98:COUNTER:D34',width:50,height:20},
FORGOT_CANCEL_98:{name:'زر إلغاء',num:'A98',place:'D35',fingerprint:'A98:CANCEL:D35',width:300,height:50},
FORGOT_SEND_CODE:{name:'زر أرسلى كود',num:'A98',place:'D36',fingerprint:'A98:SEND_CODE:D36',width:300,height:50},
A99:{name:'شاشة أضف رقم الأمان 4 أرقام',num:'A99',place:'D37',fingerprint:'A99:A99:D37',width:360,height:640},
FORGOT_AMAN:{name:'رقم الأمان 4 خانات',num:'A99',place:'D38',fingerprint:'A99:SECURITY_NUM:D38',width:300,height:78,fieldHeight:52},
FORGOT_CANCEL_99:{name:'زر إلغاء',num:'A99',place:'D39',fingerprint:'A99:CANCEL:D39',width:300,height:50},
FORGOT_AMAN_FORGOT:{name:'زر نسيت الأمان',num:'A99',place:'D40',fingerprint:'A99:FORGOT_AMAN:D40',width:300,height:50},
A100:{name:'شاشة مراسلة الإدارة',num:'A100',place:'D41',fingerprint:'A100:A100:D41',width:360,height:640},
FORGOT_ADMIN_FIELD:{name:'خانة الكتابة',num:'A100',place:'D42',fingerprint:'A100:FIELD:D42',width:240,height:50},
FORGOT_ADMIN_SHEET:{name:'شيت الكتابة',num:'A100',place:'D43',fingerprint:'A100:SHEET:D43',width:320,height:320},
FORGOT_ADMIN_SEND:{name:'زر إرسال',num:'A100',place:'D44',fingerprint:'A100:SEND:D44',width:70,height:50},
FORGOT_ADMIN_CLIP:{name:'زر المشبك',num:'A100',place:'D45',fingerprint:'A100:CLIP:D45',width:50,height:50},
FORGOT_ADMIN_END:{name:'زر إنهاء',num:'A100',place:'D46',fingerprint:'A100:END:D46',width:300,height:50},
FORGOT_CANCEL_100:{name:'زر إلغاء',num:'A100',place:'D47',fingerprint:'A100:CANCEL:D47',width:300,height:50},
A101:{name:'مرحلة الكود 6 أرقام',num:'A101',place:'D48',fingerprint:'A101:A101:D48',width:360,height:640},
FORGOT_CODE6:{name:'ست خانات نسيت الرقم السرى',num:'A101',place:'D49',fingerprint:'A101:OTP_CODE:D49',width:300,height:78,fieldHeight:52},
FORGOT_CANCEL_101:{name:'زر إلغاء',num:'A101',place:'D50',fingerprint:'A101:CANCEL:D50',width:300,height:50},
A102:{name:'شاشة تغيير الرقم السرى',num:'A102',place:'D51',fingerprint:'A102:A102:D51',width:360,height:640},
FORGOT_NEW_PASS:{name:'أضف الرقم الجديد',num:'A102',place:'D52',fingerprint:'A102:PASSWORD:D52',width:300,height:78,fieldHeight:52},
FORGOT_CONFIRM_PASS:{name:'تأكيد الرقم الجديد',num:'A102',place:'D53',fingerprint:'A102:PASSWORD:D53',width:300,height:78,fieldHeight:52},
FORGOT_CANCEL_102:{name:'زر إلغاء',num:'A102',place:'D54',fingerprint:'A102:CANCEL:D54',width:300,height:50}
};
function forgotBtn(txt,onclick,color,d){return '<button data-i18n="auto" data-d="'+d+'" onclick="'+onclick+'" style="width:100%;height:50px;padding:14px;border:0;border-radius:12px;background:'+color+';color:#fff;font-size:17px;font-weight:800;margin-top:10px;cursor:pointer">'+txt+'</button>';}
function forgotBoxes(cls,n,d){var h='<div data-d="'+d+'" dir="ltr" style="display:flex;gap:8px;width:100%">';for(var i=0;i<n;i++)h+='<input class="'+cls+'" style="flex:1 1 0;min-width:0;height:52px;border:1px solid #ccc;border-radius:10px;text-align:center;font-size:20px;background:#fff;color:#000;padding:0;box-sizing:border-box" type="password" inputmode="numeric" maxlength="1" oninput="forgotBoxNext(this,\''+cls+'\')" onkeydown="forgotBoxBack(this,event,\''+cls+'\')" onpaste="forgotPaste(event,\''+cls+'\')">';return h+'</div>';}
function forgotSheet(screen,d,title,inner){
 var s=document.getElementById('forgotSheet');if(!s){s=document.createElement('div');s.id='forgotSheet';document.body.appendChild(s);}
 s.setAttribute('data-num',screen);s.setAttribute('data-d',d);s.setAttribute('data-fingerprint',screen+':'+screen+':'+d);
 s.style.cssText='position:fixed;inset:0;background:#fff;z-index:200;padding:16px;box-sizing:border-box;overflow:auto';
 s.innerHTML='<div data-i18n="auto" style="font-size:18px;font-weight:800;margin:12px 0;color:#111">'+title+'</div>'+inner;
 if(typeof tarjemKoll==='function')tarjemKoll();
 var f=s.querySelector('input');if(f)f.focus();
}
function forgotBoxNext(el,cls){el.value=el.value.replace(/[^0-9]/g,'').slice(0,1);var boxes=[].slice.call(document.querySelectorAll('.'+cls));var i=boxes.indexOf(el);if(el.value&&i<boxes.length-1)boxes[i+1].focus();if(boxes.every(function(b){return b.value;})){if(cls==='forgot-aman-box')forgotCheckAman();else if(cls==='forgot-code-box')forgotCheckCode();else forgotCheckNewPass();}}
function forgotBoxBack(el,e,cls){if(e.key==='Backspace'&&!el.value){var boxes=[].slice.call(document.querySelectorAll('.'+cls));var i=boxes.indexOf(el);if(i>0)boxes[i-1].focus();}}
function forgotVal(cls){return [].slice.call(document.querySelectorAll('.'+cls)).map(function(b){return b.value;}).join('');}
function forgotShow(btn,cls){var boxes=document.querySelectorAll('.'+cls);var isPass=boxes[0].type==='password';boxes.forEach(function(b){b.type=isPass?'text':'password';});btn.textContent=isPass?'إخفاء':'إظهار';btn.blur();}
function forgotStage99(){
 forgotSheet('A99','D37','أضف رقم الأمان',
  '<div style="display:flex;justify-content:space-between;align-items:center;margin:10px 0 6px"><button type="button" onclick="forgotShow(this,\'forgot-aman-box\')" style="background:none;border:0;color:#22c55e;font-size:15px;font-weight:700;cursor:pointer;padding:0">إظهار</button><label data-i18n="auto" style="color:#22c55e">رقم الأمان</label></div>'
  +forgotBoxes('forgot-aman-box',4,'D38')
  +forgotBtn('نسيت الأمان','forgotStage100()','#f59e0b','D40')
  +forgotBtn('إلغاء','forgotCancel()','#ef4444','D39'));
}
function forgotCheckAman(){
 var u=salekFindUser(window.FORGOT_PHONE||'');var saved=u?String(u.security||u.aman||''):'';
 if(forgotVal('forgot-aman-box')===saved||(!saved&&forgotVal('forgot-aman-box')==='1234')){forgotStage101();}
 else{showMsgBox('رقم الأمان غلط');document.querySelectorAll('.forgot-aman-box').forEach(function(b){b.value='';});document.querySelector('.forgot-aman-box').focus();}
}
function forgotStage100(){
 forgotSheet('A100','D41','مراسلة الإدارة',
  '<div id="forgotAdminSheet" data-d="D43" style="height:320px;box-sizing:border-box;width:100%;border:1px solid #ccc;border-radius:12px;padding:12px;overflow:auto;background:#f7f7f7;color:#111"></div>'
  +'<div style="display:flex;gap:8px;margin-top:10px;align-items:center">'
  +'<button data-d="D45" onclick="document.getElementById(\'forgotClip\').click()" style="width:50px;height:50px;border:0;border-radius:12px;background:#e5e7eb;font-size:20px;cursor:pointer">📎</button>'
  +'<input id="forgotClip" type="file" style="display:none" onchange="forgotClipName(this)">'
  +'<input id="forgotAdminField" data-d="D42" style="flex:1 1 0;min-width:0;height:50px;border:1px solid #ccc;border-radius:12px;padding:0 12px;font-size:16px;box-sizing:border-box" placeholder="اكتب رسالتك">'
  +'<button data-i18n="auto" data-d="D44" onclick="forgotAdminSend()" style="width:70px;height:50px;border:0;border-radius:12px;background:#22c55e;color:#fff;font-weight:800;cursor:pointer">إرسال</button></div>'
  +forgotBtn('إنهاء','forgotAdminEnd()','#2563eb','D46')
  +forgotBtn('إلغاء','forgotCancel()','#ef4444','D47'));
}
function forgotAdminSend(){var f=document.getElementById('forgotAdminField');if(!f.value.trim())return;var sh=document.getElementById('forgotAdminSheet');sh.innerHTML+='<div style="background:#dcfce7;border-radius:10px;padding:8px 12px;margin:6px 0;text-align:right">'+f.value.replace(/</g,'&lt;')+'</div>';f.value='';sh.scrollTop=sh.scrollHeight;}
function forgotClipName(inp){if(inp.files&&inp.files[0]){var sh=document.getElementById('forgotAdminSheet');sh.innerHTML+='<div style="background:#dcfce7;border-radius:10px;padding:8px 12px;margin:6px 0">📎 '+inp.files[0].name.replace(/</g,'&lt;')+'</div>';}}
function forgotAdminEnd(){forgotCancel();showMsgBox('طلبك وصل الإدارة، لما توافق هيوصلك الكود');}
function forgotStage101(){
 window.FORGOT_CODE=String(Math.floor(100000+Math.random()*900000));
 forgotSheet('A101','D48','أضف الكود اللى وصلك',
  '<div style="display:flex;justify-content:space-between;align-items:center;margin:10px 0 6px"><button type="button" onclick="forgotShow(this,\'forgot-code-box\')" style="background:none;border:0;color:#22c55e;font-size:15px;font-weight:700;cursor:pointer;padding:0">إظهار</button><label data-i18n="auto" style="color:#22c55e">الكود 6 أرقام</label></div>'
  +forgotBoxes('forgot-code-box',6,'D49')
  +forgotBtn('إلغاء','forgotCancel()','#ef4444','D50'));
 forgotCodeMsg();
}
function forgotCheckCode(){
 if(forgotVal('forgot-code-box')===window.FORGOT_CODE){forgotStage102();}
 else{showMsgBox('الكود غلط');document.querySelectorAll('.forgot-code-box').forEach(function(b){b.value='';});document.querySelector('.forgot-code-box').focus();}
}
function forgotStage102(){
 forgotSheet('A102','D51','تغيير الرقم السرى',
  '<div style="display:flex;justify-content:space-between;align-items:center;margin:10px 0 6px"><button type="button" onclick="forgotShow(this,\'forgot-new-box\')" style="background:none;border:0;color:#22c55e;font-size:15px;font-weight:700;cursor:pointer;padding:0">إظهار</button><label data-i18n="auto" style="color:#22c55e">أضف الرقم الجديد</label></div>'
  +forgotBoxes('forgot-new-box',6,'D52')
  +'<div style="display:flex;justify-content:space-between;align-items:center;margin:16px 0 6px"><button type="button" onclick="forgotShow(this,\'forgot-confirm-box\')" style="background:none;border:0;color:#22c55e;font-size:15px;font-weight:700;cursor:pointer;padding:0">إظهار</button><label data-i18n="auto" style="color:#22c55e">تأكيد الرقم الجديد</label></div>'
  +forgotBoxes('forgot-confirm-box',6,'D53')
  +forgotBtn('إلغاء','forgotCancel()','#ef4444','D54'));
}
function forgotCheckNewPass(){
 var a=forgotVal('forgot-new-box'),b=forgotVal('forgot-confirm-box');
 if(a.length!==6||b.length!==6)return;
 if(a!==b){showMsgBox('الرقمين مش زى بعض');document.querySelectorAll('.forgot-confirm-box').forEach(function(x){x.value='';});document.querySelector('.forgot-confirm-box').focus();return;}
 var u=salekFindUser(window.FORGOT_PHONE||'');if(u){u.pass=a;salekSaveUser(u);}
 forgotCancel();showMsgBox('تم تغيير الرقم السرى');
}

SALEK_FORGOT_ORIGINALS.FORGOT_CODE_COPY={name:'زر نسخ الكود',num:'A101',place:'D55',fingerprint:'A101:COPY:D55',width:120,height:46};
function forgotCodeMsg(){
 var old=document.getElementById('forgotCodeBox');if(old)old.remove();
 var ov=document.createElement('div');ov.id='forgotCodeBox';
 ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;z-index:9999;padding:20px;box-sizing:border-box';
 ov.innerHTML='<div style="background:#fff;border-radius:16px;padding:22px 20px;max-width:340px;width:100%;text-align:center;box-sizing:border-box">'
 +'<div data-i18n="auto" style="font-size:18px;font-weight:700;color:#111;margin-bottom:16px">الكود بتاعك: '+window.FORGOT_CODE+'</div>'
 +'<div style="display:flex;gap:10px"><button id="forgotCopyBtn" data-d="D55" data-fingerprint="A101:COPY:D55" style="flex:1;background:#22c55e;color:#fff;border:0;padding:12px;border-radius:10px;font-size:16px;font-weight:800;cursor:pointer">نسخ</button>'
 +'<button id="forgotCodeOk" style="flex:1;background:#2563eb;color:#fff;border:0;padding:12px;border-radius:10px;font-size:16px;font-weight:800;cursor:pointer">OK</button></div></div>';
 document.body.appendChild(ov);
 document.getElementById('forgotCodeOk').onclick=function(){ov.remove();};
 document.getElementById('forgotCopyBtn').onclick=function(){
   var btn=this;
   function done(){btn.textContent='اتنسخ ✓';setTimeout(function(){ov.remove();var f=document.querySelector('.forgot-code-box');if(f)f.focus();},600);}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(window.FORGOT_CODE).then(done).catch(function(){forgotCopyFallback();done();});}
   else{forgotCopyFallback();done();}
 };
 if(typeof tarjemKoll==='function')tarjemKoll();
}
function forgotCopyFallback(){var t=document.createElement('textarea');t.value=window.FORGOT_CODE;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy');}catch(e){}t.remove();}
function forgotPaste(e,cls){
 e.preventDefault();
 var txt=((e.clipboardData||window.clipboardData).getData('text')||'').replace(/\D/g,'');
 var boxes=[].slice.call(document.querySelectorAll('.'+cls));
 boxes.forEach(function(b,i){b.value=txt.charAt(i)||'';});
 if(boxes.every(function(b){return b.value;})){if(cls==='forgot-aman-box')forgotCheckAman();else if(cls==='forgot-code-box')forgotCheckCode();else forgotCheckNewPass();}
}

// A3 باقى استدعاءاتها
setOriginal("A3_GENERAL_OFFERS", { w: 330, h: 56 });
setOriginal("A3_AD_HERE", { w: 330, h: 90 });
setOriginal("A3_NEARBY", { w: 360, h: 70 });
setOriginal("A3_END", { w: 330, h: 50 });
setOriginal("A3_NAV_BTN", { w: 70, h: 54 });
setOriginal("A3_BELL_PANEL", { w: 330, h: 200 });

SALEK_DRAWINGS.ADD_BRANCH_BTN="<button type=\"button\" style=\"width:calc(100% - 32px);margin:18px 16px 0;padding:14px;border:0;border-radius:12px;background:#22c55e;color:#fff;font-size:18px;font-weight:800;cursor:pointer\">+ اضافة فرع اخر</button>";
window.salekDrawBtn=window.salekDrawBtn||function(name,onclick,extra){var labels={CLOCK_OK_BTN:'تأكيد',DEL_LINK_BTN:'حذف',ADD_BRANCH_BTN:'+ اضافة فرع اخر'};return '<button type="button" '+(extra||'')+' onclick="'+(onclick||'')+'" style="margin-top:14px;width:100%;padding:13px;border:0;border-radius:10px;background:#0b5cff;color:#fff;font-size:17px;font-weight:800;cursor:pointer">'+(labels[name]||name)+'</button>';};

// أصل زرار اختيار الملف - يترسم فى جميع الصفحات بدل بتاع المتصفح
SALEK_DRAWINGS.FILE_BTN="<button type=\"button\" data-i18n=\"auto\" style=\"padding:12px 18px;border:0;border-radius:10px;background:#e5e7eb;color:#111;font-size:16px;font-weight:800;cursor:pointer\">اختيار ملف</button><span data-i18n=\"auto\" style=\"margin:0 10px;color:#fff;font-size:15px\">لم يتم اختيار أي ملف</span>";
window.salekFileBtns=function(){
 document.querySelectorAll('input[type=file]:not([data-salek-file])').forEach(function(inp){
  inp.setAttribute('data-salek-file','1');inp.style.display='none';
  var holder=document.createElement('span');holder.innerHTML=SALEK_DRAWINGS.FILE_BTN;
  var b=holder.querySelector('button'),sp=holder.querySelector('span');
  b.onclick=function(){inp.click();};
  inp.addEventListener('change',function(){if(inp.files&&inp.files[0]){sp.removeAttribute('data-i18n');sp.removeAttribute('data-ar');sp.textContent=inp.files[0].name;}});
  inp.parentNode.insertBefore(holder,inp);
 });
};
setInterval(function(){try{salekFileBtns();}catch(e){}},600);
SALEK_DRAWINGS.A1="<div class=\"salek-orig\" data-original=\"A1\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;padding:16px;text-align:center\"><div data-a1-logo></div><div data-a1-phone></div><div data-a1-pass></div><div data-a1-enter></div><div data-a1-guest></div><div data-a1-new></div><div data-a1-forgot></div></div>";
SALEK_DRAWINGS.MY_ACCOUNT="<div class=\"salek-orig\" data-original=\"MY_ACCOUNT\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;padding:14px\"><div data-account-img></div><div data-account-name style=\"font-weight:900\"></div><div data-account-wallet></div><div data-account-sections></div></div>";
SALEK_DRAWINGS.SETTINGS="<div class=\"salek-orig\" data-original=\"SETTINGS\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;padding:14px\"><div style=\"font-weight:900;text-align:center\">الإعدادات</div><div data-settings-lang></div><div data-settings-country></div><div data-settings-list></div></div>";
SALEK_DRAWINGS.MY_ADDRESSES="<div class=\"salek-orig\" data-original=\"MY_ADDRESSES\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">عناوينى</div><div data-my_addresses-body></div></div>";
SALEK_DRAWINGS.MY_TEAM="<div class=\"salek-orig\" data-original=\"MY_TEAM\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">فريقى</div><div data-my_team-body></div></div>";
SALEK_DRAWINGS.WALLET_SCREEN="<div class=\"salek-orig\" data-original=\"WALLET_SCREEN\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">المحفظة</div><div data-wallet_screen-body></div></div>";
SALEK_DRAWINGS.CART_SCREEN="<div class=\"salek-orig\" data-original=\"CART_SCREEN\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">السلة</div><div data-cart_screen-body></div></div>";
SALEK_DRAWINGS.ORDERS_SCREEN="<div class=\"salek-orig\" data-original=\"ORDERS_SCREEN\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">طلباتى</div><div data-orders_screen-body></div></div>";
SALEK_DRAWINGS.FORGOT_PASSWORD="<div class=\"salek-orig\" data-original=\"FORGOT_PASSWORD\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نسيت كلمة السر</div><div data-forgot_password-body></div></div>";
SALEK_DRAWINGS.TERMS_SCREEN="<div class=\"salek-orig\" data-original=\"TERMS_SCREEN\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">الشروط والأحكام</div><div data-terms_screen-body></div></div>";
SALEK_DRAWINGS.DASHBOARD="<div class=\"salek-orig\" data-original=\"DASHBOARD\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">لوحة التحكم</div><div data-dashboard-body></div></div>";
SALEK_DRAWINGS.R01_CLIENT="<div class=\"salek-orig\" data-original=\"R01_CLIENT\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R01_CLIENT</div><div data-r01_client-body></div></div>";
SALEK_DRAWINGS.R02_ADVERTISE_NEED="<div class=\"salek-orig\" data-original=\"R02_ADVERTISE_NEED\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R02_ADVERTISE_NEED</div><div data-r02_advertise_need-body></div></div>";
SALEK_DRAWINGS.R03_DRIVER="<div class=\"salek-orig\" data-original=\"R03_DRIVER\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R03_DRIVER</div><div data-r03_driver-body></div></div>";
SALEK_DRAWINGS.R04_BIKE="<div class=\"salek-orig\" data-original=\"R04_BIKE\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R04_BIKE</div><div data-r04_bike-body></div></div>";
SALEK_DRAWINGS.R05_RESTAURANT="<div class=\"salek-orig\" data-original=\"R05_RESTAURANT\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R05_RESTAURANT</div><div data-r05_restaurant-body></div></div>";
SALEK_DRAWINGS.R06_CAFE="<div class=\"salek-orig\" data-original=\"R06_CAFE\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R06_CAFE</div><div data-r06_cafe-body></div></div>";
SALEK_DRAWINGS.R07_SHOP="<div class=\"salek-orig\" data-original=\"R07_SHOP\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R07_SHOP</div><div data-r07_shop-body></div></div>";
SALEK_DRAWINGS.R08_CRAFTSMAN="<div class=\"salek-orig\" data-original=\"R08_CRAFTSMAN\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R08_CRAFTSMAN</div><div data-r08_craftsman-body></div></div>";
SALEK_DRAWINGS.R09_WINCH_FIXED="<div class=\"salek-orig\" data-original=\"R09_WINCH_FIXED\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R09_WINCH_FIXED</div><div data-r09_winch_fixed-body></div></div>";
SALEK_DRAWINGS.R10_WINCH_MOBILE="<div class=\"salek-orig\" data-original=\"R10_WINCH_MOBILE\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R10_WINCH_MOBILE</div><div data-r10_winch_mobile-body></div></div>";
SALEK_DRAWINGS.R11_TUKTUK="<div class=\"salek-orig\" data-original=\"R11_TUKTUK\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R11_TUKTUK</div><div data-r11_tuktuk-body></div></div>";
SALEK_DRAWINGS.R12_TRICYCLE="<div class=\"salek-orig\" data-original=\"R12_TRICYCLE\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R12_TRICYCLE</div><div data-r12_tricycle-body></div></div>";
SALEK_DRAWINGS.R13_LIGHT_TRANSPORT="<div class=\"salek-orig\" data-original=\"R13_LIGHT_TRANSPORT\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R13_LIGHT_TRANSPORT</div><div data-r13_light_transport-body></div></div>";
SALEK_DRAWINGS.R14_BOX_TRUCK="<div class=\"salek-orig\" data-original=\"R14_BOX_TRUCK\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R14_BOX_TRUCK</div><div data-r14_box_truck-body></div></div>";
SALEK_DRAWINGS.R15_SOIL_LOADER="<div class=\"salek-orig\" data-original=\"R15_SOIL_LOADER\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R15_SOIL_LOADER</div><div data-r15_soil_loader-body></div></div>";
SALEK_DRAWINGS.R16_PLUMBER="<div class=\"salek-orig\" data-original=\"R16_PLUMBER\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R16_PLUMBER</div><div data-r16_plumber-body></div></div>";
SALEK_DRAWINGS.R17_ELECTRICIAN="<div class=\"salek-orig\" data-original=\"R17_ELECTRICIAN\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R17_ELECTRICIAN</div><div data-r17_electrician-body></div></div>";
SALEK_DRAWINGS.R18_CARPENTER="<div class=\"salek-orig\" data-original=\"R18_CARPENTER\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R18_CARPENTER</div><div data-r18_carpenter-body></div></div>";
SALEK_DRAWINGS.R19_AC_TECH="<div class=\"salek-orig\" data-original=\"R19_AC_TECH\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R19_AC_TECH</div><div data-r19_ac_tech-body></div></div>";
SALEK_DRAWINGS.R20_SHOE_STORE="<div class=\"salek-orig\" data-original=\"R20_SHOE_STORE\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R20_SHOE_STORE</div><div data-r20_shoe_store-body></div></div>";
SALEK_DRAWINGS.R21_LEGUMES="<div class=\"salek-orig\" data-original=\"R21_LEGUMES\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R21_LEGUMES</div><div data-r21_legumes-body></div></div>";
SALEK_DRAWINGS.R22_PHARMACY="<div class=\"salek-orig\" data-original=\"R22_PHARMACY\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R22_PHARMACY</div><div data-r22_pharmacy-body></div></div>";
SALEK_DRAWINGS.R23_DELEGATE="<div class=\"salek-orig\" data-original=\"R23_DELEGATE\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R23_DELEGATE</div><div data-r23_delegate-body></div></div>";
SALEK_DRAWINGS.R24_INFLUENCER="<div class=\"salek-orig\" data-original=\"R24_INFLUENCER\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R24_INFLUENCER</div><div data-r24_influencer-body></div></div>";
SALEK_DRAWINGS.R26_WORK_TEAM="<div class=\"salek-orig\" data-original=\"R26_WORK_TEAM\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R26_WORK_TEAM</div><div data-r26_work_team-body></div></div>";
SALEK_DRAWINGS.R27_INVITE_TEAM="<div class=\"salek-orig\" data-original=\"R27_INVITE_TEAM\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R27_INVITE_TEAM</div><div data-r27_invite_team-body></div></div>";
SALEK_DRAWINGS.R28_ADMIN="<div class=\"salek-orig\" data-original=\"R28_ADMIN\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">نوع تسجيل R28_ADMIN</div><div data-r28_admin-body></div></div>";
SALEK_DRAWINGS.CODE_CELL="<div class=\"salek-orig\" data-original=\"CODE_CELL\" style=\"width:300px;max-width:100%;box-sizing:border-box\"><label style=\"font-weight:800\">خانة كود</label><input style=\"width:100%;padding:12px;border-radius:12px;box-sizing:border-box\" placeholder=\"خانة كود\"></div>";
SALEK_DRAWINGS.OTP_CODE="<div class=\"salek-orig\" data-original=\"OTP_CODE\" style=\"width:300px;max-width:100%;box-sizing:border-box\"><label style=\"font-weight:800\">كود التحقق</label><input style=\"width:100%;padding:12px;border-radius:12px;box-sizing:border-box\" placeholder=\"كود التحقق\"></div>";
SALEK_DRAWINGS.FIELD="<div class=\"salek-orig\" data-original=\"FIELD\" style=\"width:300px;max-width:100%;box-sizing:border-box\"><label style=\"font-weight:800\">خانة</label><input style=\"width:100%;padding:12px;border-radius:12px;box-sizing:border-box\" placeholder=\"خانة\"></div>";
SALEK_DRAWINGS.LABEL="<div class=\"salek-orig\" data-original=\"LABEL\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">عنوان خانة</div><div data-label-body></div></div>";

SALEK_DRAWINGS.COUNTER="<div class=\"salek-orig\" data-original=\"COUNTER\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">عداد</div><div data-counter-body></div></div>";
SALEK_DRAWINGS.GPS="<div class=\"salek-orig\" data-original=\"GPS\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">الموقع</div><div data-gps-body></div></div>";
SALEK_DRAWINGS.FLAG="<div class=\"salek-orig\" data-original=\"FLAG\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">علم الدولة</div><div data-flag-body></div></div>";
SALEK_DRAWINGS.COUNTRY_CODE="<div class=\"salek-orig\" data-original=\"COUNTRY_CODE\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">كود الدولة</div><div data-country_code-body></div></div>";
SALEK_DRAWINGS.PROFILE_IMG="<div class=\"salek-orig\" data-original=\"PROFILE_IMG\" style=\"width:110px;height:110px;border-radius:50%;overflow:hidden;background:#e2e8f0;color:#111;border:2px dashed #22c55e;display:flex;align-items:center;justify-content:center;font-size:44px\"><img data-profile-img style=\"width:100%;height:100%;object-fit:cover;display:none\"><span data-profile-empty>📷</span></div>";
SALEK_DRAWINGS.PHOTO_UPLOAD="<div class=\"salek-orig\" data-original=\"PHOTO_UPLOAD\" style=\"width:300px;max-width:100%;box-sizing:border-box;background:#fff;color:#111;border:2px dashed #22c55e;border-radius:14px;padding:12px;text-align:center\"><div data-photo-prev style=\"min-height:80px;display:flex;align-items:center;justify-content:center;font-size:40px\">📷</div><div style=\"font-weight:800\">ارفع صورة</div><input type=\"file\" accept=\"image/*\" data-photo-file style=\"width:100%\"></div>";
SALEK_DRAWINGS.ID_PHOTO="<div class=\"salek-orig\" data-original=\"ID_PHOTO\" style=\"width:300px;max-width:100%;box-sizing:border-box;background:#fff;color:#111;border:2px dashed #22c55e;border-radius:14px;padding:12px;text-align:center\"><div data-photo-prev style=\"min-height:80px;display:flex;align-items:center;justify-content:center;font-size:40px\">🪪</div><div style=\"font-weight:800\">صورة البطاقة</div><input type=\"file\" accept=\"image/*\" data-photo-file style=\"width:100%\"></div>";
SALEK_DRAWINGS.LICENSE_FIELD="<div class=\"salek-orig\" data-original=\"LICENSE_FIELD\" style=\"width:300px;max-width:100%;box-sizing:border-box\"><label style=\"font-weight:800\">خانة رخصة</label><input style=\"width:100%;padding:12px;border-radius:12px;box-sizing:border-box\" placeholder=\"خانة رخصة\"></div>";
SALEK_DRAWINGS.NAME_FIELD="<div class=\"salek-orig\" data-original=\"NAME_FIELD\" style=\"width:300px;max-width:100%;box-sizing:border-box\"><label style=\"font-weight:800\">الاسم</label><input style=\"width:100%;padding:12px;border-radius:12px;box-sizing:border-box\" placeholder=\"الاسم\"></div>";
SALEK_DRAWINGS.ADDRESS_FIELD="<div class=\"salek-orig\" data-original=\"ADDRESS_FIELD\" style=\"width:300px;max-width:100%;box-sizing:border-box\"><label style=\"font-weight:800\">العنوان</label><input style=\"width:100%;padding:12px;border-radius:12px;box-sizing:border-box\" placeholder=\"العنوان\"></div>";
SALEK_DRAWINGS.HOME_BTN="<button class=\"salek-orig\" data-original=\"HOME_BTN\" style=\"min-width:64px;padding:12px;border:0;border-radius:14px;background:#123a5c;color:#fff;font-weight:900\">الرئيسية</button>";
SALEK_DRAWINGS.WORK_BTN="<button class=\"salek-orig\" data-original=\"WORK_BTN\" style=\"min-width:64px;padding:12px;border:0;border-radius:14px;background:#123a5c;color:#fff;font-weight:900\">الشغل</button>";
SALEK_DRAWINGS.OTHER_BTN="<button class=\"salek-orig\" data-original=\"OTHER_BTN\" style=\"min-width:64px;padding:12px;border:0;border-radius:14px;background:#123a5c;color:#fff;font-weight:900\">أخرى</button>";
SALEK_DRAWINGS.WALLET_NUM="<div class=\"salek-orig\" data-original=\"WALLET_NUM\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">رقم المحفظة</div><div data-wallet_num-body></div></div>";
SALEK_DRAWINGS.BALANCE="<div class=\"salek-orig\" data-original=\"BALANCE\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">الرصيد</div><div data-balance-body></div></div>";
SALEK_DRAWINGS.TEAM_EARNINGS="<div class=\"salek-orig\" data-original=\"TEAM_EARNINGS\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">أرباح الفريق</div><div data-team_earnings-body></div></div>";
SALEK_DRAWINGS.REFERRAL_LINK="<div class=\"salek-orig\" data-original=\"REFERRAL_LINK\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">رابط الدعوة</div><div data-referral_link-body></div></div>";
SALEK_DRAWINGS.SHARE_BTN="<button class=\"salek-orig\" data-original=\"SHARE_BTN\" style=\"min-width:64px;padding:12px;border:0;border-radius:14px;background:#123a5c;color:#fff;font-weight:900\">مشاركة</button>";
SALEK_DRAWINGS.FAV_HEART="<button class=\"salek-orig\" data-original=\"FAV_HEART\" style=\"min-width:64px;padding:12px;border:0;border-radius:14px;background:#123a5c;color:#fff;font-weight:900\">المفضلة</button>";
SALEK_DRAWINGS.CART_BTN="<button class=\"salek-orig\" data-original=\"CART_BTN\" style=\"min-width:64px;padding:12px;border:0;border-radius:14px;background:#123a5c;color:#fff;font-weight:900\">السلة</button>";
SALEK_DRAWINGS.BACK_BTN="<button class=\"salek-orig\" data-original=\"BACK_BTN\" style=\"min-width:64px;padding:12px;border:0;border-radius:14px;background:#123a5c;color:#fff;font-weight:900\">رجوع</button>";
SALEK_DRAWINGS.SEARCH_FIELD="<div class=\"salek-orig\" data-original=\"SEARCH_FIELD\" style=\"width:300px;max-width:100%;box-sizing:border-box\"><label style=\"font-weight:800\">بحث</label><input style=\"width:100%;padding:12px;border-radius:12px;box-sizing:border-box\" placeholder=\"بحث\"></div>";
SALEK_DRAWINGS.OFFER_CARD="<div class=\"salek-orig\" data-original=\"OFFER_CARD\" style=\"width:300px;max-width:100%;box-sizing:border-box;background:#fff;color:#111;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden\"><div data-offer-imgs></div><div style=\"padding:12px\"><div data-offer-name style=\"font-weight:900\"></div><div data-offer-desc></div><div data-offer-price style=\"font-weight:900;color:#16a34a\"></div><div data-offer-time></div></div></div>";
SALEK_DRAWINGS.PRODUCT_CARD="<div class=\"salek-orig\" data-original=\"PRODUCT_CARD\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">كرت منتج</div><div data-product_card-body></div></div>";
SALEK_DRAWINGS.ORDER_CARD="<div class=\"salek-orig\" data-original=\"ORDER_CARD\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">كرت طلب</div><div data-order_card-body></div></div>";
SALEK_DRAWINGS.PIN="<div class=\"salek-orig\" data-original=\"PIN\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">دبوس المكان</div><div data-pin-body></div></div>";
SALEK_DRAWINGS.LIVE_TRACK="<div class=\"salek-orig\" data-original=\"LIVE_TRACK\" style=\"width:360px;max-width:100%;height:300px;background:#dbeafe;color:#111;border-radius:14px;display:flex;align-items:center;justify-content:center;font-weight:900\">📍 تتبع مباشر<div data-map-pin></div></div>";
SALEK_DRAWINGS.PICK_PLACE="<div class=\"salek-orig\" data-original=\"PICK_PLACE\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">مكان الاستلام</div><div data-pick_place-body></div></div>";
SALEK_DRAWINGS.DROP_PLACE="<div class=\"salek-orig\" data-original=\"DROP_PLACE\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">مكان التسليم</div><div data-drop_place-body></div></div>";
SALEK_DRAWINGS.A3_GENERAL_OFFERS="<div class=\"salek-orig\" data-original=\"A3_GENERAL_OFFERS\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">عروض عامة</div><div data-a3_general_offers-body></div></div>";
SALEK_DRAWINGS.A3_AD_HERE="<div class=\"salek-orig\" data-original=\"A3_AD_HERE\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">إعلان هنا</div><div data-a3_ad_here-body></div></div>";
SALEK_DRAWINGS.A3_NEARBY="<div class=\"salek-orig\" data-original=\"A3_NEARBY\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">القريب منك</div><div data-a3_nearby-body></div></div>";
SALEK_DRAWINGS.A3_END="<div class=\"salek-orig\" data-original=\"A3_END\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">الذيل</div><div data-a3_end-body></div></div>";
SALEK_DRAWINGS.A3_NAV_BTN="<button class=\"salek-orig\" data-original=\"A3_NAV_BTN\" style=\"min-width:64px;padding:12px;border:0;border-radius:14px;background:#123a5c;color:#fff;font-weight:900\">زر تنقل</button>";
SALEK_DRAWINGS.A3_BELL_PANEL="<div class=\"salek-orig\" data-original=\"A3_BELL_PANEL\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;border-radius:14px;padding:14px\"><div style=\"font-weight:900;text-align:center\">التنبيهات</div><div data-a3_bell_panel-body></div></div>";
SALEK_DRAWINGS.MAP="<div class=\"salek-map\" style=\"position:relative;width:100%;height:300px;overflow:hidden;border-radius:16px;background:#dbeafe\"><div class=\"salek-map-tiles\" style=\"position:absolute;inset:-50%\"></div><div class=\"salek-map-pin\" style=\"position:absolute;top:50%;left:50%;transform:translate(-50%,-100%);font-size:36px;z-index:2\">📍</div><button class=\"salek-map-gps\" style=\"position:absolute;bottom:12px;inset-inline-start:12px;z-index:2;border:0;border-radius:50%;width:48px;height:48px;background:#fff\">🎯</button><input class=\"salek-map-address\" placeholder=\"العنوان\" style=\"position:absolute;top:10px;right:10px;left:10px;z-index:2;padding:12px;border:0;border-radius:12px\"></div>";

window.A2_3_show=function(inp){var f=inp.files&&inp.files[0];if(!f)return;var rd=new FileReader();rd.onload=function(){var im=new Image();im.onload=function(){var c=document.createElement('canvas');var sc=Math.min(1,800/Math.max(im.width,im.height));c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);window._shopImg=c.toDataURL('image/jpeg',0.7);try{localStorage.setItem('salek_reg_photo',window._shopImg)}catch(e){}var box=document.querySelector('.A2_3');if(box)box.innerHTML='<img src="'+window._shopImg+'" style="width:100%;height:100%;object-fit:cover;border-radius:50%">';};im.src=rd.result;};rd.readAsDataURL(f);};

SALEK_DRAWINGS.A104_RESTAURANT_PAGE="<div class=\"salek-orig\" data-original=\"A104_RESTAURANT_PAGE\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff\"><div data-rest-img></div><div style=\"padding:14px\"><div data-rest-name style=\"font-weight:900;font-size:22px\"></div><div data-rest-info></div><div data-rest-offers></div><div data-rest-items></div></div><button class=\"sr-save\" data-rp-checkout onclick=\"salekCompleteOrder()\">إكمال الطلب</button></div>";

SALEK_DRAWINGS.SPECIAL_OFFERS="<div class=\"salek-orig\" data-original=\"SPECIAL_OFFERS\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;padding:14px\"><div style=\"font-weight:900;font-size:20px;text-align:center\">عروض خاصة</div><div data-special-list></div></div>";

SALEK_DRAWINGS.RESTAURANT_ACCOUNT="<div class=\"salek-orig\" data-original=\"RESTAURANT_ACCOUNT\" style=\"width:360px;max-width:100%;box-sizing:border-box;background:#0b1c2c;color:#fff;padding:14px\"><div data-rest-img></div><div data-rest-name style=\"font-weight:900;font-size:20px\"></div><div data-account-sections></div></div>";

// ختم ظابط الأصول على الأصل الجديد
window.SALEK_OFFICER_STAMPS=window.SALEK_OFFICER_STAMPS||{};




SALEK_DRAWINGS.REST_HEAD="<div data-header=\"1\" class=\"so-head salek-header\" style=\"background:#07182b;display:flex;justify-content:space-between;align-items:center;padding:14px;box-sizing:border-box\"><button class=\"so-btn\" onclick=\"salekOrdersClose()\">← رجوع</button><h1 style=\"color:#22c55e;font-size:22px\"><span data-head-title></span> 🔔<span class=\"so-badge\" style=\"background:red\" data-head-mine></span></h1><span>🔔<span class=\"so-badge\" style=\"background:green\" data-head-all></span></span></div>";

SALEK_OFFICER_STAMPS.REST_HEAD={officer:'ظابط الأصول',soldier:'عسكرى الأصول والرسومات',at:'2026-12-29',sealed:true};

SALEK_DRAWINGS.ORDER_CARD="<div class=\"so-card\"><h3 data-oc-title></h3><p data-oc-customer></p><div data-oc-items></div><p data-oc-pay></p><p data-oc-prep></p><div data-oc-times></div><p data-oc-reason></p><div data-oc-actions></div></div>";
SALEK_OFFICER_STAMPS.ORDER_CARD={officer:'ظابط الأصول',soldier:'عسكرى الأصول والرسومات',at:'2026-12-29',sealed:true};

SALEK_DRAWINGS.RESTAURANT_ACCOUNT="<div class=\"salek-orig\" style=\"width:100%;box-sizing:border-box\"><div class=\"sr-card\"><div data-rest-img></div><h2 data-rest-name></h2></div><div data-account-sections></div></div>";
SALEK_OFFICER_STAMPS.RESTAURANT_ACCOUNT={officer:'ظابط الأصول',soldier:'عسكرى الأصول والرسومات',at:'2026-12-29',sealed:true};

SALEK_DRAWINGS.REST_DATA="<div class=\"sr-card\"><div data-rd-img></div><h3 data-rd-name></h3><p data-rd-type></p><p data-rd-address></p><p data-rd-phone></p><p data-rd-wallet></p><div data-rd-fields></div><p>بيانات بس، مفيهاش تعديل</p></div>";
if(window.salekOfficerStamp)salekOfficerStamp('REST_DATA');

SALEK_DRAWINGS.REST_ITEMS="<div><div data-ri-list></div><div class=\"sr-card\"><h3>إضافة صنف</h3><input class=\"sr-in\" data-it-name placeholder=\"اسم الصنف\"><input class=\"sr-in\" data-it-price type=\"number\" placeholder=\"السعر\"><select class=\"sr-in\" data-it-prep></select><button class=\"sr-save\" onclick=\"salekAddItem()\">حفظ الصنف</button></div></div>";
if(window.salekOfficerStamp)salekOfficerStamp('REST_ITEMS');

SALEK_DRAWINGS.REST_ITEMS="<div><div data-ri-list></div><div class=\"sr-card\"><h3>إضافة صنف</h3><b>صورة الصنف</b><input class=\"sr-in\" data-it-img type=\"file\" accept=\"image/*\" onchange=\"salekItemImgPreview(this)\"><div data-it-img-prev></div><input class=\"sr-in\" data-it-name placeholder=\"اسم الصنف\"><input class=\"sr-in\" data-it-price type=\"number\" placeholder=\"السعر\"><select class=\"sr-in\" data-it-prep></select><button class=\"sr-save\" onclick=\"salekAddItem()\">حفظ الصنف</button></div></div>";
if(window.salekOfficerStamp)salekOfficerStamp('REST_ITEMS');

SALEK_DRAWINGS.REST_OFFERS="<div><h2 class=\"sr-center\" data-of-title></h2><div data-of-list></div><div class=\"sr-card\"><h3>إضافة عرض</h3><b>صور العرض</b><input class=\"sr-in\" data-offer-kind=\"qo\" data-qo-imgs data-salek-file=\"1\" type=\"file\" style=\"display:none\" accept=\"image/*\" multiple onchange=\"salekPreviewImgs(this)\"><div data-prev data-offer-kind=\"qo\" onclick=\"this.previousElementSibling.click()\" style=\"height:180px;border:2px dashed #22c55e;border-radius:14px;overflow:hidden;display:flex;align-items:center;justify-content:center;color:#16a34a;font-weight:900;font-size:20px;margin:6px 0;cursor:pointer\">اضغط هنا لاختيار صورة العرض</div><input class=\"sr-in\" data-qo-name placeholder=\"اسم العرض\"><textarea class=\"sr-in\" data-qo-specs placeholder=\"مواصفات العرض\"></textarea><b>اختار نوع العرض</b><div><label><input type=\"radio\" name=\"qoType\" value=\"days\" checked onchange=\"salekQoType()\"> بالأيام</label> <label><input type=\"radio\" name=\"qoType\" value=\"hours\" onchange=\"salekQoType()\"> بالساعات</label></div><div data-qo-days><b>من</b><select class=\"sr-in\" data-qo-from-day><option>السبت</option><option>الأحد</option><option>الاثنين</option><option>الثلاثاء</option><option>الأربعاء</option><option>الخميس</option><option>الجمعة</option></select><b>إلى</b><select class=\"sr-in\" data-qo-to-day><option>السبت</option><option>الأحد</option><option>الاثنين</option><option>الثلاثاء</option><option>الأربعاء</option><option>الخميس</option><option>الجمعة</option></select></div><div data-qo-hours style=\"display:none\"><b>من</b><input class=\"sr-in\" data-qo-from-hour type=\"time\"><b>إلى</b><input class=\"sr-in\" data-qo-to-hour type=\"time\"></div><button class=\"sr-save\" onclick=\"salekAddQOffer()\">اتمام العرض</button></div></div>";
if(window.salekOfficerStamp)salekOfficerStamp('REST_OFFERS');

SALEK_DRAWINGS.REST_PRIVATE_OFFERS="<div><h2 class=\"sr-center\" data-of-title></h2><div data-of-list></div><div class=\"sr-card\"><h3>إضافة عرض خاص</h3><b>صور العرض</b><input class=\"sr-in\" data-offer-kind=\"po\" data-po-imgs data-salek-file=\"1\" type=\"file\" style=\"display:none\" accept=\"image/*\" multiple onchange=\"salekPreviewImgs(this)\"><div data-prev data-offer-kind=\"po\" onclick=\"this.previousElementSibling.click()\" style=\"height:180px;border:2px dashed #22c55e;border-radius:14px;overflow:hidden;display:flex;align-items:center;justify-content:center;color:#16a34a;font-weight:900;font-size:20px;margin:6px 0;cursor:pointer\">اضغط هنا لاختيار صورة العرض</div><input class=\"sr-in\" data-po-name placeholder=\"اسم العرض\"><textarea class=\"sr-in\" data-po-specs placeholder=\"مواصفات العرض\"></textarea><b>اختار نوع العرض</b><div><label><input type=\"radio\" name=\"poType\" value=\"days\" checked onchange=\"salekPoType()\"> بالأيام</label> <label><input type=\"radio\" name=\"poType\" value=\"hours\" onchange=\"salekPoType()\"> بالساعات</label></div><div data-po-days><b>من</b><select class=\"sr-in\" data-po-from-day><option>السبت</option><option>الأحد</option><option>الاثنين</option><option>الثلاثاء</option><option>الأربعاء</option><option>الخميس</option><option>الجمعة</option></select><b>إلى</b><select class=\"sr-in\" data-po-to-day><option>السبت</option><option>الأحد</option><option>الاثنين</option><option>الثلاثاء</option><option>الأربعاء</option><option>الخميس</option><option>الجمعة</option></select></div><div data-po-hours style=\"display:none\"><b>من</b><input class=\"sr-in\" data-po-from-hour type=\"time\"><b>إلى</b><input class=\"sr-in\" data-po-to-hour type=\"time\"></div><button class=\"sr-save\" onclick=\"salekAddPrivateOffer()\">اتمام العرض الخاص</button></div></div>";
if(window.salekOfficerStamp)salekOfficerStamp('REST_PRIVATE_OFFERS');

SALEK_DRAWINGS.REST_SCHEDULE="<div class=\"sr-card\"><label><input type=\"radio\" name=\"sch\" checked> موعد واحد</label> <label><input type=\"radio\" name=\"sch\"> مواعيد متكررة</label><input class=\"sr-in\" data-sch-from type=\"time\"><input class=\"sr-in\" data-sch-to type=\"time\"><div data-sch-days></div><button class=\"sr-save\" onclick=\"salekSaveSchedule()\">حفظ المواعيد</button><div data-sch-card></div></div>";
if(window.salekOfficerStamp)salekOfficerStamp('REST_SCHEDULE');

SALEK_DRAWINGS.REST_BRANCHES="<div><div data-br-main></div><div class=\"sr-card\"><h3>إضافة فرع جديد</h3><input class=\"sr-in\" data-br-name placeholder=\"اسم الفرع\"><input class=\"sr-in\" data-br-phone placeholder=\"هاتف الفرع\"><input class=\"sr-in\" data-br-addr placeholder=\"عنوان الفرع\"><input class=\"sr-in\" data-br-pass type=\"password\" maxlength=\"6\" placeholder=\"باسورد الفرع 6 أرقام\"><input class=\"sr-in\" data-br-sec type=\"password\" maxlength=\"4\" placeholder=\"رقم أمان الفرع 4 أرقام\"><button class=\"sr-save\" onclick=\"salekSaveBranch()\">حفظ الفرع</button><div data-br-card></div></div></div>";
if(window.salekOfficerStamp)salekOfficerStamp('REST_BRANCHES');

SALEK_DRAWINGS.REST_SETTINGS="<div class=\"sr-card\"><p>السجل التجارى والبطاقة الضريبية والشهادة الصحية ورقم الهاتف والعنوان ثابتين ما يتعدلوش</p><button class=\"sr-save\" style=\"background:#dc2626;color:#fff\" onclick=\"salekDeleteMyAccount()\">حذف الحساب وفك الرقم والهاتف</button><input class=\"sr-in\" data-set-name placeholder=\"اسم المطعم\"><input class=\"sr-in\" type=\"password\" placeholder=\"الباسورد الجديد\"><button class=\"sr-save\" onclick=\"salekChicBox('اتحفظ')\">حفظ</button></div>";
if(window.salekOfficerStamp)salekOfficerStamp('REST_SETTINGS');

SALEK_DRAWINGS.REST_SHARE="<div class=\"sr-card\"><h3>مشاركة المطعم</h3><p>رابط مطعمك اللى بيبنى فريقك</p><input class=\"sr-in\" data-share-link readonly><button class=\"sr-save\" onclick=\"salekCopyShare()\">نسخ الرابط</button></div>";
if(window.salekOfficerStamp)salekOfficerStamp('REST_SHARE');

SALEK_DRAWINGS.REST_ADS_SLOT="<div class=\"sr-card\"><h3 data-ads-title></h3></div>";
if(window.salekOfficerStamp)salekOfficerStamp('REST_ADS_SLOT');

SALEK_DRAWINGS.REST_LIST="<div><h2 class=\"sr-center\">كل المطاعم فى منطقتك</h2><div data-rest-list></div></div>";
if(window.salekOfficerStamp)salekOfficerStamp('REST_LIST');

SALEK_DRAWINGS.REST_ITEM_CARD="<div class=\"sr-card\"><div data-ic-img></div><h3 data-ic-name></h3><div class=\"sr-price\" data-ic-price></div><p data-ic-prep></p><div data-ic-qty></div></div>";
if(window.salekOfficerStamp)salekOfficerStamp('REST_ITEM_CARD');

SALEK_DRAWINGS.A104_RESTAURANT_PAGE="<div><div class=\"sr-card\"><div data-rp-img></div><h2 data-rp-name></h2><div data-rp-meta></div><div data-rp-open></div><div data-rp-rate></div></div><h2 class=\"sr-center\">العروض القائمة</h2><div data-rp-offers></div><div data-rp-private></div><h2 class=\"sr-center\">الأصناف</h2><div data-rp-items></div></div>";
if(window.salekOfficerStamp)salekOfficerStamp('A104_RESTAURANT_PAGE');

SALEK_DRAWINGS.BRANCH_FORM="<div class=\"sr-card\"><h3>الفروع</h3><div data-branch-form></div></div>";
if(window.salekOfficerStamp)salekOfficerStamp('BRANCH_FORM');

if(SALEK_DRAWINGS.A104_RESTAURANT_PAGE&&SALEK_DRAWINGS.A104_RESTAURANT_PAGE.indexOf('data-rp-checkout')<0){
 SALEK_DRAWINGS.A104_RESTAURANT_PAGE=SALEK_DRAWINGS.A104_RESTAURANT_PAGE.replace(/<\/div>$/,'<button class="sr-save" data-rp-checkout onclick="salekCompleteOrder()">إكمال الطلب</button></div>');}
SALEK_DRAWINGS.REST_ACCOUNT_ADS="<h2 style=\"text-align:center\">حساب المطعم</h2><button id=\"restAdsBack\" style=\"padding:12px 28px;border-radius:14px;border:0;background:#22c55e;color:#fff;font-weight:900\">رجوع</button><div style=\"background:#fff;color:#111;border-radius:16px;padding:14px;margin:14px 0\"><b>💰 رصيد التطبيق</b><div id=\"restWalletInfo\"></div><input id=\"restChargeCode\" placeholder=\"كود الشحن\" dir=\"ltr\" style=\"width:100%;padding:12px;margin:8px 0;text-align:center\"><button id=\"restChargeBtn\" style=\"width:100%;padding:14px;border-radius:14px;border:0;background:#22c55e;color:#fff;font-weight:900\">اشحن بالكود</button></div><button id=\"restMakeAd\" style=\"display:block;width:100%;margin:14px 0;padding:16px;border-radius:16px;border:0;background:#f59e0b;color:#111;font-size:18px;font-weight:900\">📣 اعمل إعلان</button><div id=\"restAdForm\" style=\"display:none;background:linear-gradient(180deg,#ffffff,#fbfcfe);color:#111;border-radius:22px;padding:20px 18px;margin:14px 0;box-shadow:0 10px 30px rgba(2,20,40,.18);border:1px solid #e8eef6\"><div style=\"text-align:center;margin-bottom:14px\"><div style=\"font-size:30px\">📣</div><b style=\"font-size:20px;color:#0b1b2e\">اعمل إعلانك</b><div style=\"color:#64748b;font-size:13px;margin-top:4px\">املأ البيانات وابعتها للإدارة، والسعر يوصلك فى إعلاناتى</div></div><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">نص الإعلان</label><input id=\"restAdText\" placeholder=\"اكتب إعلانك هنا\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">نوع الإعلان</label><select id=\"restAdType\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box\"><option value=\"writing\">✍️ كتابة</option><option value=\"image\">🖼️ صورة</option><option value=\"video\">🎬 فيديو</select><div id=\"restAdImageBox\" style=\"display:none\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155\">صورة الإعلان</label><input type=\"file\" id=\"restAdImage\" accept=\"image/*\" style=\"width:100%;padding:12px;margin:6px 0 14px;border:1.5px dashed #cbd5e1;border-radius:14px;background:#f7f9fc;box-sizing:border-box\"><img id=\"restAdImagePrev\" style=\"display:none;width:100%;border-radius:16px;margin-bottom:14px\"></div><div id=\"restAdVideoBox\" style=\"display:none\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155\">فيديو الإعلان</label><input type=\"file\" id=\"restAdVideo\" accept=\"video/*\" style=\"width:100%;padding:12px;margin:6px 0 14px;border:1.5px dashed #cbd5e1;border-radius:14px;background:#f7f9fc;box-sizing:border-box\"><video id=\"restAdVideoPrev\" controls style=\"display:none;width:100%;border-radius:16px;margin-bottom:14px\"></video></div><div id=\"restAdWriteBox\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155\">اختار شيت الكتابة</label><div style=\"display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 12px\"><button type=\"button\" data-tpl=\"ذهبي فاخر\" data-bg=\"linear-gradient(135deg,#1a1205,#3a2a08)\" data-fg=\"#f5c542\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#1a1205,#3a2a08);color:#f5c542;font-weight:900;font-size:13px\">ذهبي فاخر</button><button type=\"button\" data-tpl=\"أخضر سالك\" data-bg=\"linear-gradient(135deg,#052e16,#16a34a)\" data-fg=\"#ffffff\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#052e16,#16a34a);color:#ffffff;font-weight:900;font-size:13px\">أخضر سالك</button><button type=\"button\" data-tpl=\"أحمر عرض\" data-bg=\"linear-gradient(135deg,#7f1d1d,#ef4444)\" data-fg=\"#ffffff\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#7f1d1d,#ef4444);color:#ffffff;font-weight:900;font-size:13px\">أحمر عرض</button><button type=\"button\" data-tpl=\"أزرق ليلى\" data-bg=\"linear-gradient(135deg,#0b1b2e,#123a5c)\" data-fg=\"#7dd3fc\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#0b1b2e,#123a5c);color:#7dd3fc;font-weight:900;font-size:13px\">أزرق ليلى</button><button type=\"button\" data-tpl=\"وردى\" data-bg=\"linear-gradient(135deg,#831843,#ec4899)\" data-fg=\"#ffffff\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#831843,#ec4899);color:#ffffff;font-weight:900;font-size:13px\">وردى</button><button type=\"button\" data-tpl=\"أبيض نضيف\" data-bg=\"linear-gradient(135deg,#ffffff,#eef2f7)\" data-fg=\"#0b1b2e\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#ffffff,#eef2f7);color:#0b1b2e;font-weight:900;font-size:13px\">أبيض نضيف</button></div><div id=\"restAdWritePrev\" style=\"border-radius:18px;padding:28px 16px;text-align:center;font-size:24px;font-weight:900;background:linear-gradient(135deg,#052e16,#16a34a);color:#fff;margin-bottom:14px;min-height:40px\">إعلانك هيظهر هنا</div></div><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">وقت الإعلان</label><select id=\"restAdStartType\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box\"><option value=\"now\">يبدأ الآن بعد الموافقة والدفع</option><option value=\"scheduled\">يبدأ فى وقت أختاره</option></select><input type=\"datetime-local\" id=\"restAdStartAt\" style=\"display:none;width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box\"><div style=\"display:flex;gap:12px\"><div style=\"flex:1\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">كام يوم</label><input type=\"number\" id=\"restAdDays\" min=\"1\" value=\"1\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box;text-align:center\"></div><div style=\"flex:1\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">كام مرة فى اليوم</label><input type=\"number\" id=\"restAdTimes\" min=\"1\" value=\"1\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box;text-align:center\"></div></div><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">وقته بالثانية كل مرة</label><input type=\"number\" id=\"restAdSeconds\" min=\"1\" value=\"7\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box;text-align:center\"><button id=\"restSendAd\" style=\"width:100%;padding:16px;border-radius:16px;border:0;background:linear-gradient(135deg,#22c55e,#16a34a);color:#fff;font-size:18px;font-weight:900;box-shadow:0 8px 20px rgba(34,197,94,.35)\">ابعت للإدارة</button></div><button id=\"restMyAdsBtn\" style=\"display:block;width:100%;margin:14px 0;padding:16px;border-radius:16px;border:0;background:#123a5c;color:#fff;font-size:18px;font-weight:900\">📣 إعلاناتى</button><div id=\"restMyAds\" style=\"display:none\"></div>"
if(window.salekOfficerStamp)salekOfficerStamp('REST_ACCOUNT_ADS');

SALEK_DRAWINGS.REST_MAKE_AD="<div id=\"restAdForm\" style=\"display:none;background:linear-gradient(180deg,#ffffff,#fbfcfe);color:#111;border-radius:22px;padding:20px 18px;margin:14px 0;box-shadow:0 10px 30px rgba(2,20,40,.18);border:1px solid #e8eef6\"><div style=\"text-align:center;margin-bottom:14px\"><div style=\"font-size:30px\">📣</div><b style=\"font-size:20px;color:#0b1b2e\">اعمل إعلانك</b><div style=\"color:#64748b;font-size:13px;margin-top:4px\">املأ البيانات وابعتها للإدارة، والسعر يوصلك فى إعلاناتى</div></div><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">نص الإعلان</label><input id=\"restAdText\" placeholder=\"اكتب إعلانك هنا\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">نوع الإعلان</label><select id=\"restAdType\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box\"><option value=\"writing\">✍️ كتابة</option><option value=\"image\">🖼️ صورة</option><option value=\"video\">🎬 فيديو</select><div id=\"restAdImageBox\" style=\"display:none\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155\">صورة الإعلان</label><input type=\"file\" id=\"restAdImage\" accept=\"image/*\" style=\"width:100%;padding:12px;margin:6px 0 14px;border:1.5px dashed #cbd5e1;border-radius:14px;background:#f7f9fc;box-sizing:border-box\"><img id=\"restAdImagePrev\" style=\"display:none;width:100%;border-radius:16px;margin-bottom:14px\"></div><div id=\"restAdVideoBox\" style=\"display:none\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155\">فيديو الإعلان</label><input type=\"file\" id=\"restAdVideo\" accept=\"video/*\" style=\"width:100%;padding:12px;margin:6px 0 14px;border:1.5px dashed #cbd5e1;border-radius:14px;background:#f7f9fc;box-sizing:border-box\"><video id=\"restAdVideoPrev\" controls style=\"display:none;width:100%;border-radius:16px;margin-bottom:14px\"></video></div><div id=\"restAdWriteBox\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155\">اختار شيت الكتابة</label><div style=\"display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 12px\"><button type=\"button\" data-tpl=\"ذهبي فاخر\" data-bg=\"linear-gradient(135deg,#1a1205,#3a2a08)\" data-fg=\"#f5c542\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#1a1205,#3a2a08);color:#f5c542;font-weight:900;font-size:13px\">ذهبي فاخر</button><button type=\"button\" data-tpl=\"أخضر سالك\" data-bg=\"linear-gradient(135deg,#052e16,#16a34a)\" data-fg=\"#ffffff\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#052e16,#16a34a);color:#ffffff;font-weight:900;font-size:13px\">أخضر سالك</button><button type=\"button\" data-tpl=\"أحمر عرض\" data-bg=\"linear-gradient(135deg,#7f1d1d,#ef4444)\" data-fg=\"#ffffff\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#7f1d1d,#ef4444);color:#ffffff;font-weight:900;font-size:13px\">أحمر عرض</button><button type=\"button\" data-tpl=\"أزرق ليلى\" data-bg=\"linear-gradient(135deg,#0b1b2e,#123a5c)\" data-fg=\"#7dd3fc\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#0b1b2e,#123a5c);color:#7dd3fc;font-weight:900;font-size:13px\">أزرق ليلى</button><button type=\"button\" data-tpl=\"وردى\" data-bg=\"linear-gradient(135deg,#831843,#ec4899)\" data-fg=\"#ffffff\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#831843,#ec4899);color:#ffffff;font-weight:900;font-size:13px\">وردى</button><button type=\"button\" data-tpl=\"أبيض نضيف\" data-bg=\"linear-gradient(135deg,#ffffff,#eef2f7)\" data-fg=\"#0b1b2e\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#ffffff,#eef2f7);color:#0b1b2e;font-weight:900;font-size:13px\">أبيض نضيف</button></div><div id=\"restAdWritePrev\" style=\"border-radius:18px;padding:28px 16px;text-align:center;font-size:24px;font-weight:900;background:linear-gradient(135deg,#052e16,#16a34a);color:#fff;margin-bottom:14px;min-height:40px\">إعلانك هيظهر هنا</div></div><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">وقت الإعلان</label><select id=\"restAdStartType\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box\"><option value=\"now\">يبدأ الآن بعد الموافقة والدفع</option><option value=\"scheduled\">يبدأ فى وقت أختاره</option></select><input type=\"datetime-local\" id=\"restAdStartAt\" style=\"display:none;width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box\"><div style=\"display:flex;gap:12px\"><div style=\"flex:1\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">كام يوم</label><input type=\"number\" id=\"restAdDays\" min=\"1\" value=\"1\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box;text-align:center\"></div><div style=\"flex:1\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">كام مرة فى اليوم</label><input type=\"number\" id=\"restAdTimes\" min=\"1\" value=\"1\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box;text-align:center\"></div></div><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">وقته بالثانية كل مرة</label><input type=\"number\" id=\"restAdSeconds\" min=\"1\" value=\"7\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box;text-align:center\"><button id=\"restSendAd\" style=\"width:100%;padding:16px;border-radius:16px;border:0;background:linear-gradient(135deg,#22c55e,#16a34a);color:#fff;font-size:18px;font-weight:900;box-shadow:0 8px 20px rgba(34,197,94,.35)\">ابعت للإدارة</button></div>";
if(window.salekOfficerStamp)salekOfficerStamp('REST_MAKE_AD');

// D413 صندوق الإشعار الشيك - مكانه فوق كل الشاشات - صحابه الإشعارات - مختوم من الظابط
SALEK_DRAWINGS.CHIC_BOX='<div data-d="D413" data-place="فوق كل الشاشات" data-owner="الإشعارات" style="position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px"><div style="background:#fff;border-radius:22px;padding:22px;max-width:320px;width:100%;text-align:center;color:#111;box-shadow:0 18px 50px rgba(0,0,0,.35)"><div style="font-size:36px">🔔</div><p data-chic-msg style="font-size:19px;font-weight:800;line-height:1.7;margin:10px 0 18px;white-space:pre-line"></p><button data-chic-ok style="background:#16a34a;color:#fff;border:0;border-radius:14px;padding:13px 44px;font-size:18px;font-weight:900;cursor:pointer">حسنًا</button></div></div>';
window.SALEK_OFFICER_STAMPS=window.SALEK_OFFICER_STAMPS||{};
SALEK_OFFICER_STAMPS.CHIC_BOX={d:'D413',place:'فوق كل الشاشات',owner:'الإشعارات',sealed:true};

// استدعاء D413 من الأصول لكل الشاشات
window.salekChicBox=function(msg,cb){var holder=document.createElement('div');
holder.innerHTML=SALEK_DRAWINGS.CHIC_BOX;var o=holder.firstElementChild;
o.querySelector('[data-chic-msg]').textContent=msg;
o.querySelector('[data-chic-ok]').onclick=function(){o.remove();if(cb)cb();};
o.onclick=function(e){if(e.target===o)o.remove();};
document.body.appendChild(o);};

// رسومات الطلبات اتلمت من بره ودخلت الأصول مختومة
SALEK_DRAWINGS.ORD_BELL='<span data-d="D414" data-place="هيدر الرئيسية" data-owner="طلبات المطعم" style="font-size:32px;cursor:pointer" onclick="salekRestNotifs&&salekRestNotifs(\'mine\')">🔔<span class="so-badge">{{n}}</span></span>';
SALEK_DRAWINGS.ORD_EMPTY='<p data-d="D415" data-place="شاشة الطلبات" data-owner="طلبات المطعم" style="text-align:center">{{msg}}</p>';
SALEK_DRAWINGS.ORD_READY='<div data-d="D416" data-place="كارت الطلب" data-owner="طلبات المطعم" style="text-align:center;font-weight:900;color:#16a34a">تم تجهيز الطلب · {{at}}<br>وصل إشعار للسائق</div>';
SALEK_DRAWINGS.ORD_FINISH='<div data-d="D417" data-place="كارت الطلب" data-owner="طلبات المطعم" style="text-align:center;font-weight:900">اطلب كود إنهاء الطلب من العميل</div>';
SALEK_DRAWINGS.CART_FLOAT='<span data-d="D418" data-place="فوق ذيل مطعمى" data-owner="سلة المطعم"><button class="so-float" onclick="salekCartOpen()">🛒</button><button class="so-btn so-red" onclick="document.getElementById(\'cartBox\').innerHTML=\'\'">✕</button></span>';
SALEK_DRAWINGS.ORD_SHEET_BTN='<button data-d="D419" data-place="حسابى المطعم" data-owner="طلبات المطعم" class="sr-btn" onclick="document.getElementById(\'salekRest\').style.display=\'none\';salekOrderSheet()">شيت الطلب</button>';
SALEK_DRAWINGS.ORD_SHEET_CARD='<div data-d="D420" data-place="شيت الطلب" data-owner="طلبات المطعم" class="so-card"><pre style="white-space:pre-wrap">{{json}}</pre></div>';
[['ORD_BELL','D414','هيدر الرئيسية'],['ORD_EMPTY','D415','شاشة الطلبات'],['ORD_READY','D416','كارت الطلب'],['ORD_FINISH','D417','كارت الطلب'],['CART_FLOAT','D418','فوق ذيل مطعمى'],['ORD_SHEET_BTN','D419','حسابى المطعم'],['ORD_SHEET_CARD','D420','شيت الطلب']].forEach(function(x){SALEK_OFFICER_STAMPS[x[0]]={d:x[1],place:x[2],owner:'طلبات المطعم',sealed:true};});

// من نسخة 200
SALEK_DRAWINGS.REST_ACCOUNT_ADS="<h2 style=\"text-align:center\">حساب المطعم</h2><button id=\"restAdsBack\" style=\"padding:12px 28px;border-radius:14px;border:0;background:#22c55e;color:#fff;font-weight:900\">رجوع</button><div style=\"background:#fff;color:#111;border-radius:16px;padding:14px;margin:14px 0\"><b>💰 رصيد التطبيق</b><div id=\"restWalletInfo\"></div><input id=\"restChargeCode\" placeholder=\"كود الشحن\" dir=\"ltr\" style=\"width:100%;padding:12px;margin:8px 0;text-align:center\"><button id=\"restChargeBtn\" style=\"width:100%;padding:14px;border-radius:14px;border:0;background:#22c55e;color:#fff;font-weight:900\">اشحن بالكود</button></div><button id=\"restMakeAd\" style=\"display:block;width:100%;margin:14px 0;padding:16px;border-radius:16px;border:0;background:#f59e0b;color:#111;font-size:18px;font-weight:900\">📣 اعمل إعلان</button><div id=\"restAdForm\" style=\"display:none;background:linear-gradient(180deg,#ffffff,#fbfcfe);color:#111;border-radius:22px;padding:20px 18px;margin:14px 0;box-shadow:0 10px 30px rgba(2,20,40,.18);border:1px solid #e8eef6\"><div style=\"text-align:center;margin-bottom:14px\"><div style=\"font-size:30px\">📣</div><b style=\"font-size:20px;color:#0b1b2e\">اعمل إعلانك</b><div style=\"color:#64748b;font-size:13px;margin-top:4px\">املأ البيانات وابعتها للإدارة، والسعر يوصلك فى إعلاناتى</div></div><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">نص الإعلان</label><input id=\"restAdText\" placeholder=\"اكتب إعلانك هنا\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">نوع الإعلان</label><select id=\"restAdType\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box\"><option value=\"writing\">✍️ كتابة</option><option value=\"image\">🖼️ صورة</option><option value=\"video\">🎬 فيديو</select><div id=\"restAdImageBox\" style=\"display:none\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155\">صورة الإعلان</label><input type=\"file\" id=\"restAdImage\" accept=\"image/*\" style=\"width:100%;padding:12px;margin:6px 0 14px;border:1.5px dashed #cbd5e1;border-radius:14px;background:#f7f9fc;box-sizing:border-box\"><img id=\"restAdImagePrev\" style=\"display:none;width:100%;border-radius:16px;margin-bottom:14px\"></div><div id=\"restAdVideoBox\" style=\"display:none\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155\">فيديو الإعلان</label><input type=\"file\" id=\"restAdVideo\" accept=\"video/*\" style=\"width:100%;padding:12px;margin:6px 0 14px;border:1.5px dashed #cbd5e1;border-radius:14px;background:#f7f9fc;box-sizing:border-box\"><video id=\"restAdVideoPrev\" controls style=\"display:none;width:100%;border-radius:16px;margin-bottom:14px\"></video></div><div id=\"restAdWriteBox\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155\">اختار شيت الكتابة</label><div style=\"display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 12px\"><button type=\"button\" data-tpl=\"ذهبي فاخر\" data-bg=\"linear-gradient(135deg,#1a1205,#3a2a08)\" data-fg=\"#f5c542\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#1a1205,#3a2a08);color:#f5c542;font-weight:900;font-size:13px\">ذهبي فاخر</button><button type=\"button\" data-tpl=\"أخضر سالك\" data-bg=\"linear-gradient(135deg,#052e16,#16a34a)\" data-fg=\"#ffffff\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#052e16,#16a34a);color:#ffffff;font-weight:900;font-size:13px\">أخضر سالك</button><button type=\"button\" data-tpl=\"أحمر عرض\" data-bg=\"linear-gradient(135deg,#7f1d1d,#ef4444)\" data-fg=\"#ffffff\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#7f1d1d,#ef4444);color:#ffffff;font-weight:900;font-size:13px\">أحمر عرض</button><button type=\"button\" data-tpl=\"أزرق ليلى\" data-bg=\"linear-gradient(135deg,#0b1b2e,#123a5c)\" data-fg=\"#7dd3fc\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#0b1b2e,#123a5c);color:#7dd3fc;font-weight:900;font-size:13px\">أزرق ليلى</button><button type=\"button\" data-tpl=\"وردى\" data-bg=\"linear-gradient(135deg,#831843,#ec4899)\" data-fg=\"#ffffff\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#831843,#ec4899);color:#ffffff;font-weight:900;font-size:13px\">وردى</button><button type=\"button\" data-tpl=\"أبيض نضيف\" data-bg=\"linear-gradient(135deg,#ffffff,#eef2f7)\" data-fg=\"#0b1b2e\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#ffffff,#eef2f7);color:#0b1b2e;font-weight:900;font-size:13px\">أبيض نضيف</button></div><div id=\"restAdWritePrev\" style=\"border-radius:18px;padding:28px 16px;text-align:center;font-size:24px;font-weight:900;background:linear-gradient(135deg,#052e16,#16a34a);color:#fff;margin-bottom:14px;min-height:40px\">إعلانك هيظهر هنا</div></div><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">وقت الإعلان</label><select id=\"restAdStartType\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box\"><option value=\"now\">يبدأ الآن بعد الموافقة والدفع</option><option value=\"scheduled\">يبدأ فى وقت أختاره</option></select><input type=\"datetime-local\" id=\"restAdStartAt\" style=\"display:none;width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box\"><div style=\"display:flex;gap:12px\"><div style=\"flex:1\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">كام يوم</label><input type=\"number\" id=\"restAdDays\" min=\"1\" value=\"1\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box;text-align:center\"></div><div style=\"flex:1\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">كام مرة فى اليوم</label><input type=\"number\" id=\"restAdTimes\" min=\"1\" value=\"1\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box;text-align:center\"></div></div><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">وقته بالثانية كل مرة</label><input type=\"number\" id=\"restAdSeconds\" min=\"1\" value=\"7\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box;text-align:center\"><button id=\"restSendAd\" style=\"width:100%;padding:16px;border-radius:16px;border:0;background:linear-gradient(135deg,#22c55e,#16a34a);color:#fff;font-size:18px;font-weight:900;box-shadow:0 8px 20px rgba(34,197,94,.35)\">ابعت للإدارة</button></div><button id=\"restMyAdsBtn\" style=\"display:block;width:100%;margin:14px 0;padding:16px;border-radius:16px;border:0;background:#123a5c;color:#fff;font-size:18px;font-weight:900\">📣 إعلاناتى</button><div id=\"restMyAds\" style=\"display:none\"></div>";

// من نسخة 200
SALEK_DRAWINGS.REST_MAKE_AD="<div id=\"restAdForm\" style=\"display:none;background:linear-gradient(180deg,#ffffff,#fbfcfe);color:#111;border-radius:22px;padding:20px 18px;margin:14px 0;box-shadow:0 10px 30px rgba(2,20,40,.18);border:1px solid #e8eef6\"><div style=\"text-align:center;margin-bottom:14px\"><div style=\"font-size:30px\">📣</div><b style=\"font-size:20px;color:#0b1b2e\">اعمل إعلانك</b><div style=\"color:#64748b;font-size:13px;margin-top:4px\">املأ البيانات وابعتها للإدارة، والسعر يوصلك فى إعلاناتى</div></div><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">نص الإعلان</label><input id=\"restAdText\" placeholder=\"اكتب إعلانك هنا\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">نوع الإعلان</label><select id=\"restAdType\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box\"><option value=\"writing\">✍️ كتابة</option><option value=\"image\">🖼️ صورة</option><option value=\"video\">🎬 فيديو</select><div id=\"restAdImageBox\" style=\"display:none\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155\">صورة الإعلان</label><input type=\"file\" id=\"restAdImage\" accept=\"image/*\" style=\"width:100%;padding:12px;margin:6px 0 14px;border:1.5px dashed #cbd5e1;border-radius:14px;background:#f7f9fc;box-sizing:border-box\"><img id=\"restAdImagePrev\" style=\"display:none;width:100%;border-radius:16px;margin-bottom:14px\"></div><div id=\"restAdVideoBox\" style=\"display:none\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155\">فيديو الإعلان</label><input type=\"file\" id=\"restAdVideo\" accept=\"video/*\" style=\"width:100%;padding:12px;margin:6px 0 14px;border:1.5px dashed #cbd5e1;border-radius:14px;background:#f7f9fc;box-sizing:border-box\"><video id=\"restAdVideoPrev\" controls style=\"display:none;width:100%;border-radius:16px;margin-bottom:14px\"></video></div><div id=\"restAdWriteBox\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155\">اختار شيت الكتابة</label><div style=\"display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 12px\"><button type=\"button\" data-tpl=\"ذهبي فاخر\" data-bg=\"linear-gradient(135deg,#1a1205,#3a2a08)\" data-fg=\"#f5c542\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#1a1205,#3a2a08);color:#f5c542;font-weight:900;font-size:13px\">ذهبي فاخر</button><button type=\"button\" data-tpl=\"أخضر سالك\" data-bg=\"linear-gradient(135deg,#052e16,#16a34a)\" data-fg=\"#ffffff\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#052e16,#16a34a);color:#ffffff;font-weight:900;font-size:13px\">أخضر سالك</button><button type=\"button\" data-tpl=\"أحمر عرض\" data-bg=\"linear-gradient(135deg,#7f1d1d,#ef4444)\" data-fg=\"#ffffff\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#7f1d1d,#ef4444);color:#ffffff;font-weight:900;font-size:13px\">أحمر عرض</button><button type=\"button\" data-tpl=\"أزرق ليلى\" data-bg=\"linear-gradient(135deg,#0b1b2e,#123a5c)\" data-fg=\"#7dd3fc\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#0b1b2e,#123a5c);color:#7dd3fc;font-weight:900;font-size:13px\">أزرق ليلى</button><button type=\"button\" data-tpl=\"وردى\" data-bg=\"linear-gradient(135deg,#831843,#ec4899)\" data-fg=\"#ffffff\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#831843,#ec4899);color:#ffffff;font-weight:900;font-size:13px\">وردى</button><button type=\"button\" data-tpl=\"أبيض نضيف\" data-bg=\"linear-gradient(135deg,#ffffff,#eef2f7)\" data-fg=\"#0b1b2e\" style=\"flex:1 1 30%;padding:16px 4px;border-radius:14px;border:2px solid transparent;background:linear-gradient(135deg,#ffffff,#eef2f7);color:#0b1b2e;font-weight:900;font-size:13px\">أبيض نضيف</button></div><div id=\"restAdWritePrev\" style=\"border-radius:18px;padding:28px 16px;text-align:center;font-size:24px;font-weight:900;background:linear-gradient(135deg,#052e16,#16a34a);color:#fff;margin-bottom:14px;min-height:40px\">إعلانك هيظهر هنا</div></div><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">وقت الإعلان</label><select id=\"restAdStartType\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box\"><option value=\"now\">يبدأ الآن بعد الموافقة والدفع</option><option value=\"scheduled\">يبدأ فى وقت أختاره</option></select><input type=\"datetime-local\" id=\"restAdStartAt\" style=\"display:none;width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box\"><div style=\"display:flex;gap:12px\"><div style=\"flex:1\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">كام يوم</label><input type=\"number\" id=\"restAdDays\" min=\"1\" value=\"1\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box;text-align:center\"></div><div style=\"flex:1\"><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">كام مرة فى اليوم</label><input type=\"number\" id=\"restAdTimes\" min=\"1\" value=\"1\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box;text-align:center\"></div></div><label style=\"display:block;font-size:14px;font-weight:800;color:#334155;margin-top:4px\">وقته بالثانية كل مرة</label><input type=\"number\" id=\"restAdSeconds\" min=\"1\" value=\"7\" style=\"width:100%;padding:13px 14px;margin:6px 0 14px;border:1.5px solid #e3e9f2;border-radius:14px;background:#f7f9fc;font-size:16px;box-sizing:border-box;text-align:center\"><button id=\"restSendAd\" style=\"width:100%;padding:16px;border-radius:16px;border:0;background:linear-gradient(135deg,#22c55e,#16a34a);color:#fff;font-size:18px;font-weight:900;box-shadow:0 8px 20px rgba(34,197,94,.35)\">ابعت للإدارة</button></div>";

SALEK_OFFICER_STAMPS.REST_ACCOUNT_ADS={d:'D421',place:'حسابى المطعم مكان إعلاناتى',owner:'إعلانات المطعم',sealed:true,from:'v200'};
SALEK_OFFICER_STAMPS.REST_MAKE_AD={d:'D422',place:'حسابى المطعم مكان اعمل إعلان',owner:'إعلانات المطعم',sealed:true,from:'v200'};

// فصل كرت رصيد التطبيق عن زر اعمل إعلان، كل واحد برقم دى وحده
(function(){var d=SALEK_DRAWINGS.REST_ACCOUNT_ADS;
var w1=d.indexOf('<div style="background:#fff;color:#111;border-radius:16px;padding:14px;margin:14px 0"><b>💰 رصيد التطبيق</b>');
var w2=d.indexOf('<input id="restChargeCode"',w1);if(w2<0)w2=d.indexOf('اشحن بالكود</button></div>',w1);
SALEK_DRAWINGS.WALLET_CARD='<div data-d="D423" data-place="حسابى المطعم فوق اعمل إعلان" data-owner="رصيد التطبيق">'+d.slice(w1,w2)+'</div>';
var b1=d.indexOf('<button id="restMakeAd"');var b2=d.indexOf('</button>',b1)+9;
SALEK_DRAWINGS.MAKE_AD_BTN='<div data-d="D424" data-place="حسابى المطعم تحت كرت الرصيد" data-owner="إعلانات المطعم">'+d.slice(b1,b2)+'</div>';
SALEK_DRAWINGS.REST_ACCOUNT_ADS=d.slice(0,w1)+'{{D423}}'+d.slice(w2,b1)+'{{D424}}'+d.slice(b2);
SALEK_OFFICER_STAMPS.WALLET_CARD={d:'D423',place:'حسابى المطعم فوق اعمل إعلان',owner:'رصيد التطبيق',sealed:true};
SALEK_OFFICER_STAMPS.MAKE_AD_BTN={d:'D424',place:'حسابى المطعم تحت كرت الرصيد',owner:'إعلانات المطعم',sealed:true};})();

// رصيد التطبيق: D423 كرت الرصيد، D425 نظام الشحن تحته، كل واحد أصل لوحده
(function(){function reg(n,w,h){if(!SALEK_ORIGINALS[n])SALEK_ORIGINALS[n]={name:n,spec:{w:w,h:h}};}
reg('WALLET_CARD',360,180);reg('CHARGE_SYSTEM',360,900);
SALEK_DRAWINGS.CHARGE_SYSTEM='<div data-d="D425" data-place="شاشة رصيد التطبيق تحت D423" data-owner="رصيد التطبيق"><div data-charge-slot></div></div>';
SALEK_OFFICER_STAMPS.CHARGE_SYSTEM={d:'D425',place:'شاشة رصيد التطبيق تحت D423',owner:'رصيد التطبيق',sealed:true};})();

// شيل الشحن بالكود القديم من كرت D423، الشحن بطلب وموافقة بس
(function(){['WALLET_CARD','REST_ACCOUNT_ADS'].forEach(function(k){var d=SALEK_DRAWINGS[k];if(!d)return;d=d.replace(/<input id="restChargeCode"[^>]*>/g,'').replace(/<button id="restChargeBtn"[^>]*>اشحن بالكود<\/button>/g,'');SALEK_DRAWINGS[k]=d;});})();

// رفع الصور الناجح بتاع الأصناف: دخل الأصول مختوم D426 ويستدعى لأى مكان، يتغير اسم الرفع بس
(function(){if(!SALEK_ORIGINALS.IMG_UPLOAD)SALEK_ORIGINALS.IMG_UPLOAD={name:'IMG_UPLOAD',spec:{w:360,h:240}};
SALEK_DRAWINGS.IMG_UPLOAD='<div data-d="D426" data-place="أى مكان فيه رفع صور" data-owner="رفع الصور"><b>{{label}}</b><input class="sr-in" data-it-img type="file" accept="image/*" onchange="salekImgPreview(this)"><div data-it-img-prev style="width:100%;height:180px;border-radius:14px;background:#f3f4f6;border:2px dashed #d1d5db;display:flex;align-items:center;justify-content:center;color:#6b7280;margin:8px 0;overflow:hidden">معاينة الصورة</div></div>';
SALEK_OFFICER_STAMPS.IMG_UPLOAD={d:'D426',place:'أى مكان فيه رفع صور',owner:'رفع الصور',sealed:true};
window.salekImgPreview=function(inp){var box=inp.parentElement.querySelector('[data-it-img-prev]');if(inp.files&&inp.files[0]){var r=new FileReader();r.onload=function(){if(box)box.innerHTML='<img src="'+r.result+'" style="max-width:100%;max-height:180px;object-fit:contain;border-radius:14px;display:block">';inp.setAttribute('data-img-data',r.result);if(typeof salekItemCheck==='function')salekItemCheck()};r.readAsDataURL(inp.files[0])}};
window.salekImgUpload=function(label,id){return SALEK_DRAWINGS.IMG_UPLOAD.replace('{{label}}',label||'ارفع صورة').replace('<input ','<input id="'+(id||'')+'" ')};})();
