const $=s=>document.querySelector(s);
const wa=t=>'https://wa.me/56937359862?text='+encodeURIComponent(t);
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});
const nav=$('#menu'),ab=$('.abrir'),menu=v=>{nav.classList.toggle('ver',v);ab.setAttribute('aria-expanded',v);ab.textContent=v?'Cerrar':'Menú'};
ab.onclick=()=>menu(!nav.classList.contains('ver'));
nav.onclick=e=>e.target.closest('a')&&menu(false);
addEventListener('keydown',e=>e.key==='Escape'&&menu(false));
$('#form').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target),q=d.get('que');
  const que=q==='Otra cosa'?'Quiero hacer una consulta.':q==='Busco un repuesto'?'Busco un repuesto.':`Problema con el aire: ${q.toLowerCase()}.`;
  open(wa(`Hola ALÍ, tengo un ${d.get('auto').trim()} del año ${d.get('ano')}. ${que}`),'_blank','noopener')});
/* En celular, la barra inferior aparece cuando el formulario ya quedó atrás */
new IntersectionObserver(([e])=>$('.fijo').classList.toggle('ver',!e.isIntersecting&&e.boundingClientRect.top<0)).observe($('#form'));
