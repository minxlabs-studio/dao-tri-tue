/* ---------- v3 art helpers ---------- */
const stopIc=s=>REMOTE&&ART[s.id]?`<img src="${ART[s.id]}" alt="" draggable="false" onerror="this.outerHTML='${s.ic}'">`:s.ic;
const artOK={};
function mapArt(i){const m=$('map'),u=ART['isl'+i];if(!REMOTE||!u){m.classList.remove('art');return}
  const set=()=>{if((S.isl||0)!==i)return;m.style.setProperty('--mimg',`url("${u}")`);m.classList.add('art')};
  if(artOK[u]===true)return set();m.classList.remove('art');
  if(artOK[u]===false)return;const im=new Image();im.onload=()=>{artOK[u]=true;set()};im.onerror=()=>{artOK[u]=false};im.src=u}
if(REMOTE){
  const cb=new Image();cb.onload=()=>{document.documentElement.style.setProperty('--cb',`url("${ART.cardback}")`);document.documentElement.classList.add('hascb')};cb.src=ART.cardback;
  const SPB='https://d8j0ntlcm91z4.cloudfront.net/user_3CyzP6kG4W5GF3IVvyzZbp8nyMD/hf_20261213_085116_';const spU=()=>PORT.matches?ART.title.replace(/title\.webp$/,"title-d.webp"):ART.title;const spSet=()=>{const u=spU(),ti=new Image();ti.onload=()=>{$('splash').style.setProperty('--title',`url("${u}")`);$('splash').classList.add('art','f3')};ti.src=u};spSet();addEventListener('resize',()=>{if($('splash').classList.contains('on'))spSet()});
}
