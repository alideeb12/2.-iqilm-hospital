function pageAccounting(pid){
shell('#accounting');
const pat=id=>db.patients.find(p=>p.id==id);
const doc=i=>db.doctors.find(d=>d.id==pat(i.patientId)?.doctorId)?.name||'—';
const total=i=>i.exam+i.tests+i.meds, rest=i=>total(i)-i.paid;
const status=i=>t(rest(i)<=0?'مدفوعة':'غير مدفوعة');
const info=i=>[['المريض',pat(i.patientId)?.name],['الطبيب',doc(i)],['الخدمة',i.service],['المعاينة',i.exam],['الفحوصات',i.tests],['الأدوية',i.meds],['الإجمالي',total(i)],['المدفوع',i.paid],['المتبقي',rest(i)],['الحالة',status(i)]].map(([l,v])=>`<div>${t(l)}: ${esc(v)}</div>`).join('');
$('main').innerHTML=`<h1>${t('المحاسبة')}</h1><div class="grid" id="stats"></div><div class="bar"><input id="q" placeholder="${t('بحث')}"><button id="add">${t('إضافة')}</button></div><div class="grid" id="list"></div>`;
function list(){
 const sum=f=>db.invoices.reduce((a,i)=>a+f(i),0);
 $('#stats').innerHTML=[['إجمالي الإيرادات',sum(total)],['المدفوع',sum(i=>i.paid)],['المتبقي',sum(rest)],['الفواتير',db.invoices.length]].map(([l,v])=>`<div class="card stat">${t(l)}<b>${v}</b></div>`).join('');
 const q=$('#q').value.trim();
 $('#list').innerHTML=db.invoices.filter(i=>[pat(i.patientId)?.name,doc(i),i.service,status(i)].flatMap(v=>[v,tr(String(v))]).join(' ').toLowerCase().includes(q.toLowerCase())).map(i=>`<article class="card"><h3>#${i.id}</h3>${info(i)}<div class="bar" data-id="${i.id}"><button data-a="edit" class="alt">${t('تعديل')}</button><button data-a="pay">${t('تبديل الدفع')}</button><button data-a="print">${t('طباعة')}</button><button data-a="del" class="del">${t('حذف')}</button></div></article>`).join('')||'<p>لا توجد فواتير</p>';
}
const edit=x=>editEntity('invoices',x,list);
const blank=id=>({patientId:id,service:'معاينة',exam:25,tests:0,meds:0,paid:0});
$('#q').oninput=list;$('#add').onclick=()=>edit(blank());
$('#list').onclick=e=>{const a=e.target.dataset.a;if(!a)return;const x=db.invoices.find(i=>i.id==e.target.parentElement.dataset.id);
 if(a=='edit')edit(x);
 if(a=='pay'){x.paid=rest(x)>0?total(x):0;save();list();toast('تم بنجاح')}
 if(a=='del')ask(()=>{db.invoices=db.invoices.filter(i=>i!==x);save();list();toast('تم بنجاح')});
 if(a=='print'){const d=modal(`<h2>${t('مشفى الإقليم')} #${x.id}</h2>${info(x)}<div class="bar"><button>${t('طباعة')}</button><button class="alt">${t('إلغاء')}</button></div>`);const[p,c]=d.querySelectorAll('button');p.onclick=()=>print();c.onclick=()=>d.close()}
};
list();
// القادم من زر "المحاسبة" في بطاقة المريض
if(pat(pid)){$('#q').value=pat(pid).name;list();if(!db.invoices.some(i=>i.patientId==pid))edit(blank(pid))}
}
