/* ---------- Min the cat ---------- */
const ILLON=()=>REMOTE&&!window.__noArt;
const ILL={"min": ["023500_2a2f99af-486c-4355-9256-e2032a0dcb3e", "023501_42df0906-5176-480d-8297-4400e3fdbe70", "023501_dde906c9-be8c-44cc-aa53-1378e8976fae", "023503_cd21722f-510d-44b8-9e61-931c74684f18", "023504_8e459964-4cdc-4925-bba3-707e0f29f609"], "minbb": [[169, 137, 743, 804], [200, 130, 728, 798], [265, 125, 523, 799], [135, 141, 773, 766], [120, 145, 733, 778]], "minhx": [104, 100, 100, 118, 96], "bush": "023505_63b508c0-b623-4134-9b9a-b9ee259ab087", "tree": "023505_45053e27-d4f8-4e91-a4cc-4b374b14a397", "tub": "023507_74bbcaf4-2111-48a5-8ff8-cf1061937677", "homes": ["023121_a6fef367-7feb-4b1e-8737-1175431a01f7", "023126_0ad70d7b-51be-4867-870e-abff7f9cf1d7", "023123_e5e735f9-2102-4b75-9eec-8d9348232d11", "023123_6e3fa13d-47d8-476c-acb9-9776960c7a9a"], "fish": ["023555_51461196-ba99-4fb3-ab03-c8d410e0e1a1", "023553_272a850f-89d8-4508-9fba-812594365b97", "023554_426ef24c-99c7-4e32-8c9e-5fcc8a3039f1", "023554_84a13031-be7a-4bba-8bb9-22cc08fe3c5a", "023553_ed494d4f-7b43-4ee4-9153-314ada79107d", "023554_9addb080-8435-4b2d-81af-d82d624ace55", "023553_82c8c981-8966-4b84-b39c-785499147902", "023554_62228fd2-5b61-40ac-b4de-52cb2fe10fdd", "023553_ddd08aca-2479-4f8d-8f1b-1dd28143852d", "023552_470a2aca-2846-48a9-95c9-2fed772b3eed"], "bal": ["024005_ada7b108-c853-46d0-9331-fcc637a835e6", "024006_da99783d-47c5-458f-8f29-c13a13070f4b", "024007_63e7d99c-4954-4bbc-b9fc-fdeb5564bd38", "024008_c65a17f1-b35f-45fa-b045-92b5e3609a9d", "024008_34e3bc13-9a3d-41f7-a0bc-cc1cf9de3df0", "024009_62785ec0-8586-417a-ba0d-d1cdc37e2588"], "cookie": {"hình tròn": "023734_0ae69742-1736-4660-855c-e7e2de4734e8", "hình vuông": "023736_007f6d7a-ec3e-4eca-9e93-4f46af08c536", "hình tam giác": "023735_32e5d5f6-41b3-4091-8eaf-ea0d870e5dd1", "hình chữ nhật": "023734_4241f677-a4d9-4d15-8c4f-ac30c6377e22", "ngôi sao": "024010_34e7a5de-f516-4523-bd27-9f6d9a685c3a", "trái tim": "023736_63617ff2-8f1f-4cdc-ba42-26be1264c216"}};const ILLB='https://d8j0ntlcm91z4.cloudfront.net/user_3CyzP6kG4W5GF3IVvyzZbp8nyMD/hf_20261213_';const illU=k=>k.startsWith('assets/')?k:ILLB+k+'.png';

/* Flow 3D art (v22): Min poses wave/happy/oops/walk/point, bbox in 522px images */
const F3={min:["094318_e1b0847f-dfbb-490f-8601-697b5f9566fb", "094358_0a96a899-d1ef-499c-a59c-4ffb71fea549", "094359_98fe5a67-8714-43fd-b5b8-cede53bede23", "094401_5e3a8955-bc74-406f-a1d9-ad1b91e13c30", "094402_d0f3ebbc-4d8d-4e3b-9117-c154ca82d18a"],minbb:[[93, 50, 333, 432], [95, 59, 326, 391], [131, 45, 300, 442], [70, 66, 366, 402], [89, 49, 335, 433]],minhx:[52.2, 49.8, 51.7, 44.5, 53.5],fr:["094403_614e84a8-bd84-4ad2-bebc-55eb4ff2f7d1", "094404_74f8c937-eba0-4507-9c21-b1e9951a26d1", "094405_74c3f06d-9a8b-4f6b-ab91-6a23013e3260", "094407_e899f44b-d6e5-45bd-8cde-e2de3bd69d8b"],hero:["094408_eb94e92b-cc4d-436d-91e3-f8d270761b0f", "094409_b24a922d-4db6-4a66-8873-16690bf36392", "094411_873480a7-f620-4c99-b335-8e4cbabae147", "094412_11453e47-51ee-4e30-9749-c903511f63e1"]};
function catImg(p){const z=F3.minsz[p],sc=205/z[1],W=z[0]*sc,hc=F3.minhx[p]/100*W,x=Math.min(Math.max(100-hc,200-W),0),hx=x+hc-100;
 return `<image href="${illU(F3.min[p])}" x="${x.toFixed(1)}" y="0" width="${W.toFixed(1)}" height="205"/><g transform="translate(${(100+hx).toFixed(1)} 0) scale(.73) translate(-100 -8)">${wearSvg()}</g>`}
