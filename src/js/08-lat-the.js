// 8. Memory cards
A.the={title:'Lật thẻ tìm cặp',rounds:2,
 TH:[[0,1,2,6,10,11,15,16,19,22,27,28,29,30,31,39],[3,9,12,13,18,23,24,25,26],[4,5,7,8,14,17,20,21,32,33,34,35,36,37,38],[5,32,33,34,40,41,42,43,44,45,46]],
 CFG:[null,[['same',2,0],['same',3,0],['same',3,0],['shadow',2,0],['same',4,0]],
  [['same',4,0],['same',4,0],['shadow',3,0],['count',2,0],['same',5,0]],
  [['same',5,0],['shadow',3,0],['same',6,0],['count',3,0],['shadow',4,0],['same',6,0]],
  [['shadow',4,0],['count',3,0],['same',6,0],['shadow',5,0],['count',4,0],['same',7,0]],
  [['same',6,0],['shadow',5,0],['count',4,0],['same',8,0],['shadow',6,0],['count',5,0],['same',8,0]]],
 start(){this.r=0;this.rounds=HERO.on?Math.min(2,this.CFG[PL].length):this.CFG[PL].length;this.th=HERO.on?0:rnd(0,3);this.round()},
 round(){let [mode,pairs,peek]=this.CFG[PL][this.r];const SC=HERO.on&&MISSIONS[HERO.m]&&MISSIONS[HERO.m].cards;if(SC)mode='same';this.mode=mode;this.pairs=pairs;this.th=(this.th+1)%4;
  const pool=SC?shuffle(SC.slice()):shuffle(this.TH[mode==='shadow'?0:this.th].map(i=>EN[i]));const cards=[];
  if(mode==='count'){const nums=shuffle([1,2,3,4,5].slice(0,Math.max(pairs,PL===5?5:4))).slice(0,pairs);
    nums.forEach((n,j)=>{const w=pool[j];cards.push({k:n,w,n,html:`<b class="num">${n}</b><em class="cw">${NUM_EN[n]}</em>`},{k:n,w,n,html:`<span class="cnt c${n}">${Array(n).fill(w[0]).map(x=>`<i>${x}</i>`).join('')}</span>`})})}
  else pool.slice(0,pairs).forEach((w,j)=>cards.push({k:j,w,html:(SC||mode==='shadow'?`<span class="emo">${w[0]}</span>`:pic(w[0],w[1]))+`<em class="cw">${w[1]}</em>`},{k:j,w,html:(SC?`<span class="emo">${w[0]}</span>`:mode==='shadow'?`<span class="shd">${w[0]}</span>`:pic(w[0],w[1]))+`<em class="cw">${w[1]}</em>`}));
  this.cards=shuffle(cards);this.open=[];this.got=0;this.lock=true;this.miss=0;const tok=this.tok=(this.tok||0)+1;{const o=$('cdown');o&&o.remove()}
  $('stage').innerHTML=`<div class="memw"><div class="rnds">${Array.from({length:this.rounds},(_,k)=>`<i class="${k<this.r?'on':k===this.r?'now':''}">${k<this.r?'⭐':k+1}</i>`).join('')}</div><div class="prog memp">${'<i></i>'.repeat(pairs)}</div><div class="mem" id="mem">${this.cards.map((c,i)=>`<button class="mc ${peek?'up':''}" data-mc="${i}" aria-label="thẻ"><span class="bk">${ILLON()?illImg(ILL.min[0],'bkmin'):'⭐'}</span><span class="fr">${c.html}</span></button>`).join('')}</div></div>`;
  memFit();setTimeout(memFit,380);setTimeout(memFit,900);mood('idle');
  const go=()=>{this.lock=false;if(mode==='shadow')talk('Bé tìm hình và cái bóng của nó nhé! Chạm vào một thẻ để lật.',null,'Tìm hình và cái bóng!');
   else if(mode==='count')talk('Bé đếm số hình trên thẻ, rồi tìm thẻ số giống vậy nhé!',null,'Đếm hình, tìm số!');
   else talk('Bé lật hai thẻ giống nhau nhé! Chạm vào một thẻ để lật.',null,'Tìm 2 thẻ giống nhau!')};
  if(peek){const flip=()=>{if(cur!=='the'||tok!==this.tok)return;document.querySelectorAll('.mc').forEach((x,i)=>setTimeout(()=>x.classList.remove('up'),i*40));note(520,.1);setTimeout(go,500)};
   const cd=k=>{if(cur!=='the'||tok!==this.tok)return;const o=$('cdown');if(!k){o&&o.remove();return flip()}let el=o;if(!el){el=document.createElement('div');el.id='cdown';$('stage').appendChild(el)}el.textContent=k;el.classList.remove('go');void el.offsetWidth;el.classList.add('go');note(440+(4-k)*120,.14,'square',.1);$('say').textContent=k+'…';speak(NUMS[k]);setTimeout(()=>cd(k-1),950)};
   talk('Bé nhìn thật kỹ nhé! Min sắp úp thẻ lại rồi đó.',()=>setTimeout(()=>cd(3),Math.max(300,peek-2600)),'Nhìn kỹ nhé! 👀')}
  else go()},
 tap(b){const i=+b.dataset.mc;if(this.lock||b.classList.contains('up'))return;b.classList.add('up');note(700,.12);const c=this.cards[i];this.open.push(i);
  const en=this.mode==='count'?NUM_EN[c.n]:c.w[1];enChip(en);
  if(this.open.length<2){speakEn(en);return}
  const [a,d]=this.open;this.open=[];
  if(this.cards[a].k===this.cards[d].k){this.got++;this.miss=0;document.querySelectorAll(`[data-mc="${a}"],[data-mc="${d}"]`).forEach(x=>{x.classList.add('ok');sparkle(x)});
    const pi=document.querySelectorAll('.memp i')[this.got-1];if(pi)pi.classList.add('on');
    jingle('ok');mood('happy','hop');const done=this.got>=this.pairs;if(done)burst(30);this.lock=done;
    const vi=this.mode==='count'?`Số ${NUMS[c.n]}!`:this.mode==='shadow'?`${cap(c.w[2])}! Đúng là cái bóng rồi!`:`${cap(c.w[2])}!`;
    bi(`${vi} ${done?praise():'Giống nhau rồi!'}`,en,()=>{if(done){if(++this.r>=this.rounds)win();else{const ri=document.querySelectorAll('.rnds i')[this.r-1];if(ri){ri.className='on';ri.textContent='⭐';sparkle(ri)}memWin(this.r,this.rounds);talk('Thêm một bài nữa nhé!',()=>setTimeout(()=>{$('mwin')&&$('mwin').remove();if(cur==='the')this.round()},500),'Thêm một vòng nữa! ⭐')}}})}
  else{this.lock=true;this.miss++;speakEn(en);setTimeout(()=>{document.querySelectorAll(`[data-mc="${a}"],[data-mc="${d}"]`).forEach(x=>x.classList.remove('up'));this.lock=false;mood('idle')},1200)}},
 target(){if(this.lock)return null;const up=[...document.querySelectorAll('.mc.up:not(.ok)')];
  if(up.length===1){const i=+up[0].dataset.mc,k=this.cards[i].k;const j=this.cards.findIndex((x,m)=>x.k===k&&m!==i);return document.querySelector(`[data-mc="${j}"]`)}
  return document.querySelector('.mc:not(.up)')}};
function memWin(r,n){const o=document.createElement('div');o.id='mwin';
 o.innerHTML=`<div class="mwc">${ILLON()?`<img src="${illU(ILL.min[1])}" alt="">`:'🎉'}<b>Bé thắng rồi!</b><span>${'⭐'.repeat(r)}${'☆'.repeat(n-r)}</span><small>Vòng ${r} / ${n}</small></div>`;
 $('stage').appendChild(o);burst(50);jingle('win');mood('happy','hop')}

