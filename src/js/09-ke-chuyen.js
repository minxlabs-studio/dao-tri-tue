let HERO={on:false};
function heroDone(i){return !!(S.hero||{})[i]}
function renderHero(){$('hero').classList.toggle('art',ILLON());const hm=$('hMin');if(ILLON()){hm.src='assets/min0.webp';hm.style.display='';$('hMin0').style.display='none'}else{hm.style.display='none'}
 const open=i=>i===0||heroDone(i-1);
 $('hgrid').innerHTML=MISSIONS.map((m,i)=>`<button class="hcard ${open(i)?'':'lock'} ${heroDone(i)?'done':''}" data-hm2="${i}" ${open(i)?'':'disabled'} aria-label="${m.n}"><span class="hth" style="${ILLON()?`background-image:url('${m.img||hU(HIMG.scene[m.sc])}')`:''}"></span><b>${i+1}</b>${heroDone(i)?'<i>⭐</i>':open(i)?((S.hstep||{})[i]>0?'<i class="hgo">▶️</i>':''):'<i>🔒</i>'}<small>${m.n}</small></button>`).join('')
  +`<button class="hcard bonus" data-hm2="team" aria-label="Túi quà Việt Nam"><span class="hth" style="${ILLON()?`background-image:url('${hU(HIMG.scene[0])}')`:''}"></span><b>🎁</b><small>Túi quà Việt Nam</small></button>`
  +`<button class="hcard bonus" data-hm2="dan" aria-label="Dán hình"><span class="hth" style="${ILLON()?`background-image:url('${hU(HIMG.stk[0])}')`:''}"></span><b>🧩</b><small>Dán hình</small></button>`;
 setTimeout(()=>{if($('hero').classList.contains('on')&&!HERO.on)speak('Chào bé! Mình là siêu nhân Min! Bé chọn một nhiệm vụ để cùng Min giúp các bạn nhé!')},400)}
let hTok=0;
function hQuiz(q,done){const o=$('hq');o.style.backgroundImage=q.bg&&ILLON()?`linear-gradient(rgba(8,24,48,.55),rgba(8,24,48,.7)),url('${hU(q.bg)}')`:'';$('hqt').textContent=q.say;$('hqr').innerHTML=q.ref||'';let w=0,lock=0;const tk=++hTok;
 o.classList.toggle('man',!!(q.man||q.tall));o.classList.toggle('pic',!!q.pic);
 $('hqo').innerHTML=q.opts.map((x,i)=>`<button data-q="${i}" aria-label="${x[1]}">${x[0]}</button>`).join('');o.classList.add('on');$('hst').classList.remove('on');
 killVoice();sSay(q.say);mcShow(q.say);
 HQ_AGAIN=()=>{if(lock||tk!==hTok)return;const h=$('hqo');shuffle([...h.children]).forEach(b=>h.appendChild(b));h.querySelectorAll('button').forEach(z=>z.classList.remove('hint','no'));sSay('Mình nghe lại nhé! '+q.say)};
 const fin=()=>setTimeout(()=>{if(tk!==hTok)return;o.classList.remove('on');hideHand();done&&done()},400);
 o.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(lock||GATE)return;const x=q.opts[+b.dataset.q];if(x[2]){lock=1;jingle('ok');o.querySelectorAll('button').forEach(z=>z.classList.remove('hint'));b.classList.add('good');burst(30);sSay((q.man?x[1]+'. ':'')+(q.yes||'Giỏi quá!'),()=>q.en?sEn(q.en,fin):fin())}
  else{w++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');jingle('no');const g=o.querySelector('button[data-q="'+q.opts.findIndex(y=>y[2])+'"]');
   if(q.man||q.pic){sSay(`${q.man?'':'Đây là '}${x[1]}. ${q.hint||'Bé nhìn lại nhé!'}`);if(w>=2||q.man){g.classList.remove('hint');void g.offsetWidth;g.classList.add('hint')}}
   else if(w===1)sSay(`Đây là ${x[1]}. ${q.hint||'Bé nhìn lại nhé!'}`);
   else{sSay(q.hint||'Bé nhìn thật kỹ rồi thử lại nhé! Bé làm được mà!');g.classList.remove('hint');void g.offsetWidth;g.classList.add('hint')}}})}
