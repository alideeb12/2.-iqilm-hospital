let view,query='';const chat=[];
const docName=id=>db.doctors.find(d=>d.id==id)?.name||'—';
const count=id=>db.patients.filter(p=>p.doctorId==id).length;
const rows=(x)=>Entities[view].fields().slice(1).map(([k,l])=>`<div>${t(l)}: ${esc(k=='doctorId'?docName(x[k]):t(x[k]))}</div>`).join('');
function specDocs(s){return db.doctors.filter(d=>d.spec==s.name).map(d=>`<div class="doc who">${docLogo(d)}<div><b>${esc(d.name)}</b><br>${t('الخبرة')}: ${esc(d.exp)} ${t('سنة')} · ${t('العمر')}: ${esc(d.age)}<br><button class="mini" data-doc="${d.id}">${t('تعديل بيانات الطبيب')}</button></div></div>`).join('')||`<div class="doc">${t('لا يوجد طبيب مختص بعد')}</div>`}
function card(x){return `<article class="card">${view=='specs'?`<div class="pic">${clinicPic(x)}</div>`:''}${view=='doctors'?`<div class="who">${docLogo(x)}<h3>${esc(t(x.name))}</h3></div>`:`<h3>${esc(t(x.name))}</h3>`}${rows(x)}${view=='specs'?specDocs(x):''}${view=='doctors'?`<div>${t('عدد المرضى')}: ${count(x.id)}</div>`:''}
<div class="bar" data-id="${x.id}">${view=='doctors'?`<button data-a="pts">${t('المرضى')}</button>`:''}${view=='specs'||view=='doctors'?`<button data-a="photo">${t('تغيير الصورة')}</button>`:''}<button data-a="show">${t('تفاصيل')}</button><button data-a="edit" class="alt">${t('تعديل')}</button><button data-a="del" class="del">${t('حذف')}</button>
${view=='patients'?`<a class="btn" href="#accounting/${x.id}">${t('المحاسبة')}</a>`:''}${view=='team'?`<button data-a="msg">${t('مراسلة')}</button>`:''}</div></article>`}
function list(){const q=query.toLowerCase();$('#list').innerHTML=db[view].filter(x=>[...Object.values(x),t(x.name),x.doctorId?docName(x.doctorId):''].flatMap(v=>[v,tr(String(v))]).join(' ').toLowerCase().includes(q)).map(card).join('')||'<p>لا توجد نتائج</p>'}
function pageApp(){
 query='';db.doctors.forEach(d=>d.gender??=genderOf(d));shell('#'+view);const m=$('main');
 if(view=='home')return home(m);
 if(view=='ai')return ai(m);
 const tabs=view=='doctors'||view=='patients'?`<div class="bar tabs">${['doctors','patients'].map(k=>`<a class="btn ${view==k?'':'alt'}" href="#${k}">${t(Entities[k].title)}</a>`).join('')}</div>`:'';
 m.innerHTML=`<h1>${t(view=='patients'?'الأطباء':Entities[view].title)}</h1>${tabs}<div class="bar"><input id="q" placeholder="${t('بحث')}"><button id="find">${t('بحث')}</button><button id="ref" class="alt">${t('تحديث')}</button><button id="add">${t('إضافة')}</button></div><div class="grid" id="list"></div>`;
 const find=()=>{query=$('#q').value.trim();list()};
 $('#find').onclick=find;$('#q').oninput=find;
 $('#ref').onclick=()=>{load();pageApp();toast('تم بنجاح')};
 $('#add').onclick=()=>editEntity(view,{},list);
 $('#list').onclick=e=>{const doc=e.target.dataset.doc;if(doc)return editEntity('doctors',db.doctors.find(d=>d.id==doc),list);
  const a=e.target.dataset.a;if(!a)return;const x=db[view].find(i=>i.id==e.target.parentElement.dataset.id);
  if(a=='pts'){const n=x.name;go('patients');$('#q').value=n;$('#q').oninput();return}
  if(a=='msg')return message(x);
  if(a=='photo')return pickPhoto(x,list);
  if(a=='edit')editEntity(view,x,list);
  if(a=='show'){const ps=Entities[view].related(x);
   const d=modal(`${view=='specs'?`<div class="pic">${clinicPic(x)}</div>`:''}<h2>${esc(x.name)}</h2>${rows(x)}<ul>${ps.map(p=>`<li>${esc(p.name)} ${esc(p.illness||'')}</li>`).join('')}</ul><div class="bar"><button data-x="edit">${t('تعديل')}</button><button data-x="close" class="alt">${t('إلغاء')}</button></div>`);d.onclick=ev=>{const k=ev.target.dataset.x;if(!k)return;d.close();if(k=='edit')editEntity(view,x,list)}}
  if(a=='del'){if(!Entities[view].canDelete(x))return toast('لا يمكن الحذف: توجد سجلات مرتبطة. انقلها أو احذفها أولاً',true);
   ask(()=>{db[view]=db[view].filter(i=>i!==x);save();list();toast('تم بنجاح')})}
 };
 list();
}

