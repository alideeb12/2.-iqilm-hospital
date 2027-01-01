// الترجمة الشاملة: قاموس للكلمات والعبارات، ثم كتابة أي كلمة غير معروفة (كالأسماء الجديدة) بالأحرف اللاتينية
const pairs=(a,e)=>a.split('|').forEach((k,i)=>EN[k]=e.split('|')[i]);
pairs('أحمد|سامر|خالد|ياسر|مازن|ليلى|رنا|هبة|سلمى|نور|الحسن|العلي|حداد|الشامي|درويش|منصور|منى|الأحمد|فادي|ريم|د.','Ahmad|Samer|Khaled|Yasser|Mazen|Layla|Rana|Hiba|Salma|Nour|Al-Hassan|Al-Ali|Haddad|Al-Shami|Darwish|Mansour|Mona|Al-Ahmad|Fadi|Reem|Dr.');
pairs('متابعة عامة|ربو|التهاب معدة|كسر في اليد|ارتفاع ضغط الدم|صداع نصفي|أكزيما|ضعف نظر|التهاب الأذن|متابعة حمل|حصى الكلى|تسوس|التهاب قصبات|اضطراب القلق|رض بسيط','General follow-up|Asthma|Gastritis|Hand fracture|Hypertension|Migraine|Eczema|Poor vision|Ear infection|Pregnancy follow-up|Kidney stones|Tooth decay|Bronchitis|Anxiety disorder|Minor bruise');
pairs('بيانات تجريبية|الاستقبال|الدعم التقني|التمريض|معاينة|لا توجد نتائج|لا توجد فواتير|المدفوع أكبر من الإجمالي|املأ جميع الحقول|تعذر النسخ|اكتب الرسالة أولاً|ملف الصورة غير صالح','Sample data|Reception|Technical support|Nursing|Consultation|No results|No invoices|Paid amount exceeds the total|Fill in all fields|Could not copy|Write a message first|Invalid image file');
pairs('لا يمكن الحذف: توجد سجلات مرتبطة. انقلها أو احذفها أولاً|تعذر الاتصال بـ Ollama. تأكد من تشغيله ومن الإعدادات|… جارٍ الرد','Cannot delete: linked records exist. Move or delete them first|Could not reach Ollama. Check that it is running and your settings|… Replying');
const AR='[\\u0621-\\u0652]';
const LATIN=Object.fromEntries([...'ءآأؤإئابةتثجحخدذرزسشصضطظعغفقكلمنهوىي'].map((c,i)=>[c,"'|a|a|o|i|e|a|b|a|t|th|j|h|kh|d|dh|r|z|s|sh|s|d|t|z|a|gh|f|q|k|l|m|n|h|ou|a|i".split('|')[i]]));
function translit(w){const al=w.startsWith('ال')&&w.length>3;const r=[...(al?w.slice(2):w)].map(c=>LATIN[c]??'').join('').replace(/^'/,'');return (al?'Al-':'')+r.charAt(0).toUpperCase()+r.slice(1)}
let rules;
function tr(text){
 if(lang!='en'||!/[\u0600-\u06FF]/.test(text))return text;
 rules??=Object.keys(EN).sort((a,b)=>b.length-a.length).map(k=>[new RegExp(`(?<!${AR})${k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}(?!${AR})`,'g'),EN[k]]);
 for(const[re,v]of rules)text=text.replace(re,v);
 return text.replace(new RegExp(AR+'+','g'),translit).replace(/،/g,',').replace(/؟/g,'?');
}
// يترجم كل ما يظهر على الشاشة، عدا زر اللغة ونص المحادثة وحقول الكتابة
const KEEP='[onclick^="toggleLang"],.chat,textarea,script,style';
function translateNode(n){
 if(n.nodeType==3){if(!n.parentElement?.closest(KEEP)){const v=tr(n.nodeValue);if(v!=n.nodeValue)n.nodeValue=v}return}
 if(n.nodeType!=1)return;
 for(const a of ['placeholder','alt','aria-label','title'])if(n.hasAttribute(a))n.setAttribute(a,tr(n.getAttribute(a)));
 n.childNodes.forEach(translateNode);
}
new MutationObserver(list=>{if(lang=='en')list.forEach(m=>m.addedNodes.forEach(translateNode))}).observe(document.body,{childList:true,subtree:true});
