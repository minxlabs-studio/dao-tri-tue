function vgPlan(txt){const out=[];
  for(const sen of String(txt).split(/[!.?]/)){const sk=vgNorm(sen);if(!sk)continue;
   const a=(HERO.m===5&&AV6[sk])||AV[sk];if(a){out.push(AVB+a+'.mp3','|');continue}
   if(!REMOTE||!Object.keys(VG).length)return null;
   if(VS[sk]){out.push(VSB+VS[sk]+'.mp3','|');continue}
   for(const part of sen.split(/[,:;]/)){const w=vgNorm(part).split(' ').filter(Boolean);let i=0;
    while(i<w.length){let j=Math.min(w.length,i+16),hit=null;for(;j>i;j--){const k=w.slice(i,j).join(' ');if(VG[k]){hit=VGB+VG[k]+'.mp3';break}}
      if(!hit)return null;out.push(hit);i=j}
    if(out.length&&out[out.length-1]!=='|')out.push('|')}}
  while(out[out.length-1]==='|')out.pop();
  return out.length?out:null}

/* Web Audio voice: clips are fetched, silence trimmed, and scheduled back to back so a sentence flows */
const BUF={};let vGain=null;window.__wa=()=>waOK();
window.__dbg={AC:()=>AC,getBuf:u=>getBuf(u)};const waOK=()=>{try{return !!(AC&&AC.state==='running'&&!acStuck&&window.fetch)}catch(e){return false}};
function trimBuf(b){const d=b.getChannelData(0),sr=b.sampleRate;let mx=0;for(let i=0;i<d.length;i+=16)mx=Math.max(mx,Math.abs(d[i]));const th=Math.max(.008,mx*.04);
  let s=0,e=d.length-1;while(s<e&&Math.abs(d[s])<th)s++;while(e>s&&Math.abs(d[e])<th)e--;
  s=Math.max(0,s-Math.floor(sr*.015));e=Math.min(d.length,e+Math.floor(sr*.07));const n=AC.createBuffer(b.numberOfChannels,Math.max(1,e-s),sr);
  for(let c=0;c<b.numberOfChannels;c++)n.getChannelData(c).set(b.getChannelData(c).subarray(s,e));return n}
const BUFQ=[];function getBuf(u){const qi=BUFQ.indexOf(u);if(qi>=0)BUFQ.splice(qi,1);BUFQ.push(u);while(BUFQ.length>18)delete BUF[BUFQ.shift()];if(!BUF[u])BUF[u]=fetch(u,{mode:'cors'}).then(r=>{if(!r.ok)throw new Error('http');return r.arrayBuffer()}).then(a=>new Promise((res,rej)=>{const q=AC.decodeAudioData(a,res,rej);if(q&&q.catch)q.catch(rej)})).then(trimBuf).catch(e=>{delete BUF[u];throw e});return BUF[u]}
function prefetchVoice(txt){try{const p=vgPlan(txt);if(p&&waOK())p.forEach(u=>u!=='|'&&getBuf(u).catch(()=>{}))}catch(e){}}
function playWA(list,after,fallback){
  try{speechSynthesis.cancel()}catch(e){}
  if(curClip){try{curClip.pause()}catch(e){}}
  if(!vGain||vGain.context!==AC){vGain=AC.createGain();vGain.gain.value=1;vGain.connect(AC.destination)}
  let done=false,srcs=[],tm=0;const me={pause(){done=true;clearInterval(tm);srcs.forEach(x=>{try{x.stop()}catch(e){}})}};curClip=me;
  const urls=list.filter(u=>u!=='|');const to=setTimeout(()=>{if(!done&&curClip===me&&!srcs.length){done=true;fallback()}},7000);
  Promise.all(urls.map(getBuf)).then(bufs=>{clearTimeout(to);if(done||curClip!==me)return;
    let t=AC.currentTime+.04,k=0;
    for(const u of list){if(u==='|'){t+=.16;continue}const b=bufs[k++],x=AC.createBufferSource();x.buffer=b;x.connect(vGain);x.start(t);srcs.push(x);t+=b.duration+.03}
    duck((t-AC.currentTime)*1000+300);
    // the line ends when the audio clock gets there; a clock that stands still means nothing is heard, so say the line again another way
    const ctx=AC;let seen=ctx.currentTime,still=0;
    tm=setInterval(()=>{if(done||curClip!==me){clearInterval(tm);return}const now=ctx.currentTime;
      if(now>=t+.1){done=true;clearInterval(tm);after&&after()}
      else if(now>seen){seen=now;still=0}
      else if(!document.hidden&&++still>=7){me.pause();if(AC===ctx&&ctx.state==='running')acStuck=true;acKick();fallback()}},100)})
  .catch(()=>{clearTimeout(to);if(!done&&curClip===me){done=true;fallback()}})}