function ai(m){
 m.innerHTML=`<h1>${t('المساعد الذكي')}</h1><div class="card"><div class="chat"></div><form class="bar"><input required><button>${t('إرسال')}</button><button type="button" class="alt" id="cfg">⚙ Ollama</button></form></div>`;
 const box=m.querySelector('.chat');
 const draw=w=>{box.innerHTML=chat.map(c=>`<div class="msg ${c.role=='user'?'me':''}">${esc(c.content)}</div>`).join('')+(w?`<div class="msg">… جارٍ الرد</div>`:'');box.scrollTop=1e9};
 draw();
 m.querySelector('form').onsubmit=async e=>{
  e.preventDefault();
  const i=e.target.querySelector('input'),b=e.target.querySelector('button');
  const question=i.value.trim();
  if(!question)return;
  chat.push({role:'user',content:question});
  i.value='';b.disabled=true;draw(true);
  try{
   let answer;
   if(/الأقسام|اقسام|أقسام|أسماء الأقسام/.test(question)){
    answer='الأقسام الموجودة في النظام:\n'+Object.values(Entities).map(x=>'• '+x.title).join('\n');
   }else{
    answer=await sendToAI(chat);
   }
   chat.push({role:'assistant',content:answer});draw();
  }catch(err){
   chat.pop();draw();
   toast('تعذر الاتصال بـ Ollama. تأكد من تشغيله ومن الإعدادات',true);
  }
  b.disabled=false;
 };
 $('#cfg').onclick=()=>form([['url','API URL','url'],['model','Model']],AI,v=>{Object.assign(AI,v);store.set('ai',JSON.stringify(AI))});
}

function home(m){
 const due=db.invoices.map(i=>({i,r:i.exam+i.tests+i.meds-i.paid})).filter(x=>x.r>0);
 const name=id=>esc(db.patients.find(p=>p.id==id)?.name||'—');
 const latest=[...db.patients].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
 m.innerHTML=`<section class="hero2"><div><button class="chip" id="consult">🩺 ${t('استشارة طبية')}</button><h1>${t('رعاية أفضل تبدأ بإدارة منظمة')}</h1><p>${t('تابع الأطباء والمرضى والفواتير من مكان واحد.')}</p><div class="bar"><button id="np">${t('إضافة مريض')}</button><a class="btn alt" href="#accounting">${t('فاتورة جديدة')}</a></div></div><canvas role="img" aria-label="DNA"></canvas></section>
 <div class="grid bar">${[['specs','العيادات',db.specs.length],['doctors','الأطباء',db.doctors.length],['patients','المرضى',db.patients.length],['accounting','المتبقي',due.reduce((s,x)=>s+x.r,0)]].map(([h,l,v])=>`<a href="#${h}" class="card stat">${t(l)}<b>${v}</b></a>`).join('')}</div>
 <div class="panel"><div class="card"><h2>${t('آخر المراجعات')}</h2>${latest.map(p=>`<div class="row"><span>${esc(p.name)}<br><small>${esc(docName(p.doctorId))}</small></span><small>${esc(p.date)}</small></div>`).join('')}</div>
 <div class="card"><h2>${t('فواتير بانتظار الدفع')}</h2>${due.slice(0,5).map(x=>`<a class="row" href="#accounting/${x.i.patientId}"><span>${name(x.i.patientId)}</span><b>${x.r}</b></a>`).join('')||t('لا توجد')}</div></div>
 <div class="band"><span>${t('للطوارئ: راجع قسم الإسعاف والطوارئ')}</span><button id="sos">🚑 ${t('طوارئ')}</button></div>`;
 $('#consult').onclick=consult;
 $('#sos').onclick=emergency;
 dna3d(m.querySelector('canvas'));
 $('#np').onclick=()=>{go('patients');$('#add').click()};
}
