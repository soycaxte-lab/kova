'use strict';
const $ = s=>document.querySelector(s);
const $$ = s=>Array.from(document.querySelectorAll(s));
const esc = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icon = name=>`<svg viewBox="0 0 24 24" aria-hidden="true">${iconos[name]}</svg>`;
const img = (name,alt='',lazy=true)=>`<img src="assets/${name}.webp?v=${['paseo','mirada','trote','espera','rastro'].includes(name)?'luki2':'kova-refugio2'}" alt="${esc(alt)}" ${lazy?'loading="lazy"':''}>`;
const LOCAL = IDIOMA==='en'?'en-US':'es-ES';
const fecha = s=>new Date(s+'T12:00:00').toLocaleDateString(LOCAL,{day:'2-digit',month:'short',year:'numeric'}).replaceAll(' de ',' ');
const dialog=$('dialog'), inside=$('#inside');
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));

function menu(state){
 $('#links').classList.toggle('open',state);
 $('.burger').setAttribute('aria-expanded',state);
 $('.burger').innerHTML=icon(state?'X':'Menu');
}
$('.burger').onclick=()=>menu(!$('#links').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.composedPath().includes($('.burger'))&&$('#links').classList.contains('open'))menu(false)});
const nav=$$('nav a');
const sections=nav.map(a=>$(a.hash));
function scrollNav(){
 $('header').classList.toggle('lleno',scrollY>40);
 let index=sections.findLastIndex(s=>s.getBoundingClientRect().top<=140);
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-5)index=sections.length-1;
 nav.forEach((el,k)=>k===index?el.setAttribute('aria-current','location'):el.removeAttribute('aria-current'));
}
window.addEventListener('scroll',scrollNav,{passive:true});
const slides=[
 ['valle-tarde',T('Playtest abierto · Primer capítulo'),'KOVA',$('.lead').textContent,$('.actions').innerHTML,T('Laboratorio J-17')],
 ['domo-granja',T('Cultivo en pruebas'),T('El domo'),T('Venus guardó las semillas. Recupera el invernadero y haz que el agua vuelva a correr antes de la próxima tormenta.'), '<a class="btn primary" href="#entrada/semillas-de-venus">'+T('Leer la nota de Venus')+' '+icon('ArrowRight')+'</a>',T('Granja del domo')],
 ['peces-lago',T('Exploración en pruebas'),T('El naufragio'),T('Dos barcos descansan en el fondo. Busca peces entre las tablas o espera en la orilla hasta que se hunda la boya.'), '<a class="btn primary" href="#entrada/burbujas-en-el-lago">'+T('Aprender a pescar')+' '+icon('ArrowRight')+'</a>',T('Lago de los Adaptados')],
 ['junco',T('Prototipo de bioma'),T('El pantano'),T('Entre las raíces hay una antena. Sintoniza la radio y sigue las luces azules para encontrar el camino de vuelta.'), '<a class="btn primary" href="#entrada/pantano-del-junco">'+T('Conocer el pantano')+' '+icon('ArrowRight')+'</a>',T('Pantano del Junco')],
 ['bahia',T('Exploración'),T('La laguna'),T('Sigue la orilla hasta el muelle de los Adaptados. Fuera de la muralla, los puestos del mercado ya están abiertos.'), '<a class="btn primary" href="#entrada/ocho-lechugas-por-gas">'+T('Visitar el mercado')+' '+icon('ArrowRight')+'</a>',T('Aldea de los Adaptados')],
 ['hogar',T('Construcción'),T('Bajo tierra'),T('Fuera sopla la tormenta. Dentro, las lámparas del huerto siguen encendidas. ¿Cuánto tiempo aguantarán los filtros?'), '<a class="btn primary" href="#entrada/refugio">'+T('Descubrir el búnker')+' '+icon('ArrowRight')+'</a>',T('Interior del búnker')]
];
$('.slider .total').textContent='/ '+String(slides.length).padStart(2,'0');
const logo=$('h1 img');
// La portada sigue la hora de quien la mira: de día, al atardecer o de noche.
const h=new Date().getHours(),momento=h>=7&&h<17?'dia':h>=17&&h<21?'tarde':'noche';
const portada=$('.landscape img');
$('.landscape source').srcset=`assets/valle-${momento}-v.webp?v=kova8`;
portada.src=`assets/valle-${momento}.webp?v=kova8`;
$('.luces').innerHTML='<b></b>'.repeat(14);
$$('.luces b').forEach((b,i)=>{
 const s=n=>{const x=Math.sin((i+1)*n)*1e4;return x-Math.floor(x)};
 b.style.left=30+s(12.9)*68+'%';b.style.top=42+s(78.2)*48+'%';
 b.style.setProperty('--x',(s(3.1)-.5)*120+'px');b.style.setProperty('--y',-30-s(5.7)*90+'px');
 b.style.setProperty('--t',7+s(9.4)*8+'s');b.style.setProperty('--d',-s(4.4)*12+'s');
});
let current=0;
function slide(delta){
 current=(current+delta+slides.length)%slides.length;
 let [,label,title,desc,buttons,lugar]=slides[current];
 let photo=$$('.landscape img')[current];
 if(!photo){
   for(let i=$$('.landscape img').length;i<=current;i++)$('.landscape').insertAdjacentHTML('beforeend',img(slides[i][0],slides[i][5],false));
 }
 $$('.landscape img').forEach((el,i)=>{el.classList.toggle('show',i===current);el.setAttribute('aria-hidden',i!==current)});
 $('.hero').classList.toggle('alt',current!==0);$('.luces').hidden=current!==0;
 $('#kicker').textContent=label;$('h1').replaceChildren(current===0?logo:title);$('.lead').textContent=desc;
 $('.actions').innerHTML=buttons;$('#num').textContent=String(current+1).padStart(2,'0');
 $('#lugar').textContent=lugar;
}
$$('[data-slide]').forEach(b=>b.onclick=()=>slide(Number(b.dataset.slide)));
function swipe(el,change){
 let start;
 el.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true});
 el.addEventListener('touchend',e=>{
  if(!start||e.target.closest('video,audio'))return;
  let x=start.clientX-e.changedTouches[0].clientX,y=start.clientY-e.changedTouches[0].clientY;
  if(Math.abs(x)>55&&Math.abs(y)<Math.abs(x)*.55)change(Math.sign(x));
  start=null;
 },{passive:true});
}
swipe($('.stage'),slide);

