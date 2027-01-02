// ===== Sticker game: drag stickers to their place =====
let DAN_FORCE=null;
const DANS=[
 {n:'nông trại',img:0,it:[['🐮','con bò','cow',22,74],['🐷','con heo','pig',47,84],['🐔','con gà','chicken',70,82],['🦆','con vịt','duck',55,60],['🐑','con cừu','sheep',86,72],['🐴','con ngựa','horse',33,58]]},
 {n:'dưới biển',img:1,it:[['🐟','con cá','fish',26,30],['🐙','bạch tuộc','octopus',72,62],['🦀','con cua','crab',42,80],['🐳','cá voi','whale',66,24],['🐢','con rùa','turtle',20,62],['🐬','cá heo','dolphin',46,46]]},
 {n:'phòng ngủ',img:2,it:[['🧸','gấu bông','teddy bear',24,56],['⚽','quả bóng','ball',55,82],['🚗','ô tô','car',82,86],['📚','quyển sách','book',41,24],['⏰','đồng hồ','clock',62,16],['🐱','con mèo','cat',72,62]]},
 {n:'bầu trời đêm',img:3,it:[['🌙','mặt trăng','moon',80,18],['⭐','ngôi sao','star',20,20],['✈️','máy bay','plane',50,30],['🎈','bóng bay','balloon',30,48],['🐦','con chim','bird',66,46],['☁️','đám mây','cloud',88,42]]},
 {n:'đường phố',img:4,it:[['🚗','ô tô','car',52,86],['🚌','xe buýt','bus',74,70],['✈️','máy bay','plane',46,24],['🚂','tàu hỏa','train',82,34],['🚢','tàu thủy','ship',14,72],['🚒','xe cứu hỏa','fire truck',34,70]]}];
window.__HM={VS,vgPlan,MISSIONS,DANS,VG,vgNorm,INTRO,ISL:ISLANDS};
A.dan={title:'Dán hình vào đúng chỗ',rounds:2,
 start(){this.r=0;this.rounds=PL<=2?2:3;this.sc=DAN_FORCE!=null?DAN_FORCE:rnd(0,DANS.length-1);this.round()},
 round(){const D=this.D=DANS[(this.sc+this.r)%DANS.length];const k=[0,3,4,5,6,6][PL];this.items=shuffle(D.it).slice(0,k);this.left=k;this.sel=null;this.lock=false;
  $('stage').innerHTML=`<div class="dan"><div class="dscene" id="dsc" style="${ILLON()?`background-image:url('${hU(HIMG.stk[D.img])}')`:''}">${this.items.map((t,i)=>`<button class="dslot ${PL>=5?'faint':''}" data-ds="${i}" style="left:${Math.min(88,Math.max(12,50+(t[3]-50)*1.14)).toFixed(1)}%;top:${Math.min(86,Math.max(14,50+(t[4]-50)*1.14)).toFixed(1)}%" aria-label="chỗ của ${t[1]}"><span>${t[0]}</span></button>`).join('')}</div>
   <div class="dtray">${shuffle(this.items.map((t,i)=>i)).map(i=>`<button class="dst" data-dt="${i}" aria-label="${this.items[i][1]}">${this.items[i][0]}</button>`).join('')}</div></div>`;
  this.fit();this.bindDrag();mood('idle');talk('Bé kéo hình dán vào đúng chỗ của nó nhé!',null,'Kéo hình vào đúng chỗ! 🧩')},
 fit(){const sc=$('dsc');if(!sc)return;const W=sc.parentElement.clientWidth,top=sc.getBoundingClientRect().top,H=Math.max(160,innerHeight-top-Math.max(110,innerHeight*.16));const w=Math.min(W,H*4/3);sc.style.width=w+'px';sc.style.height=w*.75+'px'},
 bindDrag(){document.querySelectorAll('.dst').forEach(b=>{b.onpointerdown=e=>{if(this.lock)return;e.preventDefault();const r=b.getBoundingClientRect();const g=document.createElement('div');g.className='dghost';g.textContent=b.textContent;document.body.appendChild(g);
   const mv=ev=>{g.style.left=ev.clientX+'px';g.style.top=ev.clientY+'px'};mv(e);b.classList.add('lift');let moved=0;const x0=e.clientX,y0=e.clientY;
   const pm=ev=>{if(ev.pointerId!==e.pointerId)return;mv(ev);moved=Math.max(moved,Math.hypot(ev.clientX-x0,ev.clientY-y0))};
   const pu=ev=>{if(ev.pointerId!==e.pointerId)return;removeEventListener('pointermove',pm);removeEventListener('pointerup',pu);removeEventListener('pointercancel',pu);g.remove();b.classList.remove('lift');
    if(moved<14)return;
    const el=document.elementsFromPoint(ev.clientX,ev.clientY).find(x=>x.classList&&x.classList.contains('dslot'));
    if(el)this.drop(+b.dataset.dt,el);else{this.near(+b.dataset.dt,ev.clientX,ev.clientY)}};
   addEventListener('pointermove',pm);addEventListener('pointerup',pu);addEventListener('pointercancel',pu)}})},
 near(i,x,y){const s=document.querySelector(`[data-ds="${i}"]`);if(!s)return;const r=s.getBoundingClientRect();if(Math.hypot(x-(r.left+r.width/2),y-(r.top+r.height/2))<r.width*1.1)this.drop(i,s);else{jingle('no');mood('sad','no-no');speak('Chưa đúng chỗ. Bé thử lại nhé!')}},
 pick(b){if(b.classList.contains('used'))return;document.querySelectorAll('.dst').forEach(x=>x.classList.toggle('sel',x===b));this.sel=+b.dataset.dt;note(660,.08);const t=this.items[this.sel];bi(cap(t[1]),t[2])},
 tap(t){if(t.dataset.ds!==undefined&&this.sel!=null)return this.drop(this.sel,t);if(t.dataset.ds!==undefined){const ii=+t.dataset.ds;speak('Bé kéo hình dán vào đúng chỗ của nó nhé!');return}},
 drop(i,slot){if(this.lock)return;const j=+slot.dataset.ds;if(slot.classList.contains('got'))return;
  if(i!==j){slot.classList.remove('no');void slot.offsetWidth;slot.classList.add('no');jingle('no');mood('sad','no-no');speak('Chưa đúng chỗ. Bé thử lại nhé!');return}
  slot.classList.add('got');sparkle(slot);const b=document.querySelector(`[data-dt="${i}"]`);if(b){b.classList.add('used');b.classList.remove('sel')}this.sel=null;this.left--;jingle('ok');mood('happy','hop');
  const t=this.items[i];const done=this.left<=0;if(done){this.lock=true;burst(30)}
  bi(`Đúng chỗ rồi! ${cap(t[1])}!${done?' '+praise():''}`,t[2],()=>{if(done){if(++this.r>=this.rounds)win();else this.round()}})},
 target(){if(this.lock)return null;if(this.sel!=null)return document.querySelector(`[data-ds="${this.sel}"]`);return document.querySelector('.dst:not(.used)')}};
