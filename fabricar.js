'use strict';
// Sección "Qué puedes fabricar". Los datos vienen de crafteo.js (generado desde el juego).
(()=>{
 const lista=$('#craft');
 if(!lista||typeof crafteo==='undefined')return;
 const O=crafteo.objetos,v=crafteo.rev;
 const pic=(id,n)=>O[id][3]?`<img src="assets/crafteo/${id}.webp?v=${v}" width="${n}" height="${n}" alt="" loading="lazy">`:'';
 const limpio=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const grupos=[['Todo',null],['A mano',['']],['Mesa de trabajo',['mesa_trabajo']],['Fogata',['fogata','fogata_olla']]];
 const recetas=crafteo.recetas.map(r=>({...r,busca:limpio([O[r.r][0],...r.i.map(([id])=>O[id][0])].join(' '))}));
 const cuantas=g=>recetas.filter(r=>!g[1]||g[1].includes(r.e)).length;
 const corto=9;
 let grupo=0,abierto=false,texto='';
 $('#craft-filters').innerHTML=grupos.map((g,i)=>`<button data-craft="${i}">${g[0]} <small>${cuantas(g)}</small></button>`).join('');
 const nota=$('#craft-note');
 nota.textContent=nota.textContent.replace('{fecha}',fecha(crafteo.fecha));
 function tarjeta(r){
  const [nombre,nota]=O[r.r];
  return `<article class="craft"><div class="craft-top"><span class="craft-pic">${pic(r.r,64)}</span><div><h3>${esc(nombre)}${r.c>1?` <small>×${r.c}</small>`:''}</h3><span class="craft-where" data-where="${r.e||'mano'}">${esc(crafteo.estaciones[r.e]||r.e)}</span></div></div><p>${esc(nota)}</p><ul aria-label="Materiales">${r.i.map(([id,n])=>`<li>${pic(id,24)}<b>${n}</b>${esc(O[id][0])}</li>`).join('')}</ul></article>`;
 }
 function pintar(){
  const g=grupos[grupo],q=limpio(texto.trim());
  const hay=recetas.filter(r=>(!g[1]||g[1].includes(r.e))&&(!q||r.busca.includes(q)));
  const todo=abierto||q||hay.length<=corto+3;
  $$('[data-craft]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===grupo)));
  lista.innerHTML=hay.slice(0,todo?hay.length:corto).map(tarjeta).join('')||'<p class="craft-empty">No hay ninguna receta con ese nombre.</p>';
  $('#craft-count').textContent=hay.length===1?'1 receta':hay.length+' recetas';
  const mas=$('#craft-more');
  mas.hidden=!!q||hay.length<=corto+3;
  mas.setAttribute('aria-expanded',String(abierto));
  mas.innerHTML=(abierto?'Ver menos':`Ver las ${hay.length} recetas`)+icon(abierto?'Minus':'Plus');
 }
 $('#craft-filters').onclick=e=>{
  const b=e.target.closest('[data-craft]');
  if(!b)return;
  grupo=+b.dataset.craft;abierto=false;pintar();
 };
 $('#craft-search').oninput=e=>{texto=e.target.value;pintar()};
 $('#craft-more').onclick=()=>{
  abierto=!abierto;pintar();
  if(!abierto)$('#fabricar').scrollIntoView();
 };
 pintar();
})();
