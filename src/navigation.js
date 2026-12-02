(() => {
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  function enter(){
    if(reduce.matches||!document.body.classList.contains('reading-page'))return;
    const heading=document.querySelector('.document-heading');
    heading?.animate([{opacity:.2,transform:'translateY(28px)',clipPath:'inset(0 0 24% 0)'},{opacity:1,transform:'translateY(0)',clipPath:'inset(0)'}],{duration:650,easing:'cubic-bezier(.16,1,.3,1)'});
    document.querySelector('.case-body .project-art')?.animate([{clipPath:'inset(8% 0 8% 0)',transform:'translateY(20px)'},{clipPath:'inset(0)',transform:'translateY(0)'}],{duration:850,easing:'cubic-bezier(.16,1,.3,1)'});
  }
  if('onpagereveal' in window)window.addEventListener('pagereveal',event=>{if(!event.viewTransition)enter();});else enter();
  window.addEventListener('pageshow',event=>{if(event.persisted)document.body.classList.remove('menu-open');});
  document.querySelectorAll('.article-copy details,.experience-row').forEach(detail=>{
    const summary=detail.querySelector('summary');let animation;
    summary.addEventListener('click',event=>{
      if(reduce.matches)return;
      event.preventDefault();const start=detail.getBoundingClientRect().height;
      const close=detail.open&&detail.dataset.opening!=='false';animation?.cancel();
      detail.open=true;const computed=getComputedStyle(detail);const padding=parseFloat(computed.paddingTop)+parseFloat(computed.paddingBottom);const end=close?summary.getBoundingClientRect().height+padding:detail.getBoundingClientRect().height;
      detail.dataset.opening=String(!close);detail.style.overflow='hidden';
      animation=detail.animate([{height:start+'px'},{height:end+'px'}],{duration:300,easing:'cubic-bezier(.16,1,.3,1)'});
      animation.onfinish=()=>{detail.open=!close;detail.style.overflow='';delete detail.dataset.opening;animation=null;};
    });
  });
})();
