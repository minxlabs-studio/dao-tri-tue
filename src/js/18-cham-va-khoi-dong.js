/* ---------- events ---------- */
// Two-finger pinch: Safari zooms the page or jumps to the tab overview, which cuts the sound. Keep the page at one size.
['gesturestart','gesturechange'].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false});
// A child often rests one finger on the screen; browsers then skip the click for the other finger.
const TD={};let tSup=null;
document.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;TD[e.pointerId]={x:e.clientX,y:e.clientY,multi:Object.keys(TD).length>0}},true);
document.addEventListener('pointercancel',e=>{delete TD[e.pointerId]},true);
document.addEventListener('pointerup',e=>{if(e.pointerType!=='touch')return;const d=TD[e.pointerId];delete TD[e.pointerId];
  if(!d||!d.multi||Math.hypot(e.clientX-d.x,e.clientY-d.y)>30)return;
  const el=document.elementFromPoint(e.clientX,e.clientY);const b=el&&el.closest('button,[data-r]');if(!b||b.disabled)return;
  tSup={b,t:Date.now()};b.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:e.clientX,clientY:e.clientY}))},true);
document.addEventListener('click',e=>{if(e.isTrusted&&tSup&&Date.now()-tSup.t<700&&tSup.b.contains(e.target)){e.stopImmediatePropagation();e.preventDefault()}},true);
document.addEventListener('click',e=>{
  if(!viVoice)findVoice();
  const r=e.target.closest('[data-r]');if(r&&cur==='to'&&$('act').classList.contains('on'))return A.to.fill(r);
  const t=e.target.closest('button');if(!t)return;
  if(GATE&&t.closest('#stage')&&t.id!=='earBtn')return;
  SFX.tap();
  if(t.dataset.go)return show(t.dataset.go);
  if(t.dataset.stop!==undefined)return goStop(t.dataset.stop);
  if(t.id==='friend')return friendTalk();
  if(t.dataset.isl!==undefined)return pickIsl(+t.dataset.isl);
  if(t.dataset.it!==undefined)return tapItem(+t.dataset.it);
  if(t.id==='stB'){$('story').classList.remove('on');const f=storyNext;storyNext=null;f&&f();return}
  if(t.dataset.g!==undefined&&A[cur]&&A[cur].tap)return A[cur].tap(t);
  if(t.dataset.mc!==undefined)return A.the.tap(t);
  if(t.dataset.tb!==undefined){$('team').classList.remove('on');return}
   if(t.dataset.tm!==undefined){speak(heroDone(+t.dataset.tm)?'Min nhận được món quà này!':'Bé chơi tiếp để nhận quà nhé!');return}
   if(t.dataset.hm2!==undefined){const v=t.dataset.hm2;return v==='team'?showTeam():v!=='dan'&&MISSIONS[+v].steps?stageMap(+v):startMission(v==='dan'?'dan':+v)}
  if(t.dataset.ds!==undefined)return A.dan.tap(t);
  if(t.dataset.dt!==undefined)return A.dan.pick(t);
  if(t.dataset.bl!==undefined)return A.bong.tap(t);
  if(t.dataset.hm!==undefined)return A.nha.tap(t);
  if(t.dataset.bk!==undefined)return A.mau.tap(t);
  if(t.dataset.lvl)return play(+t.dataset.lvl);
  if(t.dataset.cat!==undefined){dcat=+t.dataset.cat;renderDict();const c=DICT[dcat];return speak(c.n)}
  if(t.dataset.w!==undefined)return zoomWord(DICT[dcat].it[+t.dataset.w]);
  if(t.dataset.ap!==undefined)return A.tao.tap(t);
  if(t.dataset.fi!==undefined)return A.ao.tap(t);
  if(t.dataset.bu!==undefined)return A.rung.tap(t);
  if(t.dataset.sh!==undefined)return A.xep.tap(t);
  if(t.dataset.k!==undefined)return A.nhac.tap(t);
  if(t.dataset.en!==undefined||t.dataset.ml!==undefined||t.dataset.mr!==undefined)return A.anh.tap(t);
  if(t.dataset.pic||t.dataset.pal!==undefined||t.dataset.tool)return A.to.tap(t);
});
{const bk=$('backLv');let bt=0,held=0;const out=()=>{if(HERO.on||cur==='dan'){HERO.on=false;$('hst').classList.remove('on');crumb('exit');return show('hero')}open(cur)};
 const up=()=>{clearTimeout(bt);bk.classList.remove('hold')};
 bk.addEventListener('pointerdown',()=>{if(!HERO.on)return;held=0;bk.classList.add('hold');clearTimeout(bt);bt=setTimeout(()=>{held=1;up();out()},900)});
 ['pointerup','pointercancel','pointerleave'].forEach(e=>bk.addEventListener(e,up));
 bk.onclick=()=>{if(HERO.on){if(!held&&bk.animate)bk.animate([{rotate:'0deg'},{rotate:'-14deg'},{rotate:'12deg'},{rotate:'0deg'}],{duration:300});held=0;return}out()}}