const VERT=new Set(['mi1','mi2','mi3','mi6','mi4','mi5','mi7','mi8','mi9','n4','n8','mi10','m1e','m1f','n5','m1h','n6','n7','n2','ux-chao0']),PORT=matchMedia('(max-aspect-ratio:1/1)');function vU(u){const m=/^assets\/([\w-]+)\.webp$/.exec(u);return m&&PORT.matches&&VERT.has(m[1])?'assets/'+m[1]+'-d.webp':u}
function hBg(){const b=$('hstBg'),u=b.dataset.u;if(!u)return;const v=vU(u);b.classList.toggle('vt',v!==u);if(b.getAttribute('src')!==v)b.src=v}PORT.addEventListener?.('change',hBg);
function hSub(L){const t=$('hstT');if(L&&L.startsWith('EN|')&&t.childNodes.length){const e=document.createElement('b');e.className='hen';e.textContent=' '+L.slice(3)+'!';t.append(e);return}t.replaceChildren();if(!L)return;let who='',tx=L;if(L.startsWith('EN|')){who='English';tx=L.slice(3)+'!'}else if(L.includes('|')){[who,tx]=L.split('|')}if(who){const b=document.createElement('b');b.className='hsw';b.textContent=who;t.append(b)}t.append(tx);t.classList.remove('pop');void t.offsetWidth;t.classList.add('pop')}
function hScene(o){killVoice();const h=$('hst');h.classList.toggle('cgon',!!(o.burst&&cgNow()));$('hstBg').dataset.u=ILLON()?hU(o.bg):'';$('hstBg').src='';hBg();$('hstBg').parentElement.style.setProperty('--hb',ILLON()?`url('${hU(o.bg)}')`:'none');h.classList.toggle('nobg',!ILLON());
 const hh=$('hstHero');hh.style.display=o.nohero?'none':'';hh.src=ILLON()&&!o.nohero?hU(HIMG.hero[o.pose||1]):'';hh.className='hhero '+(o.anim||'fly');
 const cl=$('hstCl');if(o.cloud!=null&&ILLON()){cl.src=hU(HIMG.cloud[o.cloud]);cl.style.display=''}else cl.style.display='none';
 if(!o.nohero){h.classList.remove('intro');$('hstDots').innerHTML=''}
 hSub(o.lines[0]);h.classList.add('on');$('hstGo').classList.remove('ready');
 let k=0;const tk=++hTok;const nx=()=>{if(!h.classList.contains('on')||tk!==hTok)return;if(k>=o.lines.length){$('hstGo').classList.add('ready');setTimeout(()=>{if(h.classList.contains('on')&&tk===hTok)$('hstGo').click()},o.burst?2200:900);return}const L=o.lines[k++];hSub(L);if(L.startsWith('EN|')){STSPEAK=1;try{speakEn(L.slice(3),()=>setTimeout(nx,350))}finally{STSPEAK=0}}else sSay(L.split('|').pop(),()=>setTimeout(nx,250))};setTimeout(nx,500);
 HERO.next=o.next;if(o.burst)setTimeout(()=>{burst(60);jingle('win')},300)}
