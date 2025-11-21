// Lightbox simple y accesible
document.addEventListener('DOMContentLoaded', function(){
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lbImage');
  const lbCaption = document.getElementById('lbCaption');
  const lbClose = document.getElementById('lbClose');

  function openLightbox(src, caption){
    lbImage.src = src;
    lbImage.alt = caption || 'Imagen ampliada';
    lbCaption.textContent = caption || '';
    lightbox.style.display = 'flex';
    lightbox.setAttribute('aria-hidden','false');
    lbClose.focus();
  }
  function closeLightbox(){
    lightbox.style.display = 'none';
    lightbox.setAttribute('aria-hidden','true');
    lbImage.src = '';
  }

  document.querySelectorAll('#galleryGrid figure, .process-item').forEach(node=>{
    node.addEventListener('click', ()=> {
      const src = node.dataset.src || node.querySelector('img').src;
      const caption = node.querySelector('figcaption') ? node.querySelector('figcaption').textContent : node.querySelector('p') ? node.querySelector('p').textContent : '';
      openLightbox(src, caption);
    });
    node.addEventListener('keypress', (e)=>{
      if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); node.click(); }
    });
  });

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e)=> {
    if(e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape') closeLightbox();
  });
});
