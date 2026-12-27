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
var SALEK_TR_FIXED={"fr": {"الاسم": "Nom", "رقم الهاتف": "Téléphone", "كلمة السر": "Mot de passe", "رقم الأمان": "Code de sécurité", "العنوان": "Adresse", "إظهار": "Afficher", "إخفاء": "Masquer", "موافق على": "J'accepte", "الشروط والأحكام": "Conditions générales", "تسجيل": "S'inscrire", "إغلاق": "Fermer", "اختر": "Choisir", "أخرى": "Autre", "مكان الصورة اختياري، دوس على الدايرة": "Photo facultative, touchez le cercle", "اختيار ملف": "Choisir un fichier", "لم يتم اختيار أي ملف": "Aucun fichier choisi", "+ اضافة فرع اخر": "+ Ajouter une autre branche", "بدون خبرة": "Sans expérience", "أقل من سنة": "Moins d'un an", "أكثر من ذلك": "Plus que cela"}, "de": {"الاسم": "Name", "رقم الهاتف": "Telefonnummer", "كلمة السر": "Passwort", "رقم الأمان": "Sicherheitscode", "العنوان": "Adresse", "إظهار": "Anzeigen", "إخفاء": "Ausblenden", "موافق على": "Ich stimme zu", "الشروط والأحكام": "AGB", "تسجيل": "Registrieren", "إغلاق": "Schließen", "اختر": "Auswählen", "أخرى": "Andere", "مكان الصورة اختياري، دوس على الدايرة": "Foto optional, Kreis antippen", "اختيار ملف": "Datei auswählen", "لم يتم اختيار أي ملف": "Keine Datei ausgewählt", "+ اضافة فرع اخر": "+ Weitere Filiale hinzufügen", "بدون خبرة": "Ohne Erfahrung", "أقل من سنة": "Weniger als ein Jahr", "أكثر من ذلك": "Mehr als das"}, "es": {"الاسم": "Nombre", "رقم الهاتف": "Teléfono", "كلمة السر": "Contraseña", "رقم الأمان": "Código de seguridad", "العنوان": "Dirección", "إظهار": "Mostrar", "إخفاء": "Ocultar", "موافق على": "Acepto", "الشروط والأحكام": "Términos y condiciones", "تسجيل": "Registrarse", "إغلاق": "Cerrar", "اختر": "Elegir", "أخرى": "Otro", "مكان الصورة اختياري، دوس على الدايرة": "Foto opcional, toca el círculo", "اختيار ملف": "Elegir archivo", "لم يتم اختيار أي ملف": "Ningún archivo elegido", "+ اضافة فرع اخر": "+ Añadir otra sucursal", "بدون خبرة": "Sin experiencia", "أقل من سنة": "Menos de un año", "أكثر من ذلك": "Más que eso"}, "it": {"الاسم": "Nome", "رقم الهاتف": "Telefono", "كلمة السر": "Password", "رقم الأمان": "Codice di sicurezza", "العنوان": "Indirizzo", "إظهار": "Mostra", "إخفاء": "Nascondi", "موافق على": "Accetto", "الشروط والأحكام": "Termini e condizioni", "تسجيل": "Registrati", "إغلاق": "Chiudi", "اختر": "Scegli", "أخرى": "Altro", "مكان الصورة اختياري، دوس على الدايرة": "Foto facoltativa, tocca il cerchio", "اختيار ملف": "Scegli file", "لم يتم اختيار أي ملف": "Nessun file scelto", "+ اضافة فرع اخر": "+ Aggiungi un altro ramo", "بدون خبرة": "Senza esperienza", "أقل من سنة": "Meno di un anno", "أكثر من ذلك": "Più di così"}, "pt": {"الاسم": "Nome", "رقم الهاتف": "Telefone", "كلمة السر": "Senha", "رقم الأمان": "Código de segurança", "العنوان": "Endereço", "إظهار": "Mostrar", "إخفاء": "Ocultar", "موافق على": "Aceito", "الشروط والأحكام": "Termos e condições", "تسجيل": "Registrar", "إغلاق": "Fechar", "اختر": "Escolher", "أخرى": "Outro", "مكان الصورة اختياري، دوس على الدايرة": "Foto opcional, toque no círculo", "اختيار ملف": "Escolher arquivo", "لم يتم اختيار أي ملف": "Nenhum arquivo escolhido", "+ اضافة فرع اخر": "+ Adicionar outro ramo", "بدون خبرة": "Sem experiência", "أقل من سنة": "Menos de um ano", "أكثر من ذلك": "Mais do que isso"}, "tr": {"الاسم": "Ad", "رقم الهاتف": "Telefon", "كلمة السر": "Şifre", "رقم الأمان": "Güvenlik kodu", "العنوان": "Adres", "إظهار": "Göster", "إخفاء": "Gizle", "موافق على": "Kabul ediyorum", "الشروط والأحكام": "Şartlar ve koşullar", "تسجيل": "Kayıt ol", "إغلاق": "Kapat", "اختر": "Seç", "أخرى": "Diğer", "مكان الصورة اختياري، دوس على الدايرة": "Fotoğraf isteğe bağlı, daireye dokunun", "اختيار ملف": "Dosya seç", "لم يتم اختيار أي ملف": "Dosya seçilmedi", "+ اضافة فرع اخر": "+ Başka şube ekle", "بدون خبرة": "Deneyimsiz", "أقل من سنة": "Bir yıldan az", "أكثر من ذلك": "Daha fazla"}, "ur": {"الاسم": "نام", "رقم الهاتف": "فون نمبر", "كلمة السر": "پاس ورڈ", "رقم الأمان": "سیکیورٹی کوڈ", "العنوان": "پتہ", "إظهار": "دکھائیں", "إخفاء": "چھپائیں", "موافق على": "میں متفق ہوں", "الشروط والأحكام": "شرائط و ضوابط", "تسجيل": "رجسٹر کریں", "إغلاق": "بند کریں", "اختر": "منتخب کریں", "أخرى": "دیگر", "مكان الصورة اختياري، دوس على الدايرة": "تصویر اختیاری ہے، دائرے کو چھوئیں", "اختيار ملف": "فائل منتخب کریں", "لم يتم اختيار أي ملف": "کوئی فائل منتخب نہیں", "+ اضافة فرع اخر": "+ ایک اور برانچ شامل کریں", "بدون خبرة": "بغیر تجربے", "أقل من سنة": "ایک سال سے کم", "أكثر من ذلك": "اس سے زیادہ"}, "hi": {"الاسم": "नाम", "رقم الهاتف": "फ़ोन नंबर", "كلمة السر": "पासवर्ड", "رقم الأمان": "सुरक्षा कोड", "العنوان": "पता", "إظهار": "दिखाएं", "إخفاء": "छिपाएं", "موافق على": "मैं सहमत हूं", "الشروط والأحكام": "नियम और शर्तें", "تسجيل": "पंजीकरण", "إغلاق": "बंद करें", "اختر": "चुनें", "أخرى": "अन्य", "مكان الصورة اختياري، دوس على الدايرة": "फ़ोटो वैकल्पिक है, गोले को छुएं", "اختيار ملف": "फ़ाइल चुनें", "لم يتم اختيار أي ملف": "कोई फ़ाइल नहीं चुनी", "+ اضافة فرع اخر": "+ एक और शाखा जोड़ें", "بدون خبرة": "बिना अनुभव", "أقل من سنة": "एक साल से कम", "أكثر من ذلك": "उससे अधिक"}, "bn": {"الاسم": "নাম", "رقم الهاتف": "ফোন নম্বর", "كلمة السر": "পাসওয়ার্ড", "رقم الأمان": "নিরাপত্তা কোড", "العنوان": "ঠিকানা", "إظهار": "দেখান", "إخفاء": "লুকান", "موافق على": "আমি রাজি", "الشروط والأحكام": "শর্তাবলী", "تسجيل": "নিবন্ধন", "إغلاق": "বন্ধ করুন", "اختر": "বেছে নিন", "أخرى": "অন্যান্য", "مكان الصورة اختياري، دوس على الدايرة": "ছবি ঐচ্ছিক, বৃত্তে ছোঁয়ান", "اختيار ملف": "ফাইল বেছে নিন", "لم يتم اختيار أي ملف": "কোনো ফাইল বেছে নেওয়া হয়নি", "+ اضافة فرع اخر": "+ আরেকটি শাখা যোগ করুন", "بدون خبرة": "অভিজ্ঞতা ছাড়া", "أقل من سنة": "এক বছরের কম", "أكثر من ذلك": "তার চেয়ে বেশি"}, "ru": {"الاسم": "Имя", "رقم الهاتف": "Телефон", "كلمة السر": "Пароль", "رقم الأمان": "Код безопасности", "العنوان": "Адрес", "إظهار": "Показать", "إخفاء": "Скрыть", "موافق على": "Я согласен", "الشروط والأحكام": "Условия", "تسجيل": "Регистрация", "إغلاق": "Закрыть", "اختر": "Выбрать", "أخرى": "Другое", "مكان الصورة اختياري، دوس على الدايرة": "Фото необязательно, нажмите на круг", "اختيار ملف": "Выбрать файл", "لم يتم اختيار أي ملف": "Файл не выбран", "+ اضافة فرع اخر": "+ Добавить другой филиал", "بدون خبرة": "Без опыта", "أقل من سنة": "Менее года", "أكثر من ذلك": "Больше"}, "zh": {"الاسم": "姓名", "رقم الهاتف": "电话号码", "كلمة السر": "密码", "رقم الأمان": "安全码", "العنوان": "地址", "إظهار": "显示", "إخفاء": "隐藏", "موافق على": "我同意", "الشروط والأحكام": "条款和条件", "تسجيل": "注册", "إغلاق": "关闭", "اختر": "选择", "أخرى": "其他", "مكان الصورة اختياري، دوس على الدايرة": "照片可选，点击圆圈", "اختيار ملف": "选择文件", "لم يتم اختيار أي ملف": "未选择文件", "+ اضافة فرع اخر": "+ 添加另一个分支", "بدون خبرة": "无经验", "أقل من سنة": "不到一年", "أكثر من ذلك": "更多"}, "id": {"الاسم": "Nama", "رقم الهاتف": "Nomor telepon", "كلمة السر": "Kata sandi", "رقم الأمان": "Kode keamanan", "العنوان": "Alamat", "إظهار": "Tampilkan", "إخفاء": "Sembunyikan", "موافق على": "Saya setuju", "الشروط والأحكام": "Syarat dan ketentuan", "تسجيل": "Daftar", "إغلاق": "Tutup", "اختر": "Pilih", "أخرى": "Lainnya", "مكان الصورة اختياري، دوس على الدايرة": "Foto opsional, ketuk lingkaran", "اختيار ملف": "Pilih berkas", "لم يتم اختيار أي ملف": "Tidak ada berkas dipilih", "+ اضافة فرع اخر": "+ Tambah cabang lain", "بدون خبرة": "Tanpa pengalaman", "أقل من سنة": "Kurang dari setahun", "أكثر من ذلك": "Lebih dari itu"}, "fa": {"الاسم": "نام", "رقم الهاتف": "شماره تلفن", "كلمة السر": "رمز عبور", "رقم الأمان": "کد امنیتی", "العنوان": "آدرس", "إظهار": "نمایش", "إخفاء": "پنهان", "موافق على": "موافقم", "الشروط والأحكام": "شرایط و ضوابط", "تسجيل": "ثبت نام", "إغلاق": "بستن", "اختر": "انتخاب کنید", "أخرى": "سایر", "مكان الصورة اختياري، دوس على الدايرة": "عکس اختیاری است، دایره را لمس کنید", "اختيار ملف": "انتخاب فایل", "لم يتم اختيار أي ملف": "فایلی انتخاب نشده", "+ اضافة فرع اخر": "+ افزودن شعبه دیگر", "بدون خبرة": "بدون تجربه", "أقل من سنة": "کمتر از یک سال", "أكثر من ذلك": "بیشتر از آن"}, "ja": {"الاسم": "名前", "رقم الهاتف": "電話番号", "كلمة السر": "パスワード", "رقم الأمان": "セキュリティコード", "العنوان": "住所", "إظهار": "表示", "إخفاء": "非表示", "موافق على": "同意します", "الشروط والأحكام": "利用規約", "تسجيل": "登録", "إغلاق": "閉じる", "اختر": "選択", "أخرى": "その他", "مكان الصورة اختياري، دوس على الدايرة": "写真は任意です、円をタップ", "اختيار ملف": "ファイルを選択", "لم يتم اختيار أي ملف": "ファイル未選択", "+ اضافة فرع اخر": "+ 別の支店を追加", "بدون خبرة": "経験なし", "أقل من سنة": "1年未満", "أكثر من ذلك": "それ以上"}, "ko": {"الاسم": "이름", "رقم الهاتف": "전화번호", "كلمة السر": "비밀번호", "رقم الأمان": "보안 코드", "العنوان": "주소", "إظهار": "표시", "إخفاء": "숨기기", "موافق على": "동의합니다", "الشروط والأحكام": "이용약관", "تسجيل": "등록", "إغلاق": "닫기", "اختر": "선택", "أخرى": "기타", "مكان الصورة اختياري، دوس على الدايرة": "사진은 선택 사항, 원을 누르세요", "اختيار ملف": "파일 선택", "لم يتم اختيار أي ملف": "파일이 선택되지 않음", "+ اضافة فرع اخر": "+ 다른 지점 추가", "بدون خبرة": "경력 없음", "أقل من سنة": "1년 미만", "أكثر من ذلك": "그 이상"}, "th": {"الاسم": "ชื่อ", "رقم الهاتف": "เบอร์โทร", "كلمة السر": "รหัสผ่าน", "رقم الأمان": "รหัสความปลอดภัย", "العنوان": "ที่อยู่", "إظهار": "แสดง", "إخفاء": "ซ่อน", "موافق على": "ฉันยอมรับ", "الشروط والأحكام": "ข้อกำหนดและเงื่อนไข", "تسجيل": "ลงทะเบียน", "إغلاق": "ปิด", "اختر": "เลือก", "أخرى": "อื่นๆ", "مكان الصورة اختياري، دوس على الدايرة": "รูปภาพไม่บังคับ แตะวงกลม", "اختيار ملف": "เลือกไฟล์", "لم يتم اختيار أي ملف": "ไม่ได้เลือกไฟล์", "+ اضافة فرع اخر": "+ เพิ่มสาขาอื่น", "بدون خبرة": "ไม่มีประสบการณ์", "أقل من سنة": "น้อยกว่าหนึ่งปี", "أكثر من ذلك": "มากกว่านั้น"}, "vi": {"الاسم": "Tên", "رقم الهاتف": "Số điện thoại", "كلمة السر": "Mật khẩu", "رقم الأمان": "Mã bảo mật", "العنوان": "Địa chỉ", "إظهار": "Hiện", "إخفاء": "Ẩn", "موافق على": "Tôi đồng ý", "الشروط والأحكام": "Điều khoản", "تسجيل": "Đăng ký", "إغلاق": "Đóng", "اختر": "Chọn", "أخرى": "Khác", "مكان الصورة اختياري، دوس على الدايرة": "Ảnh tùy chọn, chạm vào vòng tròn", "اختيار ملف": "Chọn tệp", "لم يتم اختيار أي ملف": "Chưa chọn tệp", "+ اضافة فرع اخر": "+ Thêm chi nhánh khác", "بدون خبرة": "Không kinh nghiệm", "أقل من سنة": "Dưới một năm", "أكثر من ذلك": "Hơn thế"}, "nl": {"الاسم": "Naam", "رقم الهاتف": "Telefoonnummer", "كلمة السر": "Wachtwoord", "رقم الأمان": "Beveiligingscode", "العنوان": "Adres", "إظهار": "Tonen", "إخفاء": "Verbergen", "موافق على": "Ik ga akkoord", "الشروط والأحكام": "Voorwaarden", "تسجيل": "Registreren", "إغلاق": "Sluiten", "اختر": "Kiezen", "أخرى": "Andere", "مكان الصورة اختياري، دوس على الدايرة": "Foto optioneel, tik op de cirkel", "اختيار ملف": "Bestand kiezen", "لم يتم اختيار أي ملف": "Geen bestand gekozen", "+ اضافة فرع اخر": "+ Nog een vestiging toevoegen", "بدون خبرة": "Zonder ervaring", "أقل من سنة": "Minder dan een jaar", "أكثر من ذلك": "Meer dan dat"}, "sv": {"الاسم": "Namn", "رقم الهاتف": "Telefonnummer", "كلمة السر": "Lösenord", "رقم الأمان": "Säkerhetskod", "العنوان": "Adress", "إظهار": "Visa", "إخفاء": "Dölj", "موافق على": "Jag godkänner", "الشروط والأحكام": "Villkor", "تسجيل": "Registrera", "إغلاق": "Stäng", "اختر": "Välj", "أخرى": "Annat", "مكان الصورة اختياري، دوس على الدايرة": "Foto valfritt, tryck på cirkeln", "اختيار ملف": "Välj fil", "لم يتم اختيار أي ملف": "Ingen fil vald", "+ اضافة فرع اخر": "+ Lägg till annan filial", "بدون خبرة": "Utan erfarenhet", "أقل من سنة": "Mindre än ett år", "أكثر من ذلك": "Mer än så"}, "sw": {"الاسم": "Jina", "رقم الهاتف": "Nambari ya simu", "كلمة السر": "Nenosiri", "رقم الأمان": "Nambari ya usalama", "العنوان": "Anwani", "إظهار": "Onyesha", "إخفاء": "Ficha", "موافق على": "Nakubali", "الشروط والأحكام": "Sheria na masharti", "تسجيل": "Jisajili", "إغلاق": "Funga", "اختر": "Chagua", "أخرى": "Nyingine", "مكان الصورة اختياري، دوس على الدايرة": "Picha si lazima, gusa duara", "اختيار ملف": "Chagua faili", "لم يتم اختيار أي ملف": "Hakuna faili iliyochaguliwa", "+ اضافة فرع اخر": "+ Ongeza tawi lingine", "بدون خبرة": "Bila uzoefu", "أقل من سنة": "Chini ya mwaka", "أكثر من ذلك": "Zaidi ya hapo"}, "ha": {"الاسم": "Suna", "رقم الهاتف": "Lambar waya", "كلمة السر": "Kalmar sirri", "رقم الأمان": "Lambar tsaro", "العنوان": "Adireshi", "إظهار": "Nuna", "إخفاء": "Ɓoye", "موافق على": "Na yarda", "الشروط والأحكام": "Sharuɗɗa", "تسجيل": "Yi rajista", "إغلاق": "Rufe", "اختر": "Zaɓa", "أخرى": "Wani", "مكان الصورة اختياري، دوس على الدايرة": "Hoto ba dole ba, taba dairar", "اختيار ملف": "Zaɓi fayil", "لم يتم اختيار أي ملف": "Ba a zaɓi fayil ba", "+ اضافة فرع اخر": "+ Ƙara wani reshe", "بدون خبرة": "Ba tare da gogewa ba", "أقل من سنة": "Ƙasa da shekara", "أكثر من ذلك": "Fiye da haka"}, "am": {"الاسم": "ስም", "رقم الهاتف": "ስልክ ቁጥር", "كلمة السر": "የይለፍ ቃል", "رقم الأمان": "የደህንነት ኮድ", "العنوان": "አድራሻ", "إظهار": "አሳይ", "إخفاء": "ደብቅ", "موافق على": "እስማማለሁ", "الشروط والأحكام": "ውሎች እና ሁኔታዎች", "تسجيل": "መመዝገብ", "إغلاق": "ዝጋ", "اختر": "ምረጥ", "أخرى": "ሌላ", "مكان الصورة اختياري، دوس على الدايرة": "ፎቶ አማራጭ ነው፣ ክቡን ንካ", "اختيار ملف": "ፋይል ምረጥ", "لم يتم اختيار أي ملف": "ምንም ፋይል አልተመረጠም", "+ اضافة فرع اخر": "+ ሌላ ቅርንጫፍ ጨምር", "بدون خبرة": "ያለ ልምድ", "أقل من سنة": "ከአንድ ዓመት ያነሰ", "أكثر من ذلك": "ከዚያ በላይ"}, "so": {"الاسم": "Magaca", "رقم الهاتف": "Lambarka taleefanka", "كلمة السر": "Furaha sirta", "رقم الأمان": "Koodhka amniga", "العنوان": "Cinwaanka", "إظهار": "Muuji", "إخفاء": "Qari", "موافق على": "Waan ogolahay", "الشروط والأحكام": "Shuruudaha", "تسجيل": "Isdiiwaangeli", "إغلاق": "Xir", "اختر": "Dooro", "أخرى": "Kale", "مكان الصورة اختياري، دوس على الدايرة": "Sawirku waa ikhtiyaari, taabo goobada", "اختيار ملف": "Dooro fayl", "لم يتم اختيار أي ملف": "Fayl lama dooran", "+ اضافة فرع اخر": "+ Ku dar laan kale", "بدون خبرة": "Khibrad laaan", "أقل من سنة": "Ka yar sanad", "أكثر من ذلك": "In ka badan"}};

