/* ---------- activities ---------- */
let cur=null;
const A={};window.__A=A;window.__cur=()=>cur;window.__EN=()=>EN;window.__H=()=>HERO;

// 1. Orchard: pick N apples
A.tao={title:'Vườn cây của Min',rounds:3,
 start(){this.r=0;this.round()},
 round(){
  const max=[0,3,5,7,10,10][PL];const n=PL===5?rnd(4,10):rnd(PL>2?2:1,max);const pre=PL===5?rnd(1,n-2):0;const total=Math.min(n-pre+rnd(2,4),15);
  const slots=shuffle(Array.from({length:15},(_,i)=>[22+(i%5)*14+((i/5|0)%2)*5,16+(i/5|0)*15]));
  const F=this.f=pick(FRUITS.filter(f=>f!==this.f));this.n=n;this.got=pre;this.pre=pre;
  $('stage').innerHTML=`<div class="orch" id="orch">${ILLON()?illImg(ILL.tree,'treei'):''}<svg viewBox="0 0 100 100" aria-hidden="true" ${ILLON()?'style="display:none"':''}><rect x="45" y="50" width="10" height="40" rx="3" fill="#8a5a2b"/><ellipse cx="50" cy="34" rx="44" ry="30" fill="${F[2]}"/><ellipse cx="34" cy="26" rx="14" ry="9" fill="#3fcf7c"/><ellipse cx="50" cy="94" rx="48" ry="6" fill="#9be07a"/></svg>
   ${slots.slice(0,total).map((p,i)=>`<button class="apple" data-ap="${i}" style="left:${p[0]}%;top:${p[1]}%" aria-label="${F[1]}">${F[0]}</button>`).join('')}
   <div class="goal">${'<i class="on"></i>'.repeat(pre)+'<i></i>'.repeat(n-pre)}</div>
   <div class="basket"><span class="n" id="cnt">${pre}</span><span style="font-size:clamp(50px,12vw,80px);line-height:1">🧺</span></div></div>`;
  mood('idle');if(pre)talk(`Trong giỏ đã có ${NUMS[pre]} ${F[1]}. Bé hái thêm cho đủ ${NUMS[n]} ${F[1]} nhé!`,null,`Có ${pre}. Hái thêm cho đủ ${n} ${F[0]}!`);else talk(`Bé hái giúp Min ${NUMS[n]} ${F[1]} nhé!`,null,`Hái ${n} ${F[1]} nào!`);
 },
 tap(b){
  if(this.got>=this.n||b.classList.contains('gone'))return;
  this.got++;sparkle(b);b.style.left='78%';b.style.top='84%';b.classList.add('gone');
  $('cnt').textContent=this.got;document.querySelectorAll('.goal i')[this.got-1].classList.add('on');
  note(392+this.got*40,.18);
  enChip(NUM_EN[this.got]);if(this.got<this.n){const k=this.got;speak(NUMS[k],()=>{if(this.got===k)speakEn(NUM_EN[k])});return}
  mood('happy','hop');jingle('ok');burst(20);
  const fe=FRUIT_EN[this.f[1]]||[this.f[1],this.f[1]];bi(`${cap(NUMS[this.n])} ${this.f[1]}! ${praise()} Tiếng Anh là:`,`${NUM_EN[this.n]} ${this.n>1?fe[1]:fe[0]}`,()=>{if(++this.r>=this.rounds)win();else this.round()});
 }};

