/* ---------- voice & sound ---------- */
let viVoice=null,lastSay='';
let enVoice=null;
// rank voices: natural/neural/premium voices sound far better than the basic ones
const vScore=v=>(/natural|neural|online|premium|enhanced|siri/i.test(v.name)?50:0)+(/google/i.test(v.name)?30:0)+(/linh|hoaimy|hoài my|namminh|samantha|aria|jenny|ava|allison/i.test(v.name)?20:0)+(v.localService?0:5);
function voicesFor(re){try{return speechSynthesis.getVoices().filter(v=>re.test(v.lang.replace('_','-'))).sort((a,b)=>vScore(b)-vScore(a))}catch(e){return[]}}
function findVoice(){try{
  const vi=voicesFor(/^vi/i),en=voicesFor(/^en-(US|GB|AU)/i).length?voicesFor(/^en-(US|GB|AU)/i):voicesFor(/^en/i);
  viVoice=vi.find(v=>v.name===S.viName)||vi[0]||null;enVoice=en.find(v=>v.name===S.enName)||en[0]||null;
  if(speechSynthesis.getVoices().length)$('voiceWarn').style.display=viVoice?'none':'block';
  const fill=(id,list,cur)=>{const el=$(id);if(!el)return;el.innerHTML=list.length?list.map(v=>`<option ${cur&&v.name===cur.name?'selected':''}>${v.name.replace(/[<&]/g,'')}</option>`).join(''):'<option>Không có</option>'};
  fill('viSel',vi,viVoice);fill('enSel',en,enVoice);
 }catch(e){$('voiceWarn').style.display='block'}}
const PITCH=()=>S.cute?1.3:1.05;
try{speechSynthesis.onvoiceschanged=findVoice}catch(e){}
// play a recorded Artlist clip; if it fails or is slow, fall back to the device voice
let curClip=null;
function playClip(url,after,fallback){
  try{speechSynthesis.cancel()}catch(e){}
  if(curClip){try{curClip.pause()}catch(e){}}
  let done=false,started=false;const fin=()=>{if(!done){done=true;after&&after()}};
  const fb=()=>{if(!started&&!done){done=true;fallback()}};
  try{const a=new Audio(url);curClip=a;a.preload='auto';
    a.onplaying=()=>{started=true};a.onended=()=>setTimeout(fin,150);a.onerror=fb;
    const p=a.play();if(p&&p.catch)p.catch(fb);
    setTimeout(()=>{if(!started)fb()},2500);setTimeout(fin,6000)}catch(e){fb()}
}
const vgNorm=s=>String(s).toLowerCase().replace(/\b(10|[0-9])\b/g,d=>NUMSW[+d]).replace(/[!.?,:;"“”…]/g,' ').replace(/\s+/g,' ').trim();
const NUMSW=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín','mười'];
