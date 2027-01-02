$('introBtn').style.display='none';$('introBtn').onclick=e=>{e.stopPropagation();document.querySelector('#home details').open=false;playIntro()};
$('fsBtn').onclick=()=>goFull(!fsOn());
let rzT;addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{if($('home').classList.contains('on'))renderMap()},250)});
{let pt=null;const pb=$('parBtn'),d=()=>document.querySelector('#home details');
 const end=()=>{clearTimeout(pt);pt=null;pb.classList.remove('hold')};
 pb.addEventListener('pointerdown',e=>{e.stopPropagation();if(d().open){d().open=false;return}pb.classList.add('hold');pt=setTimeout(()=>{end();d().open=true;note(880,.1)},800)});
 ['pointerup','pointerleave','pointercancel'].forEach(t=>pb.addEventListener(t,end));
 pb.onclick=e=>e.stopPropagation()}
$('islPrev').onclick=e=>{e.stopPropagation();const k=(S.isl||0)-1;if(k>=0)pickIsl(k)};
$('islNext').onclick=e=>{e.stopPropagation();const k=(S.isl||0)+1;if(k<ISLANDS.length)pickIsl(k)};
$('musBtn').onclick=()=>{S.music=S.music===false;save();renderMap();if(S.music===false&&bgm)bgm.pause()};
if(REMOTE){const m=$('muop');m.onload=()=>m.style.display='block';m.onerror=()=>m.remove();m.src=MUOP_IMG;
  m.onclick=()=>{playClip(VO_HELLO,null,()=>speak('Chào bé! Mình là mèo Min.'))}}
