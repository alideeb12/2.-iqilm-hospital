const EYE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12q10-14 20 0-10 14-20 0z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF=EYE.replace('</svg>','<path d="M4 20 20 4"/></svg>');
function pageLogin(){
// حساب تجريبي: التحقق الحقيقي يجب أن يكون في الخادم
$('#root').innerHTML=`<div class="login"><section class="hero">
${emblem(true)}
<h1>${t('مشفى الإقليم')}</h1><p>${t('رعاية صحية متكاملة، وإدارة أسهل للعيادات والمرضى والحسابات.')}</p></section>
<section class="side"><form><h2>${t('تسجيل الدخول')}</h2>
<label>${t('اسم المستخدم')}<input id="u" required></label><label>${t('كلمة المرور')}<span class="pw"><input id="p" type="password" required><button type="button" id="eye" aria-label="${t('إظهار / إخفاء')}" aria-pressed="false">${EYE}</button></span></label>
<button>${t('دخول')}</button><div class="err" role="alert"></div>
<small>admin / admin123</small><button type="button" onclick="toggleLang()">${lang=='ar'?'English':'العربية'}</button></form></section></div>`;
$('#eye').onclick=()=>{const show=$('#p').type=='password';$('#p').type=show?'text':'password';$('#eye').innerHTML=show?EYE_OFF:EYE;$('#eye').setAttribute('aria-pressed',show)};
$('form').onsubmit=e=>{e.preventDefault();if($('#u').value.trim()=='admin'&&$('#p').value=='admin123'){setAuth(true);go('home')}else $('.err').textContent=t('بيانات الدخول غير صحيحة')};
}
