// Dice qué le falta a la versión en inglés. No forma parte de la página: se usa a mano.
//   node revisar-ingles.js
// Revisa el diario, el roadmap, la galería, la lista de fabricación y las frases de la página.
// Termina con error (código 1) si falta algo, para poder usarlo antes de publicar.
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm');
const lee=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
const caja={window:{}};
vm.createContext(caja);
vm.runInContext(lee('ingles.js'),caja);
vm.runInContext(lee('diario.js')+'\n;this.d={entradas,medios,etapas,guia};',caja);
vm.runInContext(lee('crafteo.js')+'\n;this.c=crafteo;',caja);
const EN=caja.window.EN,{entradas,medios,etapas,guia}=caja.d,crafteo=caja.c;
const faltan=[],sobran=[];
// Un enlace compartido debe abrir la misma entrada con cualquiera de los dos idiomas.
const ids=new Set(),archivos=new Set(fs.readdirSync(path.join(__dirname,'assets')));
const medio=nombre=>{if(!archivos.has(nombre))faltan.push('No se encuentra assets/'+nombre)};
for(const p of entradas){
 if(ids.has(p.id))faltan.push('Entrada duplicada: '+p.id);
 ids.add(p.id);
 for(const foto of [p.foto,...(p.fotos||[])])medio(foto+'.webp');
 if(p.audio)medio(p.audio+'.mp3');
 if(p.cepillos)for(let i=1;i<=3;i++)medio('cepillo-'+i+'.webp');
}
for(const [foto] of medios)medio(foto+'.webp');
for(const m of lee('index.html').matchAll(/href="#entrada\/([^"]+)"/g))
 if(!ids.has(m[1]))faltan.push('Enlace a entrada inexistente: '+m[1]);
for(const m of lee('index.html').matchAll(/(?:src|poster)="assets\/([^"?/]+)/g))medio(m[1]);

for(const p of entradas){
 const e=EN.entradas[p.id];
 if(!e)faltan.push('Diario: falta la entrada "'+p.id+'" ('+p.titulo+')');
 else{
  if(e.texto.length!==p.texto.length)faltan.push('Diario: "'+p.id+'" tiene '+p.texto.length+' párrafos en español y '+e.texto.length+' en inglés');
  if(p.sonido&&!e.sonido)faltan.push('Diario: "'+p.id+'" no tiene el nombre del sonido en inglés');
 }
 if(!Object.hasOwn(EN.textos,p.tipo))faltan.push('Diario: falta la categoría "'+p.tipo+'" en textos');
}
for(const id in EN.entradas)if(!entradas.some(p=>p.id===id))sobran.push('entrada "'+id+'"');

const claves=new Set();
for(const [estado,,objetivos] of etapas){
 if(!Object.hasOwn(EN.textos,estado))faltan.push('Roadmap: falta el estado "'+estado+'" en textos');
 for(const [titulo,,,clave] of objetivos){
  if(claves.has(clave))faltan.push('Roadmap: la clave "'+clave+'" está repetida en diario.js');
  claves.add(clave);
  if(!EN.ruta[clave])faltan.push('Roadmap: falta el objetivo "'+clave+'" ('+titulo+')');
 }
}
for(const clave in EN.ruta)if(!claves.has(clave))sobran.push('objetivo "'+clave+'"');

for(const [foto,titulo,grupo] of medios){
 if(!EN.medios[foto])faltan.push('Galería: falta la foto "'+foto+'" ('+titulo+')');
 if(!Object.hasOwn(EN.textos,grupo))faltan.push('Galería: falta el grupo "'+grupo+'" en textos');
}
for(const [,pregunta,respuesta] of guia)for(const t of [pregunta,respuesta])
 if(!Object.hasOwn(EN.textos,t))faltan.push('El juego: falta la frase "'+t.slice(0,60)+'…"');

for(const id in crafteo.objetos)if(!EN.crafteo[id])faltan.push('Fabricar: falta el objeto "'+id+'" ('+crafteo.objetos[id][0]+')');
for(const k in crafteo.estaciones)if(!Object.hasOwn(EN.textos,crafteo.estaciones[k]))faltan.push('Fabricar: falta el lugar "'+crafteo.estaciones[k]+'" en textos');
for(const id in EN.crafteo)if(!crafteo.objetos[id])sobran.push('objeto "'+id+'"');

