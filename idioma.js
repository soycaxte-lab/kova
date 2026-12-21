'use strict';
// Idioma de la página: español (el original) o inglés (los textos están en ingles.js).
// Se carga después de ingles.js, diario.js y crafteo.js, y antes de valle.js y fabricar.js.
// Qué idioma sale: 1) el del enlace (?lang=en o ?lang=es), 2) el que la persona eligió con el botón,
// 3) el de su navegador (español si lo tiene; si no, inglés).
// T('frase en español') devuelve la frase en el idioma de la página. Si falta la traducción, sale en español.
(()=>{
 const validos=['es','en'];
 const pedido=new URLSearchParams(location.search).get('lang');
 let guardado=null;
 try{guardado=localStorage.getItem('kova-idioma')}catch{}
 function delNavegador(){
  for(const l of navigator.languages||[navigator.language||'es']){
   const c=String(l).slice(0,2).toLowerCase();
   if(validos.includes(c))return c;
  }
  return 'en';
 }
 const elegido=validos.includes(pedido)?pedido:validos.includes(guardado)?guardado:delNavegador();
 const recordar=v=>{try{localStorage.setItem('kova-idioma',v)}catch{}};
 if(validos.includes(pedido))recordar(pedido);
 const EN=elegido==='en'&&window.EN?window.EN:null;
 const frases=EN?EN.textos:{};
 const dic=s=>Object.hasOwn(frases,s)?frases[s]:null;
 window.IDIOMA=EN?'en':'es';
 window.T=(s,datos)=>{
  let t=dic(s)??s;
  if(datos)for(const k in datos)t=t.replaceAll('{'+k+'}',datos[k]);
  return t;
 };

 // El botón de arriba lleva al otro idioma y se queda en la misma parte de la página.
 const otro=EN?'es':'en';
 const boton=document.getElementById('idioma');
 if(boton){
  if(EN){
   boton.textContent='ES';boton.lang='es';boton.hreflang='es';
   boton.title='Español';boton.setAttribute('aria-label','Ver esta página en español');
  }
  boton.href='?lang='+otro;
  boton.addEventListener('click',()=>{recordar(otro);boton.href=location.pathname+'?lang='+otro+location.hash});
 }
 if(!EN)return;

 // 1. Los textos escritos en index.html.
 document.documentElement.lang='en';
 const ATRIBUTOS=['aria-label','aria-roledescription','alt','placeholder','title','content'];
 function traducir(el){
  for(const a of ATRIBUTOS){
   const v=el.getAttribute(a);
   if(!v)continue;
   const t=dic(v.trim());
   if(t!=null)el.setAttribute(a,t);
  }
  if(['SCRIPT','STYLE','NOSCRIPT'].includes(el.tagName))return;
  if(el.children.length){
   const t=dic(el.innerHTML.trim());
   if(t!=null){el.innerHTML=t;return}
  }
  for(const n of Array.from(el.childNodes)){
   if(n.nodeType===1)traducir(n);
   else if(n.nodeType===3){
    const s=n.nodeValue.trim(),t=s?dic(s):null;
    if(t!=null)n.nodeValue=n.nodeValue.replace(s,()=>t);
   }
  }
 }
 document.title=T(document.title);
 document.querySelectorAll('head meta[content]').forEach(traducir);
 traducir(document.body);
 const beta=document.getElementById('beta-link');
 if(beta)beta.href=beta.href.replace('hl=es','hl=en');

 // 2. Los datos: diario, galería, roadmap, preguntas y lista de fabricación.
 if(typeof entradas!=='undefined')for(const p of entradas){
  p.tipo=T(p.tipo);
  const e=EN.entradas[p.id];
  // Si la entrada no está traducida (o cambió de número de párrafos), se queda en español con un aviso.
  if(!e||e.texto.length!==p.texto.length){p.sinIngles=true;continue}
  Object.assign(p,e);
 }
 if(typeof medios!=='undefined')for(const m of medios){
  if(EN.medios[m[0]])m[1]=EN.medios[m[0]];
  m[2]=T(m[2]);
 }
 if(typeof etapas!=='undefined')for(const etapa of etapas){
  etapa[0]=T(etapa[0]);
  for(const objetivo of etapa[2]){
   const r=EN.ruta[objetivo[3]];
   if(r){objetivo[0]=r[0];objetivo[1]=r[1]}
  }
 }
 if(typeof guia!=='undefined')for(const g of guia){g[1]=T(g[1]);g[2]=T(g[2])}
 if(typeof crafteo!=='undefined'){
  for(const id in crafteo.objetos){
   const c=EN.crafteo[id];
   if(c){crafteo.objetos[id][0]=c[0];crafteo.objetos[id][1]=c[1]}
  }
  for(const k in crafteo.estaciones)crafteo.estaciones[k]=T(crafteo.estaciones[k]);
 }
})();
