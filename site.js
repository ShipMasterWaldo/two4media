{
const nav=document.getElementById('nav'),menu=document.getElementById('menu'),links=document.getElementById('links');
const onScroll=()=>nav.classList.toggle('stuck',scrollY>120);
addEventListener('scroll',onScroll,{passive:true});onScroll();
const setM=o=>{links.classList.toggle('open',o);nav.classList.toggle('menu-open',o);menu.setAttribute('aria-expanded',o);menu.setAttribute('aria-label',o?'Close menu':'Open menu');document.documentElement.classList.toggle('lock',o)};
menu.onclick=()=>setM(!links.classList.contains('open'));
links.addEventListener('click',e=>{if(e.target.closest('a'))setM(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){setM(false);menu.focus()}});
addEventListener('resize',()=>{if(innerWidth>960&&links.classList.contains('open'))setM(false)});
document.getElementById('yr').textContent=new Date().getFullYear();

/* hidden touch: slide the hero aside to reveal socials */
const sb=document.getElementById('socBtn'),sp=document.getElementById('socp'),stage=sp&&sp.closest('.stage');
if(sb&&stage){
 const set=o=>{stage.classList.toggle('is-soc',o);nav.classList.toggle('is-soc',o);document.documentElement.classList.toggle('lock',o);sb.setAttribute('aria-expanded',o);sb.setAttribute('aria-label',o?'Hide social media':'Show our social media');if(o){sp.removeAttribute('inert')}else{sp.setAttribute('inert','')}};
 sb.addEventListener('click',()=>{const o=!stage.classList.contains('is-soc');
  if(o&&scrollY>40){scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});setTimeout(()=>set(true),450)}else set(o);
  setM(false)});
 stage.addEventListener('click',e=>{if(stage.classList.contains('is-soc')&&!e.target.closest('.socp'))set(false)});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&stage.classList.contains('is-soc')){set(false);sb.focus()}});
 const ov=document.getElementById('over');const vis=()=>{const edge=ov?ov.getBoundingClientRect().top:stage.getBoundingClientRect().bottom;const gone=edge<nav.offsetHeight+8;sb.classList.toggle('gone',gone);sb.tabIndex=gone?-1:0;sb.setAttribute('aria-hidden',gone)};
 addEventListener('scroll',vis,{passive:true});addEventListener('resize',vis);vis();
}
}
{
/* sticky stack: hero pins, content slides over it */
const over=document.getElementById('over'),hero=document.querySelector('.hero'),stage=hero&&hero.querySelector('.stage');
if(over&&hero){
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const size=()=>{const d=innerHeight-hero.offsetHeight;hero.style.setProperty('--st',Math.min(0,d)+'px')};
 let tick=false;
 const fx=()=>{tick=false;if(reduce)return;const r=over.getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight-r.top)/innerHeight));
  stage.style.transform=`scale(${1-.06*p})`;stage.style.filter=`brightness(${1-.45*p})`;stage.style.borderRadius=`${28*p}px`};
 addEventListener('resize',()=>{size();fx()});addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(fx)}},{passive:true});
 size();fx();
}
}
{
/* process steps: swipe counter on phones */
const sl=document.getElementById('stepsList'),n=document.getElementById('swN'),bar=document.getElementById('swBar');
if(sl&&n&&bar){
 const items=[...sl.children];
 const upd=()=>{const x=sl.scrollLeft,w=items[0].offsetWidth+12;const i=Math.min(items.length-1,Math.round(x/w));
  const end=sl.scrollLeft+sl.clientWidth>=sl.scrollWidth-4;const k=end?items.length-1:i;
  n.textContent=String(k+1).padStart(2,'0');bar.style.width=((k+1)/items.length*100)+'%'};
 sl.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});upd();
}
}