// Frases de la página: lo que está escrito entre etiquetas en index.html y dentro de T('…') en el código.
let html=lee('index.html').replace(/<noscript>[\s\S]*?<\/noscript>/g,'').replace(/<head>[\s\S]*?<\/head>/,'');
const limpio=s=>s.replace(/\s+/g,' ').trim();
const usadas=new Set();
const tiene=s=>{if(Object.hasOwn(EN.textos,s)){usadas.add(s);return true}return false};
const iguales=/^(KOVA|Roadmap|Playtest|Discord|EN|HELIOS‑7|Dic 2026|Sector B6 · 2049|[\d\s/·→.:,()-]*)$/; // se escriben igual en los dos idiomas o las cambia el código
const corta=t=>'"'+t.slice(0,70)+(t.length>70?'…':'')+'"';
// Primero los bloques que se traducen enteros (con sus negritas, teclas o enlaces dentro)…
for(const etiqueta of ['p','li','h1','h2','h3','a','button','span','label'])
 html=html.replace(new RegExp('(<'+etiqueta+'\\b[^>]*>)([\\s\\S]*?)(</'+etiqueta+'>)','g'),(todo,abre,dentro,cierra)=>tiene(limpio(dentro))?abre+cierra:todo);
// …y después cada trozo de texto suelto que quede.
for(const trozo of html.split(/<[^>]+>/)){
 const t=limpio(trozo);
 if(t&&!iguales.test(t)&&!tiene(t)&&/[a-záéíóúñ]{3}/i.test(t))faltan.push('Página: falta la frase '+corta(t));
}
for(const m of lee('index.html').matchAll(/(?:aria-label|aria-roledescription|alt|placeholder|content)="([^"]+)"/g)){
 const t=m[1];
 if(tiene(t)||iguales.test(t))continue;
 if(/[a-záéíóúñ]{3}/i.test(t)&&!/^(width=|https?:|#|Read this page|summary_|image\/|website$)/.test(t))faltan.push('Página: falta el texto '+corta(t));
}
for(const archivo of ['valle.js','fabricar.js'])for(const m of lee(archivo).matchAll(/\bT\('((?:[^'\\]|\\.)+)'/g))
 if(!tiene(m[1])&&m[1]!=='Compartir '&&!iguales.test(m[1]))faltan.push(archivo+': falta la frase "'+m[1].slice(0,70)+'"');
['Compartir entrada','Compartir playtest','Compartir roadmap','Compartir historia','Compartir proyecto','Ver menos','Ver todas','Pruebas para PC, iPhone y Android','La historia',
 'Copia el texto para tus redes. Esta vista local no tiene un enlace público.','Copia el texto y el enlace para compartirlos.','KOVA — Diario de desarrollo'].forEach(tiene);
for(const lista of [entradas.map(p=>p.tipo),etapas.map(e=>e[0]),medios.map(m=>m[2]),guia.flatMap(g=>[g[1],g[2]]),Object.values(crafteo.estaciones)])lista.forEach(tiene);
const sinUso=Object.keys(EN.textos).filter(k=>!usadas.has(k));

const unicos=[...new Set(faltan)];
console.log('Inglés de la página de KOVA');
console.log('  '+entradas.length+' entradas, '+claves.size+' objetivos, '+medios.length+' fotos, '+Object.keys(crafteo.objetos).length+' objetos, '+Object.keys(EN.textos).length+' frases');
if(unicos.length){console.log('\nFALTA traducir ('+unicos.length+'):');unicos.forEach(f=>console.log('  - '+f))}
else console.log('\nNo falta nada: todo lo que está en español tiene su inglés.');
if(sobran.length)console.log('\nSobra en ingles.js (ya no existe en español): '+sobran.join(', '));
if(sinUso.length){console.log('\nFrases de ingles.js que ya no coinciden con ninguna frase en español ('+sinUso.length+'):');sinUso.forEach(f=>console.log('  - "'+f.slice(0,80)+(f.length>80?'…':'')+'"'))}
process.exit(unicos.length?1:0);