// 2. Pond: feed Min the right fish / cookie
A.ao={title:'Cho Min ăn',rounds:5,
 start(){this.r=0;this.round()},
 round(){
  const L=PL;const k=L>=4&&Math.random()<.4?'shape':L>=2&&Math.random()<.45?'fruit':'color';const nOpt=[0,2,3,4,3,4][L];
  let opts,t,txt;
  if(k==='fruit'){const ch=shuffle(FOODC).slice(0,nOpt);t=ch[0];opts=shuffle(ch).map(f=>({ok:f===t,name:f[1],en:f[2],html:`<span style="font-size:clamp(56px,15vw,100px);line-height:1">${f[0]}</span>`}));txt=`Min muốn ăn quả màu ${t[3]}!`}
  else if(k==='color'){const ch=shuffle(COLORS.slice(0,Math.min(4+L,9))).slice(0,nOpt);t=ch[0];opts=shuffle(ch).map(c=>({ok:c===t,name:'cá màu '+c[0],en:COLOR_EN[c[0]]+' fish',html:fishSvg(c[1])}));txt=`Min muốn ăn cá màu ${t[0]}!`}
  else{const ch=shuffle(Object.keys(SH)).slice(0,nOpt);t=ch[0];opts=shuffle(ch).map(s=>({ok:s===t,name:'bánh '+s,en:SHAPE_EN[s]+' cookie',html:ILLON()?illImg(ILL.cookie[s],'ill cki'):`<svg viewBox="0 0 100 100" style="width:72%">${SH[s]('#d99a55')}<g fill="#7a4a1f"><circle cx="40" cy="50" r="4"/><circle cx="58" cy="44" r="4"/><circle cx="52" cy="62" r="4"/></g></svg>`}));txt=`Min muốn ăn bánh ${t}!`}
  this.opts=opts;this.lock=false;this.txt=txt;
  $('stage').innerHTML=`<div class="pond n${nOpt}">${opts.map((o,i)=>`<button class="fish" data-fi="${i}" aria-label="${o.name}">${o.html}</button>`).join('')}</div>`;
  mood('idle');talk(txt+' Bé đưa cho Min nhé.',null,txt);
 },
 tap(b){
  if(this.lock)return;const o=this.opts[+b.dataset.fi];
  if(o.ok){this.lock=true;sparkle(b);b.classList.add('eat');mood('happy','hop');jingle('ok');burst(14);
    bi(`Măm măm! Ngon quá! ${praise()} ${cap(o.name)}, tiếng Anh là:`,o.en,()=>{if(++this.r>=this.rounds)win();else this.round()});}
  else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');mood('sad','no-no');jingle('no');
    bi(`Đây là ${o.name}. Tiếng Anh là:`,o.en,()=>speak(this.txt));$('say').textContent='Chưa phải rồi, thử lại nhé!';setTimeout(()=>{if(!this.lock)mood('idle')},1500)}
 }};

// 3. Hide and seek
A.rung={title:'Trốn tìm trong rừng',rounds:4,
 start(){this.r=0;this.round()},
 round(){
  const L=PL;const n=[0,3,4,6,8,9][L];const ch=shuffle(ANIMALS.slice(0,[0,8,12,18,26,ANIMALS.length][L])).slice(0,n);
  this.t=ch[0];this.ch=shuffle(ch);this.lock=false;
  $('stage').innerHTML=`<div class="forest ${n===4?'c2':n===8?'c4':'c3'}">${this.ch.map((a,i)=>`<button class="bush" data-bu="${i}" aria-label="bụi cây"><span class="an">${a[0]}</span>${ILLON()?illImg(ILL.bush,'bsh'):bushSvgV}</button>`).join('')}</div>`;
  mood('idle');talk(`${cap(this.t[1])} đang trốn sau bụi cây. Bé tìm giúp Min nhé!`,null,`Tìm ${this.t[1]}!`);
 },
 tap(b){
  if(this.lock||b.classList.contains('open'))return;const a=this.ch[+b.dataset.bu];b.classList.add('open');note(660,.15);
  if(a===this.t){this.lock=true;sparkle(b);mood('happy','hop');jingle('ok');burst(18);
    bi(`A, tìm thấy ${a[1]} rồi! ${praise()} Tiếng Anh là:`,ANIMAL_EN[a[1]]||a[1],()=>{if(++this.r>=this.rounds)win();else this.round()});}
  else{mood('idle');bi(`Đây là ${a[1]}.`,ANIMAL_EN[a[1]]||a[1],()=>speak(`Tìm tiếp ${this.t[1]} nào!`));$('say').textContent=`Đây là ${a[1]}. Tìm tiếp nào!`}
 }};

// 4. Build with shapes
const PLANS=[
 {n:'ngôi nhà',parts:[
  {p:'bức tường',s:'hình vuông',c:'#ffd166',d:'<rect x="24" y="44" width="52" height="50"/>'},
  {p:'mái nhà',s:'hình tam giác',c:'#e63946',d:'<path d="M14 46 L50 10 L86 46Z"/>'},
  {p:'cửa ra vào',s:'hình chữ nhật',c:'#8a5a2b',d:'<rect x="30" y="64" width="16" height="30"/>'},
  {p:'cửa sổ',s:'hình tròn',c:'#7fd0f5',d:'<circle cx="62" cy="62" r="8"/>'}]},
 {n:'chiếc ô tô',parts:[
  {p:'thân xe',s:'hình chữ nhật',c:'#e63946',d:'<rect x="8" y="46" width="84" height="28"/>'},
  {p:'buồng lái',s:'hình vuông',c:'#7fd0f5',d:'<rect x="30" y="20" width="30" height="27"/>'},
  {p:'bánh xe',s:'hình tròn',c:'#2b2b2b',d:'<circle cx="28" cy="76" r="11"/>'},
  {p:'bánh xe thứ hai',s:'hình tròn',c:'#2b2b2b',d:'<circle cx="72" cy="76" r="11"/>'}]},
 {n:'tên lửa',parts:[
  {p:'thân tên lửa',s:'hình chữ nhật',c:'#ffffff',d:'<rect x="36" y="32" width="28" height="52"/>'},
  {p:'mũi tên lửa',s:'hình tam giác',c:'#e63946',d:'<path d="M36 33 L50 6 L64 33Z"/>'},
  {p:'cửa sổ',s:'hình tròn',c:'#1e6fe0',d:'<circle cx="50" cy="50" r="8"/>'},
  {p:'ngọn lửa',s:'ngôi sao',c:'#ff8c1a',d:'<path d="M50 84 L54 90 L62 90 L56 94 L58 100 L50 96 L42 100 L44 94 L38 90 L46 90Z"/>'}]}];
