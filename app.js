const $=(s,p=document)=>p.querySelector(s),TEL='56937359862';
const wa=t=>`https://wa.me/${TEL}?text=${encodeURIComponent(t)}`;
document.querySelectorAll('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa));
document.querySelectorAll('a[href^="https://wa.me"]').forEach(a=>{a.target='_blank';a.rel='noopener'});

/* Perilla: 34° (calor) a 16° (frío) */
const MAX=34,MIN=16,hero=$('.hero'),per=$('.perilla'),num=$('output b'),marcas=$('.marcas');
const N=19;let temp=MAX,tocada=false,anim;
marcas.innerHTML=Array.from({length:N},(_,i)=>{const a=(-135+270*i/(N-1)-90)*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return `<line x1="${120+c*94}" y1="${120+s*94}" x2="${120+c*106}" y2="${120+s*106}"/>`}).join('');
const lineas=[...marcas.children];
function poner(t){
  temp=Math.max(MIN,Math.min(MAX,t));
  const f=(MAX-temp)/(MAX-MIN),r=Math.round(temp);
  hero.style.setProperty('--f',f);per.style.setProperty('--g',(135-270*f)+'deg');
  num.textContent=r;per.setAttribute('aria-valuenow',r);per.setAttribute('aria-valuetext',r+' grados');
  hero.classList.toggle('helado',f>.55);
  lineas.forEach((l,i)=>{const p=i/(N-1);l.style.stroke=p<=1-f+.001?`color-mix(in oklab,#ff3b1f ${p*100}%,#4d8bff)`:''});
}
function ir(d,ms=900){cancelAnimationFrame(anim);if(matchMedia('(prefers-reduced-motion:reduce)').matches)return poner(d);
  const a=temp,t0=performance.now();(function q(n){const k=Math.min(1,(n-t0)/ms),e=1-(1-k)**4;poner(a+(d-a)*e);if(k<1)anim=requestAnimationFrame(q)})(t0)}
const toque=()=>{tocada=true;hero.classList.add('tocada');cancelAnimationFrame(anim)};
let ang,rec=0;
const angulo=e=>{const r=per.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI};
per.addEventListener('pointerdown',e=>{toque();per.setPointerCapture(e.pointerId);ang=angulo(e);rec=0});
per.addEventListener('pointermove',e=>{if(ang==null)return;const n=angulo(e);let d=n-ang;if(d>180)d-=360;if(d<-180)d+=360;ang=n;rec+=Math.abs(d);poner(temp+d*(MAX-MIN)/270)});
per.addEventListener('pointerup',()=>{if(ang!=null&&rec<4)ir(temp>25?18:MAX);ang=null});
per.addEventListener('pointercancel',()=>ang=null);
per.addEventListener('keydown',e=>{const d={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[e.key];
  if(d){e.preventDefault();toque();poner(Math.round(temp)+d)}else if(e.key==='Home'){e.preventDefault();toque();ir(MIN)}else if(e.key==='End'){e.preventDefault();toque();ir(MAX)}});
poner(MAX);
/* Si nadie la toca, la página se enfría al bajar */
let pend=false;const barra=$('.barra');
function alBajar(){pend=false;const y=scrollY,h=hero.offsetHeight;if(!tocada&&y<h*1.2)poner(MAX-(MAX-MIN)*Math.min(1,y/(h*.45)));barra.classList.toggle('ver',y>h*.6)}
addEventListener('scroll',()=>{if(!pend){pend=true;requestAnimationFrame(alBajar)}},{passive:true});

/* Síntomas */
const S=[
 ['Sopla, pero no enfría','Falta de gas por una fuga, o un compresor que dejó de trabajar.'],
 ['Enfría a ratos','Presión de gas fuera de rango, o un compresor que se corta.'],
 ['Sale poco aire','Un filtro de cabina tapado, o un problema en el ventilador interior.'],
 ['Sale con mal olor','Humedad y suciedad acumuladas en el filtro o el evaporador.'],
 ['Suena al encenderlo','Desgaste en el compresor, su polea o la correa.']];
const caja=$('.sintomas'),auto=$('#auto');let si=0;
caja.innerHTML=S.map(s=>`<button type="button" role="radio">${s[0]}</button>`).join('');
const bs=[...caja.children];
function falla(i,foco){si=i;bs.forEach((b,j)=>{b.setAttribute('aria-checked',j===i);b.tabIndex=j===i?0:-1});$('.causa-d').textContent=S[i][1];if(foco)bs[i].focus();msj()}
function msj(){const v=auto.value.trim();$('#enviar').href=wa(`Hola, vengo de la página. Problema con el aire: ${S[si][0].toLowerCase()}.${v?` Mi auto es un ${v}.`:''} ¿Cuándo lo puedo llevar?`)}
bs.forEach((b,i)=>{b.onclick=()=>falla(i);b.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();falla((i+d+S.length)%S.length,true)}}});
auto.addEventListener('input',msj);falla(0);

/* Repuestos: x, y, ancho, alto en % de la foto */
const R=[
 ['Compresor','Mueve el gas por todo el sistema. Si falla, el aire sale tibio.',4,1,40,46],
 ['Condensador','Va al frente del auto y bota hacia afuera el calor del gas.',47.5,5,49,37.5],
 ['Filtro secador','Retiene la humedad y las impurezas del gas.',11,50.500,12,44.500],
 ['Válvula de expansión','Baja la presión del gas para que se enfríe.',36,54,12.500,33.500],
 ['Evaporador','Está dentro del tablero. Enfría el aire que sale por las rejillas.',58.500,46.500,36,47.500]];
const mesa=$('.mesa');
R.forEach((r,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',r[0]);b.style.cssText=`left:${r[2]}%;top:${r[3]}%;width:${r[4]}%;height:${r[5]}%`;b.onclick=()=>pieza(i);mesa.append(b)});
function pieza(i){[...mesa.querySelectorAll('button')].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('.ficha h3').textContent=R[i][0];$('.ficha p').textContent=R[i][1];$('#pedir').href=wa(`Hola, vengo de la página. Busco un repuesto: ${R[i][0].toLowerCase()}. ¿Lo tienen para mi auto?`)}
pieza(0);
