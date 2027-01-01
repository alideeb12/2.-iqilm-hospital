// التنقل كله داخل الصفحة: لا يُطلب أي ملف جديد، فلا يظهر 404
const ROUTES=['home','specs','doctors','patients','team','ai','accounting'];
let route='';
const authed=()=>{try{return sessionStorage.getItem('auth')=='1'||mem.auth=='1'}catch(e){return mem.auth=='1'}};
function setAuth(on){mem.auth=on?'1':'';try{on?sessionStorage.setItem('auth','1'):sessionStorage.removeItem('auth')}catch(e){}}
function render(){
 document.querySelectorAll('dialog').forEach(d=>d.remove());
 const [name,id]=route.split('/');
 if(!authed())return pageLogin();
 if(name=='accounting')return pageAccounting(Number(id));
 view=ROUTES.includes(name)?name:'home';pageApp();
}
function go(r){route=r;try{history.replaceState(null,'','#'+r)}catch(e){}render();scrollTo(0,0)}
function logout(){setAuth(false);go('login')}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){e.preventDefault();go(a.getAttribute('href').slice(1))}});
addEventListener('hashchange',()=>{route=location.hash.slice(1);render()});
// الصفحة التي فُتحت تحدد القسم الافتراضي
route=location.hash.slice(1)||document.body.dataset.page;
render();
