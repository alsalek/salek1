var SALEK_SERIAL = 0;
var SALEK_TYPES = {};
var SALEK_USED_PREFIX = {};
var SALEK_ORIGINALS = {};
function nextPrefix() {
var letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
for (var i = 0; i < letters.length; i++) {
var p = letters[i];  
if (!SALEK_USED_PREFIX[p]) return p;
}
for (var a = 0; a < letters.length; a++) {
for (var b = 0; b < letters.length; b++) {
  var p2 = letters[a] + letters[b];
  if (!SALEK_USED_PREFIX[p2]) return p2;
}
}
for (var a2 = 0; a2 < letters.length; a2++) {
  for (var b2 = 0; b2 < letters.length; b2++) {
    for (var c = 0; c < letters.length; c++) {
var p3 = letters[a2] + letters[b2] + letters[c];    
if (!SALEK_USED_PREFIX[p3]) return p3;
}
}
}
return "ZZZ";
}
function setOriginal(name, spec, typeName) {
  if (!typeName) typeName = name;
if (!SALEK_TYPES[typeName]) {
  var prefix = nextPrefix();
  SALEK_USED_PREFIX[prefix] = 1;
  SALEK_TYPES[typeName] = { prefix: prefix, count: 0 };
}
SALEK_TYPES[typeName].count = SALEK_TYPES[typeName].count + 1;
SALEK_SERIAL = SALEK_SERIAL + 1;
var typeNum = SALEK_TYPES[typeName].count;
var code = SALEK_TYPES[typeName].prefix + typeNum;
SALEK_ORIGINALS[name] = {
  name: name,
  type: typeName,
  serial: SALEK_SERIAL,
  code: code,
  prefix: prefix,
  typeNum: typeNum,spec: spec || {},
};  
return SALEK_ORIGINALS[name];
}
// salek-call.js
// call system - full spec copy - from and to - map

var SALEK_CALLS = [];
var SALEK_CALL_COUNT = {};

// SALEK_LANG_FIXED: اللغة المختارة ثابتة على التطبيق كله، متتغيرش غير بيد المستخدم
try{var _sl=localStorage.getItem('salek_lang');if(_sl){window.SALEK_ACCOUNT=window.SALEK_ACCOUNT||{};SALEK_ACCOUNT.lang=SALEK_ACCOUNT.lang||{};if(!SALEK_ACCOUNT.lang.code)SALEK_ACCOUNT.lang.code=_sl;}}catch(e){}
function getLang() {
  if (typeof SALEK_ACCOUNT !== "undefined" && SALEK_ACCOUNT.lang && SALEK_ACCOUNT.lang.code) return String(SALEK_ACCOUNT.lang.code).toLowerCase();
  try{var _l=localStorage.getItem('salek_lang');if(_l)return String(_l).toLowerCase();}catch(e){}
  return "ar";
}
// استدعاء اصل - نسخة بنفس المواصفات
// rabt(from, to, fein)
// from = where it comes from
// to = where it goes to
// fein = front / back / inside
function callOriginal(name, toPlace) {
    var orig = SALEK_ORIGINALS[String(name).trim()];
   if (!orig) return null;  
     SALEK_CALL_COUNT[name] = (SALEK_CALL_COUNT[name] || 0) + 1;
       var copy = Object.assign({}, orig);
         copy.callNo = SALEK_CALL_COUNT[name];
           copy.toPlace = toPlace || "";
  copy.isCopy = 1;
  SALEK_CALLS.push(copy);
  return copy;
}
function rabt(from, to, fein) {
  from = String(from).trim();
  to = String(to).trim();
  fein = String(fein || "inside").trim();
  SALEK_CALL_COUNT[from] = (SALEK_CALL_COUNT[from] || 0) + 1;  
  var calledNum = SALEK_CALL_COUNT[from];
  var o = SALEK_ORIGINALS[from];
  if (!o) return null;  
   var s = o.spec || {};
  var spec = {
    w: s.w,
    h: s.h,
    area: s.area,
    counter: s.counter,
    gps: s.gps,
    lang: getLang(),
    mapMode: s.mapMode,
    mapUse: s.mapUse,
    liveTrack: s.liveTrack,
    fixedPlace: s.fixedPlace,
    pickFrom: s.pickFrom,
    dropTo: s.dropTo,
    places: s.places
  };
  var row = {
    mosalsal: SALEK_CALLS.length + 1,
    from: from,
    to: to,
    min: from,
    ela: to,
    fein: fein,
    no3: "called " + calledNum,
    calledNum: calledNum,
    halah: "linked",
    spec: spec
  };
  SALEK_CALLS.push(row);
  return row;
}