let full=false;
const small=matchMedia('(max-width:760px)');
function moreLabel(){
 $('#more').innerHTML=T(full?'Ver menos':small.matches?'Ver todas':'Ver todas las entradas')+icon(full?'ArrowUp':'ArrowRight');
 $('#more').setAttribute('aria-expanded',full);
 $('#more').hidden=entradas.length<=3;
}
function posts(){
 $('#posts').innerHTML=entradas.slice(0,full?entradas.length:3).map(p=>`
  <a class="post" href="#entrada/${p.id}">
    <div class="cover">${img(p.foto)}</div>
    <span class="meta"><time datetime="${p.fecha}">${fecha(p.fecha)}</time> · ${esc(p.tipo)}${p.sinIngles?' · ES':''}</span><h3>${esc(p.titulo)}</h3>
    <p>${esc(p.resumen)}</p>
  </a>`).join('');
 moreLabel();
}
$('#more').onclick=()=>{full=!full;posts()};
small.addEventListener('change',moreLabel);
posts();
const detail=([title,desc],ic='')=>`<details><summary>${ic?icon(ic):''}${esc(title)}${icon('ChevronDown')}</summary><p>${esc(desc)}</p></details>`;
$('#version').textContent=T('Playtest de PC en desarrollo')+' '+version;
const fechaAvance=entradas.map(p=>p.fecha).sort().at(-1);
if(fechaAvance){
 const sello=$('#ruta time');
 sello.dateTime=fechaAvance.slice(0,7);
 sello.textContent=new Date(fechaAvance+'T12:00:00').toLocaleDateString(LOCAL,{month:'short',year:'numeric'}).replace(' de ',' ');
}
const temas = [
 ['valle',T('El valle'),'Compass','bahia',T('Explora el pueblo y la ribera.'),T('Calcula el tiempo que te queda para volver antes de la tormenta.')],
 ['base',T('El búnker'),'Pickaxe','invernadero',T('Construye bajo tierra.'),T('Mantén el aire limpio y el huerto en marcha con la energía que consigas.')],
 ['helios',T('HELIOS‑7'),'Zap','aerogeneradores',T('Tres torres, dos en marcha.'),T('Devuelve la luz a la estación y sigue la pista de la red de emergencia.')],
 ['coop',T('Cooperativo'),'Radio','campamento',T('Sobrevivir en pareja.'),T('Probamos cómo compartir el valle con otra persona en una red local.')]
];
const objetivos=etapas.flatMap(([estado,ic,items],i)=>items.map(([titulo,info,tema])=>({estado,ic,titulo,info,tema,i})));
$('#legend').innerHTML=etapas.map(([nombre,ic],i)=>`<span class="phase-${i}">${icon(ic)}${esc(nombre)}</span>`).join('');
let tema=0;
$('#temas').innerHTML=temas.map((t,i)=>`<button data-tema="${i}">${esc(t[1])}</button>`).join('');
function plan(){
 const [id,titulo,,foto,clave,desc]=temas[tema],tareas=objetivos.filter(t=>t.tema===id);
 const n=k=>tareas.filter(t=>t.i===k).length,parte=k=>(100*n(k)/tareas.length).toFixed(1)+'%';
 $$('[data-tema]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===tema)));
 $('#plan').innerHTML=`<div class="tema"><div>${img(foto,titulo)}<p><strong>${esc(clave)}</strong> ${esc(desc)}</p>
  <div class="avance" aria-hidden="true"><b></b><u></u></div><p>${T('{n} de {total} objetivos listos',{n:n(0),total:tareas.length})}</p></div>
  <div class="objetivos">${tareas.map(t=>`<details class="phase-${t.i}">
   <summary>${icon(t.ic)}<span><span class="sr">${esc(t.estado)}. </span>${esc(t.titulo)}</span>${icon('ChevronDown')}</summary>
   <p><b>${esc(t.estado)}</b> ${esc(t.info)}</p>
  </details>`).join('')}</div></div>`;
 $('.avance b').style.width=parte(0);$('.avance u').style.width=parte(1);
}
$('#temas').onclick=e=>{const b=e.target.closest('button');if(b){tema=+b.dataset.tema;plan()}};
plan();

const chapters=$$('.chapters button');
function readChapter(index){
 chapters.forEach((button,i)=>{
  button.setAttribute('aria-pressed',i===index);
  document.getElementById(button.getAttribute('aria-controls')).hidden=i!==index;
 });
}
chapters.forEach((button,i)=>button.onclick=()=>readChapter(i));
$$('[data-next]').forEach(button=>button.onclick=()=>{
 const index=Number(button.dataset.next);
 readChapter(index);
 chapters[index].focus({preventScroll:true});
 $('.chapters').scrollIntoView({block:'nearest'});
});
$('#guide').innerHTML=guia.map(([ic,...d])=>detail(d,ic)).join('');

const tags=[T('Todo'),...new Set(medios.map(m=>m[2]))];
let filter=0,openGallery=false,items=[],photoIndex=0;
$('#filters').innerHTML=tags.map((s,i)=>`<button data-filter="${i}">${s}</button>`).join('');
small.addEventListener('change',()=>gallery());
function gallery(){
 const corto=small.matches?5:9;
 items=medios.filter(m=>!filter||m[2]===tags[filter]);
 $$('[data-filter]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===filter)));
 $('#gallery').innerHTML=items.slice(0,openGallery?items.length:corto).map(([file,title],i)=>`<button data-photo="${i}" class="tile">${img(file)}<span>${esc(title)}${icon('Maximize2')}</span></button>`).join('');
 $('#expand').hidden=items.length<=corto;
 $('#expand').setAttribute('aria-expanded',openGallery);
 $('#expand').innerHTML=(openGallery?T('Mostrar menos'):T('Mostrar más ({n})',{n:items.length-corto}))+icon(openGallery?'Minus':'Plus');
}
$('#filters').onclick=e=>{let b=e.target.closest('button');if(b){filter=Number(b.dataset.filter);openGallery=false;gallery()}};
$('#expand').onclick=()=>{openGallery=!openGallery;gallery();if(!openGallery)$('#galeria').scrollIntoView()};
gallery();

function modal(cls,html){
 inside.innerHTML=html;dialog.className=cls;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 inside.querySelectorAll('audio').forEach(m=>m.onplay=()=>inside.querySelectorAll('audio').forEach(o=>{if(o!==m)o.pause()}));
}
function showPhoto(n){
 photoIndex=(n+items.length)%items.length;
 const [f,title]=items[photoIndex];
 const focus=document.activeElement?.dataset.shift;
 modal('viewer',`<figure>${img(f,title,false)}<figcaption class="modalbar"><b>${photoIndex+1} / ${items.length}</b><h3 id="modalTitle">${esc(title)}</h3>
 <button class="icon square" aria-label="${T('Anterior')}" data-shift="-1">${icon('ChevronLeft')}</button><button class="icon square" aria-label="${T('Siguiente')}" data-shift="1">${icon('ChevronRight')}</button></figcaption></figure>`);
 if(focus)inside.querySelector('[data-shift="'+focus+'"]')?.focus({preventScroll:true});
}
swipe(inside,d=>{if(dialog.classList.contains('viewer')&&inside.querySelector('[data-shift]'))showPhoto(photoIndex+d)});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')menu(false);
 if(!['ArrowRight','ArrowLeft'].includes(e.key)||e.target.closest('video,audio'))return;
 let d=e.key==='ArrowRight'?1:-1;
 if(dialog.open){if(inside.querySelector('[data-shift]'))showPhoto(photoIndex+d)}
 else if(e.target.closest('.stage'))slide(d);
});
function trailer(play){
 modal('cinema',`<section>
   <div class="modalbar"><h3 id="modalTitle">${T('KOVA · Somos dos')}</h3><b>${T('Tráiler · 1:01')}</b></div>
   <video controls playsinline preload="metadata" aria-label="${T('Tráiler de KOVA · Somos dos')}" aria-describedby="film-desc" poster="assets/portada-liam.webp" src="assets/valle-trailer.mp4?v=luki1">
    ${IDIOMA==='en'?'<track kind="captions" src="assets/valle-en.vtt?v=en1" srclang="en" label="English" default>':''}<track kind="captions" src="assets/valle-es.vtt?v=luki1" srclang="es" label="Español">
   </video>
   <p id="film-desc" class="sr">${T('Liam está solo junto a los restos del vuelo 72. Escucha una llamada por la radio de emergencia del avión y responde al operador. En el campamento conoce a Luki, un perro lobo que lleva su nombre en un pañuelo rojo. Juntos cruzan la aldea y el pantano del Junco. Las raíces se agitan, un hongo suelta esporas, una flor se cierra y un cocodrilo abre las fauces. Huyen de la tormenta y se reúnen junto al fuego en el búnker, equipado con filtros, huerto y cocina.')}</p>
   <div class="film-actions"><a class="more" href="assets/valle-trailer.mp4?v=luki1">${T('Abrir vídeo')} ${icon('ArrowUpRight')}</a><button class="share" aria-label="${T('Copiar enlace del tráiler')}" data-film-link>${icon('Link2')}<span>${T('Copiar enlace')}</span></button></div>
 </section>`);
 const video=inside.querySelector('video');
 if(play)video.play().catch(()=>{}); // Los controles siguen disponibles si el navegador requiere otro toque.
}
// Tanto el enlace directo del diario como la portada ofrecen la misma comparación.
const demo=$('#camera-demo');
const player=demo.querySelector('video');
function selectCamera(root,button){
 const video=root.querySelector('video'),still=root.querySelector('img');
 const view=button.dataset.view;
 root.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b===button));
 video.hidden=view!=='video';
 still.hidden=!video.hidden;
 if(video.hidden){
  video.pause();
  still.alt=medios.find(m=>m[0]===view)[1];
  still.src='assets/'+view+'.webp';
 }else video.play().catch(()=>{});
}
document.addEventListener('click',e=>{
 const choice=e.target.closest('[data-view]');
 if(choice)selectCamera(choice.closest('.camera-demo'),choice);
});
dialog.addEventListener('beforetoggle',e=>{if(e.newState==='open')player.pause()});
function brushGallery(){
 const names=[T('Rústico'),T('Restaurado'),'HELIOS'];
 return `<div class="brushes" role="group" aria-label="${T('Del cepillo rústico al HELIOS')}">
 ${names.map((name,i)=>`<figure><img src="assets/cepillo-${i+1}.webp" alt=""><figcaption>${esc(name)}</figcaption></figure>`).join('')}</div>`;
}
function article(){
 if(location.hash==='#trailer'){trailer(false);return}
 const entry=entradas.find(p=>location.hash==='#entrada/'+p.id);
 if(!entry){if(dialog.open)dialog.close();return}
 const p=entry;
 modal('reading',`<article class="article">${p.comparar?'<div class="camera-demo">'+demo.innerHTML+'</div>':img(p.foto,p.titulo,false)}
 <div class="inner"><div class="meta"><b>${esc(p.tipo)}</b> · ${fecha(p.fecha)}</div>
 <h3 id="modalTitle">${esc(p.titulo)}</h3>${p.sinIngles?'<p class="sin-ingles">This entry is not available in English yet.</p>':''}${p.texto.map(t=>'<p>'+esc(t)+'</p>').join('')}
 ${p.cepillos?brushGallery():''}
 ${p.comparar?`<a class="btn luz" href="${$('#camara .camera-links a').href}" target="_blank" rel="noopener noreferrer">${icon('MessageCircle')}${T('Opina en Discord')}</a>`:''}
 ${p.audio?`<div class="sound">${icon('Headphones')}${esc(p.sonido)}</div><audio controls preload="none" src="assets/${p.audio}.mp3"></audio>`:''}
 <div class="photos">${(p.fotos||[]).map(f=>img(f,medios.find(m=>m[0]===f)?.[1]||'',false)).join('')}</div>
 <div class="article-foot"><button data-close class="more">${icon('ArrowLeft')}${T('Volver al diario')}</button>
 <button class="share" data-action="compartir" aria-label="${T('Compartir entrada')}">${icon('Share2')}<span>${T('Compartir')}</span></button></div></div></article>`);
}
let cameFrom='';
function closeModal(){
 if(dialog.classList.contains('share-dialog')&&location.hash.startsWith('#entrada/')){article();return}
 if(dialog.classList.contains('cinema')){history.replaceState(null,'',cameFrom||'#inicio');cameFrom=''}
 if(dialog.classList.contains('reading')){
  if(cameFrom){history.replaceState(null,'',cameFrom);cameFrom='';}
  else{history.replaceState(null,'','#diario');$('#diario').scrollIntoView()}
 }
 dialog.close();
}
dialog.addEventListener('cancel',e=>{e.preventDefault();closeModal()});
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return;
 const r=dialog.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal();
});
dialog.onclose=()=>{if(!dialog.open){inside.replaceChildren();}};
window.addEventListener('hashchange',article);
article();scrollNav();
// Los enlaces antiguos a #beta siguen llevando al playtest.
if(location.hash==='#beta')history.replaceState(null,'','#playtest');
if(location.hash==='#playtest'){
 document.fonts.ready.then(()=>{
  if(location.hash==='#playtest')$('#playtest').scrollIntoView({behavior:'instant'});
 });
}
function share(){
 const p=entradas.find(x=>location.hash==='#entrada/'+x.id);
 const pub=/^https?:$/.test(location.protocol)&&!/^localhost$|^127\.|^0\.|^192\.168\.|^10\.|^172\.(1[6-9]|2\d|3[01])\.|^\[::1\]$|\.local$/i.test(location.hostname);
 const section=$('nav a[aria-current]')?.hash;
 const topic=section==='#playtest'?['playtest',T('Consulta en Discord la descarga del playtest de Windows y la invitación a KOVA Lite para iPhone.')]:
  section==='#ruta'?['roadmap',T('Del playtest a la beta oficial y al juego completo: nuevos biomas, tormentas de nieve, inundaciones y más. Mira lo que viene en KOVA.')]:
  section==='#historia'?['historia',T('El vuelo 72 se parte sobre el valle. Entre los restos del avión y la próxima tormenta, una señal de radio te pone sobre la pista de HELIOS‑7. Descubre la historia.')]:null;
 const url=location.origin+location.pathname+'?lang='+IDIOMA+(p||!topic?location.hash:section);
 const msg=p?'KOVA — '+p.titulo+'\n\n'+p.resumen:topic?'KOVA — '+T(section==='#playtest'?'Pruebas para PC y iPhone':section==='#ruta'?'Roadmap':'La historia')+'\n\n'+topic[1]:'KOVA\n\n'+T('Entre los pinos del campamento P24 te espera Luki, el perro lobo. ¿Qué le enseñarías primero? Descubre el valle, el mercado y la vida bajo tierra antes de que llegue la tormenta.')+'\n\n'+T('#KOVA #DesarrolloIndie');
 modal('share-dialog',`<section class="sharebox"><h3 id="modalTitle">${T('Compartir '+(p?'entrada':topic?.[0]||'proyecto'))}</h3><p>${T(pub?'Copia el texto y el enlace para compartirlos.':'Copia el texto para tus redes. Esta vista local no tiene un enlace público.')}</p><textarea id="message" aria-label="${T('Texto para compartir')}" rows="6">${esc(msg+(pub?'\n\n'+url:''))}</textarea><button class="btn primary" data-action="copiar">${icon('Copy')}${T('Copiar texto')}</button></section>`);
}
document.addEventListener('click',async e=>{
 const t=e.target.closest('a,button');if(!t)return;
 if(t.hasAttribute('data-trailer')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
   e.preventDefault();cameFrom=location.href;history.pushState(null,'','#trailer');trailer(true);return;
 }
 if(t.hasAttribute('data-film-link')){
   const url=document.querySelector('link[rel=canonical]').href+'?lang='+IDIOMA+'#trailer';
   try{await navigator.clipboard.writeText(url);t.innerHTML=icon('Check')+T('Enlace copiado');t.classList.add('copied')}
   catch{t.outerHTML='<input aria-label="'+T('Enlace del tráiler')+'" readonly value="'+esc(url)+'">';inside.querySelector('input').select()}
   return;
 }
 if(t.matches('a[href^="#entrada/"]'))cameFrom=location.href;
 if(t.hasAttribute('data-close'))return closeModal();
 if(t.dataset.photo!=null)return showPhoto(Number(t.dataset.photo));
 if(t.dataset.shift)return showPhoto(photoIndex+Number(t.dataset.shift));
 if(t.dataset.action==='compartir')share();
 if(t.dataset.action==='copiar'){
  const area=$('#message');area.focus();area.select();
  try{await navigator.clipboard.writeText(area.value)}
  catch{if(!document.execCommand('copy')){t.textContent=T('Selecciona y copia el texto');return}}
  t.innerHTML=icon('Check')+T('Texto copiado');setTimeout(()=>t.innerHTML=icon('Copy')+T('Copiar texto'),1800);
 }
});

const coopToggle=$('#coop-toggle'), coopGuide=$('#coop-guide');
function mostrarGuiaCoop(abierta){
 coopToggle.setAttribute('aria-expanded',String(abierta));
 coopGuide.hidden=!abierta;
}
coopToggle.addEventListener('click',()=>mostrarGuiaCoop(coopGuide.hidden));
if(location.hash==='#coop') mostrarGuiaCoop(true);
window.addEventListener('hashchange',()=>{if(location.hash==='#coop') mostrarGuiaCoop(true)});
