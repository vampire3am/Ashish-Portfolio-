const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const menu=document.querySelector('#menu-button'),nav=document.querySelector('#main-nav'),shade=document.querySelector('.menu-shade');
function setMenu(open,restore=false){menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');menu.querySelector('span').textContent=open?'close':'open';nav.inert=!open;document.body.classList.toggle('menu-open',open);if(restore)menu.focus();}
setMenu(false);menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));shade.addEventListener('click',()=>setMenu(false,true));nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false);});document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false,true);});document.addEventListener('focusin',e=>{if(menu.getAttribute('aria-expanded')==='true'&&!e.target.closest('.menu-shell'))setMenu(false);});
const loader=document.querySelector('.opening'),replay=document.querySelector('#replay-intro');let opening=false;const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function playOpening(){
 if(opening||reduced.matches)return;opening=true;replay.disabled=true;loader.hidden=false;document.body.classList.add('is-opening');const cards=[...loader.querySelectorAll('.opening-card')];
 try{
 const ready=Promise.all([...loader.querySelectorAll('img')].map(i=>i.decode?.().catch(()=>{})));await Promise.race([Promise.all([ready,document.fonts.ready]),pause(900)]);
 await Promise.all(cards.map((card,i)=>card.animate([{opacity:0,transform:'translate(-50%,-35%) scale(.55)'},{opacity:1,transform:`translate(-50%,${-50-(cards.length-1-i)*7}%) scale(${1-(cards.length-1-i)*.08})`}],{duration:950,delay:i*80,easing:'cubic-bezier(.16,1.35,.3,1)',fill:'forwards'}).finished));await pause(250);
 const falling=[...cards].reverse().map(async(card,i)=>{await pause(i*180);const r=card.getBoundingClientRect();await card.animate([{transform:getComputedStyle(card).transform},{transform:`translate(calc(-50% + ${[30,-40,20][i]}px),${innerHeight+r.height}px) rotate(${[-12,14,-8][i]}deg)`}],{duration:740,easing:'cubic-bezier(.55,.02,.85,.5)',fill:'forwards'}).finished;});await pause(650);
 const exit=loader.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(100% 0 0 0)'}],{duration:1100,easing:'cubic-bezier(.76,0,.24,1)',fill:'forwards'}).finished;
 document.querySelectorAll('.hero-line').forEach((line,i)=>line.animate([{transform:'translateY(65px)',filter:'blur(6px)'},{transform:'translateY(0)',filter:'blur(0)'}],{duration:1100,delay:i*90,easing:'cubic-bezier(.16,1,.3,1)'}));await Promise.all([exit,...falling]);
 }finally{loader.hidden=true;loader.getAnimations({subtree:true}).forEach(a=>a.cancel());document.body.classList.remove('is-opening');opening=false;replay.disabled=false;}
}
replay.addEventListener('click',()=>{setMenu(false);window.scrollTo({top:0,behavior:'instant'});playOpening();});playOpening();
document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
