const mem={};
const store={get(k){try{return localStorage.getItem(k)??mem[k]??null}catch(e){return mem[k]??null}},set(k,v){mem[k]=v;try{localStorage.setItem(k,v)}catch(e){}}};
// التخزين المحلي (تجريبي فقط وغير آمن للبيانات الحقيقية). عند ربط Backend تُستبدل load و save بطلبات API.
const KEY='iqlim-v1';let db;
function load(){try{db=JSON.parse(store.get(KEY))}catch(e){}if(!db){db=seed();save()}}
function save(){store.set(KEY,JSON.stringify(db))}
// الترجمة: كل نص غير موجود في القاموس يبقى بالعربية
const EN={'مشفى الإقليم':'Al-Iqlim Hospital','تسجيل الدخول':'Sign in','اسم المستخدم':'Username','كلمة المرور':'Password','دخول':'Log in','إظهار / إخفاء':'Show / hide','بيانات الدخول غير صحيحة':'Wrong username or password','رعاية صحية متكاملة، وإدارة أسهل للعيادات والمرضى والحسابات.':'Complete care and easier management of clinics, patients and accounts.',
'الرئيسية':'Overview','العيادات':'Clinics','الأطباء':'Doctors','المرضى':'Patients','فريق التواصل':'Contact team','المساعد الذكي':'AI assistant','المحاسبة':'Accounting','خروج':'Log out','إضافة':'Add','تعديل':'Edit','حذف':'Delete','تفاصيل':'Details','بحث':'Search','تحديث':'Refresh','حفظ':'Save','إلغاء':'Cancel','تأكيد الحذف؟':'Confirm delete?','تم بنجاح':'Done','مراسلة':'Message','إرسال':'Send','طباعة':'Print',
'الاسم':'Name','العمر':'Age','الاختصاص':'Specialty','سنوات الخبرة':'Experience (years)','الهاتف':'Phone','عدد المرضى':'Patients count','الجنس':'Gender','التشخيص':'Diagnosis','الطبيب':'Doctor','تاريخ المراجعة':'Visit date','الملاحظات':'Notes','الوظيفة':'Role','البريد':'Email','الحالة':'Status','المريض':'Patient','الخدمة':'Service','المعاينة':'Consultation','الفحوصات':'Tests','الأدوية':'Medicines','المدفوع':'Paid','المتبقي':'Remaining','الإجمالي':'Total','مدفوعة':'Paid','غير مدفوعة':'Unpaid','إجمالي الإيرادات':'Total revenue','الفواتير':'Invoices','تبديل الدفع':'Toggle payment',
'استشارة طبية':'Medical care','رعاية أفضل تبدأ بإدارة منظمة':'Better care starts with organized management','تابع الأطباء والمرضى والفواتير من مكان واحد.':'Follow doctors, patients and invoices in one place.','إضافة مريض':'Add patient','فاتورة جديدة':'New invoice','آخر المراجعات':'Latest visits','فواتير بانتظار الدفع':'Awaiting payment','لا توجد':'None','للطوارئ: راجع قسم الإسعاف والطوارئ':'Emergencies: go to the Emergency department','تغيير الصورة':'Change photo','الخبرة':'Experience','سنة':'years','لا يوجد طبيب مختص بعد':'No specialist yet','الرسالة':'Message','بريد إلكتروني':'Email','واتساب':'WhatsApp','نسخ':'Copy','تم تجهيز الرسالة':'Message prepared','العيادة':'Clinic','وصف الحالة':'Describe your case','للحالات الطارئة توجه فوراً إلى قسم الإسعاف':'In an emergency go to the Emergency department immediately','تم حفظ طلب الاستشارة':'Consultation request saved','طوارئ':'Emergency','اتصال':'Call','تعديل بيانات الطبيب':'Edit doctor','هذا الاختصاص موجود مسبقاً':'This specialty already exists','عمر الطبيب يجب أن يكون بين 22 و90':'Doctor age must be between 22 and 90','سنوات الخبرة لا تتناسب مع العمر':'Experience does not match the age','عمر المريض يجب أن يكون بين 0 و120':'Patient age must be between 0 and 120','ذكر':'Male','أنثى':'Female','متصل':'Online','غير متصل':'Offline'};
['Internal medicine','Pediatrics','General surgery','Orthopedics','Cardiology','Neurology','Dermatology','Ophthalmology','ENT','Obstetrics & gynecology','Urology','Dentistry','Pulmonology','Psychiatry','Emergency'].forEach((v,i)=>EN[SPECS[i]]=v);
let lang=store.get('lang')||'ar';
const setDir=()=>{document.documentElement.lang=lang;document.documentElement.dir=lang=='ar'?'rtl':'ltr'};setDir();
const t=s=>lang=='en'&&EN[s]||s;
function toggleLang(){lang=lang=='ar'?'en':'ar';store.set('lang',lang);setDir();render()}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const $=s=>document.querySelector(s);
function toast(m,bad){const e=document.createElement('div');e.className='toast'+(bad?' bad':'');e.textContent=t(m);(document.querySelector('dialog[open]')||document.body).append(e);setTimeout(()=>e.remove(),2500)}
function modal(html){const d=document.createElement('dialog');d.innerHTML=html;document.body.append(d);d.onclose=()=>d.remove();d.showModal();return d}
function ask(yes){const d=modal(`<h3>${t('تأكيد الحذف؟')}</h3><div class="bar"><button class="del">${t('حذف')}</button><button class="alt">${t('إلغاء')}</button></div>`);const[a,b]=d.querySelectorAll('button');a.onclick=()=>{d.close();yes()};b.onclick=()=>d.close()}
// نموذج عام للإضافة والتعديل. الحقل: [المفتاح، العنوان، النوع أو قائمة [قيمة،نص]]
function form(fields,item,done){
 const d=modal(`<form>${fields.map(([k,l,ty='text'])=>`<label>${t(l)}${Array.isArray(ty)?`<select name="${k}" required>${ty.map(([v,x])=>`<option value="${esc(v)}" ${item[k]==v?'selected':''}>${esc(t(x))}</option>`).join('')}</select>`:`<input name="${k}" type="${ty}" value="${esc(item[k])}" required ${ty=='number'?'min="0"':''} ${k=='phone'?'pattern="[0-9+ ]{7,15}"':''}>`}</label>`).join('')}<div class="bar"><button>${t('حفظ')}</button><button type="button" class="alt">${t('إلغاء')}</button></div></form>`);
 d.querySelector('.alt').onclick=()=>d.close();
 d.querySelector('form').onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));
  for(const[k,,ty]of fields){v[k]=v[k].trim();if(!v[k])return toast('املأ جميع الحقول',true);if(ty=='number'||k.endsWith('Id'))v[k]=Number(v[k])}
  if(done(v)!==false){save();d.close();toast('تم بنجاح')}};
}
function upsert(list,item,v){if(item.id)Object.assign(item,v);else list.push({...v,id:Date.now()})}
function shell(active){
 // [الرابط، الاسم، الأيقونة] بالترتيب المطلوب
 const links=[['#home','الرئيسية','M3 11 12 4l9 7M6 10v10h12V10'],['#doctors','الأطباء','M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21q1-7 8-7t8 7'],['#specs','العيادات','M4 21V6h16v15M12 8v6M9 11h6M9 21v-4h6v4'],['#team','فريق التواصل','M5 4h4l2 5-3 2q2 4 5 5l2-3 5 2v4q-2 2-5 1Q7 17 4 9q-1-3 1-5z'],['#ai','المساعد الذكي','M4 5h16v12H9l-5 4zM9 11h.1M12 11h.1M15 11h.1'],['#accounting','المحاسبة','M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6']];
 $('#root').innerHTML=`<div class="shell"><nav><h2 class="brand">${emblem()}<span>${t('مشفى الإقليم')}</span></h2><div class="menu">${links.map(([h,l,ic])=>`<a class="btn ${h==(active=='#patients'?'#doctors':active)?'on':''}" href="${h}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ic}"/></svg><span>${t(l)}</span></a>`).join('')}</div><button onclick="toggleLang()">${lang=='ar'?'EN':'ع'}</button><button onclick="logout()">${t('خروج')}</button></nav><main></main></div>`;
}
load();
// شعار المشفى (من الصورة التي أرفقها صاحب المشروع)
function emblem(light){return `<img class="emblem" src="${light?"images/logo.svg":"images/logo.svg"}" alt="">`}
