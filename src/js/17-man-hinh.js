/* ---------- screens ---------- */
function show(id){PA=null;if(id!=='splash')SFX.whoosh();hideHand();armHint(id==='act'?(PL<=2?3500:9000):5000);document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id===id));scrollTo(0,0);
  if(id!=='act')try{speechSynthesis.cancel()}catch(e){}
  if(id==='hero'){$('hst').classList.remove('on');renderHero()}if(id==='home'){renderMap();if(!$('story').classList.contains('on')&&bgmOn)setTimeout(()=>{if($('home').classList.contains('on')&&!$('story').classList.contains('on'))speak(GUIDE.home)},700)}if(id==='dict'){renderDict();setTimeout(()=>speak('Bé chạm vào hình để nghe tên tiếng Việt và tiếng Anh nhé!'),200)}if(id==='book'){renderBook();speak(GUIDE.book)}if(id==='room'){renderRoom();speak('Phòng của Min nè! Bé chọn đồ cho Min mặc nhé!')}}
function renderMap(){
  if(!islOpen(S.isl||0))S.isl=0;const ii=S.isl||0,I=ISLANDS[ii];const ids=I.stops,pos=islPos(ii,ids.length);mapFit();
  $('isl').innerHTML=ISLANDS.map((J,k)=>`<button style="${REMOTE?`--th:url('${ART['isl'+k]}')`:''}" class="${k===ii?'sel':''} ${islOpen(k)?'':'lock'} ${islDone(k)?'star':''}" data-isl="${k}"><span>${islOpen(k)?J.ic:'🔒'}</span>${J.n.replace('Đảo ','')}</button>`).join('');
  $('map').style.background=I.sea;$('land0').setAttribute('fill',I.land[0]);$('land1').setAttribute('fill',I.land[1]);
  $('islName').textContent=`${I.n} · ${Math.min(islCleared(ii),islNeed(ii))}/${islNeed(ii)} ⭐`;
  $('deco').innerHTML=I.deco.map(d=>`<span class="deco ${d[3]}" style="left:${d[1]}%;top:${d[2]}%;font-size:clamp(26px,7vw,40px)">${d[0]}</span>`).join('')+`<span class="deco sway fr" style="left:76%;top:7%;font-size:clamp(40px,11vw,60px)">${REMOTE&&ART['fr'+ii]?`<img src="${ART['fr'+ii]}" alt="" onerror="this.outerHTML='${I.fr[0]}'">`:I.fr[0]}</span>`;
  mapArt(ii);music(ii);
  const minL=Math.min(...ids.map(id=>unlocked(id)));
  {const ni=Math.max(0,ids.findIndex(id=>unlocked(id)===minL)),np=mp(pos[ni]),ai0=Math.max(0,ids.indexOf(S.atId)),f=$('friend');
   let sd=np[0]<50?1:-1;if(ai0===ni)sd=-sd;
   if(mapL()){f.style.left=`calc(${np[0]}% + ${sd*15}vmin)`;f.style.top=`calc(${np[1]}% + 3vmin)`}else{f.style.left=`calc(${np[0]}% + ${sd*17}vmin)`;f.style.top=`calc(${np[1]}% + 3vmin)`}
   f.dataset.next=ids[ni];f.setAttribute('aria-label','Hỏi '+I.fr[1]);
   f.innerHTML=(REMOTE&&ART['fr'+ii]?`<img src="${ART['fr'+ii]}" alt="" draggable="false" onerror="this.outerHTML='<div class=fe>${I.fr[0]}</div>'">`:`<div class="fe">${I.fr[0]}</div>`)+`<span class="need">${islDone(ii)?'⭐':'💬'}</span>`}
  $('stops').innerHTML=ids.map((id,i)=>{const s=STOPS.find(x=>x.id===id),u=unlocked(id);return `<button class="stop ${u===minL&&u<=MAXL?'next':''}" data-stop="${id}" style="left:${mp(pos[i])[0]}%;top:${mp(pos[i])[1]}%;--c:${s.c};--dl:${i*.12}s">${u>MAXL?'<span class="crown">👑</span>':''}<span class="ic">${stopIc(s)}</span><b>${s.n}</b><span class="lvd">${Array.from({length:MAXL},(_,k)=>`<i class="${k<u-1?'on':''}"></i>`).join('')}</span></button>`}).join('');
  const n=cleared(),r=rankOf(n),nx=RANKS.find(x=>x[0]>n);
  $('rank').innerHTML=`<span class="ic">${r[2]}</span><div style="flex:1"><b>Bé là: ${r[1]} · ⭐ ${n}</b><div class="bar"><i style="width:${nx?(n-r[0])/(nx[0]-r[0])*100:100}%"></i></div><small>${nx?`Thêm ${nx[0]-n} ngôi sao nữa để thành ${nx[1]} ${nx[2]}`:'Bé đã chinh phục cả bốn đảo!'}</small></div>`;
  const ai=Math.max(0,ids.indexOf(S.atId));const mc=$('mapCat');mc.innerHTML=`<svg viewBox="0 0 200 205">${cat('wave')}</svg>`;catAt(mc,pos[ai]);
  $('stickerCount').textContent=S.stickers.length;$('sndBtn').textContent=S.sound?'🔊 Tiếng: bật':'🔈 Tiếng: tắt';$('musBtn').textContent=S.music===false?'🔇 Nhạc: tắt':'🎵 Nhạc: bật';
  $('islName2').textContent=I.n;$('rankMini').innerHTML=`⭐ ${Math.min(islCleared(ii),islNeed(ii))}/${islNeed(ii)}${islDone(ii)?' ✓':''}<span class="rkm"> · ${r[2]} ${r[1]}</span>`;
  $('islPrev').classList.toggle('off',ii<=0);$('islNext').classList.toggle('off',ii>=ISLANDS.length-1);$('islNext').classList.toggle('lock',ii<ISLANDS.length-1&&!islOpen(ii+1));
  if(S.pend!=null&&!$('story').classList.contains('on')){const k=S.pend;S.pend=null;save();
    if(k>=ISLANDS.length)story('Hoan hô! Bé đã tìm đủ bốn ngôi sao. Cầu vồng sáng rực rồi! Min và các bạn cảm ơn bé nhiều lắm!','🐰🐬🐘🐦<br>🌈⭐⭐⭐⭐','Tuyệt vời!',()=>speakEn('You are a star!'));
    else story(`Bé tìm được ngôi sao của ${ISLANDS[k-1].fr[1]} rồi! Cây cầu sang ${ISLANDS[k].n} đã mở. Mình đi tiếp nhé!`,`${ISLANDS[k-1].fr[0]}⭐ ➜ ${ISLANDS[k].ic}`,'Sang đảo mới!',()=>{S.isl=k;save();renderMap()})}
  else if(S.seen.intro&&!S.seen[ii]&&!$('story').classList.contains('on')){S.seen[ii]=1;save();{const bgs=['assets/q1.webp','assets/s2.webp','assets/q2.webp','assets/q4.webp'];
   const PRE0=(MISSIONS[0].pre||[]).slice();const go=()=>{const p=PRE0.shift();if(p)hScene({bg:p.bg,nohero:1,lines:p.lines,next:go});else{$('hst').classList.remove('on');speak('Bé cùng Min chơi thật giỏi để giúp cả làng giữ đê nhé!',()=>speakEn(I.en))}};
   if(ILLON()){hScene({bg:bgs[ii],nohero:1,lines:I.story.split(/(?<=[!.?])\s+/),next:()=>{$('hst').classList.remove('on');speakEn(I.en)}})}
   else story(I.story,`${I.fr[0]} ${I.ic}`,'Đi thôi!',()=>speakEn(I.en))}}
}
function friendTalk(){const ii=S.isl||0,I=ISLANDS[ii],f=$('friend');f.classList.remove('hi');void f.offsetWidth;f.classList.add('hi');SFX.pop&&SFX.pop();
  const nx=document.querySelector(`[data-stop="${f.dataset.next}"]`);
  if(islDone(ii)){const last=ii>=ISLANDS.length-1;speak(last?`Cảm ơn bé đã tìm lại ngôi sao cho mình! Bé giỏi quá!`:`Cảm ơn bé đã tìm lại ngôi sao cho mình! Bé sang đảo tiếp theo chơi nhé!`);if(!last)pointAt($('islNext'));return}
  const need=islNeed(ii)-islCleared(ii);
  speak(`Chào bé! Mình là ${I.fr[1]}. Bé chạm vào hình tròn đang nhấp nháy để chơi nhé! Mỗi lần qua một cấp, bé được một ngôi sao. Đủ sáu ngôi sao là bé tìm lại được ngôi sao cho mình đó!`);
  setTimeout(()=>pointAt(nx),1800)}
