function ttsEn(w,after){
  try{const u=new SpeechSynthesisUtterance(w);u.lang='en-US';u.rate=.8*(S.rate||.92)/.92;u.pitch=PITCH();if(enVoice){u.voice=enVoice;u.lang=enVoice.lang}
    if(after){let d=false;const go=()=>{if(!d){d=true;after()}};u.onend=go;setTimeout(go,1600)}
    ttsSay(u)}catch(e){after&&setTimeout(after,400)}
}
A.anh={title:'Tiếng Anh cùng Min',rounds:4,
 start(){this.r=0;this.round()},
 pool(){return EN.slice(0,[0,8,12,20,30,EN.length][PL])},
 round(){this.lock=false;if(PL<=2||this.r%2===0)this.listen();else this.match()},
 next(){if(++this.r>=this.rounds)win();else this.round()},
 listen(){
  const n=PL<2?2:3;const ch=shuffle(this.pool()).slice(0,n);this.t=ch[0];this.ch=shuffle(ch);this.mode='l';
  $('stage').innerHTML=`<div class="listen n${n}">${this.ch.map((w,i)=>`<button class="pc" data-en="${i}" aria-label="${w[1]}">${pic(w[0],w[1])}</button>`).join('')}</div>`;
  mood('idle');this.ask();
 },
 ask(){lastSay='';$('say').textContent=`Nghe nè: “${this.t[1]}”`;speak('Bé nghe Min nói tiếng Anh nhé.',()=>speakEn(this.t[1]));this.replay=()=>speakEn(this.t[1])},
 match(){
  const n=PL-1;const ws=shuffle(this.pool()).slice(0,n);this.ws=ws;this.right=shuffle(ws);this.sel=null;this.left=0;this.mode='m';
  const rows=ws.map((w,i)=>`<button class="mt" data-ml="${i}" aria-label="${w[2]}">${pic(w[0],w[1])}</button><button class="mt w" data-mr="${i}" aria-label="${this.right[i][1]}"><small>🔊</small>${this.right[i][1]}</button>`).join('');
  $('stage').innerHTML=`<div class="match" id="match"><svg id="lines"></svg>${rows}</div>`;
  mood('idle');talk('Trò nối cặp! Bé chạm một hình, rồi chạm vào từ tiếng Anh đúng với hình đó nhé. Chạm vào từ để nghe.',null,'Nối hình với từ tiếng Anh!');
  this.replay=null;
 },
 line(a,b){const box=$('match').getBoundingClientRect(),r1=a.getBoundingClientRect(),r2=b.getBoundingClientRect();
  $('lines').insertAdjacentHTML('beforeend',`<line x1="${r1.right-box.left}" y1="${r1.top+r1.height/2-box.top}" x2="${r2.left-box.left}" y2="${r2.top+r2.height/2-box.top}" stroke="#2bb673" stroke-width="8" stroke-linecap="round"/>`)},
 tap(b){
  if(this.lock)return;
  if(b.dataset.en!==undefined){const w=this.ch[+b.dataset.en];
    if(w===this.t){this.lock=true;sparkle(b);b.classList.add('ok');mood('happy','hop');jingle('ok');burst(16);$('say').textContent=`${w[1]} là ${w[2]}! ${praise()}`;
      speakEn(w[1],()=>speak(`${cap(w[2])}! ${praise()}`,()=>this.next()))}
    else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');jingle('no');mood('sad','no-no');$('say').textContent=`Đây là ${w[1]}. Thử lại nhé!`;
      speakEn(w[1],()=>speak(`${cap(w[2])}. Chưa đúng, bé nghe lại nhé`,()=>speakEn(this.t[1])))}
    return}
  if(b.dataset.ml!==undefined){if(b.classList.contains('done'))return;document.querySelectorAll('[data-ml]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');this.sel=b;note(660,.12);speak(this.ws[+b.dataset.ml][2]);return}
  if(b.dataset.mr!==undefined){if(b.classList.contains('done'))return;const w=this.right[+b.dataset.mr];
    if(!this.sel){speakEn(w[1]);$('say').textContent=`“${w[1]}”. Bé chạm vào hình trước nhé!`;return}
    const lw=this.ws[+this.sel.dataset.ml];
    if(lw===w){sparkle(b);this.line(this.sel,b);this.sel.classList.remove('sel');this.sel.classList.add('done');b.classList.add('done');this.sel=null;this.left++;jingle('ok');mood('happy','hop');
      $('say').textContent=`${w[1]} là ${w[2]}!`;
      if(this.left>=this.ws.length){this.lock=true;burst(30);speakEn(w[1],()=>speak(`Bé nối đúng hết rồi! ${praise()}`,()=>this.next()))}else speakEn(w[1])}
    else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');jingle('no');mood('sad','no-no');$('say').textContent=`Đây là “${w[1]}”, chưa đúng. Thử lại nhé!`;speakEn(w[1])}
  }
 }};