function fak(from, to) {
  from = String(from).trim();
  to = String(to).trim();
  var target = null;
  for (var i = SALEK_CALLS.length - 1; i >= 0; i--) {
    if (SALEK_CALLS[i].from === from && SALEK_CALLS[i].to === to && SALEK_CALLS[i].halah === "linked") {
      target = SALEK_CALLS[i];
      break;
    }
  }
  if (!target) return null;
  target.halah = "unlinked";
  var left = [];
  for (var k = 0; k < SALEK_CALLS.length; k++) {
    if (SALEK_CALLS[k].from === from && SALEK_CALLS[k].halah === "linked") left.push(SALEK_CALLS[k]);
  }
  left.sort(function(a, b) { return a.calledNum - b.calledNum; });
  for (var t = 0; t < left.length; t++) {
    left[t].calledNum = t + 1;
    left[t].no3 = "called " + (t + 1);
  }
  SALEK_CALL_COUNT[from] = left.length;
  return target;
}

function onLangChange(newLang) {
  for (var i = 0; i < SALEK_CALLS.length; i++) {
    if (SALEK_CALLS[i].spec) SALEK_CALLS[i].spec.lang = newLang;
  }
}

function getCalls() {
  return SALEK_CALLS;
}

// MAP - one original, three uses
// mapMode 1 = fixed place known, ask 1 place only
// mapMode 2 = no fixed place, ask 2 places
function setMapMode(mode, fixedPlace) {
  var list = getCalls();for (var i = list.length - 1; i >= 0; i--) {
    if (list[i].from === "MAP" && list[i].halah === "linked") {
      list[i].spec.mapMode = mode;
      list[i].spec.fixedPlace = fixedPlace || "";
      if (mode === 1) list[i].spec.places = 1;
      if (mode === 2) list[i].spec.places = 2;
      return list[i];
    }
  }
  return null;
}

// mapUse = pick1 / pick2 / track
function setMapUse(mode) {
  var list = getCalls();
  for (var i = list.length - 1; i >= 0; i--) {
    if (list[i].from === "MAP" && list[i].halah === "linked") {
      list[i].spec.mapUse = mode;
      return list[i];
    }
  }
  return null;
}

// pickFrom = bring from, dropTo = deliver to
// driver brings, client only picks
function setPickDrop(fromPlace, toPlace) {
  var list = getCalls();
  for (var i = list.length - 1; i >= 0; i--) {
    if (list[i].from === "MAP" && list[i].halah === "linked") {
      list[i].spec.pickFrom = fromPlace;
      list[i].spec.dropTo = toPlace;
      if (fromPlace === toPlace) list[i].spec.places = 1;
      else list[i].spec.places = 2;
      return list[i];
    }
  }
  return null;
}

