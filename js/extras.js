// مجسم DNA ثلاثي الأبعاد: شريطان متوهجان وقواعد ملونة وجسيمات عائمة
function dna3d(c){
 const g=c.getContext('2d'),W=800,H=600;c.width=W;c.height=H;
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches,N=34;
 const project=(x,y,z)=>{const k=800/(800-z);return{x:W/2+(x*.83-y*.56)*k,y:H/2+(x*.56+y*.83)*k,z,k}};
 const line=(a,b,color,w)=>{g.strokeStyle=color;g.lineWidth=w;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()};
 (function draw(time){
  if(!c.isConnected&&time)return;
  const turn=(time||0)/1300,items=[];g.clearRect(0,0,W,H);g.lineCap='round';
  for(let i=0;i<40;i++){const a=i*2.4+turn*.3,p=project(Math.cos(a)*(170+i*5),((i*73)%560)-280,Math.sin(a)*200);
   g.fillStyle=`rgba(255,255,255,${.12+(p.z+200)/900})`;g.beginPath();g.arc(p.x,p.y,2+i%3,0,7);g.fill()}
  const strand=o=>Array.from({length:N},(_,i)=>{const a=i*.38+turn+o;return project(Math.cos(a)*115,(i-(N-1)/2)*14,Math.sin(a)*115)});
  const A=strand(0),B=strand(Math.PI);
  for(let i=0;i<N;i++){
   [[A,'#c7a9f2','#f3eaff'],[B,'#f08cc4','#ffd9ee']].forEach(([S,dark,light])=>{const p=S[i],q=S[i+1];
    if(q)items.push({z:(p.z+q.z)/2-1,run:()=>{g.shadowColor=light;g.shadowBlur=12;line(p,q,dark,9*p.k);g.shadowBlur=0;line(p,q,light,3*p.k)}});
    items.push({z:p.z,run:()=>{const r=10*p.k*p.k,f=g.createRadialGradient(p.x-r/3,p.y-r/3,1,p.x,p.y,r);f.addColorStop(0,'#fff');f.addColorStop(.4,light);f.addColorStop(1,dark);g.fillStyle=f;g.beginPath();g.arc(p.x,p.y,r,0,7);g.fill()}})});
   if(i%2==0){const p=A[i],q=B[i],m={x:(p.x+q.x)/2,y:(p.y+q.y)/2};
    items.push({z:(p.z*3+q.z)/4-2,run:()=>line(p,m,i%4?'#7fc8c0':'#c9a6e0',5)},{z:(q.z*3+p.z)/4-2,run:()=>line(m,q,i%4?'#f3c58f':'#e79bc0',5)})}
  }
  items.sort((a,b)=>a.z-b.z).forEach(d=>d.run());
  if(!still)requestAnimationFrame(draw);
 })(0);
}
// رسوم توضيحية للعيادات (بنفس ترتيب SPECS)، ويمكن استبدالها بصور حقيقية من زر "تغيير الصورة"
const ART=[
 'M35 20v25a18 18 0 0 0 36 0V20M53 63v8a18 18 0 0 0 36 0v-8M89 63a8 8 0 1 0 .1 0',
 'M60 20a30 30 0 1 0 .1 0M48 45h1M72 45h1M46 62q14 14 28 0M60 20q-6-10 8-12',
 'M25 75l45-45q12-8 22 2L50 74zM25 75l-8 8',
 'M40 25a9 9 0 1 0-10 12l40 40a9 9 0 1 0 12-10 9 9 0 1 0-12-10L52 39a9 9 0 1 0-12-14',
 'M60 80C10 50 25 15 60 35c35-20 50 15 0 45M25 52h22l7-14 10 26 7-12h24',
 'M60 22c-15-12-38 2-30 20-14 10-4 34 14 30 4 12 16 8 16 0zM60 22c15-12 38 2 30 20 14 10 4 34-14 30-4 12-16 8-16 0z',
 'M60 15q35 40 22 55a28 28 0 0 1-44 0q-13-15 22-55M48 62q2 12 14 13',
 'M15 48q45-42 90 0q-45 42-90 0M60 33a15 15 0 1 0 .1 0M60 44a4 4 0 1 0 .1 0',
 'M42 40a22 22 0 1 1 40 12c-12 14-8 30-22 31q-12 0-12-12M54 42a10 10 0 0 1 18 4q-8 8-8 14',
 'M60 15a16 16 0 1 0 .1 0M45 85q-8-42 15-42t18 22q-2 14-22 12M62 58a7 7 0 1 0 .1 0',
 'M45 25c-28 0-28 50 0 45 12-2 2-18 2-22s14-23-2-23M75 25c28 0 28 50 0 45-12-2-2-18-2-22s-14-23 2-23M47 55q13 5 13 28M73 55q-13 5-13 28',
 'M38 20q12-6 22 4 10-10 22-4c16 12 2 30-2 42-2 30-14 24-15 4q-5-10-10 0c-1 20-13 26-15-4-4-12-18-30-2-42',
 'M60 12v40M60 40L48 50M60 40l12 10M45 28C20 40 18 85 30 85s20-6 20-20V30zM75 28c25 12 27 57 15 57s-20-6-20-20V30z',
 'M40 85V68C20 55 22 15 60 15c30 0 35 30 34 35l8 14h-10v14H70v7M50 40q10-14 20 0-10 16-20 0',
 'M20 35h55v38H20zM75 47h15l12 14v12H75M35 73a8 8 0 1 0 .1 0M85 73a8 8 0 1 0 .1 0M47 42v22M36 53h22'];
