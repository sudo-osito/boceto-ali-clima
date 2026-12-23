const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const wa=t=>'https://wa.me/56937359862?text='+encodeURIComponent(t);
$$('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});

/* Menú */
const nav=$('#menu'),ab=$('.abrir'),menu=v=>{nav.classList.toggle('ver',v);ab.setAttribute('aria-expanded',v);ab.textContent=v?'Cerrar':'Menú';document.body.style.overflow=v?'hidden':''};
ab.onclick=()=>menu(!nav.classList.contains('ver'));nav.onclick=e=>e.target.closest('a')&&menu(false);
addEventListener('keydown',e=>e.key==='Escape'&&menu(false));

/* Radiografía: síntoma, pieza, x, y, tamaño de la mira, explicación, texto para WhatsApp */
const S=[
 ['Sopla, pero sale tibio','Fuga de gas o compresor',22.5,64.5,15,'Lo más común es que falte gas porque se está escapando. También puede ser que el compresor ya no lo esté comprimiendo.','sale tibio'],
 ['Enfría andando, pero no en el taco','Condensador y su ventilador',11.2,59.5,19,'En movimiento, el viento enfría el condensador. En el taco depende de su ventilador, así que por ahí se parte.','no enfría en el taco'],
 ['Sale con poca fuerza','Filtro de cabina o ventilador',49.3,50.4,10,'Un filtro tapado no deja pasar el aire. Si el filtro está bien, se revisa el ventilador interior.','sale con poca fuerza'],
 ['Sale con mal olor','Evaporador',41.6,50,12,'Es la pieza que enfría el aire dentro del tablero. Siempre está húmeda, y ahí se juntan hongos y suciedad.','sale con mal olor'],
 ['Suena cuando lo prendo','Compresor, polea o correa',22.5,64.5,15,'Si el ruido aparece justo al apretar el botón, viene de lo que empieza a girar en ese momento.','suena cuando lo prendo'],
 ['Moja la alfombra','Desagüe del evaporador',41.6,55,12,'El agua que junta el evaporador debería caer a la calle. Si el desagüe se tapa, termina adentro del auto.','moja la alfombra']];
const caja=$('.sint'),cam=$('.cam'),ray=$('.rayos'),mira=$('.mira'),sel=$('[name=que]');
caja.innerHTML=S.map(s=>`<button type="button" role="radio" aria-checked="false">${s[0]}</button>`).join('');
sel.innerHTML=S.map(s=>`<option>${s[6]}</option>`).join('');
const bs=[...caja.children];let act=0;
function encuadre(){const s=S[act],W=cam.offsetWidth,H=cam.offsetHeight,vw=ray.clientWidth,mov=innerWidth<=760,z=mov?1.35:1.55;
  const cx=vw*(mov?.5:.42),cy=mov?H*.52:Math.min(ray.clientHeight,H)*.40,off=cam.offsetLeft,ot=cam.offsetTop;
  let x=cx-off-W*s[2]/100*z,y=cy-ot-H*s[3]/100*z;x=Math.min(x,vw*.02-off);if(innerWidth<=1080)y=Math.min(y,0);cam.style.transform=`translate(${x}px,${y}px) scale(${z})`}
function elegir(i,foco){act=i;const s=S[i];bs.forEach((b,j)=>{b.setAttribute('aria-checked',j===i);b.tabIndex=j===i?0:-1});
  $('.dx-p').textContent=s[1];$('.dx-t').textContent=s[5];$('#dx-wa').href=wa(`Hola ALÍ, el aire de mi auto ${s[6]}. Mi auto es un: `);
  mira.style.left=s[2]+'%';mira.style.top=s[3]+'%';mira.style.width=s[4]+'%';cam.classList.add('zoom');encuadre();sel.selectedIndex=i;
  if(foco)bs[i].focus();if(innerWidth<=760)caja.scrollTo({left:bs[i].offsetLeft-caja.clientWidth/2+bs[i].offsetWidth/2,behavior:'smooth'})}
$('#dx-wa').target='_blank';$('#dx-wa').rel='noopener';
bs.forEach((b,i)=>{b.onclick=()=>elegir(i);b.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();elegir((i+d+S.length)%S.length,true)}}});
elegir(0);cam.classList.remove('zoom');cam.style.transform='';
/* Primero se ve el auto entero; al llegar a la sección, la cámara se acerca */
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();setTimeout(()=>{cam.classList.add('zoom');encuadre()},900)}},{threshold:.45}).observe(ray);
addEventListener('resize',()=>cam.classList.contains('zoom')&&encuadre());

/* Servicios: el panel elegido se abre */
const ps=$$('.serv article'),abre=p=>ps.forEach(x=>x.classList.toggle('on',x===p));
ps.forEach(p=>{if(matchMedia('(hover:hover)').matches)p.onmouseenter=()=>abre(p);p.onclick=()=>abre(p);p.addEventListener('focusin',()=>abre(p))});

/* Mensaje */
$('#form').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target);
  open(wa(`Hola ALÍ, tengo un ${d.get('auto').trim()} del año ${d.get('ano').trim()} y el aire ${d.get('que')}. ¿Cuándo lo puedo llevar?`),'_blank','noopener')});
const fj=$('.fijo'),vf=()=>fj.classList.toggle('ver',scrollY>innerHeight*.8);addEventListener('scroll',vf,{passive:true});vf();