function pickIsl(k){if(!islOpen(k)){jingle('no');const need=islNeed(k-1)-islCleared(k-1);return speak(`Bé cần thêm ${need} ngôi sao ở ${ISLANDS[k-1].n} để mở đảo này nhé!`)}
  S.isl=k;save();renderMap();note(660,.15);bi(ISLANDS[k].n,ISLANDS[k].en)}
const mapL=()=>{const m=$('map');return m&&m.clientWidth>m.clientHeight*1.05};
function mapFit(){const m=$('map');if(m){const c=f3on()&&m.clientWidth/m.clientHeight>=1;m.classList.toggle('cont',c);m.style.setProperty('--iw',(m.clientHeight*819/1456)+'px')}}
const mp=p=>f3on()?mpArt(p):mp0(p);
function mpArt(p){const m=$('map'),W=m.clientWidth||innerWidth,H=m.clientHeight||innerHeight,R=819/1456;let iw,ih,ox,oy;
 if(W/H>=1){ih=H;iw=H*R}else if(W/H<R){ih=H;iw=H*R}else{iw=W;ih=W/R}
 ox=(W-iw)/2;oy=(H-ih)/2;return [(ox+p[0]/100*iw)/W*100,(oy+p[1]/100*ih)/H*100]}
const mp0=p=>mapL()?(innerHeight<=520?[100-p[1]+2,41+(p[0]-22)*.68]:[100-p[1]+2,25+(p[0]-22)*.84]):[p[0],20+(p[1]-18)*.8];
let walking=false;
const catAt=(mc,p0)=>{const p=mp(p0),sd=p[0]<50?1:-1;mc.dataset.sd=sd;if(mapL()){mc.style.left=`calc(${p[0]}% + ${sd*15}vmin)`;mc.style.top=`calc(${p[1]}% + 4vmin)`}else{mc.style.left=`calc(${p[0]}% + ${sd*16}vmin)`;mc.style.top=`calc(${p[1]}% + 5vmin)`}};
function goStop(id){
  if(walking)return;const ids=ISLANDS[S.isl||0].stops,i=ids.indexOf(id),pos=islPos(S.isl||0,ids.length)[i],s=STOPS.find(x=>x.id===id);const mc=$('mapCat');
  const enter=()=>{walking=false;mc.classList.remove('walk');open(id)};
  if(S.atId===id){speak(`Đi ${s.n} nào!`);setTimeout(enter,300);walking=true;return}
  walking=true;mc.innerHTML=`<svg viewBox="0 0 200 205">${cat('walk')}</svg>`;mc.classList.add('walk');
  speak(`Theo Min đến ${s.n} nào!`);$('helloTxt').textContent=`Theo Min đến ${s.n} nào!`;
  catAt(mc,pos);S.atId=id;save();setTimeout(enter,1300);
}
function open(id){cur=id;music(Math.max(0,islOf(id)));const st=STOPS.find(s=>s.id===id);document.documentElement.style.setProperty('--sky',`color-mix(in srgb, ${st.c} 35%, white)`);
  const u=unlocked(id);$('lvTitle').textContent=A[id].title;$('lvCat').innerHTML=cat('happy');
  $('lpath').innerHTML=Array.from({length:MAXL},(_,k)=>{const L=k+1,open=L<=u,done=L<u;return `<div class="lnode"><button class="lbtn ${done?'done':''} ${L===u?'now':''}" data-lvl="${L}" ${open?'':'disabled'} aria-label="Cấp ${L}">${open?(done?'★':L):'🔒'}</button><span>Cấp ${L}<br><small>${LVINFO[id][k]}</small></span></div>`}).join('');
  $('trophy').textContent=u>MAXL?'👑 Bé đã qua hết 5 cấp ở đây!':'';
  $('lvSay').textContent=u>MAXL?'Bé chọn cấp nào cũng được!':`Bé chơi cấp ${u} nhé!`;show('levels');speak(u>MAXL?'Bé giỏi quá, chọn cấp nào cũng được!':`Bé chạm vào số ${u} để chơi nhé!`)}
