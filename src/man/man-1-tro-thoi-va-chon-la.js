/* ===== v72: trò thổi vào điện thoại: chỉ đo độ lớn âm thanh trên máy, không ghi âm, không lưu, không gửi đi ===== */
const BLOW={n:0,hand:0,stream:null,iv:0,granted:0,deny:0,
 can(){return !!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.isSecureContext!==false)},
 run(o){this.stop();this.o=o;this.n=0;this.mode='hand';
  if(!this.can()||this.deny){return this.begin()}
  if(this.granted)return this.getMic().then(()=>this.begin()).catch(()=>this.gate());
  this.gate()},
 getMic(){return navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}}).then(st=>{this.stream=st;this.granted=1;this.mode='mic';
   AC=AC||new (window.AudioContext||window.webkitAudioContext)();try{if(AC.state!=='running')AC.resume()}catch(e){}
   this.src=AC.createMediaStreamSource(st);this.an=AC.createAnalyser();this.an.fftSize=1024;this.src.connect(this.an)})},
 gate(){const g=document.createElement('div');g.id='blowGate';
  g.innerHTML='<div class="bgc"><h3>🎤 Min muốn nghe bé thổi</h3><p>Máy chỉ đo to nhỏ ngay trên điện thoại. Không ghi âm, không lưu, không gửi đi đâu cả.</p><button class="bgl" id="bgLeaf">🍃 Bé chơi bằng ngón tay</button><button class="bgh" id="bgHold"><i></i><span>Ba mẹ giữ nút này một giây để cho phép micro</span></button></div>';
  document.body.appendChild(g);let tm=0,okh=0;const h=$('bgHold');
  const close=()=>g.remove();
  $('bgLeaf').onclick=()=>{close();this.mode='hand';this.begin()};
  h.onpointerdown=e=>{e.preventDefault();okh=0;h.classList.add('go');tm=setTimeout(()=>{okh=1;h.classList.add('ok')},850)};
  const up=()=>{clearTimeout(tm);h.classList.remove('go');if(okh){okh=0;h.classList.remove('ok');close();this.getMic().then(()=>this.begin()).catch(()=>{this.deny=1;this.mode='hand';this.begin()})}};
  ['pointerup','pointercancel','pointerleave'].forEach(e=>h.addEventListener(e,up))},
 leaf(host){if(!host)return;const b=document.createElement('button');b.className='leafb';b.id='leafB';b.setAttribute('aria-label','giữ để thổi');b.innerHTML='🍃<small>giữ ngón tay vào lá</small>';if(this.o&&this.o.inside){b.classList.add('in');host.appendChild(b)}else $('stage').appendChild(b);
  const dn=e=>{e.preventDefault();this.hand=1;b.classList.add('on')},upf=()=>{this.hand=0;b.classList.remove('on')};b.addEventListener('pointerdown',dn);['pointerup','pointercancel','pointerleave'].forEach(e=>b.addEventListener(e,upf))},
 begin(){const o=this.o;if(!o)return;if(this.mode==='hand'&&o.host)this.leaf(o.host);
  this.t0=Date.now();this.noise=null;let cal=[],hold=0,low=0,fired=false;const buf=this.an?new Uint8Array(this.an.fftSize):null;
  this.iv=setInterval(()=>{if(!$('act').classList.contains('on')||ovOn()){this.stop();return}
   let rms=0;if(this.mode==='mic'){this.an.getByteTimeDomainData(buf);let s=0;for(let i=0;i<buf.length;i++){const d=(buf[i]-128)/128;s+=d*d}rms=Math.sqrt(s/buf.length);
    if(Date.now()-this.t0<1000){cal.push(rms);o.tick&&o.tick(0,false);return}
    if(this.noise==null)this.noise=cal.length?cal.reduce((a,b)=>a+b,0)/cal.length:.01}
   else rms=this.hand?1:0;
   const th=this.mode==='mic'?Math.max(this.noise*2.6,this.noise+.02):.5,on=rms>th;
   if(on){hold+=50;low=0}else{low+=50;if(low>=250){hold=0;fired=false}}
   if(hold>=300&&!fired){fired=true;this.n++;o.blow&&o.blow(this.n)}
   o.tick&&o.tick(this.mode==='mic'?Math.min(1.5,rms/th):(on?1.2:0),on);
   if(this.n>=o.need){const d=o.done;this.stop();d&&d()}},50)},
 stop(){clearInterval(this.iv);this.iv=0;this.hand=0;try{this.stream&&this.stream.getTracks().forEach(t=>t.stop())}catch(e){}this.stream=null;try{this.src&&this.src.disconnect()}catch(e){}this.src=null;this.an=null;const g=$('blowGate');g&&g.remove();const l=$('leafB');l&&l.remove()}};