const INTRO=[
 {bg:'062755_ae23102b-5046-4b90-860e-38d8d02e9e96',lines:['Ngày xửa ngày xưa, thời vua Hùng dựng nước, có một ngôi làng nhỏ bên sông Hồng.','Ở đó có một chú mèo cam tên là Min.']},
 {bg:'062756_ce6855fb-3f94-4477-8cf5-dbed76b38327',lines:['Min là chú mèo dũng cảm, thích giúp mọi người.']},
 {bg:'assets/q6.webp',lines:['Ông bà kể cho Min nghe sáu truyện cổ tích của người Việt.','Các nhân vật trong truyện đang cần Min giúp!']},
 {bg:'assets/title.webp',lines:['Min đeo mặt nạ xanh và áo choàng đỏ.','Siêu nhân Min lên đường!','Bé cùng Min vào truyện cổ tích nhé!']}];
function playIntro(done){let i=0;const pg=()=>{if(i>=INTRO.length){$('hst').classList.remove('on','intro');$('hstDots').innerHTML='';S.seen.intro=1;save();done&&done();return}
  const o=INTRO[i++];hScene({bg:o.bg,nohero:1,lines:o.lines,burst:i===INTRO.length,next:pg});$('hstDots').innerHTML=INTRO.map((_,k)=>`<i class="${k<i?'on':''}"></i>`).join('')};
 $('hst').classList.add('intro');pg()}
function startMission(i,from){$('hst').classList.remove('intro');$('hstDots').innerHTML='';if(i==='dan'){HERO={on:true,m:'dan',gi:0,g:['dan']};return heroPlay()}
 const m=MISSIONS[i];if(m.steps){if((S.hsv||0)<59){S.hstep={};S.hsv=59;save()}if(S.hsv<71){S.hstep={};S.hsv=71;save()}if(S.hsv<73){S.hstep={};S.hsv=73;save()}if(S.hsv<78){S.hstep={};S.hsv=78;save()}if(S.hsv<65){if(S.hstep&&S.hstep[0]>16)S.hstep[0]-=2;S.hsv=65;save()}const k=from!=null?from:((S.hstep||{})[i]||0);HERO={on:true,m:i,gi:0,g:m.g,steps:m.steps.slice(k),si:k};for(let j=k-1;j>=0;j--)if(m.steps[j].s){HERO.lastBg=m.steps[j].s.bg;break}return runStep()}
 HERO={on:true,m:i,gi:0,g:m.g};const pre=(m.pre||[]).slice();
 const go=()=>{const p=pre.shift();if(p)hScene({bg:p.bg,nohero:1,lines:p.lines,next:go});else hScene({bg:m.introBg||HIMG.scene[m.sc],nohero:1,lines:m.intro,next:()=>m.q0?hQuiz({bg:m.introBg||HIMG.scene[m.sc],...m.q0},heroPlay):heroPlay()})};go()}
function heroLevel(id){if(HERO.lv)return HERO.lv;if(HERO.m==='dan')return Math.min(MAXL,S.lv.dan||1);return HERO.m<2?1:HERO.m<4?2:3}
function heroPlay(){$('hst').classList.remove('on');const id=HERO.g[HERO.gi];cur=id;
 if(id==='dan')DAN_FORCE=HERO.m==='dan'?null:MISSIONS[HERO.m].dan;
 const st=STOPS.find(x=>x.id===id);if(st)document.documentElement.style.setProperty('--sky',`color-mix(in srgb, ${st.c} 35%, white)`);
 play(heroLevel(id))}
