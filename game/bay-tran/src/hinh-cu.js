// Hình vẽ: mỗi quân nằm gọn trong ô 100x100, nét dày, sáng từ bên trái.
const N='stroke="#2b120c" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
const dau=(x,y,khan,r=9)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e9ad7c" ${N}/><path d="M${x-r} ${y-2}Q${x} ${y-r*1.9} ${x+r} ${y-2}Z" fill="${khan}" ${N}/>`;
const VE={
 nhe:()=>`<path d="M30 58L14 84M52 60L44 88M72 58L84 84" ${N} fill="none"/>${dau(34,45,'#b3261a')}${dau(54,43,'#b3261a')}${dau(72,46,'#b3261a')}<path d="M4 54Q20 62 50 62T96 50Q88 80 66 80H32Q12 80 4 54Z" fill="#a8622c" ${N}/><path d="M14 64Q50 72 86 62" stroke="#e0a05a" stroke-width="5" fill="none" stroke-linecap="round"/>`,
 chien:(c='#b3261a')=>`<path d="M50 62V8" ${N}/><path d="M50 10Q88 18 82 52Q66 46 50 54Z" fill="${c}" ${N}/><path d="M53 24L82 28M53 39L83 42" stroke="#2b120c" stroke-width="3"/><path d="M50 8L30 14L50 22Z" fill="#f5b93a" ${N}/>${dau(24,48,'#f5b93a',8)}${dau(40,50,'#f5b93a',8)}<path d="M2 50Q14 62 30 62H76Q90 60 98 46Q94 86 72 88H28Q8 84 2 50Z" fill="#8a4a20" ${N}/><path d="M16 73H84" stroke="#f5b93a" stroke-width="6" stroke-linecap="round"/>`,
 cung:()=>`<path d="M22 92Q20 56 44 54T70 92Z" fill="#b3261a" ${N}/><path d="M32 74L62 70" stroke="#f5b93a" stroke-width="6"/>${dau(45,36,'#f5b93a',16)}<circle cx="40" cy="39" r="2.5" fill="#2b120c"/><circle cx="52" cy="39" r="2.5" fill="#2b120c"/><path d="M74 24Q98 52 74 82" fill="none" stroke="#2b120c" stroke-width="11" stroke-linecap="round"/><path d="M74 24Q98 52 74 82" fill="none" stroke="#a8622c" stroke-width="5"/><path d="M74 24L64 53L74 82M58 53H97" ${N} fill="none" stroke-width="3.5"/>`,
 dich:(c='#39466f')=>`<path d="M34 60V14M66 60V6" ${N}/><path d="M14 18H50L54 50H10Z" fill="${c}" ${N}/><path d="M13 28H51M12 39H53" stroke="#2b120c" stroke-width="3"/><path d="M54 8H88L92 50H58Z" fill="${c}" ${N}/><path d="M55 20H89M57 34H91" stroke="#2b120c" stroke-width="3"/><path d="M2 48L16 56H84L98 44Q96 92 74 92H24Q6 90 2 48Z" fill="#54362a" ${N}/><path d="M14 72Q50 80 88 70" stroke="#a7acc4" stroke-width="5" fill="none"/>`,
 soai:()=>VE.dich('#6b2f7d')+`<path d="M66 6V-10L90 -3L66 4" fill="#f5b93a" ${N}/><circle cx="33" cy="33" r="8" fill="#f5b93a" ${N}/>`,
 coc:()=>[[14,8],[38,-4],[62,6],[84,-2]].map(([x,d])=>`<path d="M${x-7} 92L${x-4} ${46+d}H${x+10}L${x+8} 92Z" fill="#8a5a30" ${N} stroke-width="4"/><path d="M${x-5} ${48+d}L${x+4} ${18+d}L${x+11} ${48+d}Z" fill="#c9ccd0" ${N} stroke-width="4"/>`).join('')};
const cay=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-22" stroke="#2b120c" stroke-width="12"/><path d="M0 0V-22" stroke="#8a4a20" stroke-width="6"/><path d="M-30 -18Q-36 -48 -10 -52Q0 -76 18 -54Q40 -46 30 -18Z" fill="#3e7a35" ${N}/><path d="M-20 -30Q-18 -44 -4 -44" stroke="#8fc25a" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
const SAO=b=>`<svg viewBox="0 0 60 58" aria-hidden="true"><path d="M30 4L38 21L56 23L43 36L46 54L30 45L14 54L17 36L4 23L22 21Z" fill="${b?'#f5b93a':'#d9c59b'}" ${N} stroke-width="4"/></svg>`;
let soCanh=0;
function canh(low=true){const id=++soCanh;const g=(x,y,s,h,r=0)=>`<g transform="translate(${x} ${y}) scale(${s}) rotate(${r} 50 50)">${h}</g>`;
 return`<svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Thuyền Nam Hán mắc vào bãi cọc trên sông Bạch Đằng">
 <defs><linearGradient id="troi${id}" x2="0" y2="1"><stop stop-color="#d8401f"/><stop offset="1" stop-color="#f9b44a"/></linearGradient><linearGradient id="nc${id}" x2="0" y2="1"><stop stop-color="#3b9a8f"/><stop offset="1" stop-color="#0f5552"/></linearGradient></defs>
 <path fill="url(#troi${id})" d="M0 0H1200V560H0Z"/><circle cx="600" cy="210" r="125" fill="#ffe08a"/>
 <path d="M0 260Q120 120 250 230Q340 100 470 262H0ZM760 262Q850 130 950 210Q1060 90 1200 230V262Z" fill="#c4552f"/>
 <path d="M0 290Q160 190 330 285L420 300H0ZM800 300Q960 180 1200 280V300Z" fill="#7d2f22"/>
 <path fill="url(#nc${id})" d="M0 290H1200V560H0Z"/><path d="M500 305H700M470 325H730M520 345H690" stroke="#ffe08a" stroke-width="7" stroke-linecap="round"/>
 ${g(485,115,2.3,VE.soai(),-9)}${g(300,190,1.5,VE.dich(),8)}${g(790,180,1.6,VE.dich(),12)}
 ${low?[[250,300],[400,290],[560,300],[710,292],[860,305]].map(([x,y])=>g(x,y,1.5,VE.coc())).join(''):''}
 <path d="M0 440Q80 425 160 440T320 440T480 440T640 440T800 440T960 440T1120 440T1280 440V560H0Z" fill="#17706d" stroke="#2b120c" stroke-width="5"/>
 ${g(330,385,1.7,VE.nhe())}${g(690,395,1.7,VE.nhe())}
 <path d="M0 520Q80 505 160 520T320 520T480 520T640 520T800 520T960 520T1120 520T1280 520V560H0Z" fill="#0f5552"/>
 <path d="M0 330Q120 330 190 560H0ZM1200 330Q1080 340 1020 560H1200Z" fill="#4f7d35" stroke="#2b120c" stroke-width="6"/>
 ${g(20,380,1.5,VE.cung())}<g transform="translate(1180 380) scale(-1.5 1.5)">${VE.cung()}</g></svg>`}
