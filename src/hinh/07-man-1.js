/* ===== v71: mini game theo luật tư duy (19/12): chọn có suy luận, hoạt cảnh hậu quả, gợi ý 3 bậc, không bàn tay ===== */
const BCI='<img class="hqi" src="assets/o-banhchung.webp" alt="" draggable="false">';
const NGAI=n=>Array.from({length:n},()=>'<img class="oi" src="assets/o-nga.webp" alt="" draggable="false">').join('');
/* voi 3D (Flow) + ngà gắn bằng code để số ngà luôn đúng */
const VOI=(n,sz)=>{const T=Array.from({length:n},(_,i)=>{const k=i-(n-1)/2;return{l:69+k*5.4,t:46+k*-.6+(i%2)*3,r:16-k*7}});return`<span class="voi" style="--s:${sz||1}"><span class="voiz"><img class="voib" src="assets/o-voi-tron.webp" alt="" draggable="false">${T.map((o,i)=>`<i class="voit" style="left:${o.l.toFixed(1)}%;top:${o.t.toFixed(1)}%;--r:${o.r.toFixed(1)}deg;--z:${i+1}"><img src="assets/o-nga.webp" alt="" draggable="false"></i>`).join('')}</span></span>`};
const O_=(h,n,line,e,why)=>({h,n,line,e,why});
const E3M={'🐓':'ga-trong','🐔':'ga-mai','🐤':'ga-con','🐃':'trau','🐎':'ngua','🐭':'chuot','🐜':'kien','🐒':'khi','🐵':'khi','🦏':'te-giac','🐇':'tho','🐰':'tho','🐯':'ho','🐦':'chim','🪵':'go','🪨':'da','⛰️':'nui','⛰':'nui','🎋':'tre','🪺':'to-chim','🧺':'gio','🛖':'nha-san','🌾':'lua','🍃':'la','🌿':'la','🔥':'lua-trai','💧':'giot','🌳':'cay','👵':'ba','🤱':'me-be','👶':'me-be','🐱':'@min0','🌊':'song','🌫️':'may','🌫':'may'},
 E3R=new RegExp('(<[^>]*>)|('+Object.keys(E3M).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\uFE0F?','gu'),
 E3=h=>typeof h!=='string'?h:h.replace(E3R,(m,t,e)=>t?t:`<img class="e3" src="assets/${E3M[e][0]==='@'?E3M[e].slice(1):'e3-'+E3M[e]}.webp" alt="" draggable="false">`).replace(/🐘/g,'<img class="e3 e3v" src="assets/o-voi.webp" alt="" draggable="false">');

const BOATI='<img class="e3 svi" src="assets/e3-thuyen.webp" alt="" draggable="false">';
const BENI='<svg class="svi" viewBox="0 0 64 56" aria-hidden="true"><path d="M6 26L32 8l26 18c-4 2-8 3-13 3H19c-5 0-9-1-13-3z" fill="#c99a5b" stroke="#6b431f" stroke-width="2"/><path d="M14 28h36v12H14z" fill="#a0703c" stroke="#6b431f" stroke-width="2"/><path d="M16 40v14M28 40v14M40 40v14M50 40v14" stroke="#6b431f" stroke-width="3"/><path d="M2 46h22" stroke="#8a5a2b" stroke-width="3"/></svg>';