function salekTrFlush(lang){
  var g=window.__trB&&window.__trB[lang];if(!g||!g.items.length)return;
  var items=g.items,map=g.map;g.items=[];g.map={};g.timer=null;
  function done(txt,t){if(!t)return;salekDictAdd(txt,lang,t);try{localStorage.setItem('salek_tr_'+lang+'_'+txt,t)}catch(e){}(map[txt]||[]).forEach(function(f){f(t)});}
  function one(it){fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=ar&tl='+encodeURIComponent(lang)+'&dt=t&q='+encodeURIComponent(it.txt)).then(function(r){return r.json()}).then(function(d){var t='';if(d&&d[0])for(var i=0;i<d[0].length;i++)if(d[0][i]&&d[0][i][0])t+=d[0][i][0];if(t)done(it.txt,t);else throw 0;}).catch(function(){fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(it.txt)+'&langpair=ar|'+encodeURIComponent(lang)).then(function(r){return r.json()}).then(function(d){var t=d&&d.responseData&&d.responseData.translatedText;if(t&&!/[\u0600-\u06FF]/.test(t)&&!/MYMEMORY|WARNING/i.test(t)&&t.length<it.txt.length*4+40)done(it.txt,t);}).catch(function(){});});}
  var joined=items.map(function(it){return it.txt}).join('\n');
  fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=ar&tl='+encodeURIComponent(lang)+'&dt=t&q='+encodeURIComponent(joined))
   .then(function(r){return r.json()})
   .then(function(d){var t='';if(d&&d[0])for(var i=0;i<d[0].length;i++)if(d[0][i]&&d[0][i][0])t+=d[0][i][0];
     var parts=t.split('\n');
     if(parts.length===items.length){items.forEach(function(it,i){done(it.txt,parts[i].trim());});}
     else items.forEach(one);})
   .catch(function(){items.forEach(one);});
}

// قاعدة ثابتة: أى كلمة جديدة تضاف للقواميس فورا
function salekDictAdd(txt,lang,val){
 try{
  if(!txt||!/[\u0600-\u06FF]/.test(txt))return;if(val&&/MYMEMORY|WARNING: YOU USED/i.test(val))return;
  if(typeof SALEK_DICTS==='undefined')window.SALEK_DICTS={};
  SALEK_DICTS.ar=SALEK_DICTS.ar||{};if(!SALEK_DICTS.ar[txt])SALEK_DICTS.ar[txt]=txt;
  if(lang&&lang!=='ar'&&val){SALEK_DICTS[lang]=SALEK_DICTS[lang]||{};SALEK_DICTS[lang][txt]=val;}
  var extra={};try{extra=JSON.parse(localStorage.getItem('salek_dicts_extra')||'{}')}catch(e){}
  extra.ar=extra.ar||{};var _ch=false;if(extra.ar[txt]!==txt){extra.ar[txt]=txt;_ch=true;}
  if(lang&&lang!=='ar'&&val){extra[lang]=extra[lang]||{};if(extra[lang][txt]!==val){extra[lang][txt]=val;_ch=true;}}
  if(_ch)localStorage.setItem('salek_dicts_extra',JSON.stringify(extra));
 }catch(e){}
}
(function(){try{var extra=JSON.parse(localStorage.getItem('salek_dicts_extra')||'{}');
 if(typeof SALEK_DICTS!=='undefined'){for(var l in extra){SALEK_DICTS[l]=SALEK_DICTS[l]||{};for(var k in extra[l])if(!SALEK_DICTS[l][k])SALEK_DICTS[l][k]=extra[l][k];}}
}catch(e){}})();


(function(){try{for(var i=localStorage.length-1;i>=0;i--){var k=localStorage.key(i);var v=localStorage.getItem(k)||'';
 if(k.indexOf('salek_tr_')===0&&/MYMEMORY|WARNING: YOU USED/i.test(v))localStorage.removeItem(k);}
 var ex=JSON.parse(localStorage.getItem('salek_dicts_extra')||'{}');var ch=0;
 for(var l in ex)for(var w in ex[l])if(/MYMEMORY|WARNING: YOU USED/i.test(ex[l][w])){delete ex[l][w];ch++;}
 if(ch)localStorage.setItem('salek_dicts_extra',JSON.stringify(ex));
 if(typeof SALEK_DICTS!=='undefined')for(var l2 in SALEK_DICTS)for(var w2 in SALEK_DICTS[l2])if(/MYMEMORY|WARNING: YOU USED/i.test(SALEK_DICTS[l2][w2]))delete SALEK_DICTS[l2][w2];
}catch(e){}})();

function tarjemAutoCore(txt, lang, apply) {
  salekDictAdd(txt);
  if(typeof SALEK_DICTS!=='undefined'&&SALEK_DICTS[lang]&&SALEK_DICTS[lang][txt]){apply(SALEK_DICTS[lang][txt]);return;}
  if(txt.indexOf('لازم')>=0&&txt.trim()!=='لازم'){var _b=txt.replace(/\*?\s*لازم\s*$/,'').trim();if(!_b){apply('* '+((typeof SALEK_DICTS!=='undefined'&&SALEK_DICTS[lang]&&SALEK_DICTS[lang]['لازم'])||(lang==='en'?'Required':'Required')));return;}tarjemAutoCore(_b,lang,function(t){var _r=(SALEK_TR_FIXED[lang]&&SALEK_TR_FIXED[lang]['لازم'])||(lang==='en'?'Required':'*');apply(t+' * '+_r);});return;}
  if(typeof SALEK_TR_FIXED!=='undefined'&&SALEK_TR_FIXED[lang]&&SALEK_TR_FIXED[lang][txt]){apply(SALEK_TR_FIXED[lang][txt]);return;}
  if (!txt || !lang || lang === 'ar') return;
  if(lang==='en'&&typeof SALEK_EN_FIXED!=='undefined'&&SALEK_EN_FIXED[txt]){apply(SALEK_EN_FIXED[txt]);return;}
  var key = 'salek_tr_' + lang + '_' + txt;
  var cached = null;
  try { cached = localStorage.getItem(key); } catch (e) {}
  if (cached) { salekDictAdd(txt,lang,cached); apply(cached); return; }
  window.__trB=window.__trB||{};var _g=window.__trB[lang]=window.__trB[lang]||{items:[],map:{},timer:null};
  if(_g.map[txt]){_g.map[txt].push(apply);return;}
  _g.map[txt]=[apply];_g.items.push({txt:txt,key:key});
  if(_g.timer)clearTimeout(_g.timer);
  _g.timer=setTimeout(function(){salekTrFlush(lang);},60);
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

  try{var _st=localStorage.getItem('salek_lang');if((!lang||lang==='ar')&&_st&&_st!=='ar'&&window.__salekLangTouched!==1){/* اللغة المحفوظة لو الحساب لسه عربى */}}catch(e){}
  // عنوان الصفحة نفسه يترجم
  try{
    if(!document.documentElement.getAttribute('data-ar-title')&&/[\u0600-\u06FF]/.test(document.title))
      document.documentElement.setAttribute('data-ar-title',document.title.trim());
    var _at=document.documentElement.getAttribute('data-ar-title');
    if(_at){
      if(lang==='ar'){if(document.title!==_at)document.title=_at;}
      else if(document.documentElement.__titleLang!==lang){document.documentElement.__titleLang=lang;
        tarjemAutoCore(_at,lang,function(t){if(t)document.title=t;});}
    }
  }catch(e){}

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
      
      if(el.__trAr!==arTxt){el.__trAr=arTxt;el.__trLang=null;}
      if(el.__trLang!==lang||(/[\u0600-\u06FF]/.test(el.textContent||'')&&Date.now()-(el.__trAt||0)>4000)){el.__trLang=lang;el.__trAt=Date.now();tarjemAuto(arTxt, lang, el);}
    }


    // كلمة وجنبها حاجة زى نجمة Required: ترجم حتة الكلام نفسها
    try{document.querySelectorAll('body *:not(script):not(style)').forEach(function(el){
      if(!el.children.length)return;
      for(var ni=0;ni<el.childNodes.length;ni++){var nd=el.childNodes[ni];
        if(nd.nodeType!==3)continue;
        if(!nd.__ar&&/[\u0600-\u06FF]/.test(nd.nodeValue))nd.__ar=nd.nodeValue.trim();
        if(!nd.__ar)continue;
        if(lang==='ar'){if(nd.nodeValue.trim()!==nd.__ar)nd.nodeValue=nd.__ar+' ';continue;}
        if(nd.__lang!==lang){nd.__lang=lang;(function(n){tarjemAutoCore(n.__ar,lang,function(t){if(t)n.nodeValue=t+' ';});})(nd);}
      }});}catch(e){}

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
      if(elp.__trLangPh!==lang){elp.__trLangPh=lang;tarjemAutoPh(arPh, lang, elp);}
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
  function soon(recs){if(recs&&recs.length){var only=true;for(var i=0;i<recs.length;i++){var t=recs[i].target;var el=t.nodeType===3?t.parentElement:t;if(!el||(el.id!=='adSec'&&el.id!=='adCount'&&!/^[0-9\s\/%:.-]*$/.test(el.textContent||''))){only=false;break;}}if(only)return;}
    if(timer)return;timer=setTimeout(function(){timer=null;try{tarjemKoll();}catch(e){}},250);}
  function watch(){if(!document.body){setTimeout(watch,50);return;}
    _obs=new MutationObserver(soon);_obs.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','aria-label','alt','value']});
    soon();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();
})();
function salekGetTerms(){ return localStorage.getItem('salek_terms') || 'الشروط والأحكام\n\nباستخدامك تطبيق سالك فأنت توافق على شروط الاستخدام وسياسة الخصوصية الخاصة بالتطبيق.\nسيتم تحديث هذه الشروط من لوحة التحكم.'; }
// ترجمات إنجليزية ثابتة للكلمات اللى الترجمة الحرفية بتبوظها
var SALEK_EN_FIXED={'دخول':'Login','إغلاق':'Close','إلغاء':'Cancel','أرسلى كود':'Send me a code','أرسلي كود':'Send me a code','قائمة الأكواد':'Country codes','قائمة التسجيل':'Registration types','قائمة اللغات':'Languages','رقم الهاتف':'Phone number','كلمة السر':'Password','إظهار':'Show','إخفاء':'Hide','نسيت الباسورد':'Forgot password?','إنشاء حساب جديد':'Create a new account','موافق على':'I agree to the','الشروط والأحكام':'Terms and Conditions','دخول كضيف':'Login as guest','الاسم':'Name','رقم الأمان':'Security number','مكان الصورة اختيارى، دوس على الدايرة':'Photo is optional, tap the circle','تسجيل عميل':'Customer registration','عميل ولك طلبات نجيبهالك':'Customer','مندوب توصيل بسيارة':'Car courier','مندوب توصيل بعجلة':'Bicycle courier','مندوب توصيل بموتوسيكل':'Motorbike courier','أضف رقم الهاتف المسجل لدينا':'Enter your registered phone number','بحث':'Search','عميل ولك طلبات نجيبهالك':'Customer','مندوب توصيل بسيارة':'Car courier','مندوب توصيل بعجلة':'Bicycle courier','مندوب توصيل بدراجة بخارية':'Motorbike courier','سجل مطعمك / مطاعمك معانا':'Register your restaurant','سجل محلك / محلاتك معانا':'Register your shop','سجل مطاعم واكسب معانا':'Register restaurants and earn','سجل محلات واكسب معانا':'Register shops and earn','سجل عملاء واكسب معانا':'Register customers and earn','سجل مناديب توصيل واكسب معانا':'Register couriers and earn','اطبخي ببيتك وبيعي معانا':'Cook at home and sell','نقل ثقيل سجل معانا':'Heavy transport','نقل خفيف سجل معانا':'Light transport','سيارة نقل عفش سجل معانا':'Furniture moving car','سيارة نقل بضائع سجل معانا':'Goods transport car','سيارة صندوق سجل معانا':'Box truck','سيارة ثلاجة سجل معانا':'Refrigerated truck','معدات ثقيلة سجل معانا':'Heavy equipment','غسيل وكي سجل معانا':'Laundry and ironing','مكوجي سجل معانا':'Ironing service','توكتوك سجل معانا':'Tuk-tuk','تروسيكل سجل معانا':'Tricycle','جرار زراعي سجل معانا':'Farm tractor','عامل سجل معانا':'Worker','صنايعي سجل معانا':'Craftsman','صيدلية / صيدليات سجل معانا':'Pharmacy','بتدور على شغل سجل معانا':'Looking for work','كافيه / كافيهات سجل معانا':'Cafe','مقدم / مقدمة خدمات نظافة سجل معانا':'Cleaning services','راعي / راعية كبار السن سجل معانا':'Elderly care','مربية أطفال سجلي معانا':'Babysitter','جنايني سجل معانا':'Gardener','بواب سجل معانا':'Doorman','غفير سجل معانا':'Guard','جزار سجل معانا':'Butcher','ونش سحب سيارات سجل معانا':'Tow truck','سواق معدات ثقيلة سجل معانا':'Heavy equipment driver','تباع معدات ثقيلة سجل معانا':'Heavy equipment helper','شركة محتاجة عمال سجل معانا':'Company needing workers','مورد عمال للشركات سجل معانا':'Labor supplier','سائق خاص سجل معانا':'Private driver','ميكانيكي متنقل سجل معانا':'Mobile mechanic','أعلن عنا بالسوشيال ميديا سجل معانا':'Advertise us on social media','أعلن لدينا عن أعمالك / منتجاتك':'Advertise your business with us','هتبيع سيارتك سجل معانا':'Sell your car','هتبيع أي حاجة سجل معانا':'Sell anything','هتبيع محصولك سجل معانا':'Sell your crop','هتبيع عقار سجل معانا':'Sell property'};
if(window.SALEK_UI){for(var _k in SALEK_UI){var _d=SALEK_UI[_k];if(_d&&_d.ar&&SALEK_EN_FIXED[_d.ar])_d.en=SALEK_EN_FIXED[_d.ar];}}
Object.assign(SALEK_EN_FIXED,{"تسجيل": "Register", "لازم": "Required", "رقم السجل التجارى": "Commercial register number", "صورة السجل التجارى": "Commercial register photo", "رقم البطاقة الضريبية": "Tax card number", "صورة البطاقة الضريبية": "Tax card photo", "رقم شهادة الصحة": "Health certificate number", "صورة شهادة الصحة": "Health certificate photo", "رقم البطاقة": "ID number", "صورة البطاقة": "ID photo", "فيش وتشبيه": "Criminal record", "اضغط وحدد الوقت": "Tap and set the time", "وقت الفتح من": "Opening time from", "وقت الإغلاق إلى": "Closing time to", "نوع المطعم": "Restaurant type", "نوع المحل": "Shop type", "كام سنة خبرة": "Years of experience", "الخبرة": "Experience", "رقم رخصة السواقة": "Driving license number", "صورة رخصة السواقة": "Driving license photo", "رقم رخصة السيارة": "Car license number", "صورة رخصة السيارة": "Car license photo", "رقم اللوحة": "Plate number", "نوع السيارة": "Car type", "موديل السيارة - لونها": "Car model - color", "صورة السيارة": "Car photo", "نوع المركبة": "Vehicle type", "موديل المركبة - لونها": "Vehicle model - color", "صورة المركبة": "Vehicle photo", "مواصفات الحجم": "Size specifications", "نوع المعدة": "Equipment type"});Object.assign(SALEK_TR_FIXED.fr,{"تسجيل": "S'inscrire", "لازم": "Obligatoire", "رقم السجل التجارى": "Numéro du registre de commerce", "صورة السجل التجارى": "Photo du registre de commerce", "رقم البطاقة الضريبية": "Numéro de carte fiscale", "صورة البطاقة الضريبية": "Photo de la carte fiscale", "رقم شهادة الصحة": "Numéro du certificat de santé", "صورة شهادة الصحة": "Photo du certificat de santé", "رقم البطاقة": "Numéro d'identité", "صورة البطاقة": "Photo d'identité", "فيش وتشبيه": "Casier judiciaire", "اضغط وحدد الوقت": "Appuyez et définissez l'heure", "وقت الفتح من": "Heure d'ouverture de", "وقت الإغلاق إلى": "Heure de fermeture à", "نوع المطعم": "Type de restaurant", "نوع المحل": "Type de magasin", "كام سنة خبرة": "Années d'expérience", "الخبرة": "Expérience", "رقم رخصة السواقة": "Numéro de permis de conduire", "صورة رخصة السواقة": "Photo du permis de conduire", "رقم رخصة السيارة": "Numéro de licence du véhicule", "صورة رخصة السيارة": "Photo de la licence du véhicule", "رقم اللوحة": "Numéro de plaque", "نوع السيارة": "Type de voiture", "موديل السيارة - لونها": "Modèle de voiture - couleur", "صورة السيارة": "Photo de la voiture", "نوع المركبة": "Type de véhicule", "موديل المركبة - لونها": "Modèle du véhicule - couleur", "صورة المركبة": "Photo du véhicule", "مواصفات الحجم": "Spécifications de taille", "نوع المعدة": "Type d'équipement"});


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

setInterval(function(){try{if(typeof tarjemKoll==='function')tarjemKoll();}catch(e){}},5000);
