const burger=document.getElementById('burger'),menu=document.getElementById('menu');
function ouvrir(o){menu.hidden=!o;burger.setAttribute('aria-expanded',o);burger.textContent=o?'✕':'☰'}
burger.onclick=()=>ouvrir(menu.hidden);
menu.onclick=e=>{if(e.target.closest('a'))ouvrir(false)};
addEventListener('keydown',e=>{if(e.key==='Escape')ouvrir(false)});
const nom=document.getElementById('nom'),msg=document.getElementById('msg'),wa=document.getElementById('wa');
function preparer(){const t=[nom.value.trim()&&'Bonjour, je suis '+nom.value.trim()+'.',msg.value.trim()].filter(Boolean).join('\n');
wa.href='https://wa.me/261381317454'+(t?'?text='+encodeURIComponent(t):'')}
nom.oninput=msg.oninput=preparer;
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vu');o.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.accueil,section h2,section>p,li,.c').forEach(e=>{e.classList.add('anim');o.observe(e)})}
const mode=document.getElementById('mode');
function theme(m){document.documentElement.dataset.mode=m;const t=m==='light'?'Passer en mode sombre':'Passer en mode clair';mode.setAttribute('aria-label',t);mode.title=t;
mode.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(m==='light'?'M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z':'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19')+'"/></svg>'}
let choix='dark';try{choix=localStorage.getItem('mode')||'dark'}catch(e){}
theme(choix);
mode.onclick=()=>{const m=document.documentElement.dataset.mode==='light'?'dark':'light';theme(m);try{localStorage.setItem('mode',m)}catch(e){}};