window.__BLOW=BLOW;
PZ.thuyen={title:'Thổi buồm đưa thuyền',make(){
 const mk=(d)=>{const ar=d>0?['➡️','⬅️','⬇️']:['⬅️','➡️','⬇️'];
  const G='<svg viewBox="0 0 44 24"><path d="M3 7H30M3 17H26M9 12H33" stroke="#0b5394" stroke-width="4" stroke-linecap="round"/><path d="M31 3L42 12L31 21Z" fill="#0b5394"/></svg>',sd=d>0?'r':'l';
  const opt=k=>({h:`<span class="tb ${sd}"><span class="tbd">${BENI}</span><span class="tbb">${BOATI}</span><span class="tbm ${k}">🐱</span><i class="tbg ${k}">${G}</i></span>`});
  const left=d>0; // bến bên phải: đứng bên trái là đúng
  const oL=opt('L'),oR=opt('R'),oT=opt('T');
  const o=[{...oL,n:'đứng bên trái thuyền'},{...oR,n:'đứng bên phải thuyền'},{...oT,n:'đứng bên hông thuyền'}];
  const back=(l,e)=>({line:l,e,why:'Chỗ đứng này làm thuyền đi sai hướng.'});
  const good=left?0:1,bad1=left?1:0;
  Object.assign(o[bad1],back('Ơ, thuyền đi ngược rồi! Mình đứng chỗ khác thử nhé.','↩️🛶'));Object.assign(o[2],back('Thuyền xoay ngang rồi! Mình đứng chỗ khác thử nhé.','🔄🛶'));
  return{cls:'thuyen',d,say:'Trời lặng gió, thuyền chở lễ vật đứng yên giữa sông! Bến ở phía '+(left?'bên phải':'bên trái')+'. Min đứng ở đâu để thổi thuyền về bến? Bé chọn nhé!',shown:'Min đứng ở đâu để thổi thuyền về bến?',
   scene:`<div class="strm"><span class="pzi${left?' actor':''}">${left?BOATI:BENI}</span><span class="wv">🌊🌊</span><span class="pzi${left?'':' actor'}">${left?BENI:BOATI}</span></div>`,
   o,a:good,h1:'Gió thổi từ Min bay ra phía trước đó!',h2:'Bé nhìn mũi tên gió đi từ miệng Min nhé: gió đẩy thuyền đi theo mũi tên đó!',yes:'Đứng phía sau thổi thì thuyền đi về phía trước! Giờ bé thổi nhẹ nhé, cách xa điện thoại một gang tay!',we:'⛵',
   post(adv){const L=d>0;$('stage').innerHTML=`<div class="bt2"><span class="bben ${L?'r':'l'}">${BENI}</span><span class="boat ${L?'':'fl'}" id="boat" style="--p:0">${BOATI}</span><span class="bmin ${L?'':'fl'}">🐱💨</span><div class="wvs">🌊🌊🌊🌊🌊</div></div>`;
    BLOW.run({need:3,host:document.querySelector('.bt2'),tick:(l,on)=>{const m=document.querySelector('.bmin');m&&m.classList.toggle('on',!!on)},
     blow:n=>{const b=$('boat');b&&b.style.setProperty('--p',n/3);note(400+n*120,.2);sparkle($('boat'))},
     done:()=>{talk('Thuyền tới bến rồi! Vì bé thổi từ phía sau, gió đẩy buồm về phía bến, nên thuyền tới bến!',adv);jingle('ok');burst(30);mood('happy','hop')}});
    mood('idle');talk('Bé thổi nhẹ vào điện thoại nhé, ba hơi thôi!',null,'Thổi nhẹ ba hơi!')}}};
 return[mk(1),mk(-1)]}};
PZ.thuyen.make0=PZ.thuyen.make;
/* ===== v92: mỗi lượt chỉ cho bé 3 tuổi so những thứ khác hẳn nhau (lá to/lá nhỏ, 1 ngà/5 ngà, nước trong/bùn...).
   Cách chơi trước đó còn nguyên trong các hàm ở trên: đổi DE3 thành false, hoặc mở game với ?cu=1, là quay lại. ===== */
