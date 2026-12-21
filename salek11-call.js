document.write('<link rel="stylesheet" href="COLORS.css">');
document.write('<script src="salek-tarkeem.js"><\/script>');
document.write('<script src="salek-codes.js"><\/script>');
document.write('<script src="salek-lang.js"><\/script>');
document.write('<script src="salek-users.js"><\/script>');
document.write('<script src="salek-originals.js"><\/script>');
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

function getLang() {
  if (typeof currentLang !== "undefined" && currentLang && currentLang.code) return currentLang.code;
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
  var key = 'salek_tr_' + lang + '_' + txt;
  var cached = null;
  try { cached = localStorage.getItem(key); } catch (e) {}
  if (cached) { apply(cached); return; }
  fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=ar&tl=' + encodeURIComponent(lang) + '&dt=t&q=' + encodeURIComponent(txt))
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
    .catch(function () {});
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
  var lang = 'ar';
  try {
    if (typeof SalekLang !== 'undefined' && SalekLang.currentLangCode) {
         lang = typeof SalekLang.currentLangCode === 'function' ? SalekLang.currentLangCode() : SalekLang.currentLangCode;
    } else if (typeof currentLang !== 'undefined' && currentLang && currentLang.code) {
      lang = String(currentLang.code).toLowerCase();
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
function salekGetTerms(){ return localStorage.getItem('salek_terms') || ''; }