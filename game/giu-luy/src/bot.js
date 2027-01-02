// node bot.js [trận i] : máy chơi thử. tot: biết chơi, vung: đặt bừa
const fs=require('fs');const L=new Function(fs.readFileSync(__dirname+'/luat.js','utf8')+';return{MAN,KN,hocDuoc,dungKN,VO_TAN,QUAN,GIAC,vanMoi,buoc,datQuan,duocDat,taiO,nhatLua,KHO_MO,HANG,COT,saoDat,MUC,rut,xetRut,banPhuc,danhTrong}')();
if(process.env.HS)for(const t of L.MAN)t.tang*=+process.env.HS;
const moDen=i=>['no',...L.MAN.slice(0,i).map(t=>t.mo)].filter(Boolean);
// kỹ năng học được tới màn i: mỗi màn hai sao, mỗi trận xong thêm hai điểm
const hoc=i=>{if(i<4)return{co:[],mang:[]};let d=i*2+Math.floor(i/3)*2;const co=[];for(const k of['muaten','khoimu','tenlua','khoicay','boithu','ruongtot','voixung','muisat','dunglu','luychac'])if(d>=L.KN[k].gia&&L.hocDuoc(co,k)){co.push(k);d-=L.KN[k].gia}return{co,mang:co.filter(k=>L.KN[k].hoi).slice(0,i>=18?3:2)}};
function chonThe(t,mo){const co=new Set(t.loai.map(l=>l[0])),nuoc=t.nuoc.length/t.hang.length;const d=['ruong',mo.includes('lien')?'lien':0,'no','luy',mo.includes('da')&&!nuoc?'da':0,mo.includes('rom')&&co.has('xe')?'rom':'duoc',co.has('ky')?'giao':0,'nhu','phao','chong','da','luoi','trong','voi'];return[...new Set(d.filter(k=>k&&mo.includes(k)))].slice(0,6)}
// moi: tay chậm, mang đúng bộ quân game chọn sẵn và có kỹ năng. moi0: như vậy nhưng không bao giờ nhử
const sanCo=i=>{let chon=[];for(let j=0;j<=i;j++){const kho=L.KHO_MO.filter(k=>moDen(j).includes(k)),m=j>0&&L.MAN[j-1].mo;if(kho.length<=6){chon=kho.slice();continue}if(m&&!chon.includes(m)){if(chon.length>=6)chon.splice(4,1);chon.push(m)}chon=L.KHO_MO.filter(k=>chon.includes(k))}return chon};
function choi(i,muc,kieu0){const nguoi=kieu0.startsWith('moi'),kieu=nguoi?'cham':kieu0,t=i<0?L.VO_TAN:L.MAN[i],G=L.vanMoi(t,muc,nguoi&&i>=0?sanCo(i):chonThe(t,moDen(i<0?99:i)),!nguoi&&kieu==='cham'||process.env.KHONGKN?undefined:hoc(i<0?39:i));let n=0,du=0;
 const dat=(k,x,y)=>{const j=G.the.findIndex(c=>c.k===k);return j>=0&&!!L.datQuan(G,j,x,y)},dem=(k,y)=>G.quan.filter(q=>q.k===k&&(y==null||q.y===y)).length;
 while(!G.het&&G.gio<1500){L.buoc(G,1/30);if(G.lua>500)du++;if(++n%(nguoi?42:kieu==='cham'?60:18))continue; // nghĩ 0,6 giây một lần
  for(const b of G.bo)if(b.t>(kieu==='cham'?4:1.2))L.nhatLua(G,b);
  if(kieu!=='khong'&&kieu!=='vung'){if(i<0||i>=5)L.danhTrong(G);if(kieu0!=='moi0'&&(i<0||i>=3)&&Math.random()<(nguoi?.35:kieu==='cham'?.15:.7))for(const q of G.quan)if(L.xetRut(G,q)==='duoc'&&L.banPhuc(G,q.x0,q.y,q).length){const e=G.giac.filter(e=>e.y===q.y).reduce((m,e)=>Math.min(m,e.x),9);if(e-q.x0<1.3){L.rut(G,q.x0,q.y);break}}}
  if(kieu!=='vung')for(let z=0;z<G.kn.length;z++){const c=G.kn[z];if(c.cho>0)continue;if(c.k==='boithu'){L.dungKN(G,z);continue}let b=null,m=0;for(const e of G.giac){if(e.x>6.9)continue;const n=G.giac.filter(u=>Math.abs(u.y-e.y)<=1&&Math.abs(u.x-e.x)<1.5).length+(4-e.x)*.4;if(n>m){m=n;b=e}}if(b&&m>=3)L.dungKN(G,z,Math.max(0,Math.min(6,Math.round(b.x-(c.k==='dunglu'?1:0)))),b.y)}
  if(kieu==='vung'){if(Math.random()<.3&&G.the.length){const j=Math.floor(Math.random()*G.the.length);L.datQuan(G,j,Math.floor(Math.random()*7),t.hang[Math.floor(Math.random()*t.hang.length)])}continue}
  const ngNhan=y=>G.giac.filter(e=>e.y===y).reduce((s,e)=>s+(e.hp+e.khien)*(1.6-e.x/9),0),suc=y=>dem('no',y)+dem('luoi',y)+dem('lien',y)*2+dem('da',y)*3+dem('giao',y)*2;
  const hg=[...t.hang].sort((a,b)=>(ngNhan(b)/(suc(b)*220+120))-(ngNhan(a)/(suc(a)*220+120))),y=hg[0],nguy=ngNhan(y)>suc(y)*260+60,gan=G.giac.filter(e=>e.y===y).reduce((m,e)=>Math.min(m,e.x),9);
  const tp=G.giac.find(e=>e.che&&e.x<6.4&&e.x>1.6&&!G.quan.some(q=>q.y===e.y&&L.QUAN[q.k].rut&&q.x0>=1&&e.x-q.x0<2.6&&e.x>q.x0));if(tp&&kieu!=='cham'||tp&&Math.random()<.3)if([1,2].some(d=>dat('nhu',Math.max(1,Math.round(tp.x)-d),tp.y)))continue;
  const xe=G.giac.find(e=>(e.k==='xe'||e.k==='tuong')&&e.x<6.3);if(xe){const X=Math.max(0,Math.min(6,Math.round(xe.x-.3)));if(dat('rom',X,xe.y)||dat('rom',X,xe.y-1)||dat('rom',X,xe.y+1)||dat('chong',Math.max(0,X-2),xe.y))continue}
  if(gan<3.5&&nguy&&(dat('luy',Math.max(1,Math.round(gan-.9)),y)||dat('giao',Math.max(0,Math.round(gan-.9)),y)||dat('chong',Math.max(0,Math.round(gan-2)),y)))continue;
  const o=(ks,xs,y)=>ks.some(k=>xs.some(x=>dat(k,x,y)));
  const ruongMax=8;
  if(G.the.some(c=>c.k==='ruong')&&dem('ruong')<ruongMax&&!(nguy&&gan<6)){const r=[0,1].flatMap(x=>t.hang.map(y=>[x,y])).find(([x,y])=>L.duocDat(G,'ruong',x,y));if(r){if(G.lua>=50)dat('ruong',...r);if(dem('ruong')<5||G.lua<125)continue}}
  if(nguy||G.lua>300||t.bang){const d=dem('da',y)<2&&G.lua>=250?['da']:[];if(o([...d,...(dem('no',y)+dem('lien',y)?['lien']:[]),'no','lien','luoi'],[2,1,3,0],y))continue}
  if(G.lua>150){for(const y of hg)if(!dem('nhu',y)&&!dem('giao',y)&&ngNhan(y)&&dat('nhu',4,y))break}
  if(G.lua>225){if(G.the.some(c=>c.k==='duoc'))for(const y of hg)if(dem('no',y)+dem('lien',y)>1&&!dem('duoc',y)&&dat('duoc',4,y))break;for(const y of hg)if(!dem('luy',y)&&dat('luy',5,y))break;for(const y of hg)if(dat('giao',4,y)||dat('chong',6,y))break}
  if(t.bang||G.lua>350)for(const y of hg)if(dat('voi',2,y)||dat('trong',3,y)||o(['phao','lien','da','no','luoi'],[2,3,1],y)||dat('luy',5,y)||dat('giao',4,y)||dat('chong',5,y))break}
 return{th:G.het==='thang',sao:G.het==='thang'?L.saoDat(G):0,dot:G.dot,gio:G.gio,ke:G.trungKe,du:du/30}}
if(require.main===module){const moi=process.env.MOI,ds=process.argv[2]?process.argv[2].split(',').map(Number):L.MAN.map((_,i)=>i).concat(-1),[m0]=[+process.env.N||1];for(const i of ds){const r=[];for(const[m,k,n]of moi?[['de','cham',8],['vua','moi',16],['vua','moi0',16],['vua','tot',8],['kho','tot',8]]:[['de','cham',8],['vua','cham',10],['vua','tot',12],['kho','tot',8]]){const a=Array.from({length:Math.ceil(n*m0)},()=>choi(i,m,k)),l=a.length;r.push(`${m}/${k} ${String(Math.round(a.filter(x=>x.th).length/l*100)).padStart(3)}% sao ${(a.reduce((s,x)=>s+x.sao,0)/l).toFixed(1)} ${Math.round(a.reduce((s,x)=>s+x.gio,0)/l)}s nhử ${(a.reduce((s,x)=>s+x.ke,0)/l).toFixed(1)} dư ${Math.round(a.reduce((s,x)=>s+x.du,0)/l)}s`)}console.log((i<0?'vô tận':`${L.MAN[i].tran+1}-${L.MAN[i].chang+1}`).padEnd(7),r.join(' | '))}}
module.exports={L,choi};
