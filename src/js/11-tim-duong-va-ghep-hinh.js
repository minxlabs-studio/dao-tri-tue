// ===== Chapter-1 games: maze, 9-spur rooster, sample puzzle =====
STOPS.push({id:'mecung',n:'Mê cung',ic:'🧭',c:'#0d9488'},{id:'ga9',n:'Gà chín cựa',ic:'🐓',c:'#dc2626'},{id:'ghep',n:'Ghép hình mẫu',ic:'🧩',c:'#7c3aed'});
Object.assign(LVINFO,{mecung:['Mê cung nhỏ','Mê cung vừa','Mê cung to','Mê cung khó','Mê cung rất khó'],ga9:['Đếm đến 3','Đếm đến 5','Đếm đến 7','Đếm đến 9','Đếm chín cựa'],ghep:['Ghép 4 mảnh','Ghép 4 mảnh','Ghép 6 mảnh','Ghép 9 mảnh','Ghép 9 mảnh']});
let SOFT=0;
A.mecung={title:'Tìm đường',TH:{
  bien:{ck:['N','S'],bg:'o-bg-bien',lane:['#3b2417','#fff','#5bb8ec'],tok:'k-chim-bay',g1:'k-vang',g2:'k-dao',go:'Kéo chim bay theo ',r1:' Có cục vàng này!',r2:' Tới đảo vàng rồi!',idle:'Mình bay theo hàng mây nhé!'},
  long:{ck:['V','2'],tok:'k-ts-di',g1:'k-long',g2:'k-hang',go:'Kéo Thạch Sanh đi theo ',r1:' Có chiếc lông chim này!',r2:' Tới hang Đại Bàng rồi!',idle:'Mình đi theo lông chim rơi nhé!'}},
 get bien(){return HERO.on&&this.TH[HERO.th]||null},get rounds(){return this.bien?this.bien.ck.length:DE3?3:2},off:0,
 // v93: con đường mang hình nét chữ in hoa, đi đúng chiều viết. d = các điểm (0..1), a = rộng/cao, n = cách đọc
 CHU:(()=>{const arc=(cx,cy,rx,ry,a,b)=>Array.from({length:25},(_,i)=>{const t=(a+(b-a)*i/24)*Math.PI/180;return[cx+rx*Math.cos(t),cy+ry*Math.sin(t)]});
  return{I:{a:0,n:'i',d:[[0,0],[0,1]],t:'Đường này thẳng tắp như chữ i! Bé đặt ngón tay lên Min rồi kéo Min đi tới bánh chưng nhé!'},
   L:{a:.85,n:'lờ',d:[[0,0],[0,.25],[0,.5],[0,.75],[0,.97],[.04,1],[.3,1],[.65,1],[1,1]],t:'Đường này đi xuống rồi rẽ ngang như chữ lờ! Bé kéo Min đi theo nhé!'},
   C:{a:.95,n:'cờ',d:arc(.55,.5,.55,.5,-48,-312),t:'Đường này cong cong như chữ cờ! Bé kéo Min đi tới cổng làng nhé!'},
   U:{a:.85,n:'u',d:[[0,0],[0,.3]].concat(arc(.5,.55,.5,.45,180,0),[[1,.3],[1,0]]),t:'Đường này lượn xuống rồi đi lên như chữ u! Bé kéo Min đi tới cổng làng nhé!'},
   N:{a:.9,n:'nờ',d:[[0,1],[0,.7],[0,.4],[0,.1],[.03,.01],[.1,.08],[.35,.36],[.65,.64],[.9,.92],[.97,.99],[1,.9],[1,.6],[1,.3],[1,0]],t:'Hàng mây này có hình chữ nờ! Bé đặt ngón tay lên chim rồi kéo chim bay theo nhé!'},
   S:{a:.8,n:'sờ',d:arc(.5,.25,.5,.25,-25,-270).concat(arc(.5,.75,.5,.25,-90,155).slice(1)),t:'Hàng mây này lượn như chữ sờ! Bé kéo chim bay tới đảo vàng nhé!'},
   O:{a:.9,n:'o',d:arc(.5,.5,.5,.5,-100,-425),t:'Đường này tròn như chữ o! Bé kéo Min đi quanh quả trứng nhé!'},
   V:{a:1,n:'vờ',d:[[0,0],[.17,.33],[.33,.66],[.5,1],[.67,.66],[.83,.33],[1,0]],t:'Lông chim rơi thành hình chữ vờ! Bé kéo Thạch Sanh đi theo nhé!'},
   2:{a:.75,n:'số hai',d:arc(.5,.3,.5,.3,-170,38).concat([[.6,.7],[.3,.87],[0,1],[.33,1],[.66,1],[1,1]]),t:'Đường này lượn như số hai! Bé kéo Thạch Sanh đi tới hang nhé!'}}})(),
 // đường đất vẽ trên tranh rừng nhìn từ trên xuống (toạ độ 0..1, đi từ dưới lên; máy ngang thì xoay thành trái sang phải)
 MAPS:[{m:[[.22,.92],[.26,.72],[.7,.62],[.76,.42],[.34,.32],[.3,.17],[.5,.08]]},
  {m:[[.5,.93],[.5,.72],[.26,.56],[.3,.36],[.6,.24],[.66,.09]],b:[[1,[[.74,.6],[.84,.45]]]]},
  {m:[[.2,.93],[.24,.74],[.52,.64],[.76,.5],[.7,.33],[.42,.25],[.32,.09]],b:[[1,[[.1,.58],[.2,.45]]],[4,[[.9,.24],[.8,.1]]]]}],
 start(){this.r=0;this.round()},
 spline(P,sp){const o=[];for(let i=0;i<P.length-1;i++){const p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||p2;for(let t=0;t<1;t+=.04){const t2=t*t,t3=t2*t;o.push([0,1].map(k=>.5*(2*p1[k]+(p2[k]-p0[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(3*p1[k]-p0[k]-3*p2[k]+p3[k])*t3)))}}o.push(P[P.length-1]);
  const r=[o[0]];let acc=0;for(let i=1;i<o.length;i++){let a=o[i-1];const b=o[i];let d=Math.hypot(b[0]-a[0],b[1]-a[1]);while(d>0&&acc+d>=sp){const f=(sp-acc)/d;a=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];r.push(a);d=Math.hypot(b[0]-a[0],b[1]-a[1]);acc=0}acc+=d}return r},
 round(){this.lock=false;this.drag=false;this.dead=0;this.hn=0;clearInterval(this.wt);clearTimeout(this.it);const bi_=this.bien,LN=bi_&&bi_.lane||['#6b4a22','#e7c98f','#fffaf0'],ck=bi_?bi_.ck[this.r]:DE3?['I','L',Math.random()<.5?'C':'U'][this.r]:0,CH=this.ch=ck?this.CHU[ck]:null,last=!CH||this.r>=this.rounds-1;const lv=this.lv=CH?1:Math.max(1,Math.min(3,PL+this.r)),M=CH?{m:CH.d}:this.MAPS[lv-1],flip=Math.random()<.5;
  $('stage').innerHTML=`<div class="mzp${bi_&&bi_.bg?' bien':''}" id="mzp"${bi_&&bi_.bg?` style="background:url(assets/${bi_.bg}.webp) center/cover"`:BG('rung')}></div>`;const box=$('mzp'),R=box.getBoundingClientRect(),W=this.W=R.width,H=this.H=R.height,LS=W>H*1.15,sp=10;
  const pw=this.pw=Math.max(52,Math.min(82,Math.min(W,H)*.195));
  const ch=H-pw*1.95,hh=CH?Math.min(ch,CH.a?(W-pw*2.2)/CH.a:ch,pw*6):0,ww=hh*(CH?CH.a:0);
  const px=p=>{if(CH)return[(W-ww)/2+p[0]*ww,(H-hh)/2+pw*.3+p[1]*hh];let x=flip?1-p[0]:p[0],y=p[1];if(LS){const t=x;x=1-y;y=t}return[x*W,y*H]};
  const main=this.spline(M.m.map(px),sp),N=this.N=main.map(p=>({x:p[0],y:p[1],nb:[],main:1}));for(let i=1;i<N.length;i++){N[i].nb.push(i-1);N[i-1].nb.push(i)}this.goal=N.length-1;
  const fp=this.fp=[];for(let i=6;i<=this.goal;i+=6)fp.push(i);if(this.goal-fp[fp.length-1]>3)fp.push(this.goal);else fp[fp.length-1]=this.goal;
  const lines=[main],ends=[];
  (M.b||[]).forEach(([ci,pts])=>{const c=px(M.m[ci]);let f=0,bd=1e9;main.forEach((p,i)=>{const d=Math.hypot(p[0]-c[0],p[1]-c[1]);if(d<bd){bd=d;f=i}});const br=this.spline([main[f]].concat(pts.map(px)),sp);lines.push(br);let prev=f;
   br.slice(1).forEach((p,k)=>{const id=N.length,end=k>=br.length-5;N.push({x:p[0],y:p[1],nb:[prev],br:f,end});N[prev].nb.push(id);if((k+1)%6===0&&!end)fp.push(id);prev=id});ends.push(br[br.length-1])});
  this.pk=null;this.got=0;if(lv>2){this.pk=[.3,.55,.8].map(f=>Math.round(this.goal*f));this.pkd=[]}
  const far=(x,y,d)=>N.every(n=>Math.hypot(n.x-x,n.y-y)>d);let dec='';const D=['🌳','🎋','🌿','🪨','🌳','🎋'];
  for(let i=0,k=0;!(bi_&&bi_.bg)&&i<500&&k<W*H/8500;i++){const x=Math.random()*W,y=Math.random()*H;if(far(x,y,pw*.5+24)){dec+=`<span class="mzd" style="left:${x|0}px;top:${y|0}px;font-size:${28+Math.random()*20|0}px;--d:-${(Math.random()*3).toFixed(1)}s">${D[k%D.length]}</span>`;k++}}
  const pl=l=>l.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' '),ln=(c,w,x)=>lines.map(l=>`<polyline points="${pl(l)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x||''}/>`).join('');
  const g=N[this.goal];
  box.innerHTML=`<svg class="mzs" width="${W}" height="${H}">${ln(LN[0],pw+12)}${ln(LN[1],pw)}${ln(LN[2],Math.max(7,pw*.13),' stroke-dasharray="0.1 '+Math.round(pw*.42)+'" opacity=".95"')}<polyline id="mzInk" points="" fill="none" stroke="#ff8a1f" stroke-width="${Math.round(pw*.34)}" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/><circle cx="${N[0].x.toFixed(1)}" cy="${N[0].y.toFixed(1)}" r="${Math.round(pw*.3)}" fill="#34c759" stroke="#fff" stroke-width="4"/></svg>${dec}`+
   fp.map(i=>`<button class="mzf" data-g="${i}" style="left:${N[i].x.toFixed(1)}px;top:${N[i].y.toFixed(1)}px" aria-label="chấm đường"><b></b></button>`).join('')+
   ends.map(p=>`<span class="mzt" style="left:${p[0]|0}px;top:${p[1]|0}px">${ob('cay-do','🪵<i>🍃</i>')}</span>`).join('')+
   (this.pk||[]).map((i,k)=>`<span class="mzk" id="mzk${k}" style="left:${N[i].x|0}px;top:${N[i].y|0}px"><img src="assets/o-banhchung.webp" alt=""></span>`).join('')+
   (last?'':`<span class="mzk mzend" style="left:${g.x|0}px;top:${g.y|0}px"><img src="assets/${bi_?bi_.g1:'o-banhchung'}.webp" alt=""></span>`)+(bi_&&bi_.giua&&(bi_.giuaR===undefined||this.r===bi_.giuaR)?`<span class="mzgiua" style="left:${W/2}px;top:${(H-hh)/2+pw*.3+hh/2}px;height:${hh*.5|0}px"><img src="assets/${bi_.giua}.webp" alt=""></span>`:'')+(bi_&&bi_.g2&&last?`<span class="mzk mzend dao" style="left:${g.x|0}px;top:${g.y|0}px"><img src="assets/${bi_.g2}.webp" alt=""></span>`:'')+`<span class="mzg"${last&&!bi_?'':' hidden'} style="left:${g.x|0}px;top:${g.y|0}px"><i><img class="e3" src="assets/e3-be-trai.webp" alt=""></i>${ob('cong-lang','🛖')}<i><img class="e3" src="assets/e3-be-gai.webp" alt=""></i></span><span class="mztok" id="mzTok" style="--th:${Math.round(pw*1.45)}px"><i><img src="assets/${bi_?bi_.tok:'min3'}.webp" alt="" draggable="false"></i></span>`;
  this.cur=0;this.face=1;this.ink=[N[0].x.toFixed(1)+','+N[0].y.toFixed(1)];this.put();
  box.onpointerdown=e=>{if(this.lock||GATE)return;this.drag=true;this.at(e)};box.onpointermove=e=>{if(this.drag)this.at(e)};box.onpointerup=box.onpointercancel=()=>{this.drag=false};
  mood('idle');const a='Bé đặt ngón tay lên Min rồi tô theo chấm trắng tới cổng làng nhé!',b='Có hai lối đi! Bé tìm lối tới cổng làng nhé!';
  if(CH)return talk(CH.t,()=>this.idle(),(bi_?bi_.go+(ck>'9'?'chữ ':'số '):'Kéo Min đi theo chữ ')+ck);
  talk(lv===1?a:lv===2?b:b+' Bé nhặt ba chiếc bánh chưng trên đường nhé!',()=>this.idle(),'Tô theo chấm tới cổng làng!')},
 put(){const n=this.N[this.cur],t=$('mzTok');if(t){t.style.transform=`translate(${n.x.toFixed(1)}px,${n.y.toFixed(1)}px) translate(-50%,-80%)`;t.classList.toggle('fl',this.face<0)}},
 at(e){if(this.lock||GATE)return;const R=$('mzp').getBoundingClientRect(),x=e.clientX-R.left,y=e.clientY-R.top,N=this.N,c=N[this.cur];
  const seen={[this.cur]:0},q=[this.cur];let best=-1,bd=Math.hypot(c.x-x,c.y-y)-4;
  while(q.length){const i=q.shift(),d=seen[i],n=N[i],dd=Math.hypot(n.x-x,n.y-y);if(dd<bd){bd=dd;best=i}if(d<8)for(const j of n.nb)if(!(j in seen)){seen[j]=d+1;q.push(j)}}
  if(best<0||bd>this.pw*1.35)return;this.go(best)},
 route(a,b){const prev={[a]:-1},q=[a];while(q.length){const c=q.shift();if(c===b)break;for(const d of this.N[c].nb)if(!(d in prev)){prev[d]=c;q.push(d)}}const p=[];for(let c=b;c!==-1&&c!==undefined;c=prev[c])p.unshift(c);return p.slice(1)},
 go(j,max){clearInterval(this.wt);let p=this.route(this.cur,j);if(max)p=p.slice(0,max);if(p.length<=8){for(const s of p)if(!this.step(s))break;return}
  this.wt=setInterval(()=>{if(cur!=='mecung'||this.lock||!p.length||!this.step(p.shift())||!p.length)clearInterval(this.wt)},34)},
 step(j){const N=this.N,n=N[j],o=N[this.cur];if(!$('mzTok'))return false;if(Math.abs(n.x-o.x)>2)this.face=n.x<o.x?-1:1;this.cur=j;this.put();this.idle();
  this.ink.push(n.x.toFixed(1)+','+n.y.toFixed(1));const ik=$('mzInk');ik&&ik.setAttribute('points',this.ink.join(' '));
  if(n.main&&j!==this.goal&&j>this.goal*.75&&Math.hypot(n.x-N[this.goal].x,n.y-N[this.goal].y)<this.pw*1.7&&(!this.pk||this.got>=this.pk.length)){clearInterval(this.wt);return this.step(this.goal)}
  const f=document.querySelector(`.mzf[data-g="${j}"]`);if(f&&!f.classList.contains('on')){f.classList.add('on');f.classList.remove('blink','glow');note(520+this.fp.indexOf(j)%8*45,.08);sparkle(f)}
  if(this.pk){const k=this.pk.indexOf(j);if(k>=0&&!this.pkd[k]){this.pkd[k]=1;this.got++;const el=$('mzk'+k);el&&el.classList.add('got');sparkle($('mzTok'));mood('happy','hop');SOFT=1;speak(cap(NUMS[this.got])+'!');SOFT=0}}
  if(j===this.goal){this.lock=true;this.drag=false;clearTimeout(this.it);clearInterval(this.wt);sparkle($('mzTok'));$('mzTok').classList.add('win');mood('happy','hop');jingle('ok');burst(30);const ik2=$('mzInk');ik2&&this.ch&&ik2.classList.add('chu');talk(this.ch?`Bé tô được ${/^số/.test(this.ch.n)?'':'chữ '}${this.ch.n} rồi!${this.bien?(this.r?this.bien.r2:this.bien.r1):this.r>1?' Tới làng rồi!':' Có bánh chưng này!'}`:'Tới làng rồi! Bé giỏi quá!',()=>{if(cur!=='mecung')return;if(++this.r>=this.rounds)win();else this.round()});return false}
  if(n.end&&!this.dead){this.dead=1;this.drag=false;mood('sad','no-no');const fk=n.br;document.querySelectorAll('.mzf').forEach(b=>{const g=+b.dataset.g;if(N[g].main&&g>fk&&g<=fk+19&&!b.classList.contains('on'))b.classList.add('glow')});setTimeout(()=>document.querySelectorAll('.mzf.glow').forEach(b=>b.classList.remove('glow')),7000);
   const t=document.querySelector('.mzt');t&&(t.classList.remove('shk'),void t.offsetWidth,t.classList.add('shk'));talk('Cây đổ chắn rồi, mình đi lối kia nhé!');return false}
  if(n.main&&this.dead){this.ink=this.route(0,j).map(i=>N[i].x.toFixed(1)+','+N[i].y.toFixed(1));this.ink.unshift(N[0].x.toFixed(1)+','+N[0].y.toFixed(1))}if(n.main)this.dead=0;return true},
 idle(){clearTimeout(this.it);this.it=setTimeout(()=>{if(cur!=='mecung'||!$('mzp')||!$('act').classList.contains('on'))return;if(this.lock||ovOn()||this.drag)return this.idle();
   this.help();if(!GATE&&this.hn++<3){SOFT=1;speak(this.bien?this.bien.idle:'Mình đi theo con đường đất nhé!');SOFT=0}this.idle()},this.hn?12000:5000)},
 tap(b){if(this.lock)return;this.go(+b.dataset.g,16)},
 help(){const t=this.target();if(t){t.classList.remove('blink');void t.offsetWidth;t.classList.add('blink')}},
 target(){if(this.lock||!this.N)return null;const N=this.N,c=N[this.cur],from=c.main?this.cur:c.br;const nx=this.fp.filter(g=>N[g].main&&g>from).sort((a,b)=>a-b)[0];return nx===undefined?null:document.querySelector(`.mzf[data-g="${nx}"]`)}};