addEventListener('resize',()=>{if(cur==='dan'&&A.dan.fit)A.dan.fit()});

function memFit(){const m=$('mem');if(!m)return;const n=m.children.length,st=m.getBoundingClientRect();const W=m.parentElement.getBoundingClientRect().width,H=Math.max(160,innerHeight-st.top-Math.max(14,innerHeight*.03));
 let best=null;for(let cols=2;cols<=8;cols++){const rows=Math.ceil(n/cols);if(cols*rows-n>=cols)continue;const gap=Math.max(6,Math.min(14,W*.015));
  const cw=Math.min((W-gap*(cols-1))/cols,((H-gap*(rows-1))/rows)/1.2);if(!best||cw>best.cw)best={cols,rows,cw,gap}}
 const cw=Math.floor(Math.min(best.cw,190));m.style.gridTemplateColumns=`repeat(${best.cols},${cw}px)`;m.style.gap=best.gap+'px';m.style.setProperty('--cw',cw+'px')}
addEventListener('resize',()=>{if(cur==='the')memFit()});

// 9. Balloon pop
const BCOL=[['đỏ','#e63946'],['vàng','#ffc400'],['xanh dương','#1e6fe0'],['xanh lá','#2bb673'],['tím','#8c4de0'],['cam','#ff8c1a']];
const balloon=(c,t)=>{const i=BCOL.findIndex(x=>x[1]===c);if(ILLON()&&i>=0)return `<span class="bli">${illImg(ILL.bal[i],'ill')}${t?`<b>${t}</b>`:''}</span>`;return balloonV(c,t)};
const balloonV=(c,t)=>`<svg viewBox="0 0 60 100"><path d="M30 70 q-4 14 2 28" stroke="#666" stroke-width="2" fill="none"/><ellipse cx="30" cy="36" rx="26" ry="32" fill="${c}"/><path d="M26 67 h8 l-4 6z" fill="${c}"/><ellipse cx="20" cy="24" rx="6" ry="10" fill="#fff" opacity=".45"/>${t?`<text x="30" y="47" font-size="30" font-weight="800" text-anchor="middle" fill="#fff" stroke="#0004" stroke-width="1">${t}</text>`:''}</svg>`;
A.bong={title:'Bắn bóng bay',rounds:3,
 start(){this.r=0;this.round()},
 round(){const L=PL;this.lock=false;this.popped=0;let bs=[];
  if(L<=2||L===5){const cols=shuffle(BCOL).slice(0,L===1?2:L===2?3:4);this.t=cols[0];const n=L===1?4:L===2?5:6;const k=rnd(1,L===1?2:3);
    bs=shuffle(Array.from({length:n},(_,i)=>i<k?cols[0]:pick(cols.slice(1)))).map(c=>({ok:c===this.t,c:c[1],name:'bóng màu '+c[0],en:COLOR_EN[c[0]]}));this.k=k;
    this.txt=`Bé bắn hết bóng bay màu ${this.t[0]} nhé!`;this.show=`Bắn bóng màu ${this.t[0]}!`;this.enTxt=L===5?`Pop the ${COLOR_EN[this.t[0]]} balloons!`:null}
  else{const max=L===3?5:10;const nums=shuffle(Array.from({length:max},(_,i)=>i+1)).slice(0,L===3?4:6);this.t=nums[0];this.k=1;
    bs=shuffle(nums).map(v=>({ok:v===this.t,c:pick(BCOL)[1],t:v,name:'số '+NUMS[v],en:NUM_EN[v]}));this.txt=`Bé bắn quả bóng có số ${NUMS[this.t]} nhé!`;this.show=`Bắn số ${this.t}!`;this.enTxt=null}
  this.bs=bs;
  $('stage').innerHTML=`<div class="sky">${bs.map((b,i)=>`<button class="bl" data-bl="${i}" style="--d:${(i%3)*.4}s;--x:${rnd(-6,6)}px" aria-label="${b.name}">${balloon(b.c,b.t)}</button>`).join('')}</div>`;
  mood('idle');if(this.enTxt){$('say').textContent=this.enTxt;lastSay='';enChip(COLOR_EN[this.t[0]]);speak('Min nói tiếng Anh nè, bé nghe nhé.',()=>speakEn(this.enTxt));this.replay=()=>speakEn(this.enTxt)}else{this.replay=null;talk(this.txt,null,this.show)}},
 tap(btn){if(this.lock||btn.classList.contains('pop'))return;const b=this.bs[+btn.dataset.bl];
  if(b.ok){btn.classList.add('pop');sparkle(btn);note(880+this.popped*60,.12,'square',.12);this.popped++;
    if(this.popped<this.k){speak(NUMS[this.popped]);return}
    this.lock=true;mood('happy','hop');jingle('ok');burst(20);bi(`Bùm! ${praise()} ${cap(b.name)}, tiếng Anh là:`,b.en,()=>{if(++this.r>=this.rounds)win();else this.round()})}
  else{btn.classList.remove('no');void btn.offsetWidth;btn.classList.add('no');mood('sad','no-no');jingle('no');bi(`Đây là ${b.name}.`,b.en,()=>this.enTxt?speakEn(this.enTxt):speak(this.txt));$('say').textContent='Chưa đúng, thử lại nhé!'}},
 target(){if(this.lock)return null;const i=this.bs.findIndex((b,k)=>b.ok&&!document.querySelector(`[data-bl="${k}"]`).classList.contains('pop'));return document.querySelector(`[data-bl="${i}"]`)}};

