const KHUON=k=>{const sh=k==='sq'?'<rect x="X" y="X" width="W" height="W" rx="2"/>':k==='tri'?'<path d="P"/>':'<circle cx="30" cy="30" r="R"/>';const g=(x,w,p,r,f,st,sw)=>`<g fill="${f}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round">${sh.replace(/X/g,x).replace(/W/g,w).replace('P',p).replace('R',r)}</g>`;return`<svg class="svi" viewBox="0 0 60 60" aria-hidden="true"><defs><pattern id="wd${k}" width="6" height="60" patternUnits="userSpaceOnUse"><rect width="6" height="60" fill="#c98b4b"/><rect width="1.2" height="60" fill="#9a6230"/></pattern></defs>${g(5,50,'M30 3L57 54H3z',26,`url(#wd${k})`,'#6b3f18',3)}${g(13,34,'M30 20L46 48H14z',16,'#2e7d32','#1b5e20',2)}<g stroke="#a5d6a7" stroke-width="1.2" fill="none" opacity=".8">${k==='sq'?'<path d="M30 15v30M15 30h30"/>':k==='tri'?'<path d="M30 24v22"/>':'<path d="M30 16v28M16 30h28"/>'}</g></svg>`};

function fxo(s,e,ms){if(!s)return;const d=document.createElement('div');d.className='pzfx';d.innerHTML=e;s.appendChild(d);setTimeout(()=>d.remove(),ms||1700)}
function actorDo(s,kind){const a=s&&s.querySelector('.actor');if(!a||!a.animate)return;
 if(kind==='no')a.animate([{translate:'0 0'},{translate:'14px 0'},{translate:'-22px 0'},{translate:'0 0'}],{duration:1000});
 if(kind==='ok')a.animate([{translate:'0 0',scale:'1'},{translate:'0 -18px',scale:'1.15'},{translate:'0 0',scale:'1'}],{duration:700,iterations:2})}
/* Min đọc tên từng hình rồi mới mở cho bé chọn. Tên nào chưa thu giọng thì bỏ qua cả lượt, để không lẫn giọng máy với giọng Min */
function docTen(L,say,ok){const co=t=>{try{return!!vgPlan(t)}catch(e){return false}};if(co(say)&&!L.every(x=>co(x[1])))return null;
 return()=>{let i=0;const nx=()=>{L.forEach(x=>x[0].classList.remove('doc'));if(i>=L.length||!ok())return;const x=L[i++];x[0].classList.add('doc');speak(x[1],nx)};if(ok())nx()}}
A.pz={title:'Bé suy nghĩ cùng Min',rounds:3,own:1,
 start(){const c=PZ[HERO.th];if(!c)return win();this.c=c;this.R=c.make();this.rounds=this.R.length;this.r=0;$('actTitle').textContent=c.title;this.round()},
 round(){const R=this.R[this.r];this.cur=R;this.lock=false;this.w=0;this.ix=shuffle(R.o.map((_,i)=>i));const n=this.ix.length;
  $('stage').innerHTML=`<div class="pz ${R.cls||''}"><div class="pzs" id="pzs">${E3(R.scene||'')}</div><div class="pzo n${n}">${this.ix.map((k,i)=>`<button class="pzb" data-g="${i}" aria-label="${R.o[k].n}">${E3(R.o[k].h)}</button>`).join('')}</div></div>`;
  mood('idle');R.on&&R.on(this);
  const bs=[...document.querySelectorAll('.pzb')],ten=R.o.every(o=>String(o.h).includes('<small>'))?docTen(bs.map(b=>[b,R.o[this.ix[+b.dataset.g]].n]),R.say,()=>cur==='pz'&&this.cur===R&&!this.lock&&bs[0].isConnected):null;
  const ask=()=>talk(R.say,ten,R.shown||R.say);
  if(R.snd){gate(1,9000);$('say').textContent=R.shown||R.say;playAnimal(R.snd,ask,ask)}else ask()},
 tap(b){if(this.lock)return;const R=this.cur,k=this.ix[+b.dataset.g],o=R.o[k],s=$('pzs');
  if(k===R.a){this.lock=true;b.classList.add('pzok');s.classList.add('won');R.we&&fxo(s,R.we,2200);actorDo(s,'ok');R.onwin&&R.onwin(this,b);mood('happy','hop');jingle('ok');burst(16);
   const adv=()=>{if(++this.r>=this.rounds)win();else this.round()};const nx=R.post?()=>R.post(adv):adv;R.en?bi(R.yes,R.en,nx):talk(R.yes,nx)}
  else{const w=++this.w;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');R.onno?R.onno(this,o,b):(o.e&&fxo(s,o.e),actorDo(s,'no'));mood('sad','no-no');jingle('no');
   let h='';
   if(w===1)h=R.h1||'';
   else if(w===2){document.querySelector('.pz').classList.add('lit');R.lit&&R.lit(this);h=R.h2||'Bé nhìn chỗ đang sáng nhé!'}
   else{const c=[...document.querySelectorAll('.pzb:not(.fade)')].filter(x=>this.ix[+x.dataset.g]!==R.a&&x!==b);
    if(c.length&&document.querySelectorAll('.pzb:not(.fade)').length>2){const x=c[0];x.classList.add('fade');h=R.o[this.ix[+x.dataset.g]].why||'Bạn này chưa đúng đâu.'}else h=R.h2||''}
   $('say').textContent=w>=2&&h?h:(o.why||o.line);const af=R.snd&&w===1?()=>playAnimal(R.snd,()=>{},()=>{}):null;speak(`${o.line} ${h}`.trim(),af)}}};

(()=>{const E3T=new RegExp(E3R.source.replace('(<[^>]*>)|',''),'gu');
 const fix=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),L=[];let n;while(n=w.nextNode()){if(/[\u2600-\u27BF\uD83C-\uDBFF]/.test(n.nodeValue))L.push(n)}
  L.forEach(t=>{const v=t.nodeValue;E3T.lastIndex=0;if(!E3T.test(v)&&!v.includes('🐘'))return;const sp=document.createElement('span');sp.innerHTML=E3(v.replace(/&/g,'&amp;').replace(/</g,'&lt;'));t.replaceWith(...sp.childNodes)})};
 const go=()=>{const st=document.getElementById('stage');if(!st)return setTimeout(go,300);new MutationObserver(ms=>{for(const m of ms)for(const a of m.addedNodes){if(a.nodeType===1)fix(a);else if(a.nodeType===3&&a.parentNode)fix(a.parentNode)}}).observe(st,{childList:true,subtree:true});fix(st)};
 go()})();