function stageStarts(m){const st=MISSIONS[m].steps,a=[0];st.forEach((x,i)=>{if(x.brk&&i+1<st.length)a.push(i+1)});return a}
function stageMap(m){const M=MISSIONS[m],ST=stageStarts(m),N=ST.length,far=heroDone(m)?1e9:((S.hstep||{})[m]||0),steps=M.steps;
 let cur=0;while(cur<N-1&&far>=ST[cur+1])cur++;
 const thumb=j=>{for(let k=ST[j];k<steps.length;k++)if(steps[k].s)return steps[k].s.bg;return HIMG.scene[M.sc]};
 let o=$('stgm');if(!o){o=document.createElement('div');o.id='stgm';document.body.appendChild(o)}
 let bg=M.map||(ILLON()?hU(HIMG.scene[M.sc]):'');o.classList.toggle('mapart',!!M.map);
 const draw=()=>{const land=innerWidth>innerHeight,cols=land?4:2,rows=Math.ceil(N/cols);if(M.map)bg=land&&M.mapL?M.mapL:M.map;
  const pos=ST.map((_,j)=>{const r=Math.floor(j/cols),c0=j%cols,c=r%2?cols-1-c0:c0;const jx=land?0:(r%2?-4:4);return[(c+.5)/cols*100+jx,(r+.5)/rows*100]});
  // smooth road through the stops (Catmull-Rom to Bezier)
  let d=`M${pos[0][0]} ${pos[0][1]}`;for(let k=0;k<pos.length-1;k++){const p0=pos[k-1]||pos[k],p1=pos[k],p2=pos[k+1],p3=pos[k+2]||p2;
   d+=` C${p1[0]+(p2[0]-p0[0])/6} ${p1[1]+(p2[1]-p0[1])/6} ${p2[0]-(p3[0]-p1[0])/6} ${p2[1]-(p3[1]-p1[1])/6} ${p2[0]} ${p2[1]}`}
  const doneP=heroDone(m)?1:cur/(N-1);
  o.innerHTML=`<div class="smbg" style="${bg?`background-image:url('${bg}')`:''}"></div><div class="smshade"></div>
  <div class="smbar"><button class="smx" aria-label="Về bản đồ"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="smtt"><b>${M.n}</b><small>${heroDone(m)?N:cur} / ${N} chặng</small></div></div>
  <div class="smap"><svg class="smroad" viewBox="0 0 100 100" preserveAspectRatio="none">
   <path d="${d}" class="r0"/><path d="${d}" class="r1"/><path d="${d}" class="r2" pathLength="1" style="stroke-dasharray:${doneP} 1"/><path d="${d}" class="r3"/></svg>
  ${ST.map((_,j)=>{const done=heroDone(m)||j<cur,lock=!heroDone(m)&&j>cur,isCur=!done&&!lock,[e,n]=(M.stg||[])[j]||['⭐','Chặng '+(j+1)];const t='';
   return `<button class="smst ${done?'done':''} ${lock?'lock':''} ${isCur?'cur':''}" data-sj="${j}" aria-label="Chặng ${j+1}: ${n}" style="left:${pos[j][0]}%;top:${pos[j][1]}%">
    <span class="smring"><span class="smimg" style="${t?`background-image:url('${t}')`:''}">${t?'':/^[\w-]+$/.test(e)?`<img src="assets/${e}.webp" alt="" draggable="false">`:e}</span></span>
    <b class="smn">${j+1}</b>${done?'<i class="smb">⭐</i>':lock?'<i class="smb lk">🔒</i>':''}
    ${isCur?`<img class="smmin" src="assets/min1.webp" alt="">${cgImg('smcg')}`:''}<small class="sml">${n}</small></button>`}).join('')}</div>`;
  o.querySelector('.smx').addEventListener('click',()=>{killVoice();o.classList.remove('on');removeEventListener('resize',draw)});
  o.querySelectorAll('.smst').forEach(b=>b.addEventListener('click',()=>{const j=+b.dataset.sj;killVoice();
   if(b.classList.contains('lock')){b.animate&&b.animate([{translate:'0 0'},{translate:'6px 0'},{translate:'-6px 0'},{translate:'0 0'}],{duration:300});sSay('Bé chơi xong chặng trước rồi mới mở chặng này nhé!');return}
   SFX.tap();crumb('stagemap',j);o.classList.remove('on');removeEventListener('resize',draw);startMission(m,ST[j])}))};
 draw();addEventListener('resize',draw);o.classList.add('on');
 setTimeout(()=>{if(o.classList.contains('on'))sSay(cur?'Bé chơi tiếp chặng có Min đang chờ nhé! Bé cũng có thể chơi lại chặng đã có sao.':'Bé chạm vào chặng đầu tiên để bắt đầu nhé!')},350)}
