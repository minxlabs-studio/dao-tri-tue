A.goi={title:'Gói bánh chưng',rounds:1,
 ING:[[ob('la-dong',GSV.dong),'lá dong','#3f9b4b'],[ob('gao-nep',GSV.gao),'gạo nếp','#fbfbf0'],[ob('dau-xanh',GSV.dau),'đậu xanh','#f2cf52'],[ob('thit','🥩'),'thịt','#e89a9a']],
 LV:[['chuoi','lá chuối'],['sen','lá sen']],
 DIS:[['🏺','cái chum'],['🐔','con gà'],['🪵','bó củi']],
 // dẫn truyện từng chặng (tranh m1-d04a, m1-d04b, m1-d04, m1-d04c chưa có: dùng cảnh tạm)
 LEAD:[['<b>🏞️</b><i>🌿</i><i>🍃</i><i>🌿</i>','Muốn gói bánh thì phải có lá dong. Lá dong mọc bên bờ suối.'],['<b>🛖</b><i>🐔</i><i>💭</i><i>🐓</i>','Bỗng nhiên Min nhớ ra: còn thiếu gạo nếp, đậu xanh và thịt!'],['<b>🧺</b><i>🍃</i><i>✨</i><i>🍃</i>','Đủ cả rồi! Mình gói bánh thôi.'],['<b>🌙</b><i>⭐</i><i>🔥</i><i>⭐</i>','Trời tối rồi. Cả làng ngồi canh nồi bánh.']],
 start(){this.r=0;this.lead(0,()=>this.pick())},
 lead(i,next){this.ph=-1;this.lock=true;const L=this.LEAD[i];$('stage').innerHTML=`<div class="gb"><div class="gld g${i}"${BG('goi-dan-'+(i+1))}>${BG('goi-dan-'+(i+1))?'':L[0]}</div></div>`;SFX.whoosh&&SFX.whoosh();mood('idle');talk(L[1],()=>setTimeout(()=>cur==='goi'&&next(),300))},
 slot(html){const e=document.querySelector('#gfi .e');if(e){e.className='';e.innerHTML=html}sparkle($('gfi'));const k=document.querySelector('.gfb');if(k){k.classList.remove('th');void k.offsetWidth;k.classList.add('th')}},
 no(b,say,shown){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');mood('sad','no-no');$('say').textContent=shown;jingle('no');speak(say)},
 // 1. hái 3 lá dong bên bờ suối
 pick(){this.ph=0;this.lock=false;this.k=0;this.lv=shuffle([0,0,0].map(()=>({ok:1,s:'dong',n:'lá dong'})).concat(PL>1?[0,1,0].map(j=>({s:this.LV[j][0],n:this.LV[j][1]})):[]));
  $('stage').innerHTML=`<div class="gb gsu"${BG('goi-suoi')}><div class="gsw"><i></i><i></i><i></i></div><div class="glv">${this.lv.map((o,j)=>`<button class="glf" data-g="${j}" style="--d:-${(j*.47%1.6).toFixed(2)}s" aria-label="${o.n}">${ob('la-'+o.s,GSV[o.s])}</button>`).join('')}</div><div class="gfk"><span class="gfb">🧺</span><div class="gfi" id="gfi"><i class="sm">${this.ING[0][0]}</i>${'<i class="e"></i>'.repeat(3)}</div></div></div>`;
  mood('idle');talk('Bé hái ba lá dong giúp Min nhé!',null,'Hái 3 lá dong!')},
 // 2. tìm nguyên liệu trong sân làng
 seek(){this.ph=1;this.lock=false;this.k=0;this.need=PL>1?[1,2,3]:[1,2];const P=shuffle([[4,34],[38,26],[70,36],[10,64],[42,60],[72,66]]);
  this.it=this.need.map(i=>({i,e:this.ING[i][0],n:this.ING[i][1]})).concat(this.DIS.map(d=>({e:d[0],n:d[1]})));
  $('stage').innerHTML=`<div class="gb"><div class="gyd" id="gyd"${BG('goi-san')}><span class="gyh">🛖<i></i><i></i></span><span class="gyt">🌴</span>${this.it.map((o,j)=>`<button class="gyo${o.e==='🐔'?' pk':''}" data-g="${j}" style="left:${P[j][0]}%;top:${P[j][1]}%;--d:-${(j*.3).toFixed(1)}s" aria-label="${o.n}">${o.e}</button>`).join('')}</div><div class="gfk"><span class="gfb">🧺</span><div class="gfi" id="gfi">${'<i class="e"></i>'.repeat(this.need.length)}</div></div></div>`;
  mood('idle');this.ask()},
 ask(){const t=this.ING[this.need[this.k]];this.lock=false;talk(`Bé tìm ${t[1]} nhé!`,null,`Tìm ${t[1]}!`)},
 // 2b. đếm nắm gạo nếp (tối đa 5)
 count(){this.ph=2;this.lock=false;this.k=0;const n=this.n=PL>2?rnd(3,5):PL>1?rnd(3,4):3;
  $('stage').innerHTML=`<div class="gb"><div class="gtot" id="gtot"></div><div class="gct">${Array.from({length:n},(_,j)=>`<button class="gcn" data-g="${j}" style="--d:-${(j*.4).toFixed(1)}s" aria-label="nắm gạo nếp">${ob('nam-gao',GSV.nam)}<b></b></button>`).join('')}</div></div>`;
  mood('idle');talk('Bé chạm vào từng nắm gạo nếp để đếm nhé!',null,'Đếm nắm gạo nếp!')},
 // 3. xếp vào khuôn theo hình mẫu
 layer(){this.ph=3;this.lock=false;const n=this.n=4;this.k=0;this.seq=[0,1,2,3];
  $('stage').innerHTML=`<div class="gb"><div class="gbm"><div class="gbs${PL>2?' nos':''}">${this.seq.map((i,j)=>`<i id="gbq${j}" class="${j?'':'now'}"><b>${j+1}</b>${this.ING[i][0]}</i>`).join('')}</div><div class="gbk" id="gbk"><span class="gbh">?</span></div></div><div class="gbt">${shuffle(this.seq.slice()).map(i=>`<button class="gbi" data-i="${i}" aria-label="${this.ING[i][1]}">${this.ING[i][0]}</button>`).join('')}</div></div>`;
  document.querySelectorAll('.gbi').forEach(b=>dragTap(b,(t,el,mv)=>{if(mv&&!(t&&t.closest&&t.closest('#gbk')))return;this.put(el)}));
  mood('idle');talk('Bé xếp vào khuôn theo thứ tự nhé! Lá dong trước!',null,'Xếp vào khuôn!')},
 put(b){if(GATE||this.lock||b.classList.contains('used'))return;const i=+b.dataset.i,need=this.seq[this.k];
  if(i===need){b.classList.add('used');const k=$('gbk'),l=document.createElement('div');l.className='gbl';l.style.setProperty('--c',this.ING[i][2]);l.style.setProperty('--i',this.k);l.innerHTML=`<span>${this.ING[i][0]}</span>`;const h=k.querySelector('.gbh');h&&h.remove();k.appendChild(l);k.classList.remove('th');void k.offsetWidth;k.classList.add('th');$('gbq'+this.k).className='ok';this.k++;const nx=$('gbq'+this.k);nx&&(nx.className='now');sparkle(k);note(180,.12,'sine',.25);note(600+this.k*80,.12);mood('happy','hop');WR=0;
   if(this.k>=this.n){this.lock=true;setTimeout(()=>{if(cur!=='goi')return;k.insertAdjacentHTML('beforeend','<div class="gbc l"></div><div class="gbc r"></div>');SFX.whoosh&&SFX.whoosh();speak('Gấp lá lại nào!',()=>setTimeout(()=>cur==='goi'&&this.tie(),500))},700)}
   else speak(cap(this.ING[i][1])+'!')}
  else{const nd=this.ING[need];this.no(b,`Đây là ${this.ING[i][1]}. Mình xếp ${nd[1]} trước nhé!`,`Xếp ${nd[1]} trước nhé!`)}},
 // 3b. buộc 4 sợi lạt
 tie(){this.ph=4;this.lock=false;this.k=0;
  $('stage').innerHTML=`<div class="gb"><div class="gbw" id="gbw"><i class="s h1"></i><i class="s h2"></i><i class="s v1"></i><i class="s v2"></i></div><div class="glt">${[0,1,2,3].map(j=>`<button class="gls" data-g="${j}" style="--d:-${j*.3}s" aria-label="sợi lạt">${ob('lat-tre','<i></i>')}</button>`).join('')}</div></div>`;
  mood('idle');talk('Giờ mình buộc lạt cho chặt! Bé chạm vào bốn sợi lạt nhé!',null,'Buộc 4 sợi lạt!')},
 // 4. thêm củi luộc bánh
 boil(){this.ph=5;this.lock=false;this.k=0;
  $('stage').innerHTML=`<div class="gb night"${BG('goi-dem')}><div class="gstar"><i>⭐</i><i>✨</i><i>🌙</i><i>⭐</i></div><div class="gbp" id="gbp"><div class="gbst"><i></i><i></i><i></i></div>${OBJS.has('bep-lua')?'<img class="gbep" src="assets/o-bep-lua.webp" alt="" draggable="false">':'<div class="gbpot"><img src="assets/o-banhchung.webp" alt="" draggable="false"></div>'}<div class="gbfire f0" id="gbfire">🔥</div></div><div class="gbt">${[0,1,2].map(j=>`<button class="gbi gcu" data-w="${j}" aria-label="thanh củi">🪵</button>`).join('')}</div></div>`;
  document.querySelectorAll('.gcu').forEach(b=>dragTap(b,(t,el,mv)=>{if(mv&&!(t&&t.closest&&t.closest('#gbp')))return;this.wood(el)}));
  mood('idle');talk('Bé cho ba thanh củi vào bếp nhé!',null,'Thêm 3 thanh củi!')},
 wood(b){if(GATE||this.lock||b.classList.contains('used'))return;b.classList.add('used');this.k++;const f=$('gbfire');f.className='gbfire f'+this.k;f.textContent='🔥'.repeat(this.k);note(160,.2,'sawtooth',.08);note(300+this.k*80,.15);sparkle(f);mood('happy','hop');WR=0;
  if(this.k>=3){this.lock=true;$('gbp').classList.add('on');speak('Ba thanh củi rồi! Giờ bé thổi nhẹ để quạt lửa nhé! Thổi cách xa điện thoại một gang tay thôi!',()=>{if(cur!=='goi')return;const stg=document.querySelector('.gb.night');BLOW.run({need:2,host:stg,inside:1,tick:(l,on)=>{const f=$('gbfire');f&&f.classList.toggle('puff',!!on)},blow:n=>{const f=$('gbfire');if(f){f.className='gbfire f3';f.textContent='🔥'.repeat(3+n)}note(200+n*90,.25,'sawtooth',.07);sparkle($('gbfire'))},done:()=>{$('gbp').classList.add('on');speak('Củi khô và có gió nên lửa cháy to! Nước sôi sùng sục!',()=>setTimeout(()=>{if(cur!=='goi')return;$('stage').innerHTML='<div class="gb morn"><div class="gsun">🌤️</div><div class="gbfin"><div class="gbst on"><i></i><i></i><i></i></div><img class="gbf" src="assets/o-banhchung.webp" alt=""></div></div>';SFX.whoosh&&SFX.whoosh();mood('happy','hop');jingle('ok');burst(36);
    talk('Sáng hôm sau! Bánh chín rồi!',()=>cur==='goi'&&bi('Bánh chưng vuông vức thơm quá! Tiếng Anh là:','sticky rice cake',()=>{this.r=1;win()}))},900))}})})}
  else speak(cap(NUMS[this.k])+'!')},
 tap(b){if(this.lock)return;const j=+b.dataset.g;
  if(this.ph===0){const o=this.lv[j];if(!o||b.classList.contains('fly'))return;
   if(o.ok){flyTo(b,document.querySelector('.gfb'));b.classList.add('fly');this.k++;this.slot(this.ING[0][0]);note(900,.05,'square',.08);note(500+this.k*90,.12);mood('happy','hop');WR=0;
    if(this.k>=3){this.lock=true;jingle('ok');speak('Ba lá dong! Đủ lá rồi!',()=>setTimeout(()=>cur==='goi'&&this.lead(1,()=>this.seek()),400))}else speak(cap(NUMS[this.k])+'!')}
   else this.no(b,`Đây là ${o.n}. Lá dong to, dài và xanh đậm nhé!`,'Lá dong to, dài, xanh đậm!');return}
  if(this.ph===1){const o=this.it[j],need=this.need[this.k],t=this.ING[need];if(!o||b.classList.contains('fly'))return;
   if(o.i===need){this.lock=true;flyTo(b,document.querySelector('.gfb'));b.classList.add('fly');this.slot(o.e);jingle('ok');mood('happy','hop');this.k++;WR=0;
    speak(`Đúng rồi! ${cap(o.n)}!`,()=>setTimeout(()=>{if(cur!=='goi')return;this.k>=this.need.length?this.count():this.ask()},350))}
   else this.no(b,`Đây là ${o.n}. Mình tìm ${t[1]} nhé!`,`Tìm ${t[1]} nhé!`);return}
  if(this.ph===2){if(b.classList.contains('on'))return;b.classList.add('on');this.k++;b.querySelector('b').textContent=this.k;note(500+this.k*80,.12);sparkle(b);WR=0;
   if(this.k>=this.n){this.lock=true;const g=$('gtot');g.textContent=this.n;g.classList.add('on');jingle('ok');mood('happy','hop');speak(`${cap(NUMS[this.n])} nắm gạo nếp! Đủ rồi!`,()=>setTimeout(()=>cur==='goi'&&this.lead(2,()=>this.layer()),500))}
   else speak(cap(NUMS[this.k])+'!');return}
  if(this.ph===4){if(b.classList.contains('used'))return;b.classList.add('used');const w=$('gbw');this.k++;w.querySelectorAll('.s')[this.k-1].classList.add('on');w.classList.remove('th');void w.offsetWidth;w.classList.add('th');note(500+this.k*90,.14);sparkle(w);WR=0;
   if(this.k>=4){this.lock=true;mood('happy','hop');jingle('ok');speak('Bốn! Chặt rồi!',()=>setTimeout(()=>cur==='goi'&&this.lead(3,()=>this.boil()),400))}else speak(cap(NUMS[this.k])+'!')}},
 help(){if(this.lock)return;const t=this.target();if(t){t.classList.remove('hintp');void t.offsetWidth;t.classList.add('hintp')}
  speak(this.ph===0?'Lá dong to, dài và xanh đậm nhé!':this.ph===1?`Bé nhìn kỹ nhé! Mình cần ${this.ING[this.need[this.k]][1]}!`:this.ph===2?'Bé chạm vào từng nắm gạo nếp để đếm nhé!':this.ph===3?`Bé nhìn hình mẫu ở trên nhé! Bây giờ tới ${this.ING[this.seq[this.k]][1]}!`:this.ph===4?'Bé chạm vào bốn sợi lạt nhé!':'Bé cho ba thanh củi vào bếp nhé!')},
 target(){if(this.lock)return null;const q=s=>document.querySelector(s);return this.ph===0?q(`.glf[data-g="${this.lv.findIndex((o,j)=>o.ok&&!q(`.glf[data-g="${j}"]`).classList.contains('fly'))}"]`):this.ph===1?q(`.gyo[data-g="${this.it.findIndex(o=>o.i===this.need[this.k])}"]`):this.ph===2?q('.gcn:not(.on)'):this.ph===3?q(`.gbi[data-i="${this.seq[this.k]}"]:not(.used)`):this.ph===4?q('.gls:not(.used)'):q('.gcu:not(.used)')}};
A.ngua={title:'Chọn ngựa bờm đỏ',rounds:3,
 C:[['đỏ','#e11d2e'],['nâu','#6b3f1d'],['đen','#1f2937'],['trắng','#f8fafc'],['vàng','#f5b301']],
 horse(m){return `<svg viewBox="0 0 124 104" class="hsv"><g stroke="#5b3a1a" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"><path d="M26 50 q-18 4 -16 34" fill="none" stroke="${m}" stroke-width="9"/><path d="M26 50 q-18 4 -16 34" fill="none" stroke-width="0"/><rect x="30" y="62" width="9" height="34" rx="4" fill="#c18a4e"/><rect x="45" y="64" width="9" height="34" rx="4" fill="#d9a066"/><rect x="70" y="64" width="9" height="34" rx="4" fill="#c18a4e"/><rect x="84" y="62" width="9" height="34" rx="4" fill="#d9a066"/><ellipse cx="60" cy="56" rx="36" ry="19" fill="#d9a066"/><path d="M76 50 L90 18 L106 24 L98 60 Z" fill="#d9a066"/><path d="M88 18 q16 -12 28 8 l-3 11 q-11 5 -20 -4z" fill="#d9a066"/><path d="M94 8 l3 -8 l5 9z" fill="#d9a066"/><path d="M72 48 L88 14 q7 -8 12 -1 L86 30 L84 54z" fill="${m}"/><circle cx="107" cy="21" r="2.4" fill="#222" stroke="none"/></g></svg>`},
 start(){this.r=0;this.round()},
 round(){this.lock=false;const no=Math.min(4,(PL<=1?2:3)+this.r);const ch=this.ch=shuffle([0,...shuffle([1,2,3,4]).slice(0,no-1)]);
  $('stage').innerHTML=`<div class="ng n${no}">${ch.map((c,i)=>`<button class="ngb" data-g="${i}" style="--d:${(i*.23).toFixed(2)}s" aria-label="ngựa bờm ${this.C[c][0]}">${this.horse(this.C[c][1])}</button>`).join('')}</div>`;
  mood('idle');talk('Ngựa hồng mao có bờm màu đỏ! Bé chạm vào con ngựa bờm đỏ nhé!',null,'Tìm ngựa bờm đỏ!')},
 tap(b){if(this.lock)return;const c=this.C[this.ch[+b.dataset.g]];
  if(c[0]==='đỏ'){this.lock=true;b.classList.add('got');sparkle(b);mood('happy','hop');jingle('ok');burst(18);bi('Hí hí! Đúng rồi! Ngựa bờm màu đỏ! Tiếng Anh là:','red',()=>{if(++this.r>=this.rounds)win();else this.round()})}
  else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');mood('sad','no-no');$('say').textContent='Đỏ như lửa nhé!';jingle("no");speak(`Đây là ngựa bờm màu ${c[0]}. Màu đỏ thì đỏ như lửa nhé!`)}},
 help(){if(this.lock)return;const s=document.querySelector('.ng');if(!s)return;const f=document.createElement('div');f.className='ngh';f.textContent='🔥';s.appendChild(f);setTimeout(()=>f.remove(),2600);speak('Màu đỏ giống ngọn lửa này nè! Bé tìm con ngựa có bờm màu như vậy nhé!')},
 target(){return !this.lock&&document.querySelector(`.ngb[data-g="${this.ch.indexOf(0)}"]`)}};
A.de={title:'Đắp đê',rounds:2,
 SH:{bao:['bao đất','<svg viewBox="0 0 100 70"><path d="M12 22 q38 -16 76 0 q8 22 0 40 q-38 10 -76 0 q-8 -20 0 -40z" fill="#b98a55" stroke="#6b4a26" stroke-width="4"/><path d="M38 15 q12 -14 24 0" fill="none" stroke="#6b4a26" stroke-width="5" stroke-linecap="round"/><path d="M28 36 q22 8 44 0" fill="none" stroke="#8a6537" stroke-width="3" stroke-linecap="round"/></svg>'],coc:['cọc tre','<svg viewBox="0 0 40 110"><rect x="9" y="4" width="22" height="102" rx="9" fill="#9ccc52" stroke="#4d7a1f" stroke-width="4"/><path d="M9 38h22M9 72h22" stroke="#4d7a1f" stroke-width="4"/></svg>']},
 start(){this.r=0;this.round()},
 round(){this.lock=false;const n=this.n=Math.min(8,(PL<=1?3:5)+this.r*2);let sl;do{sl=Array.from({length:n},()=>Math.random()<.6?'bao':'coc')}while(!sl.includes('bao')||!sl.includes('coc'));this.left=n;
  $('stage').innerHTML=`<div class="dd"><div class="ddw" id="ddw" style="--w:1"><span>🌊 🌊 🌊 🌊 🌊</span></div><div class="ddr">${sl.map((k,i)=>`<div class="dds ${k}" data-s="${i}" data-k="${k}">${this.SH[k][1]}</div>`).join('')}</div><div class="ddt">${shuffle(sl.slice()).map((k,i)=>`<button class="ddp ${k}" data-k="${k}" aria-label="${this.SH[k][0]}">${this.SH[k][1]}</button>`).join('')}</div></div>`;
  document.querySelectorAll('.ddp').forEach(p=>dragTap(p,(t,el,mv)=>{if(mv){const s=t&&t.closest&&t.closest('.dds');if(s)this.put(el,s)}else this.put(el,document.querySelector(`.dds.${el.dataset.k}:not(.ok)`))}));
  mood('idle');talk('Nước sắp tràn vào làng rồi! Bé đặt bao đất và cọc tre vào đúng chỗ trống trên đê nhé!',null,'Đắp đê chặn nước!')},
 put(p,s){if(this.lock||!s||s.classList.contains('ok')||!p.isConnected)return;
  if(s.dataset.k===p.dataset.k){s.classList.add('ok');p.remove();this.left--;WR=0;$('ddw').style.setProperty('--w',(this.left/this.n).toFixed(2));sparkle(s);note(520+(this.n-this.left)*60,.12);
   if(this.left<=0){this.lock=true;mood('happy','hop');jingle('ok');burst(30);talk('Đê chắn được nước rồi! Cả làng cùng nhau đắp đê giỏi quá!',()=>{if(++this.r>=this.rounds)win();else this.round()})}
   else if(this.left===Math.floor(this.n/2))speak('Nước lùi dần rồi! Cố lên!')}
  else{s.classList.remove('no');void s.offsetWidth;s.classList.add('no');mood('sad','no-no');$('say').textContent=`Chỗ này vừa ${this.SH[s.dataset.k][0]}!`;jingle("no");speak(`Chỗ này vừa với ${this.SH[s.dataset.k][0]} cơ! Bé thử lại nhé!`)}},
 help(){if(this.lock)return;const s=document.querySelector('.dds:not(.ok)');if(!s)return;s.classList.remove('pulse');void s.offsetWidth;s.classList.add('pulse');speak('Bé nhìn hình chỗ trống nhé! Chỗ cao và gầy thì đặt cọc tre! Chỗ tròn và mập thì đặt bao đất!')},
 target(){return !this.lock&&document.querySelector('.ddp')}};
STOPS.push({id:'goi',n:'Gói bánh chưng',ic:'🍃',c:'#15803d'},{id:'ngua',n:'Chọn ngựa bờm đỏ',ic:'🐎',c:'#dc2626'},{id:'de',n:'Đắp đê',ic:'🌊',c:'#0369a1'});
