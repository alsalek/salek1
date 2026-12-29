// أصول سالك: أصل واحد ما يتلمسش، والاستدعاء نسخة cloneNode بحسابها الخاص
(function(){
var ORIGINALS={},dCounter=0;
function regD(el){dCounter++;el.setAttribute('data-d','D'+dCounter);return el;}
function makeOriginal(name,html){var t=document.createElement('template');t.innerHTML=html.trim();var el=t.content.firstElementChild;el.setAttribute('data-original',name);ORIGINALS[name]=el;return el;}
// هيدر العميل بوضعه الحالى فى A3
makeOriginal('HEADER_CLIENT','<header class="salek-head-client"><button class="bell">🔔<span class="badge">12</span></button><h1 style="color:#22c55e">الرئيسية</h1><button class="switch" aria-label="الإشعارات"></button></header>');
// هيدر حساب المطعم: جرس عام أخضر وجرس خاص أحمر جنب العنوان
makeOriginal('HEADER_RESTAURANT','<div class="sr-head salek-head-rest"><button class="sr-back">← رجوع</button><h1></h1><span class="bell-general" style="color:#22c55e">🔔<b class="badge" style="background:#22c55e">0</b></span><span class="bell-private" style="color:#ef4444">🔔<b class="badge" style="background:#ef4444">0</b></span></div>');
window.salekInvokeOriginal=function(name,title,back){
 var orig=ORIGINALS[name];if(!orig)return null;
 var copy=orig.cloneNode(true); // نسخة كاملة، الأصل ما يتلمسش
 copy.removeAttribute('data-original');regD(copy);
 copy.__salekAccount={}; // حسابها الخاص، لا تأثر ولا تتأثر
 if(title){var h=copy.querySelector('h1');if(h)h.textContent=title;}
 if(back){var b=copy.querySelector('.sr-back');if(b)b.setAttribute('onclick',back);}
 return copy;
};
window.salekHeaderClient=function(title){var c=salekInvokeOriginal('HEADER_CLIENT',title);return c?c.outerHTML:'';};
window.salekHeaderRestaurant=function(title,back){var c=salekInvokeOriginal('HEADER_RESTAURANT',title,back);return c?c.outerHTML:'';};
window.salekNextD=function(){dCounter++;return 'D'+dCounter;};
window.salekOriginalNames=function(){return Object.keys(ORIGINALS);};
})();