// liveTrack 1 = on, 0 = off
function setLiveTrack(onOff) {
  var list = getCalls();
  for (var i = list.length - 1; i >= 0; i--) {
    if (list[i].from === "MAP" && list[i].halah === "linked") {
      list[i].spec.liveTrack = onOff;
      list[i].spec.gps = 1;
      return list[i];
    }
  }
  return null;
}
// دالة واحدة - من غير قاموس - من غير عذاب
// مفيش حرف نكتبه يتغير - الحرف في الكود يفضل عربي زي ما هو
// هي بس - تترجم اللي هيظهر للمستخدم - مش كل حاجة
// بتقول لنفسها - مش بتقولك انت - في ثانية - حسب لغة المستخدم
function tarjemAutoCore(txt, lang, apply) {
  if (!txt || !lang || lang === 'ar') return;
  if(lang==='en'&&typeof SALEK_EN_FIXED!=='undefined'&&SALEK_EN_FIXED[txt]){apply(SALEK_EN_FIXED[txt]);return;}
  var key = 'salek_tr_' + lang + '_' + txt;
  var cached = null;
  try { cached = localStorage.getItem(key); } catch (e) {}
  if (cached) { apply(cached); return; }
  window.__trQ=window.__trQ||[];window.__trRun=window.__trRun||0;window.__trQ.push(function(){window.__trRun++;fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=ar&tl=' + encodeURIComponent(lang) + '&dt=t&q=' + encodeURIComponent(txt))
    .then(function (r) { return r.json(); })
    .then(function (d) {
      var t = '';
      if (d && d[0]) {
        for (var i = 0; i < d[0].length; i++) {if (d[0][i] && d[0][i][0]) t += d[0][i][0];
        }
      }
      if (t) {
        try { localStorage.setItem(key, t); } catch (e) {}
        apply(t);
      }
    })
    .catch(function () {}).then(function(){window.__trRun--;var n=window.__trQ.shift();if(n)n();});});if(window.__trRun<3){var _n=window.__trQ.shift();if(_n)_n();}
}
function tarjemAuto(arTxt, lang, el) {
  tarjemAutoCore(arTxt, lang, function (t) {
    if (el) el.textContent = t;
  });
}
function tarjemAutoPh(arPh, lang, elp) {
  tarjemAutoCore(arPh, lang, function (t) {
    if (elp) elp.setAttribute('placeholder', t);
  });
}
function tarjemKoll() {
  try{document.querySelectorAll('body *:not(script):not(style)').forEach(function(el){if(['topName','topFlag','codeName','codeFlag','codeTxt','A1-2','langBtn'].indexOf(el.id)>=0){el.removeAttribute('data-i18n');el.removeAttribute('data-ar');}else if(el.children.length===0&&!el.hasAttribute('data-i18n')&&/[\u0600-\u06FF]/.test(el.textContent||''))el.setAttribute('data-i18n','auto');var ph=el.getAttribute&&el.getAttribute('placeholder');if(ph&&/[\u0600-\u06FF]/.test(ph)&&!el.hasAttribute('data-i18n-placeholder'))el.setAttribute('data-i18n-placeholder','auto');});}catch(e){}

  var lang = 'ar';
  try {
    if (typeof SALEK_ACCOUNT !== 'undefined' && SALEK_ACCOUNT.lang && SALEK_ACCOUNT.lang.code) {
      lang = String(SALEK_ACCOUNT.lang.code).toLowerCase();
    }
  } catch (e) { lang = 'ar'; }
    lang = String(lang || 'ar').toLowerCase();

  try {
    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
            var key = el.getAttribute('data-i18n');
      var dict = window.SALEK_UI && SALEK_UI[key];
      if (dict) { el.textContent = dict[lang] || dict.en || dict.ar; continue; }
      if (!el.getAttribute('data-ar')) {
        var txt = (el.textContent || '').trim();
        if (txt) el.setAttribute('data-ar', txt);
      }
      var arTxt = el.getAttribute('data-ar');
      if (!arTxt) continue;
      if (lang === 'ar') {
        if (el.textContent !== arTxt) el.textContent = arTxt;
        continue;
      }
      
      tarjemAuto(arTxt, lang, el);
    }

    var ph = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < ph.length; j++) {
      var elp = ph[j];
      if (!elp.getAttribute('data-ar-ph')) {
        var tph = elp.getAttribute('placeholder') || '';
        if (tph) elp.setAttribute('data-ar-ph', tph);
      }
      var arPh = elp.getAttribute('data-ar-ph');
      if (!arPh) continue;
      if (lang === 'ar') { elp.setAttribute('placeholder', arPh); continue; }
      tarjemAutoPh(arPh, lang, elp);
    }

    var cs = document.querySelectorAll('[data-country]');
    for (var c = 0; c < cs.length; c++) {
      var elc = cs[c];
      var code = elc.getAttribute('data-country');
      if (typeof SalekLang !== 'undefined' && SalekLang.getName) {
        var nm = SalekLang.getName(code, lang);
        if (nm) elc.textContent = nm;
      }
    }

    if (document.documentElement) {
      document.documentElement.lang = lang;
      document.documentElement.dir = (lang === 'ar' || lang === 'ur') ? 'rtl' : 'ltr';
    }
  } catch (e) {}
  return lang;
}
let _lastLang = '';
setInterval(function () {
  let l = '';
  try {
    if (window.SalekLang && SalekLang.currentLangCode) {
      l = typeof SalekLang.currentLangCode === 'function'
        ? SalekLang.currentLangCode()
        : SalekLang.currentLangCode;
    }
  } catch (e) {}
  if (!l) {
    try { l = localStorage.getItem('salek_lang') || ''; } catch (e) {}
  }
  if (!l) l = document.documentElement.lang || '';
  l = String(l).toLowerCase().slice(0, 2);
  if (l && l !== _lastLang) {
    _lastLang = l;
    tarjemKoll();
  }
}, 400);