A.xep={title:'Xưởng xếp hình',rounds:1,
 start(){this.plan=PL<=2?PLANS[0]:PL===3?PLANS[1]:PL===4?PLANS[2]:pick(PLANS);this.no=PL===1?1:PL===5?3:2;this.i=0;this.draw(true)},
 draw(first){
  const P=this.plan;
  const parts=P.parts.map((q,i)=>i<this.i?q.d.replace('/>',` fill="${q.c}" stroke="#0004" stroke-width="1"/>`):q.d.replace('/>',` class="slot ${i===this.i?'now':''}"/>`)).join('');
  const done=this.i>=P.parts.length;
  let tray='';
  if(!done){const q=P.parts[this.i];const others=shuffle(['hình vuông','hình tam giác','hình chữ nhật','hình tròn','ngôi sao'].filter(s=>s!==q.s)).slice(0,this.no);
    this.opts=shuffle([q.s,...others]);const cols=shuffle(['#e63946','#1e6fe0','#2bb673','#ff8c1a','#8c4de0']);
    tray=`<div class="tray" style="--n:${this.opts.length}">${this.opts.map((s,i)=>`<button data-sh="${i}" aria-label="${s}"><svg viewBox="0 0 100 100">${SH[s](cols[i])}</svg></button>`).join('')}</div>`}
  $('stage').innerHTML=`<div class="blue"><svg viewBox="0 0 100 104"><rect x="0" y="94" width="100" height="10" fill="#9be07a"/>${parts}${done&&P.n==='ngôi nhà'?'<text x="62" y="66" font-size="11" text-anchor="middle">🐱</text>':''}</svg></div>${tray}`;
  if(done){mood('happy','hop');jingle('win');burst(40);talk(`Bé xếp xong ${P.n} rồi! Đẹp quá!`,()=>win());return}
  const q=P.parts[this.i];mood(first?'idle':'happy');
  talk(`${first?`Mình cùng xếp ${P.n} nhé! `:''}${cap(q.p)} là ${q.s}. Bé tìm ${q.s} nào!`,null,`${cap(q.p)}: tìm ${q.s}`);
 },
 tap(b){
  const s=this.opts[+b.dataset.sh];const q=this.plan.parts[this.i];
  if(s===q.s){sparkle(b);jingle('ok');this.i++;this.draw(false);if(this.i<this.plan.parts.length){const nq=this.plan.parts[this.i];bi(`Đúng rồi, ${s}! Tiếng Anh là ${SHAPE_EN[s]}. ${cap(nq.p)} là ${nq.s}. Bé tìm ${nq.s} nào!`,SHAPE_EN[nq.s]);$('say').textContent=`${cap(nq.p)}: tìm ${nq.s}`}}
  else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');jingle('no');mood('sad','no-no');bi(`Đây là ${s}.`,SHAPE_EN[s],()=>speak(`Bé tìm ${q.s} nhé!`));$('say').textContent=`Tìm ${q.s} nhé!`}
 }};