const VEL=new Audio();VEL.preload='auto';let velOk=false;
// iPhone: the side mute switch silences Web Audio. Ask for the 'playback' audio session and keep a silent <audio> looping so voice and effects are heard anyway.
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
const SIL=new Audio();SIL.loop=true;SIL.preload='auto';SIL.setAttribute('playsinline','');let silOk=false;
function silStart(){if((silOk&&!SIL.paused)||!S.sound)return;try{if(!SIL.src){const n=4000,b=new Uint8Array(44+n),dv=new DataView(b.buffer),W=(o,t)=>[...t].forEach((c,i)=>b[o+i]=c.charCodeAt(0));W(0,'RIFF');dv.setUint32(4,36+n,true);W(8,'WAVEfmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);dv.setUint32(24,8000,true);dv.setUint32(28,8000,true);dv.setUint16(32,1,true);dv.setUint16(34,8,true);W(36,'data');dv.setUint32(40,n,true);b.fill(128,44);SIL.src=URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}
  const p=SIL.play();if(p&&p.then)p.then(()=>{silOk=true}).catch(()=>{});else silOk=true}catch(e){}}
['touchend','click'].forEach(ev=>addEventListener(ev,silStart,true));
document.addEventListener('visibilitychange',()=>{if(document.hidden){try{SIL.pause()}catch(e){}silOk=false}else wakeSound()});
addEventListener('pageshow',e=>{if(e.persisted)wakeSound()});
/* iPhone: after the screen locks, a call, or another app/tab, Web Audio may stay paused, or claim 'running' while its clock stands still (WebKit bugs 263627, 276687).
   acKick = suspend + resume. If a tap with a kick did not help either, the next tap builds a new AudioContext. */
let acStuck=false,acSeen=-1,acTry=0;
function acKick(){const c=AC;if(!c)return;const go=()=>{try{const q=c.resume();q&&q.catch&&q.catch(()=>{})}catch(e){}};
  try{if(c.state==='running'){const q=c.suspend();q&&q.then?q.then(go,go):go()}else go()}catch(e){go()}}
function bgmWake(){if(bgm&&bgmOn&&bgm.paused&&bgm.src&&S.sound&&S.music!==false)try{const q=bgm.play();q&&q.catch&&q.catch(()=>{})}catch(e){}}
function wakeSound(){acSeen=-1;if(AC)acKick();silStart();bgmWake();try{curClip&&curClip.wake&&curClip.wake()}catch(e){}}
setInterval(()=>{if(!AC||document.hidden)return;const t=AC.currentTime;
  if(AC.state==='running'){if(t>acSeen&&acSeen>=0){acStuck=false;acTry=0}else if(t===acSeen&&!acStuck){acStuck=true;acKick()}}acSeen=t},1000);
['touchend','click'].forEach(ev=>addEventListener(ev,()=>{bgmWake();if(!AC||(AC.state==='running'&&!acStuck))return;
  const n=Date.now();if(!acTry){acTry=n;acKick();return}
  if(n-acTry<1500){if(AC.state!=='running')acKick();return}
  if(BLOW.stream)return;
  const old=AC;try{AC=new (window.AudioContext||window.webkitAudioContext)();acStuck=false;acSeen=-1;acTry=0;const q=AC.resume();q&&q.catch&&q.catch(()=>{})}catch(e){AC=old;return}
  try{const q=old.close();q&&q.catch&&q.catch(()=>{})}catch(e){}},true));
addEventListener('pointerdown',()=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume()}catch(e){}},{capture:true});
// iPhone counts a touch as permission to play only when the finger lifts, so unlock the shared voice element there and retry until it has really played
VEL.addEventListener('playing',()=>{velOk=true});
['touchend','click'].forEach(ev=>addEventListener(ev,()=>{if(velOk||!VEL.paused)return;try{VEL.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';const p=VEL.play();p&&p.then&&p.then(()=>{velOk=true},()=>{})}catch(e){}},true));
function playSeq(list,after,fallback){
  if(waOK())return playWA(list,after,()=>playEl(list.filter(u=>u!=='|'),after,fallback));
  return playEl(list.filter(u=>u!=='|'),after,fallback)}
function playEl(list,after,fallback){
  try{speechSynthesis.cancel()}catch(e){}
  if(curClip){try{curClip.pause()}catch(e){}}
  list.forEach(u=>{const w=new Audio();w.preload='auto';w.src=u});
  let i=0,done=false,started=false,wd=0;const me={pause(){done=true;clearTimeout(wd);try{VEL.pause()}catch(e){}},wake(){if(!done&&started&&VEL.paused&&!VEL.ended){const q=VEL.play();q&&q.catch&&q.catch(()=>{})}}};curClip=me;
  const fin=()=>{if(!done){done=true;clearTimeout(wd);after&&after()}};
  const fail=()=>{if(done||curClip!==me)return;if(!started){done=true;clearTimeout(wd);fallback()}else next()};
  const next=()=>{if(done||curClip!==me)return;clearTimeout(wd);if(i>=list.length)return setTimeout(fin,120);
    VEL.onplaying=()=>{started=true;clearTimeout(wd);wd=setTimeout(next,15000)};
    VEL.onended=()=>setTimeout(next,40);VEL.onerror=fail;
    VEL.src=list[i++];const p=VEL.play();if(p&&p.catch)p.catch(fail);
    wd=setTimeout(fail,6000)};
  next()}
const clipKey=t=>String(t).toLowerCase().replace(/[!.?,]/g,'').trim();
let STSPEAK=0;const ovOn=()=>{const a=$('hst'),b=$('hq');return (a&&a.classList.contains('on'))||(b&&b.classList.contains('on'))};
function sSay(t,a){STSPEAK=1;try{speak(t,a)}finally{STSPEAK=0}}
function sEn(w,a){STSPEAK=1;try{speakEn(w,a)}finally{STSPEAK=0}}
function killVoice(){PA=null;gate(0);try{speechSynthesis.cancel()}catch(e){}if(curClip){try{curClip.pause()}catch(e){}}}
// a line that interrupts another (e.g. the child taps "hear again") inherits the interrupted line's callback, so a game never gets stuck waiting
let PA=null;
// answers are locked (and dimmed) while Min is speaking, so a child cannot answer before hearing the question
let GATE=0,gateT=0,gateAt=0;const NOGATE={to:1,nhac:1,viet:1};
function gate(on,ms){clearTimeout(gateT);const was=GATE;GATE=on?1:0;if(!on)try{mcHide()}catch(e){}document.body.classList.toggle('wait',!!on);if(on)gateT=setTimeout(()=>gate(0),ms||8000);else if(was){gateAt=Date.now();const b=document.body;b.classList.remove('rdy');void b.offsetWidth;b.classList.add('rdy');setTimeout(()=>b.classList.remove('rdy'),900)}}
const gateable=()=>{try{return $('hq').classList.contains('on')||($('act').classList.contains('on')&&!NOGATE[cur])}catch(e){return false}};
function speak(txt,after){
  if(ovOn()&&!STSPEAK)return;
  const f0=after||null;
  if(f0||!PA){let ran=0;const w=()=>{if(ran)return;ran=1;if(PA===w)PA=null;gate(0);f0&&f0()};if(f0)PA=w;after=w}else after=PA;
  if(gateable()&&!SOFT)gate(1,Math.min(15000,2500+String(txt).length*140));
  if(!S.sound){setTimeout(after,500);return}
  duck(Math.max(2200,String(txt).length*95));
  const plan=vgPlan(txt);if(!plan)(window.__miss=window.__miss||[]).push(txt);if(plan)return playSeq(plan,after,()=>ttsVi(txt,after));
  if(REMOTE&&!Object.keys(VG).length&&VO_VI[clipKey(txt)])return playClip(VO_VI[clipKey(txt)],after,()=>ttsVi(txt,after));
  ttsVi(txt,after)
}
// iPhone/iPad: the device voice only speaks after it was started once inside a touch, and drops a line spoken right after cancel()
let TTSU=0,ttsKeep=null;
function ttsUnlock(){if(TTSU)return;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;u.lang='vi-VN';speechSynthesis.speak(u);TTSU=1}catch(e){}}
['touchend','click'].forEach(ev=>addEventListener(ev,ttsUnlock,true));
function ttsSay(u){ttsKeep=u;try{const ss=speechSynthesis;if(ss.speaking||ss.pending){ss.cancel();setTimeout(()=>{try{if(ttsKeep!==u)return;ss.resume();ss.speak(u)}catch(e){}},150)}else{try{ss.resume()}catch(e){}ss.speak(u)}}catch(e){}}
function ttsVi(txt,after){
  try{const u=new SpeechSynthesisUtterance(txt);u.lang='vi-VN';if(viVoice)u.voice=viVoice;u.rate=(S.rate||.92);u.pitch=PITCH();
    if(after){let done=false;const go=()=>{if(!done){done=true;after()}};u.onend=go;setTimeout(go,Math.max(1800,txt.length*90))}
    ttsSay(u)}catch(e){after&&setTimeout(after,500)}
}
function talk(txt,after,shown){lastSay=txt;$('enChip').classList.remove('on');$('say').textContent=shown||txt;mcShow(txt);speak(txt,after)}
/* Min hiện ra dẫn chuyện: to ở góc dưới khi nói lời hướng dẫn, nói xong lùi về chỗ nhỏ */
let mcT=0,mcN=0;function mcShow(txt){try{if(SOFT)return;const m=$('mc');if(!m)return;const i=m.firstElementChild,p=(mcN++%3===2)?1:0;if(i.dataset.p!==''+p){i.dataset.p=p;i.src='assets/min'+p+'.webp'}document.body.classList.add('mcOn');clearTimeout(mcT);mcT=setTimeout(mcHide,Math.min(15000,2500+String(txt||'').length*140))}catch(e){}}
function mcHide(){clearTimeout(mcT);document.body.classList.remove('mcOn')}
let AC=null;
function note(f,len=.3,type='triangle',vol=.18,delay=0){
  if(!S.sound)return;
  try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume();
    const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;const t=AC.currentTime+delay;
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+len+.02)}catch(e){}
}
function tone(f,len,type,vol,delay,to){
  if(!S.sound)return;
  try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume();
    const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.setValueAtTime(f,t);
    if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.15,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+len);
    o.connect(g).connect(AC.destination);o.start(t);o.stop(t+len+.03)}catch(e){}}