const DE3=!/[?&]cu=1\b/.test(location.search);
const GAOI='<svg class="gao" viewBox="0 0 100 100" aria-hidden="true"><rect x="8" y="8" width="84" height="84" rx="20" fill="#fffbea" stroke="#3b2417" stroke-width="7"/><circle cx="50" cy="50" r="20" fill="#f2cf52" stroke="#3b2417" stroke-width="5"/></svg>';
/* bánh chưng nhìn từ trên, cắt k phần rời nhau */
const CATB=k=>{const g=k>1?9:0,h=(100-g)/2,P=k===1?[[0,0,100,100]]:k===2?[[0,0,h,100],[h+g,0,h,100]]:[[0,0,h,h],[h+g,0,h,h],[0,h+g,h,h],[h+g,h+g,h,h]];
 return`<svg class="catb clue" viewBox="-6 -6 112 112" aria-hidden="true">${P.map(([x,y,w,t])=>`<rect x="${x}" y="${y}" width="${w}" height="${t}" rx="7" fill="#5fa83a" stroke="#3b2417" stroke-width="5"/><path d="M${x+w/2} ${y+3}V${y+t-3}M${x+3} ${y+t/2}H${x+w-3}" stroke="#f3dc93" stroke-width="5"/>`).join('')}</svg>`};
const VUNG=c=>{const b=c==='trong'?['#6cc9f2','#d8f3ff']:['#8a5a30','#b98a55'];
 return`<svg class="vung clue" viewBox="0 0 140 96" aria-hidden="true"><path d="M14 58C6 34 34 22 56 26C76 8 116 16 122 38C142 50 130 78 104 78C82 94 28 92 14 58Z" fill="${b[0]}" stroke="#3b2417" stroke-width="6"/><path d="M34 50q14 -9 28 0t28 0M50 66q12 -8 24 0t24 0" fill="none" stroke="${b[1]}" stroke-width="6" stroke-linecap="round"/>${c==='trong'?'<path d="M108 4l4 10l10 4l-10 4l-4 10l-4 -10l-10 -4l10 -4z" fill="#fff" stroke="#3b2417" stroke-width="3"/>':'<circle cx="24" cy="16" r="7" fill="#8a5a30" stroke="#3b2417" stroke-width="4"/><circle cx="124" cy="12" r="5" fill="#8a5a30" stroke="#3b2417" stroke-width="4"/>'}</svg>`};
