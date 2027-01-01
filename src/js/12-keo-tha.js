// ===== v59 Chapter-1 story games: wrap bánh chưng, red-mane horse, build the dyke =====
function dragTap(el,onDrop){el.onpointerdown=e=>{if(el.disabled)return;e.preventDefault();const r=el.getBoundingClientRect(),g=el.cloneNode(true);g.removeAttribute('id');g.style.cssText+=`;position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;margin:0;z-index:90;pointer-events:none;opacity:.92`;let mv=0;const ox=e.clientX-r.left,oy=e.clientY-r.top,sx=e.clientX,sy=e.clientY;
  const m=ev=>{if(!mv&&Math.hypot(ev.clientX-sx,ev.clientY-sy)<10)return;if(!mv){mv=1;document.body.appendChild(g);el.style.opacity=.25}g.style.left=ev.clientX-ox+'px';g.style.top=ev.clientY-oy+'px'};
  const u=ev=>{removeEventListener('pointermove',m);removeEventListener('pointerup',u);removeEventListener('pointercancel',u);g.remove();el.style.opacity='';el._dt=Date.now();onDrop(mv?document.elementFromPoint(ev.clientX,ev.clientY):null,el,mv)};
  addEventListener('pointermove',m);addEventListener('pointerup',u);addEventListener('pointercancel',u)};
 el.onclick=()=>{if(Date.now()-(el._dt||0)<600)return;onDrop(null,el,0)}}