function noise(len,vol,delay,freq){
  if(!S.sound)return;
  try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const n=Math.floor(AC.sampleRate*len),b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);
    for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
    const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime+(delay||0);s.buffer=b;f.type='bandpass';f.frequency.value=freq||1800;f.Q.value=.8;g.gain.value=vol||.2;
    s.connect(f).connect(g).connect(AC.destination);s.start(t)}catch(e){}}
const SFX={
 ok:()=>{[784,988,1175,1568].forEach((f,i)=>{tone(f,.28,'sine',.13,i*.065);tone(f*2,.14,'triangle',.035,i*.065)});noise(.25,.05,.2,6000)},
 no:()=>{tone(420,.32,'sine',.13,0,230);tone(320,.28,'triangle',.05,.1,190)},
 pop:()=>{noise(.07,.35,0,2200);tone(700,.12,'sine',.12,0,1500)},
 star:()=>{[1319,1568,1976,2637].forEach((f,i)=>tone(f,.35,'sine',.07,i*.05))},
 win:()=>{const m=[523,659,784,1046,0,784,1046,1319];m.forEach((f,i)=>{if(f){tone(f,.32,'triangle',.12,i*.12);tone(f/2,.32,'sine',.08,i*.12)}});
   [1568,1976,2349,2637].forEach((f,i)=>tone(f,.4,'sine',.05,1+i*.06));noise(.6,.04,1,7000)},
 tap:()=>tone(1150,.06,'sine',.045,0,1500),
 whoosh:()=>noise(.28,.06,0,900)};