if(DE3){
 const only=(R,keep)=>({...R,o:keep.map(i=>R.o[i]),a:keep.indexOf(R.a)});
 const goi0=PZ.goi0.make;PZ.goi0.make=()=>{const L=goi0(),R=only(L[1],[0,1]);L[0]=only(L[0],[0,1]);
  R.o[0]={...R.o[0],h:`<span class="pzi cuk">${ob('cui','🪵')}<b>🔥</b></span><small>củi khô</small>`};
  R.o[1]={...R.o[1],h:`<span class="pzi cuk uot">${VUNG('trong')}${ob('cui','🪵')}<b>💧</b></span><small>củi ướt</small>`};return[L[0],R]};
 PZ.bong.make=()=>{const D={voi:['🐘','voi','cái vòi dài'],ga:['🐓','gà','cái mào và cái đuôi'],ngua:['🐎','ngựa','bốn chân cao và cái bờm']};
  const mk=(t,others,flip)=>{const d=D[t];return{cls:'shadow',say:'Một cái bóng thật to hiện ra! Bé tìm bạn có cái bóng này nhé!',shown:'Bóng của ai đây?',
   scene:`<span class="shd clue"${flip?' style="transform:scaleX(-1)"':''}>${d[0]}</span>`,
   o:[O_(d[0],d[1]),...others.map(k=>O_(D[k][0],D[k][1],`Bạn ${D[k][1]} chưa khớp với cái bóng.`,D[k][0],`${cap(D[k][1])} không khớp với bóng.`))],a:0,
   h1:`Bé nhìn ${d[2]} của cái bóng xem nào!`,h2:'Cái bóng sáng lên rồi. Bé nhìn kỹ hình dáng nhé!',yes:`Bóng có ${d[2]} nên là bạn ${d[1]}!`,en:null,we:d[0]}};
  return[mk('voi',['ga'],0),mk('ga',['voi','ngua'],0),mk('ngua',['ga','voi'],1)]};
 PZ.nga.make=()=>{const mk=(it)=>{const cs=shuffle([it,it,5]);return{cls:'nga',say:'Rầm! Rầm! Ba chú voi bước ra! Sơn Tinh cần voi nhiều ngà nhất. Bé chạm vào chú voi đó nhé!',shown:'Voi nào nhiều ngà nhất?',scene:'<span class="pzi">⛰️</span>',
   o:cs.map(n=>O_(`${VOI(n,1)}<i class="cnt">${n}</i>`,`voi ${n} ngà`,`Bạn này chỉ có ${n} ngà thôi.`,'🤔','Bạn này ít ngà.')),a:cs.indexOf(5),
   h1:'Mình đếm ngà từng bạn nhé!',h2:'Số ngà của từng bạn hiện lên rồi. Bé so nhé!',yes:'Bạn này có 5 ngà, nhiều nhất!',we:'🐘'}};return[mk(1),mk(2)]};
 /* mỗi lượt chỉ còn hai lựa chọn khác hẳn nhau: [lượt, các lựa chọn giữ lại] */
 const hai=(id,K)=>{const f=PZ[id].make;PZ[id].make=()=>{const L=f();return K.map(([r,k])=>only(L[r],k))}};
 hai('cau',[[0,[0,1]],[1,[0,1]],[2,[0,1]]]);hai('hang',[[0,[0,1]],[1,[0,2]],[2,[0,1]]]);hai('chuong',[[0,[0,1]],[1,[1,2]],[2,[1,2]]]);
 hai('cuu',[[0,[0,1]],[1,[0,1]],[2,[0,2]]]);hai('duong',[[0,[0,2]]]);hai('ga',[[0,[0,1]],[2,[1,2]]]);
 {const f=PZ.mam.make;PZ.mam.make=()=>[f()[0],f()[0]].map(R=>only(R,[0,1]))}
 PZ.thuyen.make=()=>PZ.thuyen.make0().map(R=>only(R,[0,1]));
 PZ.tam.make=()=>{const mk=an=>({cls:'tam',say:`Bạn ${an[1]} lấm lem bùn đất! Bé chọn nước để tắm cho bạn nhé!`,shown:'Chọn nước sạch để tắm',scene:`<span class="actor pzi mudy">${an[0]}</span>`,
   o:[O_(`${VUNG('trong')}<small>nước trong</small>`,'nước trong'),O_(`${VUNG('bun')}<small>vũng bùn</small>`,'vũng bùn','Ôi, nước này đục quá! Bạn thú bẩn thêm rồi!',VUNG('bun'),'Nước bùn làm bẩn thêm.')],a:0,
   h1:'Bé nhìn xem nước nào trong nhé!',h2:'Từng nguồn nước được phóng to rồi. Bé so nhé!',yes:'Nước trong mới tắm sạch được!',we:'🫧',onwin(){const a=document.querySelector('.actor');a&&a.classList.remove('mudy')}});
  return[mk(['🐘','voi']),mk(['🐒','khỉ']),mk(['🐓','gà'])]};
 PZ.chia.make=()=>{const mk=(fr,ks)=>{const f=fr.length;return{cls:'chia',say:`Mâm bánh chưng bốc khói, các bạn nhìn thèm! Có ${f} bạn. Bé chọn cách cắt để mỗi bạn một phần bằng nhau nhé!`,shown:`Có ${f} bạn, cắt mấy phần?`,
   scene:`<div class="gar">${fr.map(x=>`<span class="pzi clue">${x}</span>`).join('')}</div>`,
   o:ks.map(k=>O_(`${CATB(k)}<small>${k} phần</small>`,k+' phần',k===f?'':f===2?'Bánh còn nguyên một miếng, mới một bạn có bánh thôi!':'Mới có hai phần, còn hai bạn chưa có bánh!','😢','Cắt thế thì thiếu phần.')),a:ks.indexOf(f),
   h1:'Có mấy bạn nhỉ?',h2:'Các bạn giơ tay rồi. Bé đếm cùng Min nhé!',yes:`${f} bạn thì cắt ${f} phần, ai cũng có một phần bằng nhau!`,we:'😋'}};
  return[mk(['🐘','🐒'],[1,2]),mk(['🐘','🐒','🐓','🐎'],[2,4])]};
 const G=A.goi,tap0=G.tap,help0=G.help,target0=G.target;
 const leaf=(o,j)=>`<button class="glf${o.nho?' nho':''}" data-g="${j}" style="--d:-${(j*.47).toFixed(2)}s" aria-label="${o.n}">${ob('la-dong',GSV.dong)}</button>`;
 G.pick=function(){this.ph=0;this.big=1;this.lock=false;this.k=0;this.lv=shuffle([{ok:1,n:'lá to'},{nho:1,n:'lá nhỏ'}]);
  $('stage').innerHTML=`<div class="gb gsu"${BG('goi-suoi')}><div class="glv g2">${this.lv.map(leaf).join('')}</div></div>`;
  mood('idle');talk('Bánh chưng to lắm! Bé chọn lá thật to để gói nhé!',null,'Chọn lá thật to!')};
 G.pick3=function(){this.ph=0;this.big=0;this.lock=false;this.k=0;this.lv=[0,1,2].map(()=>({ok:1,n:'lá dong'}));
  $('stage').innerHTML=`<div class="gb gsu"${BG('goi-suoi')}><div class="glv g3">${this.lv.map(leaf).join('')}</div><div class="gfk"><span class="gfb">🧺</span><div class="gfi" id="gfi">${'<i class="e"></i>'.repeat(3)}</div></div></div>`;
  mood('idle');talk('Bé hái ba lá dong giúp Min nhé!',null,'Hái 3 lá dong!')};
 G.tap=function(b){if(this.ph!==0||!this.big)return tap0.call(this,b);if(this.lock)return;const o=this.lv[+b.dataset.g];
  const cu=b.querySelector('.gao');cu&&cu.remove();b.insertAdjacentHTML('beforeend',GAOI);
  if(o.ok){this.lock=true;b.classList.add('vua');sparkle(b);jingle('ok');mood('happy','hop');WR=0;speak('Lá to gói vừa cái bánh!',()=>setTimeout(()=>cur==='goi'&&this.pick3(),600))}
  else{this.no(b,'Lá bé quá, bánh thò ra rồi! Mình chọn lá khác nhé!','Lá bé quá, bánh thò ra rồi!');setTimeout(()=>{const g=b.querySelector('.gao');g&&g.remove()},2600)}};
 G.help=function(){if(this.ph!==0||!this.big)return help0.call(this);if(this.lock)return;const t=this.target();if(t){t.classList.remove('hintp');void t.offsetWidth;t.classList.add('hintp')}speak('Bé tìm lá to hơn nhé!')};
 G.target=function(){if(this.ph!==0||!this.big)return target0.call(this);return this.lock?null:document.querySelector(`.glf[data-g="${this.lv.findIndex(o=>o.ok)}"]`)};
}
const MSV=k=>{const T=(x,y,r)=>`<rect x="${x-2}" y="${y}" width="4" height="${r*.9}" fill="#8a5a33" stroke="#3b2a1e" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="${r}" fill="#3f9b4a" stroke="#3b2a1e" stroke-width="1.8"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.35}" fill="#6fce6a"/>`,
 trees=T(11,62,12)+T(90,70,13)+T(10,112,15)+T(91,118,15)+T(14,148,13)+T(87,150,14),
 P=(w)=>`<path d="M28 160 L72 160 L${50+w} 44 L${50-w} 44 Z" fill="#ecc78c" stroke="#3b2a1e" stroke-width="2.4" stroke-linejoin="round"/>`,
 hut=(x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})"><rect x="-10" y="0" width="20" height="14" fill="#c98f52" stroke="#3b2a1e" stroke-width="1.8"/><path d="M-14 1 L0 -13 L14 1 Z" fill="#e0a33a" stroke="#3b2a1e" stroke-width="1.8" stroke-linejoin="round"/><rect x="-3" y="5" width="6" height="9" fill="#5b3b22"/></g>`,
 bg=`<rect width="100" height="160" fill="#a5d983"/><rect width="100" height="44" fill="#cdeeff"/><ellipse cx="25" cy="46" rx="40" ry="10" fill="#7cc35f" stroke="#3b2a1e" stroke-width="1.6"/><ellipse cx="80" cy="46" rx="38" ry="9" fill="#6fb655" stroke="#3b2a1e" stroke-width="1.6"/>`;
 let m='';
 if(k==='ok')m=P(5)+`<circle cx="80" cy="16" r="8" fill="#ffd34d" stroke="#3b2a1e" stroke-width="1.8"/>`+hut(50,30,.9)+`<circle cx="36" cy="138" r="3" fill="#ff7aa8" stroke="#3b2a1e" stroke-width="1"/><circle cx="66" cy="124" r="3" fill="#ffd34d" stroke="#3b2a1e" stroke-width="1"/>`;
 else if(k==='tree')m=P(5)+`<g><rect x="20" y="88" width="60" height="16" rx="8" fill="#a8703d" stroke="#3b2a1e" stroke-width="2.2"/><ellipse cx="21" cy="96" rx="4.5" ry="8" fill="#d9a066" stroke="#3b2a1e" stroke-width="1.6"/><path d="M60 89 l4 6 M40 103 l-3 -5" stroke="#3b2a1e" stroke-width="1.4"/><circle cx="82" cy="90" r="7" fill="#3f9b4a" stroke="#3b2a1e" stroke-width="1.8"/><circle cx="76" cy="84" r="5" fill="#6fce6a" stroke="#3b2a1e" stroke-width="1.4"/></g>`;
 else m=`<path d="M50 160 C96 138 96 112 50 101 C6 90 6 68 46 58 C66 53 56 46 52 43" fill="none" stroke="#3b2a1e" stroke-width="19" stroke-linecap="round"/><path d="M50 160 C96 138 96 112 50 101 C6 90 6 68 46 58 C66 53 56 46 52 43" fill="none" stroke="#ecc78c" stroke-width="14" stroke-linecap="round"/>`+hut(52,33,.38)+`<circle cx="84" cy="18" r="7" fill="#ffd34d" stroke="#3b2a1e" stroke-width="1.6"/>`;
 return `<svg viewBox="0 0 100 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${bg}${trees}${m}</svg>`};