// ===== نظام الترجمة الفوري العام =====
// أي كلمة عربي تظهر - زرار - خانة - رسالة - قائمة - أي حاجة جديدة - تترجم فورا
// من غير علامة data-i18n ومن غير قاموس - الكود يفضل عربي - الظاهر بس هو اللي يترجم
(function(){
  var AR=/[\u0600-\u06FF]/, old=tarjemKoll;
  function curLang(){try{if(typeof SALEK_ACCOUNT!=='undefined'&&SALEK_ACCOUNT.lang&&SALEK_ACCOUNT.lang.code)return String(SALEK_ACCOUNT.lang.code).toLowerCase().slice(0,2);}catch(e){}try{var _l2=localStorage.getItem('salek_lang');if(_l2)return String(_l2).toLowerCase().slice(0,2);}catch(e){}return 'ar';}
  function skip(el){while(el&&el!==document.body){var t=(el.tagName||'').toUpperCase();if(t==='SCRIPT'||t==='STYLE'||t==='TEXTAREA'||t==='NOSCRIPT')return true;if(el.getAttribute&&(el.hasAttribute('data-no-tr')||el.hasAttribute('data-country')))return true;if(['langBtn','topName','topFlag','codeName','codeFlag','codeTxt','A1-2'].indexOf(el.id)>=0)return true;if(el.isContentEditable)return true;el=el.parentElement;}return false;}
  function trText(node,lang){var cur=node.nodeValue||'';
    if(node.__a&&cur!==node.__a){node.__ar=null;node.__l=null;}
    if(!node.__ar){if(!AR.test(cur))return;node.__ar=cur;}
    if(node.__l===lang)return;var ar=node.__ar;
    if(lang==='ar'){node.__a=ar;if(cur!==ar)node.nodeValue=ar;return;}
    var lead=(ar.match(/^\s*/)||[''])[0],trail=(ar.match(/\s*$/)||[''])[0];
    tarjemAutoCore(ar.trim(),lang,function(t){if(curLang()!==lang)return;node.__l=lang;node.__a=lead+t+trail;node.nodeValue=node.__a;});}
  function trAttr(el,attr,lang){var cur=el.getAttribute(attr)||'',k='__ar_'+attr,l='__l_'+attr,a='__a_'+attr;
    if(el[a]&&cur!==el[a]){el[k]=null;el[l]=null;}
    if(!el[k]){if(!AR.test(cur))return;el[k]=cur;}
    if(el[l]===lang)return;var ar=el[k];
    if(lang==='ar'){el[a]=ar;if(cur!==ar)el.setAttribute(attr,ar);return;}
    tarjemAutoCore(ar.trim(),lang,function(t){if(curLang()!==lang)return;el[l]=lang;el[a]=t;el.setAttribute(attr,t);});}
  function scan(lang){if(!document.body)return;
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),ns=[],n;
    while((n=w.nextNode()))ns.push(n);
    for(var i=0;i<ns.length;i++)if(!skip(ns[i].parentElement))trText(ns[i],lang);
    var els=document.querySelectorAll('[placeholder],[title],[aria-label],img[alt],input[type="button"],input[type="submit"],input[type="reset"]');
    for(var j=0;j<els.length;j++){if(skip(els[j]))continue;
      trAttr(els[j],'placeholder',lang);trAttr(els[j],'title',lang);trAttr(els[j],'aria-label',lang);trAttr(els[j],'alt',lang);
      var ty=(els[j].getAttribute('type')||'').toLowerCase();
      if(ty==='button'||ty==='submit'||ty==='reset')trAttr(els[j],'value',lang);}}
  var _obs=null,_busy=false;tarjemKoll=function(){if(_busy)return curLang();_busy=true;if(_obs)_obs.disconnect();var lang;try{lang=old();scan(lang||curLang());}catch(e){}if(_obs&&document.body)_obs.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','aria-label','alt','value']});_busy=false;return lang;};
  var timer=null;
  function soon(){if(timer)return;timer=setTimeout(function(){timer=null;try{tarjemKoll();}catch(e){}},250);}
  function watch(){if(!document.body){setTimeout(watch,50);return;}
    _obs=new MutationObserver(soon);_obs.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','aria-label','alt','value']});
    soon();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();
})();
function salekGetTerms(){ return localStorage.getItem('salek_terms') || 'الشروط والأحكام\n\nباستخدامك تطبيق سالك فأنت توافق على شروط الاستخدام وسياسة الخصوصية الخاصة بالتطبيق.\nسيتم تحديث هذه الشروط من لوحة التحكم.'; }
// ترجمات إنجليزية ثابتة للكلمات اللى الترجمة الحرفية بتبوظها
var SALEK_EN_FIXED={'دخول':'Login','إغلاق':'Close','إلغاء':'Cancel','أرسلى كود':'Send me a code','أرسلي كود':'Send me a code','قائمة الأكواد':'Country codes','قائمة التسجيل':'Registration types','قائمة اللغات':'Languages','رقم الهاتف':'Phone number','كلمة السر':'Password','إظهار':'Show','إخفاء':'Hide','نسيت الباسورد':'Forgot password?','إنشاء حساب جديد':'Create a new account','موافق على':'I agree to the','الشروط والأحكام':'Terms and Conditions','دخول كضيف':'Login as guest','الاسم':'Name','رقم الأمان':'Security number','مكان الصورة اختيارى، دوس على الدايرة':'Photo is optional, tap the circle','تسجيل عميل':'Customer registration','عميل ولك طلبات نجيبهالك':'Customer','مندوب توصيل بسيارة':'Car courier','مندوب توصيل بعجلة':'Bicycle courier','مندوب توصيل بموتوسيكل':'Motorbike courier','أضف رقم الهاتف المسجل لدينا':'Enter your registered phone number','بحث':'Search'};
if(window.SALEK_UI){for(var _k in SALEK_UI){var _d=SALEK_UI[_k];if(_d&&_d.ar&&SALEK_EN_FIXED[_d.ar])_d.en=SALEK_EN_FIXED[_d.ar];}}

// T1 obedience: every screen obeys link/unlink from T1
window.salekT1Linked=function(from,to,fein,stage){try{var rows=JSON.parse(localStorage.getItem('salek_t1_rows')||'[]');return rows.some(function(x){return x.from===from&&x.to===to&&x.fein===fein&&x.state==='linked'&&(!stage||(x.stage||'before')===stage);});}catch(e){return false;}};
window.salekT1Block=function(){var sh=document.getElementById('salekShield');if(sh)sh.remove();var d=document.createElement('div');d.id='salekT1Block';d.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;z-index:100000';d.innerHTML='<div style="background:#fff;border-radius:16px;padding:24px 20px;width:82%;max-width:340px;text-align:center;font-size:18px;font-weight:700;color:#c00">لسه مش مربوطة في T1<br><button id="salekHasna" style="margin-top:18px;width:100%;padding:12px;border:0;border-radius:10px;background:#0b5cff;color:#fff;font-size:16px;font-weight:800;cursor:pointer">حسنًا</button></div>';document.body.appendChild(d);document.getElementById('salekHasna').onclick=function(){d.remove();};};

// زرار اللغة باسم اللغة الأصلى، واختيار الملف بزرار يترجم بدل بتاع المتصفح
var SALEK_LANG_NATIVE={ar:'عربى',en:'English',fr:'Français',de:'Deutsch',es:'Español',it:'Italiano',pt:'Português',tr:'Türkçe',ur:'اردو',hi:'हिन्दी',bn:'বাংলা',ru:'Русский',zh:'中文',id:'Bahasa Indonesia',fa:'فارسی',ja:'日本語',ko:'한국어',th:'ไทย',vi:'Tiếng Việt',nl:'Nederlands',sv:'Svenska',sw:'Kiswahili',ha:'Hausa',am:'አማርኛ',so:'Soomaali'};
setInterval(function(){
 try{
  var lb=document.getElementById('langBtn');
  if(lb){var code='ar';try{code=String(SALEK_ACCOUNT.lang.code||'ar').toLowerCase();}catch(e){}var nm=(code==='ar'?'عربى':code.toUpperCase());if(lb.textContent!==nm)lb.textContent=nm;}
 }catch(e){}
},600);
