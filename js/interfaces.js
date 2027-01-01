/* مفهوم الواجهة (Interface)
   JavaScript لا تحتوي على interface، لذلك نعرّف العقد هنا ونتحقق منه عند التشغيل.
   كل قسم في التطبيق "يطبّق" نفس العقد، فتتعامل معه شاشة الإضافة والتعديل والحذف بطريقة واحدة. */
const EntityInterface={
 title:'string',      // اسم القسم
 fields:'function',   // حقول نموذج الإضافة والتعديل
 validate:'function', // يعيد رسالة خطأ، أو نصاً فارغاً إن كانت البيانات سليمة
 canDelete:'function',// هل يمكن حذف العنصر؟
 onSave:'function',   // تحديث السجلات المرتبطة بعد الحفظ
 related:'function'   // عناصر تظهر في نافذة التفاصيل
};
// القيم الافتراضية المشتركة
const BaseEntity={validate:()=>'',canDelete:()=>true,onSave:()=>{},related:()=>[]};
function implement(definition){
 const entity={...BaseEntity,...definition};
 for(const[key,type]of Object.entries(EntityInterface))
  if(typeof entity[key]!==type)throw new Error(`${entity.title}: العنصر ${key} لا يطابق الواجهة`);
 return Object.freeze(entity);
}
const GENDERS=[['ذكر','ذكر'],['أنثى','أنثى']];
const whole=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
const Entities={
 specs:implement({title:'العيادات',
  fields:()=>[['name','الاسم']],
  validate:(v,item)=>db.specs.some(s=>s!==item&&s.name==v.name)?'هذا الاختصاص موجود مسبقاً':'',
  canDelete:x=>!db.doctors.some(d=>d.spec==x.name),
  onSave:(v,oldName)=>{if(oldName)db.doctors.forEach(d=>{if(d.spec==oldName)d.spec=v.name})},
  related:x=>db.doctors.filter(d=>d.spec==x.name)}),
 doctors:implement({title:'الأطباء',
  fields:()=>[['name','الاسم'],['gender','الجنس',GENDERS],['age','العمر','number'],['spec','الاختصاص',db.specs.map(s=>[s.name,s.name])],['exp','سنوات الخبرة','number'],['phone','الهاتف','tel']],
  validate:v=>!whole(v.age,22,90)?'عمر الطبيب يجب أن يكون بين 22 و90':!whole(v.exp,0,v.age-22)?'سنوات الخبرة لا تتناسب مع العمر':'',
  canDelete:x=>!db.patients.some(p=>p.doctorId==x.id),
  related:x=>db.patients.filter(p=>p.doctorId==x.id)}),
 patients:implement({title:'المرضى',
  fields:()=>[['name','الاسم'],['age','العمر','number'],['gender','الجنس',GENDERS],['phone','الهاتف','tel'],['illness','التشخيص'],['doctorId','الطبيب',db.doctors.map(d=>[d.id,d.name])],['date','تاريخ المراجعة','date'],['notes','الملاحظات']],
  validate:v=>whole(v.age,0,120)?'':'عمر المريض يجب أن يكون بين 0 و120',
  canDelete:x=>!db.invoices.some(i=>i.patientId==x.id)}),
 team:implement({title:'فريق التواصل',
  fields:()=>[['name','الاسم'],['role','الوظيفة'],['phone','الهاتف','tel'],['email','البريد','email'],['status','الحالة',[['متصل','متصل'],['غير متصل','غير متصل']]]]}),
 invoices:implement({title:'الفواتير',
  fields:()=>[['patientId','المريض',db.patients.map(p=>[p.id,p.name])],['service','الخدمة'],['exam','المعاينة','number'],['tests','الفحوصات','number'],['meds','الأدوية','number'],['paid','المدفوع','number']],
  validate:v=>v.paid>v.exam+v.tests+v.meds?'المدفوع أكبر من الإجمالي':''})
};
// نافذة إضافة/تعديل موحدة لكل ما يطبّق الواجهة
function editEntity(key,item,after){
 const entity=Entities[key],oldName=item.name;
 form(entity.fields(),item,v=>{
  const error=entity.validate(v,item);
  if(error){toast(error,true);return false}
  upsert(db[key],item,v);entity.onSave(v,oldName);after();
 });
}