A.mist={title:'Thổi tan sương',rounds:1,own:1,
 start(){this.w=0;this.lock=false;this.k=0;const L=shuffle([['tree','🌳','cây đổ chắn lối','Cây đổ chắn mất lối này rồi!'],['long','〰️','lối vòng rất xa','Lối này vòng xa quá, Min mệt rồi!'],['ok','⬆️','lối thẳng và sạch',null]]);this.L=L;this.fog=[0,1,2];
  $('stage').innerHTML=`<div class="ms">${L.map((x,i)=>`<button class="ml" data-g="${i}" aria-label="${x[2]}"><span class="mlc clue">${MSV(x[0])}</span><i class="fog" id="fg${i}">🌫️</i></button>`).join('')}</div>`;
  mood('idle');talk('Trên đường về làng, sương mù phủ kín rừng! Bé thổi nhẹ cho sương tan, nhớ cách xa điện thoại một gang tay nhé!',()=>{
   BLOW.run({need:3,host:document.querySelector('.ms'),blow:n=>{const i=this.fog.shift();const f=$('fg'+i);f&&f.classList.add('gone');note(500+n*100,.2);this.k=n},tick:()=>{},done:()=>{this.fog=[];this.ask()}})},'Thổi tan sương!')},
 ask(){this.fog=[];talk('Thấy hết các lối rồi! Bé chọn lối vừa ngắn vừa an toàn nhé!',null,'Chọn lối vừa ngắn vừa an toàn')},
 tap(b){if(this.lock)return;const i=+b.dataset.g,x=this.L[i];
  if(this.fog.length){BLOW.stop&&0;jingle('no');mood('sad','no-no');b.classList.add('no');fxo(b,'🚶',1400);const f=$('fg'+this.fog[0]);f&&f.classList.add('blink');setTimeout(()=>f&&f.classList.remove('blink'),2500);$('say').textContent='Còn sương, mình thổi tan hết rồi chọn nhé!';speak('Min đi vài bước thì sương tan ra, thấy lối này chưa chắc. Mình thổi tan hết sương rồi hãy chọn nhé!');return}
  if(x[0]==='ok'){this.lock=true;b.classList.add('pzok');mood('happy','hop');jingle('ok');burst(30);talk('Lối thẳng không có gì chắn mà lại gần nhất! Nắng lên rồi, chim hót vang!',win);return}
  const w=++this.w;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');fxo(b,x[0]==='tree'?'🌳💥':'😮‍💨',1500);jingle('no');mood('sad','no-no');
  let h=w===1?'Bé nhìn xem lối nào không có gì chắn và gần nhất?':w===2?'Chỗ chắn đường đang sáng lên rồi!':'';if(w===2)document.querySelector('.ms').classList.add('lit');
  if(w>=3){const c=[...document.querySelectorAll('.ml:not(.fade)')].find(z=>this.L[+z.dataset.g][0]!=='ok'&&z!==b);if(c){c.classList.add('fade');h='Lối kia không tốt nên mờ đi rồi.'}}
  $('say').textContent=x[3];speak(`${x[3]} ${h}`)}};