const CLINIC_IMG={'طب الأطفال':'images/pediatrics.jpg','جراحة العظام':'images/orthopedics.jpg','القلب والأوعية الدموية':'images/cardiology.jpg','الجلدية':'images/dermatology.jpg'};
// صورة الطبيب: صورة مرفوعة، أو رسم لرجل/امرأة مع رمز الاختصاص
const genderOf=d=>d.gender||(['ليلى','رنا','هبة','سلمى','نور'].some(n=>d.name.includes(n))?'أنثى':'ذكر');
function docLogo(d){
 if(d.img)return `<img class="face" src="${esc(d.img)}" alt="${esc(d.name)}">`;
 // كل ملامح الصورة تُشتق من رقم الطبيب فتبقى ثابتة له ومختلفة عن غيره
 const i=SPECS.indexOf(d.spec),f=genderOf(d)=='أنثى',n=Number(d.id),k=(n-1)%15,m=Math.floor(k/2);
 const hue=(n*137)%360,skin=['#f6d0b1','#eab58c','#d49a6f','#b97f58'][(k*3)%4],hair=['#2b1d1a','#5a3322','#8a5a2b','#1f2230','#6e2f24'][k%5],cloth=['#6d4bb0','#2f8f83','#b0497e','#3d6fb5'][(k+m)%4],id='g'+n;
 const back=f?[`<path d="M25 46Q17 22 50 19t26 27l2 30q-12 7-18-2H40q-7 9-18 2z" fill="${hair}"/>`,`<circle cx="50" cy="17" r="10" fill="${hair}"/>`,`<path d="M27 40q-14 20-4 38 12-6 11-30zM73 40q14 20 4 38-12-6-11-30z" fill="${hair}"/>`,`<path d="M25 62Q16 20 50 19t25 43q-8 5-14-3H39q-6 8-14 3z" fill="${hair}"/>`][m%4]:'';
 const top=f?[`<path d="M30 42q0-21 22-21 18 2 18 22-16-1-24-13-4 10-16 12z"/>`,`<path d="M30 43q-1-22 20-22t20 22q-7-13-20-13t-20 13z"/>`,`<path d="M30 44q-3-24 22-23 19 2 18 20-8 4-14-9-8 12-26 12z"/>`,`<path d="M30 38q2-18 20-18t20 18q-20-7-40 0z"/>`][m%4]
   :[`<path d="M30 41q-3-23 21-22 23 1 19 23-4-13-11-13-12 6-26 3z"/>`,`<path d="M31 38q0-17 19-17t19 17q-19-9-38 0z"/>`,`<path d="M30 40q-6-14 8-19 2-8 15-5 17 0 17 24-5-12-14-13-14 6-26 13z"/>`,`<g><circle cx="36" cy="27" r="8"/><circle cx="46" cy="23" r="9"/><circle cx="57" cy="24" r="9"/><circle cx="65" cy="31" r="7"/></g>`][m%4];
 const glasses=k%3==1?'<g fill="none" stroke="#34294a" stroke-width="1.6"><circle cx="42" cy="44" r="6"/><circle cx="58" cy="44" r="6"/><path d="M48 44h4"/></g>':'';
 const beard=!f&&k%4==2?`<path d="M32 47q2 22 18 22t18-22q-6 11-18 8-12 3-18-8z" fill="${hair}"/>`:'';
 return `<svg class="face" viewBox="0 0 100 100" role="img" aria-label="${t(genderOf(d))}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="hsl(${hue} 70% 86%)"/><stop offset="1" stop-color="hsl(${(hue+50)%360} 55% 62%)"/></linearGradient><clipPath id="${id}c"><circle cx="50" cy="50" r="47"/></clipPath></defs>
 <circle cx="50" cy="50" r="47" fill="url(#${id})"/><g clip-path="url(#${id}c)">${back}<path d="M13 100q3-29 37-31 34 2 37 31z" fill="#fff"/><path d="M39 70l11 22 11-22z" fill="${cloth}"/><path d="M43 58h14v13q-7 8-14 0z" fill="${skin}"/><ellipse cx="50" cy="43" rx="19" ry="22" fill="${skin}"/>${beard}<g fill="${hair}">${top}</g>
 <g fill="#2e2030"><circle cx="42" cy="44" r="2"/><circle cx="58" cy="44" r="2"/></g><path d="M38 39q4-3 8 0M54 39q4-3 8 0" fill="none" stroke="${hair}" stroke-width="1.6"/><path d="M43 55q7 6 14 0" fill="none" stroke="${f?'#b3435f':'#8a4b3a'}" stroke-width="2" stroke-linecap="round"/>${glasses}<path d="M34 74q-4 22 12 20M66 74v9" fill="none" stroke="#45395e" stroke-width="2.5"/><circle cx="66" cy="86" r="4" fill="#45395e"/></g>
 <circle cx="50" cy="50" r="47" fill="none" stroke="#fff" stroke-width="4"/><circle cx="82" cy="80" r="17" fill="#fff"/><path d="${ART[i]||'M50 20h20v20h20v20H70v20H50V60H30V40h20z'}" transform="translate(68 69) scale(.235)" fill="none" stroke="hsl(${hue} 45% 35%)" stroke-width="7" stroke-linecap="round"/></svg>`;
}
// طلب استشارة طبية: يُحفظ محلياً إلى حين ربط الخادم
function consult(){
 db.consults??=[];
 const old=db.consults.slice(-5).reverse().map(c=>`<div class="doc"><b>${esc(c.name)}</b> · ${esc(t(c.spec))}<br><small>${esc(c.doctor)} · ${esc(c.phone)}</small><br>${esc(c.text)}</div>`).join('');
 const d=modal(`<h2>${t('استشارة طبية')}</h2><small>${t('للحالات الطارئة توجه فوراً إلى قسم الإسعاف')}</small><form>
 <label>${t('العيادة')}<select name="spec">${db.specs.map(s=>`<option value="${esc(s.name)}">${esc(t(s.name))}</option>`).join('')}</select></label><div class="pick"></div>
 <label>${t('الاسم')}<input name="name" required></label><label>${t('الهاتف')}<input name="phone" type="tel" pattern="[0-9+ ]{7,15}" required></label><label>${t('وصف الحالة')}<textarea name="text" rows="3" required></textarea></label>
 <div class="bar"><button>${t('إرسال')}</button><button type="button" class="alt">${t('إلغاء')}</button></div></form>${old}`);
 const f=d.querySelector('form'),doc=()=>db.doctors.find(x=>x.spec==f.spec.value);
 const show=()=>{const x=doc();f.querySelector('.pick').innerHTML=`<div class="doc who">${x?docLogo(x)+`<b>${esc(x.name)}</b>`:t('لا يوجد طبيب مختص بعد')}</div>`};
 f.spec.onchange=show;show();d.querySelector('.alt').onclick=()=>d.close();
 f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));
  if(!doc())return toast('لا يوجد طبيب مختص بعد',true);
  if(!v.name.trim()||!v.text.trim())return toast('املأ جميع الحقول',true);
  db.consults.push({...v,doctor:doc().name});save();d.close();toast('تم حفظ طلب الاستشارة')};
}
// واجهة مرسومة للعيادات التي لا توجد لها صورة
function facade(s){
 const i=SPECS.indexOf(s.name),h=[150,175,200,265,320,30][(i+6)%6];
 return `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(t(s.name))}"><rect width="320" height="180" fill="hsl(${h} 35% 92%)"/><path d="M0 132h320v48H0z" fill="#eadfd2"/><g fill="#cfe6f2" stroke="#fff" stroke-width="5"><path d="M18 20h52v78H18zM70 20h52v78H70z"/></g><circle cx="238" cy="70" r="46" fill="#fff"/><path d="${ART[i]||'M50 20h20v20h20v20H70v20H50V60H30V40h20z'}" transform="translate(196 36) scale(.7)" fill="none" stroke="hsl(${h} 35% 38%)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="105" cy="82" r="15" fill="#e8b996"/><path d="M90 80q2-22 22-15 9 6 8 17-7-12-30-2" fill="#5a3b2e"/><path d="M80 140q0-42 25-42t25 42z" fill="#fff"/><path d="M99 99l6 16 6-16" fill="hsl(${h} 35% 55%)"/><path d="M55 132h130v9H55zM65 141h8v30h-8zM167 141h8v30h-8z" fill="#b98e68"/><path d="M285 150h22l-4 24h-14z" fill="#c98e72"/><path d="M296 150q-26-18-18-40 18 10 18 40 0-36 20-46 6 30-20 46" fill="#6fa27f"/></svg>`;
}
function clinicPic(s){
 if(!s.img&&CLINIC_IMG[s.name])return `<img src="${CLINIC_IMG[s.name]}" alt="${esc(t(s.name))}">`;
 if(!s.img)return facade(s);
 return `<img src="${esc(s.img)}" alt="${esc(t(s.name))}">`;
}
// تصغير الصورة قبل حفظها حتى لا تمتلئ مساحة التخزين
function pickPhoto(item,done){
 const i=document.createElement('input');i.type='file';i.accept='image/*';i.hidden=true;i.id='photo';
 document.querySelector('#photo')?.remove();document.body.append(i);
 i.onchange=()=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas'),k=Math.min(1,600/img.width);c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);item.img=c.toDataURL('image/jpeg',.75);save();URL.revokeObjectURL(img.src);i.remove();done()};
  img.onerror=()=>toast('ملف الصورة غير صالح',true);img.src=URL.createObjectURL(i.files[0])};
 i.click();
}
// نافذة المراسلة: بريد أو واتساب أو نسخ، مع سجل محلي للرسائل
function message(m){
 db.messages??=[];
 const old=db.messages.filter(x=>x.to==m.id).map(x=>`<div class="doc"><small>${esc(x.at)} · ${esc(x.via)}</small><br>${esc(x.text)}</div>`).join('');
 const d=modal(`<h2>${t('مراسلة')} ${esc(m.name)}</h2><small>${esc(m.email)} · ${esc(m.phone)}</small>${old}<label>${t('الرسالة')}<textarea rows="4"></textarea></label><div class="bar"><button data-v="email">${t('بريد إلكتروني')}</button><button data-v="whatsapp">${t('واتساب')}</button><button data-v="copy" class="alt">${t('نسخ')}</button><button data-v="close" class="del">${t('إلغاء')}</button></div>`);
 d.onclick=e=>{const v=e.target.dataset.v;if(!v)return;if(v=='close')return d.close();
  const text=d.querySelector('textarea').value.trim();if(!text)return toast('اكتب الرسالة أولاً',true);
  const q=encodeURIComponent(text);
  if(v=='copy')navigator.clipboard?.writeText(text).catch(()=>toast('تعذر النسخ',true));
  else open(v=='email'?`mailto:${m.email}?subject=${encodeURIComponent(t('مشفى الإقليم'))}&body=${q}`:`https://wa.me/${m.phone.replace(/\D/g,'').replace(/^00/,'')}?text=${q}`,'_blank');
  db.messages.push({to:m.id,text,via:v,at:new Date().toLocaleString('en-GB')});save();d.close();toast('تم تجهيز الرسالة')};
}

// نافذة الطوارئ: طبيب القسم ورقمه للاتصال المباشر
function emergency(){
 const x=db.doctors.find(d=>d.spec=='الإسعاف والطوارئ');
 const d=modal(`<h2>🚑 ${t('الإسعاف والطوارئ')}</h2>${x?`<div class="doc who">${docLogo(x)}<div><b>${esc(x.name)}</b><br><span dir="ltr">${esc(x.phone)}</span></div></div><div class="bar"><a class="btn" href="tel:${esc(x.phone)}">${t('اتصال')}</a><button class="alt">${t('إلغاء')}</button></div>`:`<p>${t('لا يوجد طبيب مختص بعد')}</p><button class="alt">${t('إلغاء')}</button>`}`);
 d.querySelector('button').onclick=()=>d.close();
}