// 6. Colouring studio
const PICS={
 cat:{ic:'🐱',n:'chú mèo',svg:`<rect data-r x="0" y="0" width="200" height="200" fill="#fff"/><circle data-r cx="168" cy="32" r="20" fill="#fff"/><rect data-r x="0" y="170" width="200" height="30" fill="#fff"/>
  <path data-r d="M140 150 C190 140 190 90 166 76 L160 86 C176 100 172 128 136 136Z" fill="#fff"/><ellipse data-r cx="100" cy="140" rx="46" ry="38" fill="#fff"/>
  <path data-r d="M58 64 L52 22 L90 46Z" fill="#fff"/><path data-r d="M142 64 L148 22 L110 46Z" fill="#fff"/><ellipse data-r cx="100" cy="80" rx="52" ry="44" fill="#fff"/>
  <g pointer-events="none"><circle cx="80" cy="76" r="7"/><circle cx="120" cy="76" r="7"/><path d="M94 90 h12 l-6 7z" fill="#ff7a9a"/><path d="M100 97 q-6 7 -12 3 M100 97 q6 7 12 3" stroke="#222" stroke-width="3" fill="none"/></g>`},
 fish:{ic:'🐟',n:'chú cá',svg:`<rect data-r x="0" y="0" width="200" height="200" fill="#fff"/><path data-r d="M0 200 L0 175 Q50 160 100 175 T200 172 L200 200Z" fill="#fff"/>
  <path data-r d="M30 175 q-10 -30 6 -60 q-4 30 4 60Z" fill="#fff"/><path data-r d="M140 100 L190 60 L182 100 L190 140Z" fill="#fff"/><path data-r d="M20 100 Q80 30 150 100 Q80 170 20 100Z" fill="#fff"/>
  <path data-r d="M70 66 Q90 50 110 66Z" fill="#fff"/><circle data-r cx="40" cy="40" r="10" fill="#fff"/><circle data-r cx="62" cy="22" r="7" fill="#fff"/><circle data-r cx="160" cy="30" r="12" fill="#fff"/>
  <g pointer-events="none"><circle cx="52" cy="92" r="8" fill="#fff" stroke="#222" stroke-width="2"/><circle cx="51" cy="92" r="4"/><path d="M90 74 q14 26 0 52" stroke="#222" stroke-width="2.2" fill="none"/></g>`},
 butterfly:{ic:'🦋',n:'con bướm',svg:`<rect data-r x="0" y="0" width="200" height="200" fill="#fff"/><rect data-r x="0" y="172" width="200" height="28" fill="#fff"/>
  <path data-r d="M96 90 C60 30 14 40 24 84 C30 106 70 104 96 98Z" fill="#fff"/><path data-r d="M104 90 C140 30 186 40 176 84 C170 106 130 104 104 98Z" fill="#fff"/>
  <path data-r d="M96 104 C66 108 34 130 50 152 C64 168 88 140 96 116Z" fill="#fff"/><path data-r d="M104 104 C134 108 166 130 150 152 C136 168 112 140 104 116Z" fill="#fff"/>
  <circle data-r cx="56" cy="76" r="11" fill="#fff"/><circle data-r cx="144" cy="76" r="11" fill="#fff"/><ellipse data-r cx="100" cy="106" rx="7" ry="36" fill="#fff"/>
  <path data-r d="M20 172 q6 -26 12 0Z" fill="#fff"/><path data-r d="M170 172 q6 -30 12 0Z" fill="#fff"/>
  <g pointer-events="none" stroke="#222" stroke-width="2.5" fill="none"><path d="M97 72 q-10 -20 -18 -22 M103 72 q10 -20 18 -22"/></g>`},
 car:{ic:'🚗',n:'ô tô',svg:`<rect data-r x="0" y="0" width="200" height="200" fill="#fff"/><rect data-r x="0" y="160" width="200" height="40" fill="#fff"/><circle data-r cx="170" cy="32" r="18" fill="#fff"/>
  <path data-r d="M20 140 L20 110 Q22 96 40 94 L60 94 L80 64 L136 64 L160 94 L176 96 Q186 98 186 112 L186 140Z" fill="#fff"/>
  <path data-r d="M86 72 L104 72 L104 94 L70 94Z" fill="#fff"/><path data-r d="M112 72 L132 72 L150 94 L112 94Z" fill="#fff"/>
  <circle data-r cx="56" cy="144" r="20" fill="#fff"/><circle data-r cx="150" cy="144" r="20" fill="#fff"/><rect data-r x="172" y="104" width="12" height="10" fill="#fff"/>
  <g pointer-events="none"><circle cx="56" cy="144" r="7"/><circle cx="150" cy="144" r="7"/></g>`},
 house:{ic:'🏠',n:'ngôi nhà',svg:`<rect data-r x="0" y="0" width="200" height="200" fill="#fff"/><circle data-r cx="34" cy="34" r="20" fill="#fff"/><rect data-r x="0" y="168" width="200" height="32" fill="#fff"/>
  <rect data-r x="46" y="92" width="108" height="78" fill="#fff"/><path data-r d="M30 96 L100 36 L170 96Z" fill="#fff"/><rect data-r x="66" y="120" width="28" height="50" fill="#fff"/><rect data-r x="112" y="112" width="28" height="26" fill="#fff"/>
  <path data-r d="M150 110 q12 -16 24 0 q-12 10 -24 0Z" fill="#fff"/><rect data-r x="158" y="112" width="6" height="56" fill="#fff"/>`}};