STOPS.push({id:'pz',n:'Bé suy nghĩ',ic:'🧠',c:'#7c3aed'},{id:'dyke',n:'Đắp đê chỗ thấp',ic:'🌊',c:'#0369a1'},{id:'seq',n:'Kể lại chuyện',ic:'📖',c:'#b45309'},{id:'rescue',n:'Cứu dân làng',ic:'🏔️',c:'#0369a1'},{id:'mist',n:'Thổi tan sương',ic:'🌫️',c:'#64748b'});
A.dyke={title:'Đắp đê chỗ thấp',rounds:3,own:1,
 RD:[{hs:[3,2,3],L:3,n:3},{hs:[3,2,1,3],L:3,n:4},{hs:[2,1,2],L:3,n:5}],
 start(){this.r=0;this.round()},
 round(){const d=this.RD[this.r];this.h=d.hs.slice();this.L=d.L;this.left=d.n;this.w=0;this.lock=false;this.draw(true);mood('idle');
  talk(['Bỗng nhiên trời tối sầm, nước sông dâng ào ào! Dân làng chỉ còn vài bao đất. Bé đặt bao đất vào chỗ đê còn thấp nhé!','Nước lại dâng! Có hai chỗ đê thấp. Bé đặt bao đất cho khéo nhé!','Nước dâng cao! Bao đất có hạn, bé đặt đúng chỗ cần nhất nhé!'][this.r],null,'Đắp đê chỗ thấp!')},
 draw(first){const u=30;$('stage').innerHTML=`<div class="dk"><div class="dkw">🌊🌊🌊🌊🌊</div><div class="dkr" style="--u:${u}px;--L:${this.L}">${this.h.map((h,i)=>`<button class="dkc ${h<this.L?'leak':''}" data-g="${i}" aria-label="đoạn đê"><i class="dkf" style="height:${h*u}px">${Array.from({length:h},()=>'<em></em>').join('')}</i>${h<this.L?'<b class="drip clue">💧</b>':''}</button>`).join('')}<i class="dkl" style="bottom:${this.L*u}px"></i></div><div class="dkb">${Array.from({length:this.left},()=>'<span><img class="e3" src="assets/e3-bao-dat.webp" alt=""></span>').join('')}</div></div>`},
 tap(b){if(this.lock)return;const i=+b.dataset.g,s=document.querySelector('.dk');
  if(this.h[i]>=this.L){const w=++this.w;jingle('no');mood('sad','no-no');fxo(s,'💧🏘️',1500);let h='';if(w===1)h='Nước chảy qua đâu nhỉ?';else if(w===2){s.classList.add('lit');h='Chỗ nước chảy qua đang sáng lên rồi!'}else{s.classList.add('dim');h='Những chỗ cao rồi mờ đi. Bé tìm chỗ còn thấp nhé!'}
   $('say').textContent='Chỗ này cao rồi!';speak('Chỗ này đã cao rồi, nước vẫn tràn chỗ thấp và lan ra sân. Bao đất nhặt lại được. '+h)}
  else if(this.left>0){this.h[i]++;this.left--;note(520+this.h.reduce((a,b)=>a+b,0)*30,.12);sparkle(b);this.draw();
   if(!this.h.some(x=>x<this.L)){this.lock=true;mood('happy','hop');jingle('ok');burst(30);talk('Chặn chỗ thấp là nước hết tràn! Đê giữ được làng rồi!',()=>{if(++this.r>=this.rounds)win();else this.round()})}
   else if(this.left===0){this.lock=true;talk('Hết bao đất rồi! Mình nhặt lại và đặt khéo hơn nhé!',()=>this.round())}}}};