// 10. Animal homes
const HOMES=[['🌊','dưới biển','sea','#3fa9f5'],['🌳','trong rừng','forest','#2f9e57'],['🏡','ở nông trại','farm','#e8a33a'],['☁️','trên trời','sky','#8cc4ff']];
const HABIT=[['🐟','con cá','fish',0],['🐬','cá heo','dolphin',0],['🐙','bạch tuộc','octopus',0],['🦀','con cua','crab',0],['🐳','cá voi','whale',0],['🦈','cá mập','shark',0],
 ['🐵','con khỉ','monkey',1],['🦁','sư tử','lion',1],['🐯','con hổ','tiger',1],['🐘','con voi','elephant',1],['🦊','con cáo','fox',1],['🐻','con gấu','bear',1],
 ['🐮','con bò','cow',2],['🐷','con heo','pig',2],['🐔','con gà','chicken',2],['🐑','con cừu','sheep',2],['🐴','con ngựa','horse',2],['🦆','con vịt','duck',2],
 ['🐦','con chim','bird',3],['🦋','con bướm','butterfly',3],['🐝','con ong','bee',3],['🦉','cú mèo','owl',3],['🦅','đại bàng','eagle',3],['🐞','bọ rùa','ladybug',3]];
A.nha={title:'Nhà của các con vật',rounds:4,
 start(){this.r=0;this.rounds=[0,4,4,5,5,6][PL];this.h=PL===1?shuffle([0,1,2,3]).slice(0,2):PL===2?shuffle([0,1,2,3]).slice(0,3):[0,1,2,3];this.used=[];const SH=this.SH=HERO.on&&MISSIONS[HERO.m]&&MISSIONS[HERO.m].homes||null;this.H=SH?SH.h.map(x=>[x[0],x[1],0,x[2]]):HOMES;if(SH){this.rounds=SH.a.length;this.h=SH.h.map((_,k)=>k);this.q=shuffle(SH.a.slice())}this.round()},
 round(){this.lock=false;const HOMES=this.H;if(this.SH)this.a=this.q[this.r];else{const pool=HABIT.filter(a=>this.h.includes(a[3])&&!this.used.includes(a)&&(PL>=4||HABIT.indexOf(a)%6<4));this.a=pick(pool.length?pool:HABIT.filter(a=>this.h.includes(a[3])));this.used.push(this.a)}
  $('stage').innerHTML=`<div class="homes"><div class="lost" id="lost">${this.a[0]}</div><div class="hrow n${this.h.length}">${this.h.map(k=>`<button class="hm" data-hm="${k}" style="--c:${HOMES[k][3]}" aria-label="${HOMES[k][1]}"><span>${ILLON()&&!this.SH?illImg(ILL.homes[k],'hbadge'):HOMES[k][0]}</span><b>${cap(HOMES[k][1])}</b></button>`).join('')}</div></div>`;
  mood('idle');talk(`${cap(this.a[1])} sống ở đâu nhỉ? Bé đưa ${this.a[1]} về nhà nhé!`,null,`${cap(this.a[1])} sống ở đâu?`)},
 tap(b){if(this.lock)return;const k=+b.dataset.hm,HOMES=this.H;
  if(k===this.a[3]){this.lock=true;const l=$('lost'),r1=l.getBoundingClientRect(),r2=b.getBoundingClientRect();l.style.transform=`translate(${r2.left+r2.width/2-r1.left-r1.width/2}px,${r2.top-r1.top}px) scale(.5)`;
    sparkle(b);mood('happy','hop');jingle('ok');burst(16);bi(`Đúng rồi! ${cap(this.a[1])} sống ${HOMES[k][1]}. Tiếng Anh là:`,this.a[2],()=>{if(++this.r>=this.rounds)win();else this.round()})}
  else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');mood('sad','no-no');jingle('no');speak(`${cap(this.a[1])} không sống ${HOMES[k][1]} đâu. Thử nhà khác nhé!`);$('say').textContent='Thử nhà khác nhé!'}},
 target(){return !this.lock&&document.querySelector(`[data-hm="${this.a[3]}"]`)}};

// 11. Sort by colour
const CITEMS={'đỏ':[['🍎','quả táo'],['🍓','quả dâu'],['🍒','quả anh đào'],['🚒','xe cứu hỏa'],['🌹','bông hồng'],['🍅','quả cà chua']],
 'vàng':[['🍌','quả chuối'],['🌻','hoa hướng dương'],['🐥','gà con'],['🍋','quả chanh'],['⭐','ngôi sao'],['🧀','phô mai']],
 'xanh lá':[['🥦','bông cải'],['🐸','con ếch'],['🍀','cỏ bốn lá'],['🥒','quả dưa chuột'],['🌲','cây thông'],['🦖','khủng long']],
 'xanh dương':[['🐳','cá voi'],['💧','giọt nước'],['🫐','quả việt quất'],['🧢','mũ lưỡi trai'],['🦋','con bướm'],['👖','quần bò']],
 'cam':[['🍊','quả cam'],['🥕','củ cà rốt'],['🎃','quả bí'],['🦊','con cáo'],['🏀','quả bóng rổ'],['🦁','sư tử']],
 'tím':[['🍇','chùm nho'],['🍆','quả cà tím'],['☂️','cái ô'],['🔮','quả cầu'],['💜','trái tim tím'],['🪻','hoa tím']]};
const BASKC={'đỏ':'#e63946','vàng':'#ffc400','xanh lá':'#2bb673','xanh dương':'#1e6fe0','cam':'#ff8c1a','tím':'#8c4de0'};
A.mau={title:'Xếp đồ theo màu',rounds:1,
 start(){this.cols=shuffle(Object.keys(CITEMS)).slice(0,[0,2,3,4,4,5][PL]);this.n=[0,4,5,6,8,8][PL];
  this.items=shuffle(this.cols.flatMap(c=>CITEMS[c].map(x=>[...x,c]))).slice(0,this.n);this.i=0;this.lock=false;
  $('stage').innerHTML=`<div class="sort"><div class="todo" id="todo"></div><div class="prog" id="prog">${'<i></i>'.repeat(this.n)}</div><div class="baskets n${this.cols.length}">${this.cols.map(c=>`<button class="bk" data-bk="${c}" style="--c:${BASKC[c]}" aria-label="giỏ màu ${c}"><span class="in"></span><span class="bs">🧺</span><b>${cap(c)}</b></button>`).join('')}</div></div>`;
  this.next(true)},
 next(first){this.lock=false;const it=this.items[this.i];$('todo').innerHTML=`<span>${it[0]}</span>`;mood('idle');
  talk(first?`Bé bỏ ${it[1]} vào giỏ cùng màu nhé!`:`Còn ${it[1]}, màu gì nhỉ?`,null,`${cap(it[1])} màu gì?`)},
 tap(b){if(this.lock)return;const it=this.items[this.i],c=b.dataset.bk;
  if(c===it[2]){this.lock=true;b.querySelector('.in').textContent+=it[0];document.querySelectorAll('#prog i')[this.i].classList.add('on');sparkle(b);note(600+this.i*50,.15);mood('happy','hop');
    const done=++this.i>=this.n;if(done){jingle('ok');burst(40)}
    bi(`${cap(it[1])} màu ${c}! Tiếng Anh là:`,COLOR_EN[c],()=>done?win():this.next())}
  else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');jingle('no');bi(`Đây là giỏ màu ${c}.`,COLOR_EN[c],()=>speak(`${cap(it[1])} màu ${it[2]} cơ!`));$('say').textContent='Thử giỏ khác nhé!'}},
 target(){return !this.lock&&this.items[this.i]&&document.querySelector(`[data-bk="${this.items[this.i][2]}"]`)}};


// 12-16. New games
STOPS.push({id:'dem',n:'Đếm số',ic:'🔢',c:'#00a8a8'},{id:'lau',n:'Tắm cho bạn',ic:'🛁',c:'#4cb3ff'},{id:'tieng',n:'Tiếng kêu',ic:'👂',c:'#c2410c'},{id:'ke',n:'Theo quy luật',ic:'🧩',c:'#7c3aed'},{id:'bo',n:'Tìm bóng',ic:'🌑',c:'#334155'});
Object.assign(LVINFO,{
 dem:['Đếm đến 3','Đếm đến 5','Đếm đến 7','Đếm đến 10','4 lựa chọn'],
 lau:['3 vết bùn','4 vết bùn','5 vết bùn','6 vết bùn','8 vết bùn'],
 tieng:['2 con vật','3 con vật','Thêm con vật mới','4 con vật','Nghe tiếng Anh'],
 ke:['A B A B, 2 lựa chọn','A B A B, 3 lựa chọn','A A B','A B C','Khó hơn, 4 lựa chọn'],
 bo:['2 lựa chọn','3 lựa chọn','Nhiều con vật hơn','4 lựa chọn','Bóng giống nhau hơn']});
const ENPL=w=>({sheep:'sheep',fish:'fish',deer:'deer',mouse:'mice',fox:'foxes'})[w]||w+'s';
const COUNTA=ANIMALS.filter(a=>ANIMAL_EN[a[1]]&&!/ /.test(ANIMAL_EN[a[1]]));
const gbtn='class="gopt"';
A.dem={title:'Đếm cùng Min',rounds:4,
 start(){this.r=0;this.round()},
 round(){this.lock=false;this.hp=0;const max=Math.min(5,HERO.on&&HERO.mx||[0,3,5,5,5,5][PL]),no=[0,2,3,3,3,4][PL];const n=HERO.on&&HERO.mx?(this.r>=this.rounds-1?max:rnd(Math.max(2,this.r*2+1),Math.min(max,this.r*2+5))):rnd(1,max);this.n=n;
  const MA=HERO.on&&MISSIONS[HERO.m]&&MISSIONS[HERO.m].an;const pool=HERO.on&&HERO.th?HERO.th:MA?COUNTA.filter(x=>MA.includes(x[1])):COUNTA;const a=this.a=pick(pool.length>1?pool.filter(x=>x!==this.a):pool);let opts=[n];while(opts.length<no){const v=rnd(1,max);if(!opts.includes(v))opts.push(v)}this.opts=shuffle(opts);
  const cols=n<=3?n:n<=6?3:n<=8?4:5;
  $('stage').innerHTML=`<div class="cnt"><div class="field" style="--cols:${cols}">${Array.from({length:n},(_,i)=>`<span class="ci" style="--d:${i*.08}s">${a[0]}</span>`).join('')}</div>
   <div class="nums n${no}">${this.opts.map(v=>`<button ${gbtn} data-g="${v}" aria-label="số ${NUMS[v]}"><b>${v}</b><i>${'●'.repeat(v)}</i></button>`).join('')}</div></div>`;
  this.cnt=0;document.querySelectorAll('.ci').forEach(el=>el.onclick=()=>{if(el.classList.contains('on'))return;el.classList.add('on');this.cnt++;el.dataset.n=this.cnt;note(500+this.cnt*45,.12);speak(NUMS[this.cnt])});
  mood('idle');talk(`Có bao nhiêu ${a[1]}? Bé đếm rồi chạm vào số đúng nhé!`,null,`Có mấy ${/</.test(a[0])?a[1]:a[0]}?`)},
 help(){if(this.lock||this.hp)return;this.hp=1;const it=[...document.querySelectorAll('.ci')];it.forEach(e=>{e.classList.remove('on');delete e.dataset.n});this.cnt=0;const tk=this.r;it.forEach((e,i)=>setTimeout(()=>{if(cur!=='dem'||this.r!==tk||!e.isConnected)return;e.classList.add('on');e.dataset.n=i+1;this.cnt=i+1;note(500+i*45,.12);speak(NUMS[i+1]);if(i===it.length-1){this.hp=0;setTimeout(()=>{if(!e.isConnected)return;const f=document.querySelector('.cnt .field');if(f){const t=document.createElement('div');t.className='ctot';t.textContent=it.length;f.appendChild(t);setTimeout(()=>t.remove(),2200)}speak('Có tất cả '+NUMS[it.length]+'! Bé chạm vào số '+NUMS[it.length]+' nhé!')},1000)}},i*1100))},
 tap(b){if(this.lock)return;const v=+b.dataset.g;
  if(v===this.n){this.lock=true;sparkle(b);mood('happy','hop');jingle('ok');burst(18);const en=this.a[2]||ANIMAL_EN[this.a[1]];
    bi(`${cap(NUMS[v])} ${this.a[1]}! ${praise()} Tiếng Anh là:`,`${NUM_EN[v]} ${v>1?ENPL(en):en}`,()=>{if(++this.r>=this.rounds)win();else this.round()})}
  else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');mood('sad','no-no');jingle('no');bi(`Đây là số ${NUMS[v]}. Bé đếm lại nhé!`,NUM_EN[v]);$('say').textContent='Bé đếm lại nhé!'}},
 target(){return !this.lock&&document.querySelector(`[data-g="${this.n}"]`)}};

const BATHA=['con heo','con chó','con mèo','con voi','con gấu','con khỉ','con cừu','con vịt','con bò','con ngựa','gấu trúc','con thỏ'].map(n=>ANIMALS.find(a=>a[1]===n)||['🐑',n]);
A.lau={title:'Tắm cho các bạn',rounds:2,
 start(){this.r=0;this.round()},
 round(){this.lock=false;const k=[0,3,4,5,6,8][PL];this.k=k;this.left=k;const SB=HERO.on&&MISSIONS[HERO.m]&&MISSIONS[HERO.m].bath;const BP=SB?SB.map(n=>ANIMALS.find(a=>a[1]===n)).filter(Boolean):BATHA;const a=this.a=pick(BP.filter(x=>x!==this.a));
  const sp=shuffle(Array.from({length:12},(_,i)=>[22+(i%4)*19+rnd(-4,4),18+(i/4|0)*24+rnd(-4,4)])).slice(0,k);
  $('stage').innerHTML=`<div class="bath"><div class="tubwrap"><span class="ba">${a[0]}</span>${sp.map((q,i)=>`<button class="mud" data-g="${i}" style="left:${q[0]}%;top:${q[1]}%;--r:${rnd(0,90)}deg" aria-label="vết bùn"></button>`).join('')}<div class="tub">${ILLON()?illImg(ILL.tub,'tubi'):'🛁'}</div></div><div class="prog">${'<i></i>'.repeat(k)}</div></div>`;
  document.querySelectorAll('.mud').forEach(m=>m.addEventListener('pointerenter',e=>{if(e.buttons)this.tap(m)}));
  mood('idle');talk(`${cap(a[1])} bị lấm bùn rồi. Bé chạm vào các vết bùn để tắm cho ${a[1]} nhé!`,null,`Tắm cho ${a[1]} nào!`)},
 tap(b){if(this.lock||b.classList.contains('clean'))return;b.classList.add('clean');this.left--;
  document.querySelectorAll('.bath .prog i')[this.k-this.left-1].classList.add('on');
  const r=b.getBoundingClientRect();for(let i=0;i<4;i++){const o=document.createElement('span');o.className='soapb';o.textContent='🫧';o.style.left=(r.left+r.width/2+rnd(-30,30))+'px';o.style.top=(r.top+rnd(-10,20))+'px';document.body.appendChild(o);setTimeout(()=>o.remove(),1200)}
  note(700+(this.k-this.left)*50,.1,'sine',.15);
  if(this.left>0){if(this.k-this.left===Math.ceil(this.k/2))speak('Sắp sạch rồi!');return}
  this.lock=true;document.querySelector('.ba').classList.add('shine');mood('happy','hop');jingle('ok');burst(24);
  bi(`Sạch bong rồi! ${cap(this.a[1])} cảm ơn bé! Tiếng Anh là:`,ANIMAL_EN[this.a[1]]||this.a[1],()=>{if(++this.r>=this.rounds)win();else this.round()})},
 target(){return !this.lock&&document.querySelector('.mud:not(.clean)')}};

const SOUNDS=[['🐱','con mèo','meo meo','cat','meow'],['🐶','con chó','gâu gâu','dog','woof woof'],['🐔','con gà','ò ó o','rooster','cock-a-doodle-doo'],['🐷','con heo','ụt ịt','pig','oink oink'],
 ['🦆','con vịt','cạp cạp','duck','quack quack'],['🐮','con bò','ùm bò','cow','moo'],['🐑','con cừu','be be','sheep','baa baa'],['🐸','con ếch','ộp ộp','frog','ribbit'],
 ['🐴','con ngựa','hí hí','horse','neigh'],['🐦','con chim','chíp chíp','bird','tweet tweet'],['🐵','con khỉ','khẹc khẹc','monkey','ooh ooh ah ah'],['🦁','sư tử','gầm gừ','lion','roar']];
const SFXB='https://d8j0ntlcm91z4.cloudfront.net/user_3CyzP6kG4W5GF3IVvyzZbp8nyMD/hf_20261214_';
const ASND={elephant:'144557_19aba61c-ada9-4693-936b-804f644e8e6c',tiger:'144557_7e879a9d-4cd6-4299-8993-aa6910487d0b',monkey:'144557_b5ad81ef-7a5f-459c-b2f9-cbeaa1fa4c2f',bird:'144558_fa45b50a-10ad-47b9-af3a-dfa953403a18',horse:'144557_7fd5d237-f1df-443a-9a0d-c8287db08455',cat:'144557_687d10a0-25cf-455a-a06a-f171bd7eb4b3',dog:'144557_53352302-4441-4b99-82f3-b9cee48d579e',pig:'144557_c70c741c-0640-43de-8333-91a0ce089181',cow:'144557_b3035638-a8e0-4fe9-9017-82904623a603',sheep:'144557_19614cb1-6105-4adb-a0a2-bf9596d96a79',rooster:'145036_c043b5d5-5c67-43f7-af13-3a609b429d9a',duck:'145033_06301e7e-5afb-4def-bd65-cda3949fd7e7',frog:'145033_c63052e3-64ca-4457-8a34-0c4abb11f3f3',lion:'145033_e49cd8cf-c083-4859-9d83-f5154447c28a'};
// real animal call (generated sound effect), volume evened out; falls back to Min imitating the sound
/* iPhone: a brand-new Audio() may not start outside a tap, the shared VEL element was unlocked at the first touch, so animal clips go through it */
function playVEL(u,after,fb){try{speechSynthesis.cancel()}catch(e){}if(curClip){try{curClip.pause()}catch(e){}}
  let done=0,st=0,tm=0;const me={pause(){done=1;clearTimeout(tm);try{VEL.pause()}catch(e){}}};curClip=me;
  const fin=()=>{if(!done){done=1;clearTimeout(tm);after&&after()}},bad=()=>{if(!st&&!done){done=1;clearTimeout(tm);fb&&fb()}};
  try{VEL.onended=()=>setTimeout(fin,150);VEL.onerror=bad;VEL.onplaying=()=>{st=1};VEL.src=u;VEL.currentTime=0;const p=VEL.play();if(p&&p.catch)p.catch(bad)}catch(e){bad()}
  setTimeout(bad,3500);tm=setTimeout(fin,6500)}
function playAnimal(en,after,fb){const k=ASND[en];fb=fb||after;if(!k||!S.sound||!REMOTE)return fb&&fb();const u=SFXB+k+'.mp3';
  if(!waOK()){try{if(AC&&AC.state==='suspended')AC.resume()}catch(e){}return playVEL(u,after,fb)}
  try{speechSynthesis.cancel()}catch(e){}if(curClip){try{curClip.pause()}catch(e){}}
  let done=0,src=null;const me={pause(){done=1;try{src&&src.stop()}catch(e){}}};curClip=me;
  const to=setTimeout(()=>{if(!done&&!src){done=1;playVEL(u,after,fb)}},4000);
  getBuf(u).then(b=>{clearTimeout(to);if(done||curClip!==me)return;const d=b.getChannelData(0);let mx=.01;for(let i=0;i<d.length;i+=8)mx=Math.max(mx,Math.abs(d[i]));
    const g=AC.createGain();g.gain.value=Math.min(8,.9/mx);g.connect(AC.destination);src=AC.createBufferSource();src.buffer=b;src.connect(g);src.start();duck(b.duration*1000+300);
    const ctx=AC,c0=ctx.currentTime;setTimeout(()=>{if(!done&&curClip===me&&!document.hidden&&ctx.currentTime===c0){me.pause();acStuck=ctx===AC&&ctx.state==='running';acKick();playVEL(u,after,fb)}},600);
    setTimeout(()=>{if(!done&&curClip===me){done=1;after&&after()}},Math.max(700,Math.min(3200,b.duration*1000)+200))}).catch(()=>{clearTimeout(to);if(!done){done=1;playVEL(u,after,fb)}})}
A.tieng={title:'Ai kêu thế nhỉ?',rounds:4,
 start(){this.r=0;this.round()},
 round(){this.lock=false;const no=[0,2,3,3,4,4][PL];const SP=HERO.on&&MISSIONS[HERO.m]&&MISSIONS[HERO.m].snd;const pool=SP||SOUNDS.slice(0,PL<=2?6:SOUNDS.length);const ch=shuffle(pool.filter(x=>x!==this.t)).slice(0,no);this.t=ch[0];this.ch=shuffle(ch);
  $('stage').innerHTML=`<div class="snd"><button class="ear" id="earBtn" aria-label="Nghe lại">👂🔊</button><div class="pond n${no}">${this.ch.map((a,i)=>`<button class="fish" data-g="${i}" aria-label="${a[1]}"><span style="font-size:clamp(60px,15vw,110px);line-height:1">${a[0]}</span></button>`).join('')}</div></div>`;
  const t=this.t;this.say=PL===5?()=>{$('say').textContent=`Who says ${t[4]}?`;speak('Min hỏi bằng tiếng Anh nè, bé nghe nhé.',()=>speakEn(`Who says ${t[4]}?`))}:()=>{gate(1,9000);$('say').textContent='Con gì kêu đấy nhỉ?';const ear=$('earBtn');ear&&ear.classList.add('ring');playAnimal(t[3],()=>{ear&&ear.classList.remove('ring');talk('Con gì kêu đấy nhỉ? Bé chạm đúng con vật nhé!',null,'Con gì kêu đấy nhỉ?')},()=>{ear&&ear.classList.remove('ring');talk(`Con gì kêu ${t[2]}? Bé chạm vào con vật đó nhé!`,null,`Con gì kêu "${t[2]}"?`)})};
  $('earBtn').onclick=e=>{e.stopPropagation();this.say()};mood('idle');this.say()},
 tap(b){if(this.lock)return;const a=this.ch[+b.dataset.g];
  if(a===this.t){this.lock=true;sparkle(b);b.classList.add('eat');mood('happy','hop');jingle('ok');burst(16);
    bi(`Đúng rồi! ${cap(a[1])} kêu ${a[2]}. Tiếng Anh là:`,a[3],()=>{if(++this.r>=this.rounds)win();else this.round()})}
  else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');mood('sad','no-no');jingle('no');speak(`${cap(a[1])} kêu ${a[2]} cơ. Bé nghe lại nhé!`,()=>this.say());$('say').textContent='Bé nghe lại nhé!'}},
 target(){const i=this.ch.indexOf(this.t);return !this.lock&&document.querySelector(`.snd [data-g="${i}"]`)}};

const PATI=[...FRUITS.filter(f=>FRUIT_EN[f[1]]).map(f=>[f[0],f[1],FRUIT_EN[f[1]][0]]),...ANIMALS.filter(a=>ANIMAL_EN[a[1]]).slice(0,20).map(a=>[a[0],a[1],ANIMAL_EN[a[1]]])];
A.ke={title:'Xếp theo quy luật',rounds:4,
 start(){this.r=0;this.round()},
 round(){this.lock=false;const L=PL;const unit=L<=2?'AB':L===3?'AAB':L===4?'ABC':pick(['ABB','ABC','AABB']);const kinds=[...new Set(unit)].length;
  const it=shuffle(PATI).slice(0,kinds);const m={};[...new Set(unit)].forEach((c,i)=>m[c]=it[i]);const full=[];while(full.length<unit.length*2+1)full.push(m[unit[full.length%unit.length]]);
  this.t=full[full.length-1];const no=[0,2,3,3,3,4][L];let opts=[...new Set(it)];for(const x of shuffle(PATI)){if(opts.length>=no)break;if(!opts.includes(x))opts.push(x)}this.opts=shuffle(opts.slice(0,no).includes(this.t)?opts.slice(0,no):[this.t,...opts.filter(x=>x!==this.t).slice(0,no-1)]);
  $('stage').innerHTML=`<div class="pat"><div class="row">${full.slice(0,-1).map((x,i)=>`<span style="--d:${i*.1}s">${x[0]}</span>`).join('')}<span class="q" id="patQ">?</span></div><div class="nums n${no}">${this.opts.map((x,i)=>`<button ${gbtn} data-g="${i}" aria-label="${x[1]}"><b style="font-size:clamp(46px,12vw,80px)">${x[0]}</b></button>`).join('')}</div></div>`;
  mood('idle');talk('Tiếp theo là gì nhỉ? Bé chọn hình đúng để xếp tiếp nhé!',null,'Tiếp theo là gì?')},
 tap(b){if(this.lock)return;const x=this.opts[+b.dataset.g];
  if(x===this.t){this.lock=true;$('patQ').textContent=x[0];$('patQ').classList.add('ok');sparkle(b);mood('happy','hop');jingle('ok');burst(18);
    bi(`${praise()} Tiếp theo là ${x[1]}. Tiếng Anh là:`,x[2],()=>{if(++this.r>=this.rounds)win();else this.round()})}
  else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');mood('sad','no-no');jingle('no');speak(`Đây là ${x[1]}. Bé nhìn lại hàng hình nhé!`);$('say').textContent='Bé nhìn lại nhé!'}},
 target(){return !this.lock&&document.querySelector(`.pat [data-g="${this.opts.indexOf(this.t)}"]`)}};

const SHADA=ANIMALS.filter(a=>ANIMAL_EN[a[1]]);
A.bo={title:'Tìm cái bóng',rounds:4,
 start(){this.r=0;this.round()},
 round(){this.lock=false;const no=[0,3,4,5,6,6][PL];const MA=HERO.on&&MISSIONS[HERO.m]&&MISSIONS[HERO.m].an;const pool=MA?SHADA.filter(x=>MA.includes(x[1])):SHADA.slice(0,PL<=2?12:SHADA.length);const ch=shuffle(pool.filter(x=>x!==this.t)).slice(0,no);this.t=ch[0];this.ch=shuffle(ch);
  $('stage').innerHTML=`<div class="shad"><div class="sh"><span id="shT">${this.t[0]}</span></div><div class="pond n${no}">${this.ch.map((a,i)=>`<button class="fish" data-g="${i}" aria-label="${a[1]}"><span style="font-size:clamp(56px,14vw,100px);line-height:1">${a[0]}</span></button>`).join('')}</div></div>`;
  mood('idle');talk('Đây là cái bóng của ai nhỉ? Bé tìm bạn có cái bóng này nhé!',null,'Bóng của ai đây?')},
 tap(b){if(this.lock)return;const a=this.ch[+b.dataset.g];
  if(a===this.t){this.lock=true;$('shT').classList.add('lit');sparkle(b);b.classList.add('eat');mood('happy','hop');jingle('ok');burst(16);
    bi(`Đúng rồi, là ${a[1]}! Tiếng Anh là:`,ANIMAL_EN[a[1]],()=>{if(++this.r>=this.rounds)win();else this.round()})}
  else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');mood('sad','no-no');jingle('no');bi(`Đây là ${a[1]}. Chưa giống cái bóng rồi!`,ANIMAL_EN[a[1]]);$('say').textContent='Chưa giống, thử lại nhé!'}},
 target(){return !this.lock&&document.querySelector(`.shad [data-g="${this.ch.indexOf(this.t)}"]`)}};
ISLANDS[0].stops.push('dem');ISLANDS[1].stops.push('lau');ISLANDS[2].stops.push('tieng');ISLANDS[3].stops.push('ke','bo');