let ERR=0,WR=0,noRun=0,HQ_AGAIN=null;const MASHR={tieng:1,bo:1,ngua:1,dem:1,ke:1,pz:1,dyke:1,seq:1,rescue:1,mist:1};
// tapping at random: a wrong tap right after the answers light up, twice in a row -> short pause, "Mình nghe lại nhé!", ask again with the answers moved
function mash(){const inQ=$('hq').classList.contains('on');if(!inQ&&!($('act').classList.contains('on')&&A[cur]&&!A[cur].lock))return;WR=0;killVoice();hideHand();gate(1,7000);const c=cur;
  setTimeout(()=>{if(inQ){if($('hq').classList.contains('on')&&HQ_AGAIN)HQ_AGAIN();else gate(0);return}
    if(cur!==c||!$('act').classList.contains('on')||A[c].lock){gate(0);return}
    speak('Mình nghe lại nhé!',()=>{if(cur!==c||!$('act').classList.contains('on')||A[c].lock)return;if(MASHR[c])A[c].round();else lastSay&&speak(lastSay)})},700)}
const jingle=k=>{if(k==='no'){ERR++;WR++;if(Date.now()-gateAt<1500){if(++noRun>=2){noRun=0;setTimeout(mash,60)}}else noRun=1;const w=WR,c=cur;if(w>=2&&!(A[cur]&&A[cur].own))setTimeout(()=>{try{if(WR!==w||cur!==c||!$('act').classList.contains('on')||!A[cur])return;const h=A[cur].help;speak(h?(cur!=='dem'?'Min chỉ cho bé cách làm nhé!':w>=3?'Min làm mẫu cho bé nhé! Bé nhìn và nghe Min đếm nha!':'Mình cùng đếm với Min nhé!'):'Bé nhìn thật kỹ rồi thử lại nhé! Bé làm được mà!');if(h)setTimeout(()=>{try{A[cur].help(w>=3)}catch(e){}},900)}catch(e){}},3600)}else WR=0;(SFX[k]||SFX.ok)();try{fx(k)}catch(e){}};
// background music: one looping track per island, quieter while Min talks
let bgm=null,bgmI=-1,bgmOn=false,duckT=0;const BGV=.2;
function fadeTo(v,ms){if(!bgm)return;const a=bgm,s=a.volume,t0=performance.now();ms=ms||400;
  (function st(){const k=Math.min(1,(performance.now()-t0)/ms);try{a.volume=Math.max(0,Math.min(1,s+(v-s)*k))}catch(e){}if(k<1)requestAnimationFrame(st)})()}