const SQI=f=>`<img class="sqi" src="assets/${f}.webp" alt="" draggable="false">`;
A.seq={title:'Kể lại chuyện',rounds:3,own:1,
 EV:{den:[SQI('mi5'),'Thủy Tinh đến muộn','Thủy Tinh đến muộn'],gian:[SQI('m1h'),'Thủy Tinh nổi giận dâng nước','Thủy Tinh nổi giận, dâng nước lên'],nui:[SQI('n7'),'Sơn Tinh nâng núi cao','Sơn Tinh nâng núi cao lên'],rut:[SQI('s2'),'nước rút','nước rút đi']},
 RD:[{o:['den','gian','rut'],pre:1},{o:['gian','nui','rut'],pre:0},{o:['den','gian','nui','rut'],pre:0}],
 EVM:{},RDM:{},EV1:null,RD1:null,
 start(){this.EV1=this.EV1||this.EV;this.RD1=this.RD1||this.RD;const m2=this.m2=HERO.on&&this.EVM[HERO.m]?HERO.m:0;this.EV=m2?this.EVM[m2]:this.EV1;this.RD=m2?this.RDM[m2]:this.RD1;this.rounds=this.RD.length;this.r=0;this.round()},
 round(){const d=this.RD[this.r];this.o=d.o;this.k=0;this.w=0;this.lock=false;this.ord=shuffle(d.o.map((_,i)=>i));this.placed=[];
  $('stage').innerHTML=`<div class="sq"><div class="sqs">${d.o.map((_,i)=>`<span class="sqd" data-i="${i}"><b>${i+1}</b></span>`).join('')}</div><div class="pzo n${d.o.length}">${this.ord.map(i=>`<button class="pzb" data-g="${i}" aria-label="${this.EV[d.o[i]][1]}"><span class="pzi">${this.EV[d.o[i]][0]}</span><small>${this.EV[d.o[i]][1]}</small></button>`).join('')}</div></div>`;
  if(d.pre)this.place(0,true);mood('idle');
  talk(this.m2?'Bé xếp tranh theo thứ tự trước sau nhé! Chuyện gì xảy ra trước tiên?':'Dân làng muốn nghe lại chuyện vừa xảy ra để kể cho con cháu. Bé sắp xếp các tranh theo thứ tự trước sau nhé!',null,'Chuyện gì xảy ra trước?')},
 place(i,quiet){const b=document.querySelector(`.pzb[data-g="${i}"]`),sl=document.querySelector(`.sqd[data-i="${this.k}"]`);b.classList.add('used');b.disabled=true;sl.innerHTML=b.innerHTML;sl.classList.add('on');this.k++;if(!quiet){note(520+this.k*90,.15);sparkle(sl)}},
 tap(b){if(this.lock)return;const i=+b.dataset.g;
  if(i===this.k){this.place(i);if(this.k>=this.o.length){this.lock=true;mood('happy','hop');jingle('ok');burst(24);const t=this.o.map(x=>this.EV[x][2]).join(', rồi ');
    document.querySelectorAll('.sqd').forEach((d,n)=>d.animate([{scale:'1'},{scale:'1.2'},{scale:'1'}],{duration:500,delay:n*350}));
    talk(this.m2?`Đúng rồi! ${cap(t)}. Bé nhớ chuyện giỏi quá!`:`Đúng rồi! ${t}. Có nguyên nhân thì mới có kết quả!`,()=>{if(++this.r>=this.rounds)win();else this.round()})}}
  else{const w=++this.w;jingle('no');mood('sad','no-no');b.classList.remove('no');void b.offsetWidth;b.classList.add('no');const ev=this.EV[this.o[i]][2];let h='';
   if(w===1)h='Chuyện gì xảy ra trước tiên nhỉ?';else if(w===2){const n=document.querySelector(`.pzb[data-g="${this.k}"]`);n&&n.classList.add('seqlit');h='Tranh đầu tiên của lúc này sáng lên rồi!'}else{const n=document.querySelector(`.pzb[data-g="${this.k}"]`);if(n&&this.k<this.o.length-1){this.place(this.k);h='Min đặt sẵn một tranh cho bé rồi. Bé xếp tiếp nhé!'}}
   $('say').textContent='Chưa đúng, mình kể lại nhé!';speak(`Ơ, ${ev} mà lại xảy ra trước à? Nghe ngược ngạo quá! ${h}`)}}};


