'use strict';
// Sección "Qué puedes fabricar". Los datos vienen de crafteo.js (generado desde el juego).
(()=>{
 const lista=$('#craft');
 if(!lista||typeof crafteo==='undefined')return;
 const O=crafteo.objetos,v=crafteo.rev;
 const pic=(id,n)=>O[id][3]?`<img src="assets/crafteo/${id}.webp?v=${v}" width="${n}" height="${n}" alt="" loading="lazy">`:'';
 const limpio=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const grupos=[[T('Todo'),null],[T('Equipo'),'equipo'],[T('Hogar'),'hogar'],[T('Búnker y máquinas'),'bunker'],[T('Comida y remedios'),'comida'],[T('Para Luki'),'luki'],[T('Materiales'),'material']];
 const donde=r=>crafteo.estaciones[r.e]||r.e;
 const recetas=crafteo.recetas.map(r=>({...r,busca:limpio([O[r.r][0],donde(r),...r.i.map(([id])=>O[id][0])].join(' '))}));
 const cuantas=g=>recetas.filter(r=>!g[1]||g[1]===r.g).length;
 const corto=small.matches?6:12;
 let grupo=0,abierto=false,texto='';
 $('#craft-filters').innerHTML=grupos.map((g,i)=>`<button data-craft="${i}">${g[0]} <small>${cuantas(g)}</small></button>`).join('');
 const nota=$('#craft-note');
 nota.textContent=nota.textContent.replace('{fecha}',fecha(crafteo.fecha));
 function tarjeta(r){
  const [nombre,nota]=O[r.r];
  return `<article class="craft"><div class="craft-top">${pic(r.r,72)}<div><h3>${esc(nombre)}${r.c>1?` <small>×${r.c}</small>`:''}</h3><span class="craft-where">${esc(donde(r))}</span></div></div><p>${esc(nota)}</p><ul aria-label="${T('Materiales')}">${r.i.map(([id,n])=>`<li>${pic(id,28)}<b>${n}</b>${esc(O[id][0])}</li>`).join('')}</ul></article>`;
 }
 function pintar(){
  const g=grupos[grupo],q=limpio(texto.trim());
  const hay=recetas.filter(r=>(!g[1]||g[1]===r.g)&&(!q||r.busca.includes(q)));
  const todo=abierto||q||hay.length<=corto+3;
  $$('[data-craft]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===grupo)));
  lista.innerHTML=hay.slice(0,todo?hay.length:corto).map(tarjeta).join('')||'<p class="craft-empty">'+T('No hay ninguna receta con ese nombre.')+'</p>';
  $('#craft-count').textContent=hay.length===1?T('1 receta'):T('{n} recetas',{n:hay.length});
  const mas=$('#craft-more');
  mas.hidden=!!q||hay.length<=corto+3;
  mas.setAttribute('aria-expanded',String(abierto));
  mas.innerHTML=(abierto?T('Ver menos'):T('Ver las {n} recetas',{n:hay.length}))+icon(abierto?'Minus':'Plus');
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
