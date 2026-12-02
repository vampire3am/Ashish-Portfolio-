/* Reference-inspired motion, implemented for Ashish's content and native controls. */
(() => {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const pointerMedia = matchMedia('(hover: hover) and (pointer: fine)');
  const heading = document.querySelector('#hero-title');
  const cursor = document.createElement('div');
  cursor.className = 'lazy-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  const preview = document.createElement('div');
  preview.className = 'project-follower';
  preview.setAttribute('aria-hidden', 'true');
  const previewLabel = document.createElement('span');
  previewLabel.textContent = 'Explore project';
  previewLabel.className='project-preview-label';
  const artworkLabel=document.createElement('small');
  artworkLabel.className='project-preview-credit';
  artworkLabel.textContent='AI concept artwork';
  preview.append(previewLabel,artworkLabel);
  document.body.append(cursor, preview);

  let lenis;
  function configureScroll() {
    lenis?.destroy();
    lenis = undefined;
    if (!preference.matches && window.Lenis) {
      lenis = new window.Lenis({duration: 1.5, smoothWheel: true, syncTouch: false,
        autoRaf: true, anchors: {offset: -85},
        prevent: node => node.closest?.('#main-nav') || node.hasAttribute?.('data-native-scroll')});
      syncScrollState();
    }
  }
  function syncScrollState() {
    if (!lenis) return;
    if (document.hidden || document.body.classList.contains('is-opening')) lenis.stop();
    else lenis.start();
  }
  new MutationObserver(syncScrollState).observe(document.body, {attributes:true, attributeFilter:['class']});
  document.querySelector('#replay-intro')?.addEventListener('click',()=>lenis?.scrollTo(0,{immediate:true,force:true}));
  configureScroll();

  // Each glyph keeps its own response; the accessible heading stays a single sentence.
  heading.setAttribute('aria-label', heading.textContent.replace(/\s+/g,' ').trim());
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  textNodes.filter(n=>n.parentElement.closest('.hero-line')).forEach(node=>{
    const fragment=document.createDocumentFragment();
    for (const character of node.textContent) {
      const glyph=document.createElement('span');
      glyph.className='hero-letter';glyph.textContent=character;
      glyph.setAttribute('aria-hidden','true');fragment.append(glyph);
    }
    node.replaceWith(fragment);
  });
  const letters=[...heading.querySelectorAll('.hero-letter')].map(el=>({el,x:0,y:0,sx:1,sy:1,r:0,cx:0,cy:0}));
  const magnets=[...document.querySelectorAll('.pill,.menu-button')].map(el=>({el,x:0,y:0,cx:0,cy:0,w:0,h:0}));
  const portrait=document.querySelector('.intro-portrait img');
  let pointer={x:0,y:0,seen:false}, dot={x:0,y:0}, follower={x:0,y:0};
  let frame=0,lastTime=0,activeProject=null,headingActive=false,needsMeasure=true;
  let parallax=0;
  const enabled=()=>pointerMedia.matches&&!preference.matches&&!document.hidden;
  const mix=(a,b,t)=>a+(b-a)*t;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

  function measure() {
    // Reset before reading to avoid accumulating already-transformed positions.
    letters.forEach(l=>l.el.style.transform='none');
    letters.forEach(l=>{const r=l.el.getBoundingClientRect();l.cx=r.left+r.width/2;l.cy=r.top+r.height/2+scrollY;});
    letters.forEach(l=>l.el.style.transform='');
    magnets.forEach(m=>{const r=m.el.getBoundingClientRect();m.cx=r.left+r.width/2-m.x;m.cy=r.top+r.height/2-m.y+scrollY;m.w=r.width;m.h=r.height;});
    needsMeasure=false;
  }
  function requestTick(){if(!frame&&!document.hidden)frame=requestAnimationFrame(tick);}
  function tick(time) {
    frame=0;
    if(!enabled()){reset();return;}
    if(needsMeasure)measure();
    const dt=Math.min(50,time-(lastTime||time-16.67));lastTime=time;
    const follow=1-Math.pow(.92,dt/16.67), ease=1-Math.exp(-dt/95);
    let moving=false;
    if(pointer.seen) {
      const tx=pointer.x+22,ty=pointer.y+22;
      dot.x=mix(dot.x,tx,follow);dot.y=mix(dot.y,ty,follow);
      cursor.style.transform=`translate3d(${dot.x}px,${dot.y}px,0)`;
      moving=Math.hypot(tx-dot.x,ty-dot.y)>.15;
      if(activeProject){
        follower.x=mix(follower.x,pointer.x,.12);follower.y=mix(follower.y,pointer.y,.12);
        const halfW=preview.offsetWidth/2,halfH=preview.offsetHeight/2;
        const x=clamp(follower.x,halfW+20,innerWidth-halfW-20);
        const y=clamp(follower.y,halfH+20,innerHeight-halfH-20);
        preview.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
        moving ||= Math.hypot(pointer.x-follower.x,pointer.y-follower.y)>.2;
      }
    }
    for(const l of letters){
      const dx=pointer.x-l.cx,dy=pointer.y-(l.cy-scrollY);
      const influence=headingActive?Math.pow(Math.max(0,1-Math.hypot(dx,dy)/190),1.5):0;
      const target={x:dx*influence*.55,y:dy*influence*.75,sx:1+influence*.42,sy:1-influence*.3,r:dx*influence*.12};
      for(const key of ['x','y','sx','sy','r']){l[key]=mix(l[key],target[key],ease);moving ||= Math.abs(target[key]-l[key])>.015;}
      l.el.style.transform=`translate3d(${l.x}px,${l.y}px,0) rotate(${l.r}deg) scale(${l.sx},${l.sy})`;
    }
    for(const m of magnets){
      const dx=pointer.x-m.cx,dy=pointer.y-(m.cy-scrollY);
      const distance=Math.hypot(Math.max(Math.abs(dx)-m.w/2,0),Math.max(Math.abs(dy)-m.h/2,0));
      const force=pointer.seen?Math.max(0,1-distance/22):0;
      const tx=clamp(dx/Math.max(m.w/2,1)*18*force,-18,18),ty=clamp(dy/Math.max(m.h/2,1)*18*force,-18,18);
      m.x=mix(m.x,tx,ease*.65);m.y=mix(m.y,ty,ease*.65);
      m.el.style.translate=`${m.x}px ${m.y}px`;
      moving ||= Math.abs(tx-m.x)+Math.abs(ty-m.y)>.05;
    }
    if(portrait&&innerWidth>=992){
      const r=portrait.parentElement.getBoundingClientRect();
      const target=clamp((innerHeight/2-r.top-r.height/2)/(innerHeight+r.height)*24,-12,12);
      parallax=mix(parallax,target,ease);
      portrait.style.transform=`scale(1.18) translateY(${parallax}%)`;
      moving ||= Math.abs(target-parallax)>.02;
    }
    if(moving)requestTick();else lastTime=0;
  }
  let hideTimer,previewVersion=0,previousProject=-1;
  function hideProject(immediate=false){
    clearTimeout(hideTimer);
    const hide=()=>{activeProject=null;preview.classList.remove('is-visible');document.querySelector('#work').classList.remove('is-previewing');document.querySelectorAll('.work-row').forEach(r=>r.classList.remove('is-hovered'));};
    if(immediate)hide();else hideTimer=setTimeout(hide,100);
  }
  function reset(){
    pointer.seen=false;headingActive=false;cursor.classList.remove('is-visible');hideProject(true);
    if(frame)cancelAnimationFrame(frame);frame=0;lastTime=0;
    letters.forEach(l=>{l.x=l.y=l.r=0;l.sx=l.sy=1;l.el.style.transform='';});
    magnets.forEach(m=>{m.x=m.y=0;m.el.style.translate='';});
    if(portrait)portrait.style.transform='';
  }
  document.addEventListener('pointermove',event=>{
    if(!enabled()||event.pointerType==='touch')return;
    pointer.x=event.clientX;pointer.y=event.clientY;
    if(!pointer.seen){dot.x=pointer.x+22;dot.y=pointer.y+22;follower.x=pointer.x;follower.y=pointer.y;}
    pointer.seen=true;cursor.classList.add('is-visible');requestTick();
    const project=event.target.closest?.('.project-trigger');
    if(project)showProject(project);
  },{passive:true});
  heading.addEventListener('pointerenter',()=>{headingActive=true;needsMeasure=true;requestTick();});
  heading.addEventListener('pointerleave',()=>{headingActive=false;requestTick();});
  const images=['/media/project-crm-ai.png','/media/project-portfolio-ai.png','/media/project-career-ai.png'];
  const projectTriggers=[...document.querySelectorAll('.work-row .project-trigger')];
  function showProject(summary){
      if(!enabled())return;
      clearTimeout(hideTimer);
      if(activeProject===summary&&preview.classList.contains('is-visible'))return;
      const index=projectTriggers.indexOf(summary);if(index<0)return;
      ++previewVersion;
      const wasVisible=preview.classList.contains('is-visible');
      const direction=index>=previousProject?1:-1;
      previousProject=index;activeProject=summary;
      const incoming=new Image();incoming.alt='';incoming.decoding='async';incoming.src=images[index];incoming.className='project-preview-image';
      const outgoing=[...preview.querySelectorAll('.project-preview-image')];
      outgoing.forEach(image=>image.animate([{transform:getComputedStyle(image).transform},{transform:`translateY(${-direction*100}%)`}],{duration:550,easing:'cubic-bezier(.65,0,.35,1)',fill:'forwards'}).finished.then(()=>image.remove(),()=>image.remove()));
      preview.prepend(incoming);
      // Place the preview before revealing it; neither decoding nor scroll settling blocks hover.
      const halfW=preview.offsetWidth/2,halfH=preview.offsetHeight/2;
      if(!wasVisible){follower.x=pointer.x;follower.y=pointer.y;}
      preview.style.transform=`translate3d(${clamp(follower.x,halfW+20,innerWidth-halfW-20)}px,${clamp(follower.y,halfH+20,innerHeight-halfH-20)}px,0) translate(-50%,-50%)`;
      preview.classList.add('is-visible');
      document.querySelector('#work').classList.add('is-previewing');
      document.querySelectorAll('.work-row').forEach(row=>row.classList.toggle('is-hovered',row===summary.parentElement));
      incoming.animate([{transform:`translateY(${wasVisible?direction*100:12}%) scale(1.04)`},{transform:'translateY(0) scale(1)'}],{duration:550,easing:'cubic-bezier(.65,0,.35,1)'});
      requestTick();
  }
  projectTriggers.forEach(summary=>{
    summary.addEventListener('pointerenter',event=>{
      pointer.x=event.clientX;pointer.y=event.clientY;pointer.seen=true;showProject(summary);
    });
    summary.addEventListener('focus',()=>{
      const r=summary.getBoundingClientRect();pointer.x=r.left+r.width/2;pointer.y=r.top+r.height/2;showProject(summary);
    });
    summary.addEventListener('blur',()=>hideProject(true));
    summary.addEventListener('pointerleave',()=>hideProject());
    summary.addEventListener('click',()=>hideProject(true));
  });
  const warmArtwork=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){images.forEach(src=>{const image=new Image();image.src=src;});warmArtwork.disconnect();}},{rootMargin:'250px'});
  warmArtwork.observe(document.querySelector('#work'));
  document.addEventListener('pointerout',e=>{if(!e.relatedTarget)reset();});
  window.addEventListener('blur',reset);
  window.addEventListener('scroll',()=>{
    if(enabled()&&pointer.seen){
      const project=document.elementFromPoint(pointer.x,pointer.y)?.closest('.project-trigger');
      if(project)showProject(project);else hideProject(true);
    }
    requestTick();
  },{passive:true});
  window.addEventListener('resize',()=>{reset();needsMeasure=true;requestTick();},{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();syncScrollState();});
  preference.addEventListener('change',()=>{reset();configureScroll();needsMeasure=true;requestTick();});
  pointerMedia.addEventListener('change',()=>{reset();needsMeasure=true;requestTick();});
  document.fonts.ready.then(()=>{needsMeasure=true;requestTick();});
  const services=document.querySelector('.services-panels');
  const serviceButtons=[...document.querySelectorAll('.service-trigger')];
  const serviceDesktop=matchMedia('(min-width: 992px)');
  function selectService(index){
    services.dataset.active=String(index);
    serviceButtons.forEach((button,i)=>{const expanded=!serviceDesktop.matches||i===index;button.setAttribute('aria-expanded',String(expanded));button.closest('.service-panel').classList.toggle('is-active',i===index);});
  }
  serviceButtons.forEach((button,index)=>{
    button.closest('.service-panel').addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&serviceDesktop.matches)selectService(index);});
    button.addEventListener('focus',()=>selectService(index));
    button.addEventListener('click',()=>selectService(index));
  });
  serviceDesktop.addEventListener('change',()=>selectService(Number(services.dataset.active)||0));
  selectService(0);
  // Reveal existing detail content with a bounded height transition, including interruption.
  document.querySelectorAll('.experience-row').forEach(detail=>{
    const summary=detail.querySelector('summary');let animation;
    summary.addEventListener('click',event=>{
      if(preference.matches)return;
      event.preventDefault();
      const start=detail.getBoundingClientRect().height;
      const closing=detail.open&&detail.dataset.expanding!=='false';
      animation?.cancel();
      detail.style.height='';detail.open=true;
      const end=closing?summary.getBoundingClientRect().height:detail.getBoundingClientRect().height;
      detail.dataset.expanding=String(!closing);detail.style.overflow='hidden';
      animation=detail.animate([{height:`${start}px`},{height:`${end}px`}],{duration:closing?260:420,easing:'cubic-bezier(.16,1,.3,1)'});
      animation.onfinish=()=>{detail.open=!closing;detail.style.overflow='';detail.style.height='';delete detail.dataset.expanding;animation=null;lenis?.resize();needsMeasure=true;};
    });
  });
})();
