/* Optional page views only. No project data or custom events. */
(()=>{'use strict';const el=document.getElementById('analytics-choice');if(!el)return;
const blocked=navigator.globalPrivacyControl===true||navigator.doNotTrack==='1';
const enabled=document.querySelector('meta[name="devreadiness-analytics"]')?.content==='enabled';
let consent=false;try{consent=localStorage.getItem('devreadiness-analytics')==='yes'}catch{}
function render(){el.replaceChildren();const label=document.createElement('span');label.textContent=!enabled?'Traffic statistics unavailable on this build. ':blocked?'Traffic statistics disabled by your privacy preference. ':consent?'Optional traffic statistics enabled. ':'Optional traffic statistics disabled. ';const b=document.createElement('button');b.type='button';b.textContent=consent?'Disable traffic statistics':'Allow traffic statistics';b.disabled=blocked||!enabled;b.addEventListener('click',()=>{try{localStorage.setItem('devreadiness-analytics',consent?'no':'yes');location.reload()}catch{label.textContent='Browser storage unavailable; no preference saved. '}});const a=document.createElement('a');a.href='/privacy';a.textContent=' Privacy details';el.append(label,b,a)}
render();if(!enabled||blocked||!consent||location.search)return;
window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};
const s=document.createElement('script');s.src='/_vercel/insights/script.js';s.defer=true;document.head.append(s);
})();
