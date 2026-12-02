(() => {
  const dialog=document.querySelector('#credential-viewer');if(!dialog)return;
  const image=dialog.querySelector('img'),canvas=dialog.querySelector('.credential-canvas');
  const title=dialog.querySelector('#credential-title'),issuer=dialog.querySelector('#credential-issuer');
  const download=dialog.querySelector('.credential-download'),status=dialog.querySelector('.credential-status');
  const zoomIn=dialog.querySelector('[data-zoom="in"]'),zoomOut=dialog.querySelector('[data-zoom="out"]');
  const fit=dialog.querySelector('[data-zoom="fit"]'),output=dialog.querySelector('output');
  const closeButton=dialog.querySelector('.credential-close');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let zoom=1,opener,oldOverflow='',closing=false;
  function sizeImage(reset=false){
    if(!image.naturalWidth||!dialog.open)return;
    if(reset)zoom=1;
    const fitScale=Math.min((canvas.clientWidth-48)/image.naturalWidth,(canvas.clientHeight-48)/image.naturalHeight,1);
    image.style.width=Math.max(1,image.naturalWidth*fitScale*zoom)+'px';
    output.value=Math.round(zoom*100)+'%';zoomIn.disabled=zoom>=3;zoomOut.disabled=zoom<=1;
    if(reset){canvas.scrollTop=0;canvas.scrollLeft=0;}
  }
  function close(){
    if(!dialog.open||closing)return;closing=true;
    const done=()=>{dialog.close();closing=false;};
    if(reduce.matches)done();else dialog.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(10px)'}],{duration:160,easing:'ease-out'}).finished.then(done,done);
  }
  document.querySelectorAll('[data-credential-preview]').forEach(link=>{
    link.addEventListener('click',event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button>0)return;
      event.preventDefault();opener=link;zoom=1;
      title.textContent=link.dataset.credentialTitle;issuer.textContent=link.dataset.credentialIssuer;
      download.href=link.href;download.download=link.href.split('/').pop();
      image.alt=link.dataset.credentialTitle+' — original certificate issued to Ashish Upadhyaya';
      image.hidden=true;status.hidden=false;status.textContent='Loading certificate…';
      oldOverflow=document.body.style.overflow;document.body.style.overflow='hidden';
      dialog.showModal();closeButton.focus();
      image.onload=()=>{status.hidden=true;image.hidden=false;sizeImage(true);};
      image.onerror=()=>{image.hidden=true;status.hidden=false;status.textContent='The preview could not load. You can still download the original certificate.';};
      image.src=link.dataset.credentialPreview;
    });
  });
  closeButton.addEventListener('click',close);
  dialog.addEventListener('cancel',event=>{event.preventDefault();close();});
  dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)close();});
  dialog.addEventListener('close',()=>{document.body.style.overflow=oldOverflow;image.removeAttribute('src');image.onload=null;image.onerror=null;opener?.focus({preventScroll:true});});
  zoomIn.addEventListener('click',()=>{zoom=Math.min(3,zoom+.25);sizeImage();});
  zoomOut.addEventListener('click',()=>{zoom=Math.max(1,zoom-.25);sizeImage();});
  fit.addEventListener('click',()=>sizeImage(true));
  window.addEventListener('resize',()=>{if(dialog.open)sizeImage();},{passive:true});
})();