function vLabels(){$('cuteBtn').textContent=S.cute?'Kiểu giọng: dễ thương':'Kiểu giọng: tự nhiên';$('slowBtn').textContent=(S.rate||.92)<.85?'Tốc độ: chậm':'Tốc độ: vừa'}
$('viSel').onchange=e=>{S.viName=e.target.value;save();findVoice();speak('Chào bé, mình là mèo Min!')};
$('enSel').onchange=e=>{S.enName=e.target.value;save();findVoice();speakEn('Hello! I am a cat.')};
$('cuteBtn').onclick=()=>{S.cute=!S.cute;save();vLabels();speak('Chào bé, mình là mèo Min!')};
$('slowBtn').onclick=()=>{S.rate=(S.rate||.92)<.85?.92:.78;save();vLabels();speak('Chào bé, mình là mèo Min!')};
$('testBtn').onclick=()=>speak('Chào bé, mình là mèo Min!',()=>speakEn('Hello! I am a cat.'));
vLabels();
$('sayBtn').onclick=()=>{if((cur==='anh'||cur==='bong')&&A[cur].replay&&!lastSay)return A[cur].replay();speak(lastSay)};
$('againBtn').onclick=()=>play(PL);
$('nextLvBtn').onclick=()=>play(Math.min(PL+1,Math.max(1,unlocked(cur))));
$('sndBtn').onclick=()=>{S.sound=!S.sound;save();if(!S.sound&&bgm)bgm.pause();renderMap();if(!S.sound)try{speechSynthesis.cancel()}catch(e){}};
findVoice();setTimeout(findVoice,800);
let deferredInstall=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;$('installBtn').style.display=''});
$('installBtn').onclick=async()=>{if(!deferredInstall)return;deferredInstall.prompt();try{await deferredInstall.userChoice}catch(e){}deferredInstall=null;$('installBtn').style.display='none'};
if(matchMedia('(display-mode: standalone)').matches)$('installBox').style.display='none';

// tiny star burst where a finger touches (feels alive for a small child)
addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const em=['⭐','✨','💛'];for(let i=0;i<4;i++){const d=document.createElement('span');d.className='tapsp';d.textContent=em[i%3];d.style.left=e.clientX-6+'px';d.style.top=e.clientY-6+'px';
   const a=Math.random()*6.28,r=26+Math.random()*26;d.style.setProperty('--dx',Math.cos(a)*r+'px');d.style.setProperty('--dy',Math.sin(a)*r-14+'px');document.body.appendChild(d);setTimeout(()=>d.remove(),720)}},{passive:true,capture:true});
// self-update: if the server has a newer version than this page, reload once (only on a menu screen, never mid-game)
['pointerdown','click'].forEach(ev=>document.addEventListener(ev,e=>{if(GATE&&e.target.closest&&e.target.closest('#stage,#hqo')&&!e.target.closest('#earBtn')){e.stopImmediatePropagation();if(ev==='click')e.preventDefault()}},true));
const VER=107;
/* ghi lại chỗ đang chơi và lỗi gần nhất, để biết game dừng ở đâu nếu bị văng */
function crumb(k,v){try{const d=JSON.parse(localStorage.getItem('min-dbg')||'{}');if(k==='step'){d.step=v;d.t=Date.now();d.live=1}else if(k==='exit'){d.live=0}else if(k==='err'){(d.err=d.err||[]).push(v);d.err=d.err.slice(-4)}localStorage.setItem('min-dbg',JSON.stringify(d))}catch(e){}}
addEventListener('error',e=>crumb('err',VER+' '+String(e.message).slice(0,90)+' @'+(e.lineno||0)));addEventListener('unhandledrejection',e=>crumb('err',VER+' P '+String(e.reason&&e.reason.message||e.reason).slice(0,90)));
try{const d=JSON.parse(localStorage.getItem('min-dbg')||'{}'),tg=document.getElementById('verTag');let x='';if(d.live&&d.step!=null)x+=' · dừng ở bước '+d.step;if(d.err&&d.err.length)x+=' · lỗi: '+d.err[d.err.length-1];if(x&&tg){tg.textContent+=x;tg.style.maxWidth='92vw'}d.live=0;localStorage.setItem('min-dbg',JSON.stringify(d))}catch(e){}function verCheck(){if(location.protocol!=='https:')return;fetch('sw.js?v='+Date.now(),{cache:'no-store'}).then(r=>r.text()).then(t=>{const m=/daotritue-v(\d+)/.exec(t),n=m?+m[1]:0;const sec=(document.querySelector('section.on')||{}).id;let last=0;try{last=+sessionStorage.getItem('rlv')||0}catch(e){}
  if(n>VER&&last<n&&(sec==='splash'||sec==='home'||(sec==='hero'&&!HERO.on))&&!ovOn()){try{sessionStorage.setItem('rlv',n)}catch(e){}location.reload()}}).catch(()=>{})}
verCheck();document.addEventListener('visibilitychange',()=>{if(!document.hidden)verCheck()});
if('serviceWorker' in navigator&&location.protocol==='https:'){const had=!!navigator.serviceWorker.controller;let rl=false;navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>r.update()).catch(()=>{})}
$('splashCat').innerHTML=cat('happy');armHint(2500);
function fsOn(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
function goFull(on=true){const d=document.documentElement;try{if(on){const f=d.requestFullscreen||d.webkitRequestFullscreen;if(f&&!fsOn()){const r=f.call(d,{navigationUI:'hide'});r&&r.catch&&r.catch(()=>{})}}else{const x=document.exitFullscreen||document.webkitExitFullscreen;if(x&&fsOn())x.call(document)}}catch(e){}}
const fsOK=!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen);
$('playBtn').onclick=()=>{bgmOn=true;goFull();try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}
  if(!S.seen.intro){S.seen.intro=1;save()}cgTouched=0;pickCg();SFX.star();setTimeout(()=>{Object.values(GUIDE).forEach(t=>t&&prefetchVoice(t));['Giỏi quá!','Đúng rồi!','Bé tuyệt vời!','Hoan hô bé!','Bé thông minh quá!','Tiếng Anh là:'].forEach(prefetchVoice)},1200);
  };