const illImg=(k,cls)=>`<img class="${cls||'ill'}" src="${illU(k)}" alt="" draggable="false">`;
function cat(mood){
  if(ILLON())return catImg(mood==='happy'?1:mood==='sad'?2:mood==='walk'?3:mood==='point'||mood==='idle'?4:0);
  const happy=mood==='happy',sad=mood==='sad';
  const eyes=happy?'<path d="M66 80 q12 -14 24 0 M110 80 q12 -14 24 0" stroke="#3a2412" stroke-width="6" fill="none" stroke-linecap="round"/>'
   :`<g class="eyes"><ellipse cx="78" cy="80" rx="12" ry="${sad?11:15}" fill="#3fa36b"/><ellipse cx="122" cy="80" rx="12" ry="${sad?11:15}" fill="#3fa36b"/><ellipse cx="78" cy="81" rx="4.5" ry="${sad?8:11}" fill="#1a1a1a"/><ellipse cx="122" cy="81" rx="4.5" ry="${sad?8:11}" fill="#1a1a1a"/><circle cx="82" cy="74" r="3.5" fill="#fff"/><circle cx="126" cy="74" r="3.5" fill="#fff"/></g>`;
  const mouth=happy?'<path d="M88 104 q12 16 24 0z" fill="#d94a5a"/>':sad?'<path d="M90 110 q10 -7 20 0" stroke="#3a2412" stroke-width="3.5" fill="none" stroke-linecap="round"/>':'<path d="M100 100 q-6 8 -12 4 M100 100 q6 8 12 4" stroke="#3a2412" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
  return `<path class="tail" d="M148 168 C192 160 196 112 172 92" stroke="#ff9f43" stroke-width="17" fill="none" stroke-linecap="round"/>
  <path class="tail" d="M180 102 l-10 8 M188 122 l-12 4" stroke="#e07b1a" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="100" cy="152" rx="52" ry="44" fill="#ff9f43"/>
  <path d="M60 140 q8 4 12 -4 M128 136 q4 8 12 4" stroke="#e07b1a" stroke-width="5" fill="none" stroke-linecap="round"/>
  <ellipse cx="100" cy="162" rx="28" ry="30" fill="#fff3e0"/>
  <ellipse cx="78" cy="194" rx="16" ry="10" fill="#fff3e0"/><ellipse cx="122" cy="194" rx="16" ry="10" fill="#fff3e0"/>
  <path d="M50 58 L44 8 L90 38Z" fill="#ff9f43"/><path d="M150 58 L156 8 L110 38Z" fill="#ff9f43"/>
  <path d="M56 50 L53 22 L78 40Z" fill="#ffb3c1"/><path d="M144 50 L147 22 L122 40Z" fill="#ffb3c1"/>
  <ellipse cx="100" cy="82" rx="60" ry="52" fill="#ff9f43"/>
  <path d="M100 32 v16 M84 35 l4 13 M116 35 l-4 13" stroke="#e07b1a" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="100" cy="102" rx="28" ry="19" fill="#fff3e0"/>
  ${eyes}
  <path d="M93 92 h14 l-7 8z" fill="#ff7a9a"/>${mouth}
  <path d="M70 100 l-30 -6 M70 106 l-30 4 M130 100 l30 -6 M130 106 l30 4" stroke="#3a2412" stroke-width="2" stroke-linecap="round"/>
  <circle cx="58" cy="100" r="8" fill="#ff7a9a" opacity=".45"/><circle cx="142" cy="100" r="8" fill="#ff7a9a" opacity=".45"/>${wearSvg()}`;
}
let MOODK='idle',MOODT=0,MIDX=0;function mood(m,anim){MOODK=m;MOODT=Date.now();const c=$('actCat');c.innerHTML=cat(m);c.classList.remove('hop','no-no');void c.offsetWidth;if(anim)c.classList.add(anim)}