function music(i){
  if(!REMOTE||!bgmOn)return;
  if(S.music===false||!S.sound){if(bgm)bgm.pause();return}
  if(!bgm){bgm=new Audio();bgm.loop=true;bgm.preload='auto'}
  if(i!==bgmI){bgmI=i;bgm.src=MUSIC[i];bgm.volume=0}
  const p=bgm.play();if(p&&p.catch)p.catch(()=>{});fadeTo(BGV,900)}
function duck(ms){if(!bgm||bgm.paused)return;fadeTo(.05,200);clearTimeout(duckT);duckT=setTimeout(()=>fadeTo(BGV,700),ms)}
function burst(n){const c=$('confetti');const cols=['#ff5a5f','#ffd166','#2bb673','#1d8fe0','#ff7eb6','#ff9f43'];
  c.innerHTML=Array.from({length:n},()=>`<i style="left:${rnd(0,100)}%;background:${pick(cols)};animation-delay:${Math.random()*.4}s;animation-duration:${1.2+Math.random()}s"></i>`).join('');setTimeout(()=>c.innerHTML='',2600)}
function sparkle(el){try{const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2,d=rnd(50,90);const sp=document.createElement('span');sp.className='spark';sp.textContent=pick(['⭐','✨','💛','🌟']);
   sp.style.left=x+'px';sp.style.top=y+'px';sp.style.setProperty('--dx',Math.cos(a)*d+'px');sp.style.setProperty('--dy',Math.sin(a)*d+'px');document.body.appendChild(sp);setTimeout(()=>sp.remove(),850)}}catch(e){}}
const praise=()=>pick(['Giỏi quá!','Đúng rồi!','Bé tuyệt vời!','Hoan hô bé!','Bé thông minh quá!']);