// 5. Music hill
const KEYS=[['🐱','#e63946',262],['🐶','#ff8c1a',294],['🐸','#ffd000',330],['🐤','#2bb673',349],['🐷','#1d8fe0',392],['🐮','#3d5adf',440],['🐑','#8c4de0',494],['🐘','#ff7eb6',523]];
const SONG=[0,0,4,4,5,5,4,-1,3,3,2,2,1,1,0];
A.nhac={title:'Đồi âm nhạc',rounds:3,
 start(){this.mode='free';this.ok=0;this.busy=false;
  $('stage').innerHTML=`<div class="keys">${KEYS.map((k,i)=>`<button class="key" data-k="${i}" style="background:${k[1]}" aria-label="phím ${i+1}">${k[0]}</button>`).join('')}</div>
   <div class="mrow"><button class="big alt" id="songBtn">Min hát</button><button class="big" id="simonBtn">Nghe và đánh lại</button></div>`;
  mood('idle');talk('Bé chạm vào các bạn thú để chơi đàn nhé!');
  $('songBtn').onclick=()=>this.play(SONG,450,()=>talk('Bé đàn theo Min nhé!'));
  $('simonBtn').onclick=()=>this.simon();
 },
 light(i){const k=document.querySelectorAll('.key')[i];if(!k)return;k.classList.add('lit');note(KEYS[i][2],.4,'triangle',.22);setTimeout(()=>k.classList.remove('lit'),280)},
 play(seq,gap,after){if(this.busy)return;this.busy=true;try{speechSynthesis.cancel()}catch(e){}
  seq.forEach((i,j)=>setTimeout(()=>{if(i>=0)this.light(i)},j*gap));setTimeout(()=>{this.busy=false;after&&after()},seq.length*gap+200)},
 simon(){this.mode='simon';const len=PL+1;const span=Math.min(3+PL,8);
  this.seq=Array.from({length:len},()=>rnd(0,span-1));this.pos=0;mood('idle');
  talk('Bé nghe Min đàn, rồi đánh lại giống Min nhé!',()=>this.play(this.seq,700,()=>{$('say').textContent='Đến lượt bé!'}),'Nghe nè...')},
 tap(b){
  const i=+b.dataset.k;if(this.busy)return;this.light(i);mood('happy','hop');enChip(KEY_EN[i]);if(this.mode!=='simon'){clearTimeout(this.kt);this.kt=setTimeout(()=>{if(!this.busy&&this.mode!=='simon')speak(KEY_VI[i],()=>speakEn(KEY_EN[i]))},450)}
  if(this.mode!=='simon')return;
  if(i===this.seq[this.pos]){this.pos++;if(this.pos>=this.seq.length){this.ok++;sparkle(b);jingle('ok');burst(16);
     if(this.ok>=this.rounds){talk('Bé đánh đàn hay quá!',()=>win());return}
     talk(`${praise()} Thêm một bài nữa nhé!`,()=>this.simon())}}
  else{this.pos=0;mood('sad','no-no');talk('Chưa giống rồi. Bé nghe lại nhé!',()=>this.play(this.seq,700,()=>{$('say').textContent='Đến lượt bé!'}))}
 }};

// 7. English: listen-and-tap + matching (kết nối)
const EN=[['🐱','cat','con mèo'],['🐶','dog','con chó'],['🐟','fish','con cá'],['🍎','apple','quả táo'],['⚽','ball','quả bóng'],['🚗','car','ô tô'],
 ['🦆','duck','con vịt'],['☀️','sun','mặt trời'],['⭐','star','ngôi sao'],['🍌','banana','quả chuối'],['🐦','bird','con chim'],['🐮','cow','con bò'],
 ['🥚','egg','quả trứng'],['🥛','milk','sữa'],['🌸','flower','bông hoa'],['🐘','elephant','con voi'],['🐵','monkey','con khỉ'],['📚','book','quyển sách'],
 ['🎂','cake','bánh kem'],['🐷','pig','con heo'],['🌳','tree','cái cây'],['🏠','house','ngôi nhà'],['🐰','rabbit','con thỏ'],['🍦','ice cream','kem'],['🍊','orange','quả cam'],['🍇','grapes','chùm nho'],['🍓','strawberry','quả dâu'],['🐼','panda','gấu trúc'],['🐴','horse','con ngựa'],['🐑','sheep','con cừu'],['🦋','butterfly','con bướm'],['🐝','bee','con ong'],['🚌','bus','xe buýt'],['✈️','plane','máy bay'],['🚲','bike','xe đạp'],['🌙','moon','mặt trăng'],['🎈','balloon','bóng bay'],['🧸','teddy bear','gấu bông'],['👟','shoes','đôi giày'],['🐧','penguin','chim cánh cụt'],['🚒','fire truck','xe cứu hỏa'],['🚂','train','tàu hỏa'],['🚢','ship','tàu thủy'],['🚁','helicopter','trực thăng'],['🚓','police car','xe cảnh sát'],['🏍️','motorbike','xe máy'],['🚑','ambulance','xe cứu thương']];
function speakEn(w,after){
  if(ovOn()&&!STSPEAK)return;
  if(!S.sound){after&&setTimeout(after,400);return}
  duck(1800);
  const ae=(HERO.m===5&&AVE6[clipKey(w)])||AVE[clipKey(w)];if(ae)return playSeq([AVB+ae+'.mp3'],after,()=>ttsEn(w,after));
  if(REMOTE&&VO_EN[clipKey(w)])return playClip(VO_EN[clipKey(w)],after,()=>ttsEn(w,after));
  ttsEn(w,after)
}