const PAL=[['đỏ','#e63946'],['cam','#ff8c1a'],['vàng','#ffd000'],['xanh lá','#2bb673'],['xanh dương','#1e6fe0'],['tím','#8c4de0'],['hồng','#ff7eb6'],['nâu','#8a5a2b'],['đen','#2b2b2b'],['trắng','#ffffff']];
const PICORDER=['cat','fish','house','butterfly','car'];
A.to={title:'Vẽ và tô màu tự do',rounds:1,
 start(){this.pic=this.pic&&this.pic!=='blank'&&PICORDER.indexOf(this.pic)<PL?this.pic:'blank';this.col=this.col??2;this.size=this.size||1;this.er=false;this.n=0;this.draw();mood('idle');
  talk('Bé chọn màu rồi dùng ngón tay vẽ thật đẹp nhé! Vẽ xong bấm nút Xong rồi.',null,'Chọn màu, vẽ bằng ngón tay! 🖌️')},
 draw(){const tabs=[['blank','📄','trang giấy trắng']].concat(PICORDER.slice(0,PL).map(k=>[k,PICS[k].ic,PICS[k].n]));
  $('stage').innerHTML=`<div class="fdraw"><div class="pics">${tabs.map(([k,ic,n])=>`<button data-pic="${k}" class="${k===this.pic?'sel':''}" aria-label="${n}">${ic}</button>`).join('')}</div>
   <div class="canvas fcv" id="fbox"><canvas id="fcv"></canvas>${this.pic!=='blank'?`<svg viewBox="0 0 200 200" class="ovl">${PICS[this.pic].svg}</svg>`:''}</div>
   <div class="pal">${PAL.map((c,i)=>`<button data-pal="${i}" class="${i===this.col&&!this.er?'sel':''}" style="background:${c[1]}" aria-label="màu ${c[0]}"></button>`).join('')}</div>
   <div class="ftools"><button data-tool="size" class="ft" aria-label="cọ to">${this.size>1?'🖌️⬤':'🖌️•'}</button><button data-tool="er" class="ft ${this.er?'sel':''}" aria-label="cục tẩy">🧽</button><button data-tool="clr" class="ft" aria-label="xóa hết">🗑️</button><button class="big" id="doneBtn">Xong rồi</button></div></div>`;
  {const fd=document.querySelector('.fdraw');fd.style.height=Math.max(320,innerHeight-fd.getBoundingClientRect().top-Math.max(10,innerHeight*.02))+'px'}
  const cv=$('fcv'),box=$('fbox'),dpr=Math.min(2,devicePixelRatio||1);const W=Math.max(100,box.clientWidth-12),H=Math.max(100,box.clientHeight-12);
  cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';const g=this.g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.lineCap='round';g.lineJoin='round';
  const P={};const pos=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
  const ink=(a,b)=>{g.globalCompositeOperation=this.er?'destination-out':'source-over';g.strokeStyle=PAL[this.col][1];g.lineWidth=(this.er?34:this.size>1?26:12)*Math.max(1,W/420);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0]+.01,b[1]);g.stroke()};
  cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}const p=pos(e);P[e.pointerId]={p,len:0};ink(p,p);note(400+this.col*40,.06,'sine',.05)};
  cv.onpointermove=e=>{const d=P[e.pointerId];if(!d)return;const p=pos(e);ink(d.p,p);d.len+=Math.hypot(p[0]-d.p[0],p[1]-d.p[1]);d.p=p};
  cv.onpointerup=cv.onpointercancel=e=>{const d=P[e.pointerId];delete P[e.pointerId];if(!d)return;if(!this.er){this.n++;if(this.n===1||this.n%6===0){mood('happy','hop');sparkle(box)}}};
  $('doneBtn').onclick=()=>{if(this.n<3){talk('Bé vẽ thêm một chút nữa nhé!');return}mood('happy','hop');jingle('win');burst(40);talk('Bé vẽ đẹp quá!',()=>win())};
 },
 tap(t){
  if(t.dataset.pic){this.pic=t.dataset.pic;this.n=0;this.draw();if(this.pic==='blank')speak('Trang giấy trắng.');else talk(`Mình tô ${PICS[this.pic].n} nhé!`);return}
  if(t.dataset.pal!==undefined){this.col=+t.dataset.pal;this.er=false;document.querySelectorAll('.pal button').forEach((b,i)=>b.classList.toggle('sel',i===this.col));document.querySelector('[data-tool="er"]').classList.remove('sel');bi('Màu '+PAL[this.col][0],COLOR_EN[PAL[this.col][0]]);$('say').textContent='Màu '+PAL[this.col][0];return}
  if(t.dataset.tool==='size'){this.size=this.size>1?1:2;t.textContent=this.size>1?'🖌️⬤':'🖌️•';note(this.size>1?330:660,.1);if(this.size>1)speak('Cọ to.');return}
  if(t.dataset.tool==='er'){this.er=!this.er;t.classList.toggle('sel',this.er);document.querySelectorAll('.pal button').forEach((b,i)=>b.classList.toggle('sel',!this.er&&i===this.col));if(this.er)speak('Cục tẩy.');return}
  if(t.dataset.tool==='clr'){const c=$('fcv');this.g.save();this.g.setTransform(1,0,0,1,0,0);this.g.clearRect(0,0,c.width,c.height);this.g.restore();this.n=0;jingle('pop');talk('Xóa hết rồi mình vẽ lại nhé!');return}
 },
 fill(){}
};