function stageChoice(){const m=HERO.m,M=MISSIONS[m],ST=stageStarts(m),N=ST.length;let k=0;ST.forEach((x,i)=>{if(x<=HERO.si)k=i});k=Math.max(1,k);
 const [e,n]=(M.stg||[])[k]||['⭐','Chặng '+(k+1)],pic=/^[\w-]+$/.test(e)?`<img src="assets/${e}.webp" alt="" draggable="false">`:`<i>${e}</i>`;
 const o=document.createElement('div');o.id='stgc';let ok=false;
 o.innerHTML=`<div class="sgbox"><div class="sgtop"><b>Xong chặng ${k}!</b><span class="sgst">${ST.map((_,i)=>`<i class="${i<k?'on':''}">★</i>`).join('')}</span></div>
  <button class="sggo" aria-label="Chơi tiếp"><span class="sgpic">${pic}<img class="sgmin" src="assets/min1.webp" alt="" draggable="false">${cgImg('sgcg')}</span><span class="sgtx"><b>Chơi tiếp</b><small>Chặng ${k+1}: ${n}</small></span></button>
  <button class="sgno" aria-label="Nghỉ">Nghỉ, về nhà</button></div>`;
 const t0=Date.now(),out=(lab,f)=>{killVoice();crumb('stage',lab);document.body.classList.remove('sgon');o.remove();f()};
 const ask=()=>{ok=false;sSay('Bé muốn chơi tiếp, hay nghỉ một chút?',()=>{ok=true})};
 // going on is always safe, so it opens at once; leaving waits until the question has been read
 o.querySelector('.sggo').addEventListener('click',()=>{if(Date.now()-t0<700)return;SFX.tap();out('Chơi tiếp',()=>{HERO.on=true;runStep()})});
 o.querySelector('.sgno').addEventListener('click',()=>{if(!ok&&Date.now()-t0<6000)return;out('Nghỉ',()=>{$('hst').classList.remove('on');show('hero')})});
 document.body.classList.add('sgon');document.body.appendChild(o);ask()}
function runStep(){const st=HERO.steps.shift();if(!st){crumb('exit');return heroFinish(MISSIONS[HERO.m],HERO.m)}HERO.si=(HERO.si||0)+1;crumb('step',HERO.si);if((st.g||st.q)&&HERO.si>1){try{S.hstep=S.hstep||{};if((S.hstep[HERO.m]||0)<HERO.si-1){S.hstep[HERO.m]=HERO.si-1;save()}}catch(e){}}
 try{[st,HERO.steps[0]].forEach(x=>{if(!x)return;const L=x.s?x.s.lines:x.brk?x.brk.lines:x.q?[x.q.say,x.q.yes]:[];L.forEach(l=>l&&prefetchVoice(String(l).split('|').pop()))})}catch(e){}
 if(st.s){HERO.lastBg=st.s.bg;hScene({bg:st.s.bg,nohero:1,lines:st.s.lines,next:runStep})}
 else if(st.q)hQuiz({bg:st.q.bg||HERO.lastBg,...st.q},runStep);
 else if(st.brk){const m=HERO.m;S.hstep=S.hstep||{};S.hstep[m]=Math.max(S.hstep[m]||0,HERO.si);save();HERO.on=false;hScene({bg:st.brk.bg,nohero:1,burst:1,lines:st.brk.lines,next:()=>stageChoice()})}
 else if(st.g){HERO.g=[st.g];HERO.gi=0;HERO.lv=st.l||1;HERO.th=st.t||null;HERO.mx=st.mx||0;if(A[st.g]&&st.o!=null)A[st.g].off=st.o;heroPlay()}}
