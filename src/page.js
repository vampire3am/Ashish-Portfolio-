const menu=document.querySelector('#menu-button');
const nav=document.querySelector('#main-nav');
const shade=document.querySelector('.menu-shade');
function setMenu(open,restore=false){
  menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');
  menu.querySelector('span').textContent=open?'close':'open';nav.inert=!open;document.body.classList.toggle('menu-open',open);if(restore)menu.focus();
}
setMenu(false);
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
shade.addEventListener('click',()=>setMenu(false,true));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true')setMenu(false,true);});
document.addEventListener('focusin',e=>{if(!e.target.closest('.menu-shell')&&menu.getAttribute('aria-expanded')==='true')setMenu(false);});
