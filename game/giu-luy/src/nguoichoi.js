// node nguoichoi.js <từ màn> <tới màn> [thư mục ảnh] : chơi như người mới trong giao diện thật, bằng cú chạm thật, quân mang theo là bộ game tự chọn sẵn.
// Đồng hồ giả nên chạy nhanh hơn thời gian thật, luật và phần vẽ thì y như lúc chơi.
const{chromium}=require('playwright'),fs=require('fs');const[,,A,B,DIR]=process.argv;
const bot=fs.readFileSync(__dirname+'/bot.js','utf8'),hoc=bot.match(/const hoc=.*;/)[0],than0=bot.match(/ const dat=[\s\S]*?(?= return\{th:)/)[0].replace(/while\(.*?continue; \/\/.*\n/,'do{\n').replace(/\}\s*$/,'}while(0)\n'),than=than0.replace("!process.env.KHONGCOC&&","");
const dongHo=()=>{let t=1000,id=0;const q=new Map;performance.now=()=>t;window.requestAnimationFrame=f=>{q.set(++id,{f,t:t+1,r:1});return id};window.cancelAnimationFrame=i=>q.delete(i);window.setTimeout=(f,d=0,...a)=>{q.set(++id,{f:()=>f(...a),t:t+d});return id};window.clearTimeout=i=>q.delete(i);window.__toi=ms=>{const h=t+ms;while(t<h){t+=50;for(const[i,z]of[...q])if(z.t<=t&&q.delete(i))z.f(t)}}};
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:process.env.NGANG?{width:844,height:390}:{width:393,height:760},hasTouch:true,isMobile:true});const p=await c.newPage();let loi=0;p.on('pageerror',e=>{loi++;console.log('LOI',e.stack.slice(0,300))});
await p.goto('file://'+__dirname+'/../thu.html');await p.waitForTimeout(600);const E=s=>p.evaluate(s=>__e(s),s);
await p.evaluate(`(${dongHo})()`);
await E(`${hoc.replace('const hoc','window.hocK').replace(/L\./g,'')};window.LL=()=>{const cham=(el,x,y)=>{const o={clientX:x,clientY:y,bubbles:true,pointerId:1,pointerType:'touch',isPrimary:true};el.dispatchEvent(new PointerEvent('pointerdown',o));el.dispatchEvent(new PointerEvent('pointerup',o));window.__n++},
 o=(x,y)=>{const r=$('ban').getBoundingClientRect();cham($('ban'),r.left+L.ox+(x+.5)*L.cw,r.top+L.oy+(y+.5)*L.ch)},nut=(el)=>{const r=el.getBoundingClientRect();cham(el,r.left+r.width/2,r.top+r.height/2)};
 return{QUAN,GIAC,seToi,conRut,CONG,duocDat,lenDuoc,taiO,xetRut,banPhuc,
 datQuan:(G,j,x,y)=>{const t=G.the[j];if(!G.t.bang&&(t.cho>0||G.lua<QUAN[t.k].gia)||!duocDat(G,t.k,x,y)&&!lenDuoc(G,t.k,x,y))return null;if(chonThe>=0)nut($('thap').querySelectorAll('.qu')[chonThe]);nut($('thap').querySelectorAll('.qu')[j]);const n=G.id;o(x,y);if(G.id===n)window.__truot++;return 1},
 nhatLua:(G,b)=>{const r=$('ban').getBoundingClientRect(),[a,d]=boO(b);if(!b.lay)cham($('ban'),r.left+a,r.top+d-12*L.s)},
 rut:(G,x,y)=>o(x,y),danhTrong:()=>{if(G.khi>=100&&!G.lenh)$('trong').click()},
 dungKN:(G,z,x,y)=>{nut($('kn').children[z]);if(chonKN>=0)o(x,y)}}};
window.nghi=function(kieu){const t=G.t,i=I,L=LL(),kieu0=kieu,nguoi=kieu==='cham';let n=0;${than}}`.replace('let n=0;','let n=0;window.__nghi++;'));
for(let i=+A;i<=+B;i++){await E(`for(let j=0;j<${i};j++)sao[MAN[j].khoa]=sao[MAN[j].khoa]||2;if(${i}>=2)kn=hocK(Math.max(4,${i}));muc='vua';dong();veMo();truoc(${i})`);
 for(let lan=1;lan<=3;lan++){const r=await E(`(()=>{window.__n=window.__truot=window.__nghi=0;$('vao').click();__toi(100);let the='';if($('hieuRoi')&&$('phu').classList.contains('on')){the=$('the').querySelector('h2').textContent;$('hieuRoi').click()}return the})()`);
  const s={ranh:0,ranhMax:0,dong:0,du:0,cho1:null};let anh=0;
  for(let v=0;v<1400;v++){const z=await E(`(()=>{const veG=ve;let het=0;for(let k=0;k<4&&!G.het;k++){__toi(${lan<3?1400:900});if(!intro&&!G.het)nghi('${lan<3?'cham':'tot'}')}return{het:G.het,gio:G.gio,giac:G.giac.length,lua:G.lua,co:G.the.some(c=>!c.cho&&G.lua>=QUAN[c.k].gia),quan:G.quan.length,dot:G.dot}})()`);
   if(z.het)break;if(!z.giac&&!z.co&&z.quan)s.ranh+=5.6,s.ranhMax=Math.max(s.ranhMax,s.ranh);else s.ranh=0;if(z.giac&&s.cho1==null)s.cho1=Math.round(z.gio);s.dong=Math.max(s.dong,z.giac);if(z.lua>500)s.du++;
   if(DIR&&process.env.NHIEU&&v%+process.env.NHIEU===0)await p.screenshot({path:`${DIR}/m${i+1}-${lan}-${String(v).padStart(3,'0')}.png`});
   if(DIR&&!anh&&lan===1&&z.giac>=4&&z.dot>=3){anh=1;await p.screenshot({path:`${DIR}/m${String(i+1).padStart(2,'0')}.png`})}}
  const k=await E(`(()=>{const r={het:G.het,dot:G.dot+'/'+G.t.dot,sao:G.het==='thang'?saoDat(G):0,gio:Math.round(G.gio),ke:G.trungKe,cham:__n,truot:__truot,the:G.the.map(c=>c.k).join(' ')};__toi(2400);return{...r,h:$('the').querySelector('h2')?.textContent}})()`);
  console.log(`màn ${i+1} lần ${lan}${r?' ['+r+']':''} ${k.het||'treo'} ${k.dot} sao ${k.sao} ${k.gio}s nhử ${k.ke} chạm ${k.cham} trượt ${k.truot} giặc đông nhất ${s.dong} gặp giặc lúc ${s.cho1}s rảnh dài nhất ${Math.round(s.ranhMax)}s dư lúa ${Math.round(s.du*5.6)}s | ${k.the}`);
  if(k.het==='thang')break;await E("$('the').querySelector('[data-v=lai]')?.click()||truoc(I)")}}
console.log('lỗi',loi);await b.close()})()
