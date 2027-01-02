/* ---------- guide hand ---------- */
A.tao.target=function(){return this.got<this.n&&document.querySelector('.apple:not(.gone)')};
A.ao.target=function(){const i=this.opts.findIndex(o=>o.ok);return !this.lock&&document.querySelector(`[data-fi="${i}"]`)};
A.rung.target=function(){const i=this.ch.indexOf(this.t);return !this.lock&&document.querySelector(`[data-bu="${i}"]`)};
A.xep.target=function(){const q=this.plan.parts[this.i];if(!q)return null;const i=this.opts.indexOf(q.s);return document.querySelector(`[data-sh="${i}"]`)};
A.anh.target=function(){if(this.lock)return null;if(this.mode==='l')return document.querySelector(`[data-en="${this.ch.indexOf(this.t)}"]`);
  if(!this.sel)return document.querySelector('[data-ml]:not(.done)');const w=this.ws[+this.sel.dataset.ml];return document.querySelector(`[data-mr="${this.right.indexOf(w)}"]`)};
A.nhac.target=function(){if(this.busy)return null;if(this.mode==='simon')return document.querySelectorAll('.key')[this.seq[this.pos]];return $('simonBtn')};
A.to.target=function(){return this.n<3?$('fcv'):$('doneBtn')};

const GUIDE={
 home:'Bé chạm vào hình tròn để chơi nhé!',
 levels:null,
 dict:'Bé chạm vào hình để nghe tên tiếng Việt và tiếng Anh nhé!',
 room:'Phòng của Min nè! Bé chọn đồ cho Min mặc nhé!',
 book:'Đây là sổ hình dán của bé. Bé chơi thêm để có nhiều hình dán nhé!',
 reward:'Bé chạm vào nút vàng để chơi tiếp nhé!'};
let idleN=0;
function guideNow(){
  const on=[...document.querySelectorAll('section.on')].map(s=>s.id)[0];
  if(!S.sound||!bgmOn)return;
  if($('story').classList.contains('on'))return speak($('stT').textContent);
  if(on==='act'){if(GATE)return;if(cur==='tieng'&&A.tieng.say&&!A.tieng.lock)return A.tieng.say();return lastSay&&speak(lastSay)}
  if(on==='levels')return speak($('lvSay').textContent);
  if(on==='pick')return cgBusy||speak(cgTouched&&cgNow()?'Bé chạm nút chơi để đi cùng bạn nhé!':'Bé chọn một bạn đi cùng Min nhé!');
  if(GUIDE[on])speak(GUIDE[on]);
}
let hintT=null;
function hideHand(){$('hand').classList.remove('on');$('ring').classList.remove('on')}
function pointAt(el){if(!el||!el.getBoundingClientRect)return;const r=el.getBoundingClientRect();if(!r.width)return;
  if(r.bottom>innerHeight||r.top<0){el.scrollIntoView({block:'center',behavior:'smooth'});setTimeout(()=>pointAt(el),500);return}
  const h=$('hand'),g=$('ring');h.style.left=(r.left+r.width/2)+'px';h.style.top=(r.top+r.height/2)+'px';
  g.style.left=r.left-6+'px';g.style.top=r.top-6+'px';g.style.width=r.width+12+'px';g.style.height=r.height+12+'px';
  h.classList.add('on');g.classList.add('on')}
function armHint(ms){clearTimeout(hintT);hintT=setTimeout(()=>{
  if(idleN<3){idleN++;guideNow();armHint(15000)}
  if($('splash').classList.contains('on'))pointAt($('playBtn'));
  else if($('reward').classList.contains('on'))pointAt($('nextLvBtn').offsetParent?$('nextLvBtn'):$('againBtn'));
  else if($('story').classList.contains('on'))pointAt($('stB'));
  else if($('room').classList.contains('on'))pointAt(document.querySelector('.it:not(.lock)'));
  else 
  if($('act').classList.contains('on')&&cur&&A[cur]){if((WR>=2||idleN>=2)&&A[cur].help)A[cur].help()}
  else if($('home').classList.contains('on'))pointAt(document.querySelector('.stop.next .ic')||document.querySelector('.stop .ic'));
  else if($('dict').classList.contains('on')&&!$('zoom').classList.contains('on'))pointAt(document.querySelector('.wc'));
  else if($('levels').classList.contains('on'))pointAt(document.querySelector('.lbtn.now')||document.querySelector('.lbtn:not(:disabled)'));
 },ms)}
document.addEventListener('pointerdown',()=>{hideHand();idleN=0;armHint(9000)},true);
addEventListener('scroll',hideHand,{passive:true});

