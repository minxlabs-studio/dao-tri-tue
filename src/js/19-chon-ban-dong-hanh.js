/* 12 con giáp Việt Nam: bé chọn một bạn đi cùng Min trước khi chơi (S.cg = mã con giáp) */
const CG=[['chuot','Chuột','nhanh nhẹn','Tý'],['trau','Trâu','khỏe mạnh','Sửu'],['ho','Hổ','dũng cảm','Dần'],['meo','Mèo','khéo léo','Mão'],['rong','Rồng','oai phong','Thìn'],['ran','Rắn','hiền lành','Tỵ'],['ngua','Ngựa','chạy thật nhanh','Ngọ'],['de','Dê','vui vẻ','Mùi'],['khi','Khỉ','leo trèo giỏi','Thân'],['ga','Gà','dậy thật sớm','Dậu'],['cho','Chó','trung thành','Tuất'],['heo','Heo','tốt bụng','Hợi']];
const cgNow=()=>CG.find(c=>c[0]===S.cg),cgImg=c=>{const g=cgNow();return g?`<img class="${c}" src="assets/cg-${g[0]}.webp" alt="" draggable="false">`:''};
function cgPaint(){const g=cgNow();['.talk .accg','#hstCg','#hCg img'].forEach(q=>{const i=document.querySelector(q);if(g)i.src=`assets/cg-${g[0]}.webp`});$('hCg').style.display=g?'':'none'}
let cgBusy=0;
function pickCg(){cgBusy=0;const mark=()=>{const g=cgNow();$('pkg').classList.toggle('has',!!g);$('pkg').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.cg===S.cg));
  $('pkGo').classList.toggle('on',!!g);$('pkGo').innerHTML=g?`<img src="assets/min1.webp" alt="" draggable="false"><img src="assets/cg-${g[0]}.webp" alt="" draggable="false">Chơi`:''};
 $('pkg').innerHTML=CG.map(c=>`<button data-cg="${c[0]}" aria-label="${c[1]}, tuổi ${c[3]}"><img src="assets/cg-${c[0]}.webp" alt="" draggable="false"><b>${c[1]}</b></button>`).join('');mark();
 $('pkg').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(cgBusy)return;const c=CG.find(x=>x[0]===b.dataset.cg);S.cg=c[0];save();SFX.tap();mark();cgPaint();killVoice();speak(`Bạn ${c[1].toLowerCase()} ${c[2]}! ${c[1]} là tuổi ${c[3]}.`);prefetchVoice('Hai bạn cùng lên đường thôi!')});
 show('pick');setTimeout(()=>{if($('pick').classList.contains('on')&&!cgBusy&&!(S.cg&&cgTouched))speak('Bé chọn một bạn đi cùng Min nhé!')},400)}
let cgTouched=0;$('pkg').addEventListener('pointerdown',()=>{cgTouched=1});
$('pkGo').onclick=()=>{if(cgBusy||!cgNow())return;cgBusy=1;burst(30);SFX.star();killVoice();let d=0;const go=()=>{if(d)return;d=1;if($('pick').classList.contains('on'))show('hero')};speak('Hai bạn cùng lên đường thôi!',go);setTimeout(go,3500)};
$('hCg').onclick=e=>{e.stopPropagation();cgTouched=0;killVoice();pickCg()};cgPaint();
if(!fsOK||matchMedia('(display-mode: fullscreen)').matches)$('fsBtn').style.display='none';
