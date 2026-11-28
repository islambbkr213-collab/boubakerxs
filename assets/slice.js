/* Slice transition + tab icon switch. Used by the start page, /editing and /design. */
(()=>{
const C={editing:'#00005b',design:'#330000',home:'#4192e1'};
const IC={editing:'/assets/ico/editing-192.png',design:'/assets/ico/design-192.png',home:'/assets/ico/split-192.png'};
const FV=k=>{const n=k==='home'?'split':k;return[`/assets/ico/${n}-32.png`,`/assets/ico/${n}-192.png`,`/assets/ico/${n}-apple.png`]};
const html=document.documentElement,page=(document.currentScript&&document.currentScript.dataset.page)||'home';
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,ease='cubic-bezier(.76,0,.24,1)',V='?v=2';
function favicon(k){
  document.querySelectorAll('link[rel~="icon"],link[rel="apple-touch-icon"]').forEach(l=>l.remove());
  const f=FV(k);[['icon',32,f[0]],['icon',192,f[1]],['apple-touch-icon',180,f[2]]].forEach(([r,s,h])=>{
    const l=document.createElement('link');l.rel=r;l.type='image/png';l.sizes=s+'x'+s;l.href=h+V;document.head.appendChild(l)});
}
function build(k){
  const o=document.createElement('div');o.id='bxs';o.style.cssText='position:fixed;inset:0;z-index:2147483000;overflow:hidden';
  const n=innerWidth<600?5:9,sl=[];
  for(let i=0;i<n;i++){const s=document.createElement('div');
    s.style.cssText=`position:absolute;top:0;bottom:0;left:${i*100/n}%;width:calc(${100/n}% + 1px);background:${C[k]};will-change:transform`;o.appendChild(s);sl.push(s)}
  const lg=document.createElement('img');lg.src=IC[k];lg.alt='';
  lg.style.cssText='position:absolute;left:50%;top:50%;width:clamp(72px,12vw,120px);height:auto;transform:translate(-50%,-50%) scale(.8);opacity:0';
  o.appendChild(lg);document.body.appendChild(o);return{o,sl,lg};
}
const from=i=>i%2?'100%':'-100%';
function cover(k){return new Promise(res=>{
  const{sl,lg}=build(k);if(RM){res();return}
  sl.forEach((s,i)=>s.animate([{transform:`translateY(${from(i)})`},{transform:'translateY(0)'}],{duration:700,delay:i*45,easing:ease,fill:'both'}));
  const t=sl.length*45+700;
  lg.animate([{opacity:0,transform:'translate(-50%,-50%) scale(.8)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],{duration:500,delay:t-380,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'});
  setTimeout(res,t+200);
})}
function reveal(k){
  const{o,sl,lg}=build(k);html.removeAttribute('data-sl');
  lg.style.opacity=1;lg.style.transform='translate(-50%,-50%) scale(1)';
  if(RM){o.remove();return}
  const go=()=>{
    lg.animate([{opacity:1,transform:'translate(-50%,-50%) scale(1)'},{opacity:0,transform:'translate(-50%,-50%) scale(.9)'}],{duration:350,easing:'ease-out',fill:'forwards'});
    sl.forEach((s,i)=>s.animate([{transform:'translateY(0)'},{transform:`translateY(${i%2?'-100%':'100%'})`}],{duration:850,delay:200+i*45,easing:ease,fill:'forwards'}));
    setTimeout(()=>o.remove(),200+sl.length*45+900);
  };
  const ready=document.readyState==='complete'?Promise.resolve():new Promise(r=>addEventListener('load',r,{once:true}));
  Promise.race([ready,new Promise(r=>setTimeout(r,1400))]).then(()=>setTimeout(go,250));
}
function nav(k,href){
  try{sessionStorage.setItem('bxs',k)}catch(e){}
  favicon(k);cover(k).then(()=>{location.href=href});
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[data-slice]');
  if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button||a.target==='_blank')return;
  e.preventDefault();if(window.__bxs)return;window.__bxs=1;nav(a.dataset.slice,a.href);
});
addEventListener('pageshow',e=>{if(e.persisted){window.__bxs=0;const o=document.getElementById('bxs');if(o)o.remove();favicon(page)}});
const k=html.getAttribute('data-sl');
if(k&&C[k])reveal(k);else html.removeAttribute('data-sl');
})();