window.__play=(id,L)=>{cur=id;play(L||1)};
function play(L){PL=L;ERR=0;const st=HERO.on&&HERO.steps&&HERO.lastBg&&(/^assets\//.test(HERO.lastBg)||ILLON());$('act').classList.toggle('st',!!st);if(st)$('act').style.setProperty('--stbg',`url('${hU(vU(HERO.lastBg))}')`);$('actTitle').textContent=HERO.on?A[cur].title:`${A[cur].title} · Cấp ${L}`;show('act');A[cur].start()}
function win(){
  if(HERO.on)return heroWon();
  const islBefore=ISLANDS.filter((_,k)=>islDone(k)).length;const before=rankOf(cleared());S.done[cur]=(S.done[cur]||0)+1;let up=false;
  const stars=ERR===0?3:ERR<=2?2:1,hard=ERR>=5;let jump=false;
  if(PL===unlocked(cur)&&PL<=MAXL&&!hard){const step=stars===3&&PL<MAXL?2:1;S.lv[cur]=PL+step;up=true;jump=step===2}
  const after=rankOf(cleared());const islAfter=ISLANDS.filter((_,k)=>islDone(k)).length;
  if(islAfter>islBefore&&islDone(islOf(cur)))S.pend=islOf(cur)+1;
  $('rewTitle').textContent=`Xong cấp ${PL}!`;$('rewStars').innerHTML=[1,2,3].map(i=>`<i class="${i<=stars?'on':''}">⭐</i>`).join('')+`<small>${stars===3?(jump?'Không sai lần nào: nhảy cấp luôn!':'Không sai lần nào!'):hard?'Mình chơi lại cấp này cho giỏi hơn nhé':'Không sai lần nào thì được 3 sao và nhảy cấp'}</small>`;
  $('lvUp').innerHTML=up?(PL<MAXL?`<span class="lvup">Mở khóa cấp ${PL+(jump?2:1)} 🔓</span>`:'<span class="lvup">Qua hết 5 cấp! 👑</span>'):'';
  $('newRank').innerHTML=(after!==before?`<div class="newrank"><span>${after[2]}</span>Danh hiệu mới: ${after[1]}</div>`:'')+(S.pend!=null?`<div class="newrank"><span>⭐</span>Tìm được ngôi sao của ${ISLANDS[islOf(cur)].fr[1]}!</div>`:'')+(ITEMS.some(it=>it[4]===cleared())?`<div class="newrank"><span>🎀</span>Phòng Min có đồ mới!</div>`:'');
  $('nextLvBtn').style.display=PL<MAXL&&PL+1<=unlocked(cur)?'':'none';
  const missing=STICKERS.filter(s=>!S.stickers.includes(s));const st=missing.length?pick(missing):pick(STICKERS);S.stickers.push(st);save();
  $('newSticker').textContent=st;giftReset();$('rewCat').innerHTML=cat('happy');show('reward');jingle('win');burst(60);speak(up&&PL<MAXL?`Bé giỏi quá! Bé đã mở khóa cấp ${PL+(jump?2:1)}!`:'Bé giỏi quá! Min tặng bé một hình dán!',()=>speakEn('Great job!'));
}
let giftT=0;
function giftReset(){const g=$('giftBox');g.style.display='';g.classList.remove('open');$('newSticker').style.display='none';clearTimeout(giftT);giftT=setTimeout(()=>{if($('reward').classList.contains('on')&&g.style.display!=='none')giftOpen()},4500)}
function giftOpen(){const g=$('giftBox');if(g.style.display==='none')return;clearTimeout(giftT);g.classList.add('open');note(523,.1);setTimeout(()=>{g.style.display='none';const n=$('newSticker');n.style.display='';n.style.animation='none';void n.offsetWidth;n.style.animation='pop .5s';burst(40);jingle('ok');speak('Hoan hô bé!')},450)}
$('giftBox').onclick=giftOpen;
function renderBook(){const got=STICKERS.filter(x=>S.stickers.includes(x)).length;$('page').innerHTML=`<div class="bprog"><i style="width:${got/STICKERS.length*100}%"></i><b>${got} / ${STICKERS.length} ⭐</b></div>`+STICKERS.map(s=>`<div class="sl ${S.stickers.includes(s)?'has':'empty'}">${S.stickers.includes(s)?s:'❓'}</div>`).join('')}