addEventListener('resize',()=>{clearTimeout(A.mecung.rt);A.mecung.rt=setTimeout(()=>{const b=$('mzp');if(cur!=='mecung'||!b||A.mecung.lock||!$('act').classList.contains('on'))return;const R=b.getBoundingClientRect();if(Math.abs(R.width-A.mecung.W)>60||Math.abs(R.height-A.mecung.H)>60)A.mecung.round()},400)});
A.ga9={title:'Gà chín cựa',rounds:3,off:0,
 start(){this.r=0;this.round()},
 round(){this.lock=false;this.k=0;this.mode=(this.r+this.off)%3;const N=this.N=[0,3,4,5,5,5][PL];
  if(this.mode===0){const ord=shuffle(Array.from({length:N},(_,i)=>i+1));
   $('stage').innerHTML=`<div class="g9"><div class="g9c">🐓</div><div class="g9s">${Array.from({length:N},(_,i)=>`<i class="g9slot" id="gs${i+1}">${i+1}</i>`).join('')}</div><div class="g9t">${ord.map(k=>`<button class="g9b" data-g="${k}" aria-label="cựa số ${k}"><img class="oi" src="assets/o-cua.webp" alt=""><b>${k}</b></button>`).join('')}</div></div>`;
   mood('idle');talk(`Gà thần mất cựa rồi! Bé gắn đủ ${NUMS[N]} cựa, theo thứ tự từ một nhé!`,null,`Gắn ${N} cựa!`)}
  else if(this.mode===1){const T=this.T=[0,3,4,5,5,5][PL];const others=shuffle([1,2,3,4,5].filter(x=>x!==T)).slice(0,2);const ch=this.ch=shuffle([T,...others]);
   $('stage').innerHTML=`<div class="g9"><div class="g9q">${ch.map((c,i)=>`<button class="g9d" data-g="${i}" aria-label="gà ${c} cựa"><span class="g9e">🐓</span><span class="g9sp">${Array.from({length:c},()=>'<i></i>').join('')}</span></button>`).join('')}</div></div>`;
   mood('idle');talk(`Bé chọn con gà có ${NUMS[T]} cựa nhé!`,null,`Gà ${T} cựa!`)}
  else{const S=Math.min(innerWidth-36,340);const pts=Array.from({length:N},(_,i)=>{const a=-Math.PI/2+i*2*Math.PI/N;return[S/2+Math.cos(a)*S*.38,S/2+Math.sin(a)*S*.38]});this.pts=pts;
   $('stage').innerHTML=`<div class="g9"><div class="g9n" style="width:${S}px;height:${S}px"><span class="g9bg">🐓</span><svg width="${S}" height="${S}" id="g9l"></svg>${pts.map((p,i)=>`<button class="g9p" data-g="${i+1}" style="left:${p[0]}px;top:${p[1]}px" aria-label="số ${i+1}">${i+1}</button>`).join('')}</div></div>`;
   mood('idle');talk(`Bé nối các số từ một đến ${NUMS[N]} nhé!`,null,`Nối 1 đến ${N}!`)}},
 tap(b){if(this.lock)return;const v=+b.dataset.g;
  if(this.mode===1){const c=this.ch[v];if(c===this.T)return this.ok(b,`Đúng rồi! Gà này có ${NUMS[c]} cựa!`);
   b.classList.remove('no');void b.offsetWidth;b.classList.add('no');jingle('no');mood('sad','no-no');b.querySelectorAll('.g9sp i').forEach((d,i)=>{d.classList.remove('on');setTimeout(()=>d.classList.add('on'),1800+i*620)});talk(`Gà này có ${NUMS[c]} cựa. Mình đếm cùng nhé: ${Array.from({length:c},(_,i)=>NUMS[i+1]).join(', ')}. Bé tìm gà có ${NUMS[this.T]} cựa nhé!`,null,`Gà này ${c} cựa`);return}
  if(v===this.k+1){this.k++;b.classList.add('done');sparkle(b);speak(NUMS[v]);
   if(this.mode===0){const s=$('gs'+v);s&&s.classList.add('on')}
   else{const l=$('g9l');if(l&&this.k>1){const a=this.pts[this.k-2],c=this.pts[this.k-1];l.innerHTML+=`<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/>`}}
   if(this.k>=this.N){if(this.mode===2){const l=$('g9l');const a=this.pts[this.N-1],c=this.pts[0];l.innerHTML+=`<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/>`;document.querySelector('.g9bg').style.opacity=1}this.ok(b,`Đủ ${NUMS[this.N]} cựa rồi! Gà thần mạnh lên!`)}}
  else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');jingle('no');mood('sad','no-no');talk(`Đây là số ${NUMS[v]}. Bé tìm số ${NUMS[this.k+1]} nhé!`,null,`Tìm số ${this.k+1}`)}},
 ok(b,t){this.lock=true;mood('happy','hop');jingle('ok');burst(24);talk(t,()=>{if(++this.r>=this.rounds)win();else this.round()})},
 target(){if(this.lock)return null;if(this.mode===1)return document.querySelector(`.g9d[data-g="${this.ch.indexOf(this.T)}"]`);return document.querySelector(`[data-g="${this.k+1}"]`)}};
A.ghep={title:'Ghép hình mẫu',rounds:3,off:0,SUB:[['🐘','voi'],['🐓','gà'],['🐎','ngựa']],
 start(){this.r=0;const go=()=>cur==='ghep'&&this.round();if(this.IM)return go();this.IM={};Promise.race([Promise.all([['🐘','o-voi'],['🐓','e3-ga-trong'],['🐎','e3-ngua']].map(([e,f])=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=`assets/${f}.webp`;this.IM[e]=i}))),new Promise(r=>setTimeout(r,2500))]).then(go)},
 art(e){const c=document.createElement('canvas');c.width=c.height=300;const x=c.getContext('2d');x.fillStyle='#fff6dc';x.fillRect(0,0,300,300);x.font='230px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';const im=this.IM&&this.IM[e];if(im&&im.naturalWidth){const k=Math.min(270/im.naturalWidth,270/im.naturalHeight),w=im.naturalWidth*k,h=im.naturalHeight*k;x.drawImage(im,150-w/2,150-h/2,w,h)}else x.fillText(e,150,165);return c},
 round(){this.lock=false;const sub=this.sub=this.SUB[(this.r+this.off)%3];const [cols,rows]=[0,[2,2],[2,2],[2,3],[3,3],[3,3]][PL];this.cols=cols;this.rows=rows;
  const cv=this.art(sub[0]),full=cv.toDataURL(),pw=300/cols,ph=300/rows,ps=[];
  for(let i=0;i<cols*rows;i++){const c=document.createElement('canvas');c.width=pw;c.height=ph;c.getContext('2d').drawImage(cv,(i%cols)*pw,Math.floor(i/cols)*ph,pw,ph,0,0,pw,ph);ps.push(c.toDataURL())}
  this.ps=ps;this.left=cols*rows;const B=Math.floor(innerWidth>innerHeight&&innerHeight<=520?Math.min(innerHeight-100,280):Math.min(innerWidth-40,innerHeight*.33,280)),sw=B/cols,sh=B/rows;this.sw=sw;this.sh=sh;
  $('stage').innerHTML=`<div class="gh"><div class="ghs big" id="ghs" style="background-image:url(${full})"><b>Hình mẫu</b></div><div class="ghb" style="width:${B}px;height:${B}px;grid-template-columns:repeat(${cols},1fr)">${ps.map((p,i)=>`<div class="ghl" data-s="${i}"><img src="${p}" alt=""></div>`).join('')}</div><div class="ght" id="ght">${shuffle(ps.map((p,i)=>i)).map(i=>`<div class="ghp" data-p="${i}" style="width:${sw*.72}px;height:${sh*.72}px;background-image:url(${ps[i]})"></div>`).join('')}</div></div>`;
  this.bind();mood('idle');talk(`Bé nhìn hình mẫu con ${sub[1]} nhé! Rồi kéo các mảnh vào đúng chỗ!`,null,`Ghép con ${sub[1]}!`);
  setTimeout(()=>{const s=$('ghs');s&&s.classList.remove('big')},4200)},
 bind(){document.querySelectorAll('.ghp').forEach(p=>{p.onpointerdown=e=>{if(this.lock)return;e.preventDefault();const r=p.getBoundingClientRect(),g=p.cloneNode();g.className='ghp drag';g.style.cssText+=`;position:fixed;left:${r.left}px;top:${r.top}px;margin:0;z-index:90;pointer-events:none`;document.body.appendChild(g);p.style.opacity=.25;const ox=e.clientX-r.left,oy=e.clientY-r.top;
   const mv=ev=>{g.style.left=ev.clientX-ox+'px';g.style.top=ev.clientY-oy+'px'};
   const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);g.remove();p.style.opacity=1;const el=document.elementFromPoint(ev.clientX,ev.clientY),s=el&&el.closest&&el.closest('.ghl');if(s)this.drop(p,s)};
   addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)}})},
 drop(p,s){if(+s.dataset.s===+p.dataset.p){s.classList.add('ok');p.remove();sparkle(s);note(700,.1);if(--this.left<=0){this.lock=true;mood('happy','hop');jingle('ok');burst(40);talk(`Giỏi quá! Min ghép được con ${this.sub[1]} rồi! Tiếng Anh là:`,()=>speakEn(({'voi':'elephant','gà':'rooster','ngựa':'horse'})[this.sub[1]],()=>{if(++this.r>=this.rounds)win();else this.round()}))}}
  else{s.classList.remove('no');void s.offsetWidth;s.classList.add('no');jingle('no');mood('sad','no-no');talk('Mảnh này không nằm ở đây. Bé nhìn hình mẫu rồi thử chỗ khác nhé!',null,'Nhìn hình mẫu nhé!');const m=$('ghs');if(m){m.classList.add('big');setTimeout(()=>m.classList.remove('big'),2200)}}},
 target(){return this.lock?null:document.querySelector('.ghp')}};

