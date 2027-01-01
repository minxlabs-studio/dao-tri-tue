// 17. Tracing: lines, numbers, letters
STOPS.push({id:'viet',n:'Tập viết',ic:'✏️',c:'#e11d48'});
LVINFO.viet=['Nét thẳng, nét tròn','Số 1 đến 3','Số 4 đến 9','Chữ a o e i u','Chữ và từ'];
const TRACE=[null,
 [['|','nét thẳng','line'],['—','nét ngang','line'],['O','vòng tròn','circle'],['C','nét cong','curve'],['V','nét xiên','zigzag']],
 [1,2,3].map(n=>[String(n),'số '+NUMS[n],NUM_EN[n]]),
 [4,5,6,7,8,9].map(n=>[String(n),'số '+NUMS[n],NUM_EN[n]]),
 [['a','chữ a','A, apple','🍎'],['o','chữ o','O, orange','🍊'],['e','chữ e','E, egg','🥚'],['i','chữ i','I, ice cream','🍦'],['u','chữ u','U, umbrella','☂️'],['c','chữ cờ','C, cat','🐱']],
 [['b','chữ bờ','B, ball','⚽'],['m','chữ mờ','M, moon','🌙'],['h','chữ hờ','H, hat','👒'],['t','chữ tờ','T, tiger','🐯'],['d','chữ dờ','D, dog','🐶'],['n','chữ nờ','N, nest','🪺']]];
A.viet={title:'Bé tập viết',rounds:3,
 start(){this.r=0;this.used=[];this.round()},
 round(){this.lock=false;const pool=TRACE[PL].filter(x=>!this.used.includes(x));const it=this.it=PL===1&&this.r<3?TRACE[1][[0,2,3][this.r]]||pick(pool):pick(pool);this.used.push(it);
  $('stage').innerHTML=`<div class="trace"><div class="tbox" id="tbox"><canvas id="tcv"></canvas>${it[3]?`<span class="tpic">${it[3]}</span>`:''}<i id="tgo"></i></div><div class="tbar"><button class="gopt tclr" id="tclr" aria-label="Xóa">↺</button><div class="tprog"><i id="tpg"></i></div></div></div>`;
  $('tclr').onclick=e=>{e.stopPropagation();this.draw()};
  const go=()=>{this.setup();mood('idle');talk(`Bé dùng ngón tay tô theo ${it[1]} nhé!`,null,`Tô theo ${it[1]} nhé!`)};
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>requestAnimationFrame(go))},
 setup(){const box=$('tbox'),cv=$('tcv'),dpr=Math.min(2,devicePixelRatio||1);const W=box.clientWidth,H=box.clientHeight;this.W=W;this.H=H;cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';
  const g=this.g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
  const fs=Math.min(W,H)*(/[a-z]/.test(this.it[0])?1.05:.8);this.font=`800 ${fs}px "Baloo 2",Nunito,sans-serif`;
  // checkpoints from the glyph's pixels
  const o=document.createElement('canvas');o.width=W;o.height=H;const q=o.getContext('2d');this.glyph(q,'#000');
  const d=q.getImageData(0,0,W,H).data,st=Math.max(10,Math.round(Math.min(W,H)/26)),ins=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&d[(y*W+x)*4+3]>100;
  this.pts=[];for(let y=st/2|0;y<H;y+=st)for(let x=st/2|0;x<W;x+=st)if(ins(x,y))this.pts.push({x,y,hit:false});
  this.rad=st*2.6;this.draw();
  let down=false,last=null;const pos=e=>{const r=cv.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}};
  cv.onpointerdown=e=>{if(this.lock)return;down=true;cv.setPointerCapture(e.pointerId);last=pos(e);this.ink(last,last)};
  cv.onpointermove=e=>{if(!down||this.lock)return;const p=pos(e);this.ink(last,p);last=p};
  cv.onpointerup=cv.onpointercancel=()=>{down=false;this.check(true)}},
 glyph(q,col,dash){q.save();q.font=this.font;q.textAlign='center';q.textBaseline='alphabetic';const m=q.measureText(this.it[0]),x=this.W/2,y=this.H/2+((m.actualBoundingBoxAscent||0)-(m.actualBoundingBoxDescent||0))/2;
  if(this.it[0]==='|'){q.fillStyle=col;q.fillRect(this.W/2-this.W*.05,this.H*.12,this.W*.1,this.H*.76)}
  else if(this.it[0]==='—'){q.fillStyle=col;q.fillRect(this.W*.12,this.H/2-this.H*.05,this.W*.76,this.H*.1)}
  else if(dash){q.setLineDash([10,12]);q.lineWidth=5;q.strokeStyle=col;q.strokeText(this.it[0],x,y)}else{q.fillStyle=col;q.fillText(this.it[0],x,y)}q.restore()},
 draw(){const g=this.g;g.clearRect(0,0,this.W,this.H);this.glyph(g,'#ffe3ea');this.glyph(g,'#e11d48',true);
  g.fillStyle='#e11d4855';this.pts.forEach(p=>{p.hit=false;g.beginPath();g.arc(p.x,p.y,2.5,0,7);g.fill()});this.hue=0;this.mark()},
 ink(a,b){const g=this.g;g.save();g.lineCap='round';g.lineJoin='round';g.lineWidth=Math.max(18,this.rad*1.2);this.hue=(this.hue+3)%360;g.strokeStyle=`hsl(${this.hue},90%,55%)`;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();g.restore();
  let n=0;for(const p of this.pts)if(!p.hit&&Math.hypot(p.x-b.x,p.y-b.y)<this.rad){p.hit=true;n++}if(n){this.mark();if(Math.random()<.3)note(500+this.done()*400,.05,'sine',.08)}this.check(false)},
 done(){return this.pts.filter(p=>p.hit).length/Math.max(1,this.pts.length)},
 mark(){const f=this.done();$('tpg').style.width=Math.round(f*100)+'%';const nx=this.pts.find(p=>!p.hit),t=$('tgo');if(nx&&t){t.style.left=nx.x+'px';t.style.top=nx.y+'px'}},
 check(end){if(this.lock)return;const f=this.done();
  if(f>=.62||(end&&f>=.5)){this.lock=true;const it=this.it;burst(30);jingle('ok');mood('happy','hop');sparkle($('tbox'));
    bi(`${praise()} Bé viết ${it[1]} đẹp quá! Tiếng Anh là:`,it[2],()=>{if(++this.r>=this.rounds)win();else this.round()})}
  else if(end&&f>.25&&!this.half){this.half=1;speak('Bé tô tiếp phần còn lại nhé!')}},
 target(){return !this.lock&&$('tgo')}};
ISLANDS[0].stops.push('viet');