function heroWon(){burst(40);jingle('win');const m=HERO.m;HERO.gi++;
 if(m==='dan'){S.lv.dan=Math.min(MAXL,(S.lv.dan||1)+1);save();HERO.on=false;hScene({bg:HIMG.stk[(S.lv.dan+2)%4],pose:2,anim:'cheer',lines:['Bé giỏi quá!'],burst:1,next:()=>{$('hst').classList.remove('on');show('hero')}});return}
 const M=MISSIONS[m];
 if(M.steps){S.hstep=S.hstep||{};S.hstep[m]=HERO.si;save();return runStep()}
 if(HERO.gi<HERO.g.length){{const md=Array.isArray(M.mid)?M.mid[HERO.gi-1]:M.mid;hScene(md?{bg:md.bg,nohero:1,lines:md.lines,next:()=>md.quiz?hQuiz({bg:md.bg,...md.quiz},heroPlay):heroPlay()}:{bg:HIMG.scene[M.sc],nohero:1,lines:['Giỏi lắm! Còn một thử thách nữa!'],next:heroPlay})};return}
 heroFinish(M,m)}
function heroFinish(M,m){if(S.hstep)S.hstep[m]=0;S.hero=S.hero||{};S.hero[m]=1;save();HERO.on=false;
 hScene({bg:M.winBg||HIMG.scene[M.sc],nohero:1,burst:1,lines:[...M.win,...(M.fin||(M.after?[]:['Nhiệm vụ hoàn thành! Siêu nhân Min cảm ơn bé!']))],next:()=>{const fin=()=>{$('hst').classList.remove('on');show('hero')};if(M.after){const AF=[].concat(M.after);const nx=()=>{const x=AF.shift();const last=!AF.length;hScene({bg:x.bg,nohero:1,burst:last,lines:last?x.lines.concat(['Nhiệm vụ hoàn thành! Siêu nhân Min cảm ơn bé!']):x.lines,next:last?fin:nx})};nx()}else fin()}})}
const BEATS=[{bg:'assets/s2.webp',lines:['Nước bắt đầu rút!']},{bg:'assets/s1.webp',lines:['Sơn Tinh và dân làng cùng đắp đê giữ làng!']},{bg:'assets/q3.webp',lines:['Nước trong trở lại!','Thủy Tinh xin lỗi!']},{bg:'assets/mi3.webp',lines:['Vua Hùng mở tiệc mừng cả làng!']},{bg:'assets/s3.webp',lines:['Cả làng cùng ăn bánh chưng!','Min học được điều hay! Cả làng đoàn kết sẽ giữ được đê!']}];
function playBeat(){if(!S.pendBeat)return;S.pendBeat=0;const b=BEATS[S.beat0||0];if(!b||!ILLON()){save();return}S.beat0=(S.beat0||0)+1;save();HERO.on=false;hScene({bg:b.bg,nohero:1,burst:S.beat0>=BEATS.length,lines:b.lines,next:()=>{$('hst').classList.remove('on')}})}
function showTeam(){let t=$('team');if(!t){t=document.createElement('div');t.id='team';$('hero').appendChild(t)}
 t.innerHTML=`<button class="tback" data-tb="1" aria-label="Quay lại">◀</button><h3>Túi quà Việt Nam</h3><div class="tg">${MONS.map((n,i)=>`<button class="tm ${heroDone(i)?'':'lk'}" data-tm="${i}" style="${ILLON()?`background-image:url('${hU(HIMG.scene[i])}')`:''}" aria-label="${n}"><i>${heroDone(i)?GIFE[i]:'🔒'}</i>${heroDone(i)?'<small>'+n+'</small>':''}</button>`).join('')}</div>`;
 t.classList.add('on');speak('Đây là Túi quà Việt Nam!')}
$('hstGo').onclick=e=>{e.stopPropagation();if(!$('hstGo').classList.contains('ready'))return;SFX.tap();const f=HERO.next;HERO.next=null;f&&f()};

