const $=i=>document.getElementById(i),nghi=ms=>new Promise(r=>setTimeout(r,ms));
const giu={get(k,d){try{return JSON.parse(localStorage.getItem('baytran2-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('baytran2-'+k,JSON.stringify(v))}catch{}}};
let lv=giu.get('muc','vua'),im=giu.get('im',false),luu=giu.get('luu',null); // luu={ch,doi,lv}: chương sắp đánh và đội quân
let luotDich=0,S=null,doi=null,chon=null,goc=null,muc=null,ban=false,nguy=false,phien=0,daNoi={};
const MO={de:['Dễ','Hợp với bé mới biết đọc, chơi cùng người lớn. Đòn của ta luôn trúng, địch yếu hơn.'],vua:['Vừa','Đòn có thể trượt, nên nhớ xem bảng dự báo. Tướng ngã sẽ trở lại ở chương sau.'],kho:['Khó','Địch mạnh hơn. Tướng đã ngã thì không trở lại nữa.']};
const GIOI={quyen:'Kiếm. Chủ tướng, ngã là thua trận.',kha:'Giáo. Khắc lính kiếm.',thac:'Rìu. Đánh nặng nhất, khắc lính giáo.',ngap:'Nỏ. Bắn xa 2 ô, không đánh được sát bên.',sen:'Thuốc. Chữa thương cho người đứng cạnh.',to:'Kiếm, đi thuyền. Nhanh nhất đội, có từ chương 2.'};
const MOC=[['40','Hai Bà Trưng','Sắp làm'],['938','Ngô Quyền','Chơi được hai chương'],['1077','Lý Thường Kiệt, sông Như Nguyệt','Sắp làm'],['1288','Trần Hưng Đạo, sông Bạch Đằng','Sắp làm'],['1427','Lam Sơn, Chi Lăng và Xương Giang','Sắp làm'],['1785','Nguyễn Huệ, Rạch Gầm và Xoài Mút','Sắp làm'],['1789','Quang Trung, Ngọc Hồi và Đống Đa','Sắp làm'],['1954','Điện Biên Phủ','Sắp làm']];
// lời thoại: [ai nói, câu]; '' là lời dẫn
const TH={
 c0:[['','Năm 937, Kiều Công Tiễn giết chủ tướng Dương Đình Nghệ để cướp quyền. Con rể ông Nghệ là Ngô Quyền, đang giữ đất Ái Châu, kéo quân ra Bắc.'],['kha','Cha tôi coi hắn như người nhà, vậy mà hắn xuống tay. Xin cho tôi đi trước!'],['quyen','Ta hiểu lòng em. Nhưng giận quá thì dễ thua. Lính nỏ của hắn nấp sau tường, ai cũng phải nhìn kỹ trước khi bước.'],['ngap','Thưa cha, quân do thám báo: Tiễn đã sai người sang Nam Hán xin cứu viện.'],['quyen','Vậy phải dẹp xong kẻ nội ứng trước khi thuyền giặc tới. Vào thành Đại La!']],
 tien:[['tien','Ngô Quyền! Quân Nam Hán sắp tới rồi, ngươi thắng ta cũng vô ích!'],['quyen','Kẻ giết chủ rồi rước giặc vào nhà, trời đất nào dung.']],
 k0:[['','Mùa thu năm 938, Kiều Công Tiễn bị diệt. Nam Hán mất nội ứng, nhưng đoàn thuyền đã lên đường.'],['quyen','Hoằng Tháo còn trẻ, quân từ xa đến đã mệt, lại mất người giúp bên trong. Giặc có lợi ở thuyền lớn. Ta không phòng bị trước thì chưa biết ai thắng ai.'],['thac','Thuyền lớn thì mình đánh kiểu gì, thưa chủ tướng?'],['quyen','Nhờ dòng sông đánh giúp.']],
 c1:[['','Vua Nam Hán sai con là Hoằng Tháo đem thuyền vào sông Bạch Đằng. Quân dân ta đẵn gỗ, vót nhọn, bịt sắt, đóng ngầm xuống lòng sông.'],['to','Tôi lớn lên trên khúc sông này. Nước lên thì cọc chìm hết, nước rút thì nhô ra như răng cá sấu.'],['quyen','Anh chèo thuyền nhẹ ra khiêu chiến rồi giả thua, dụ chúng vượt qua bãi cọc. Tới lượt 5 nước rút, ta đánh.'],['sen','Khi nước rút, bãi bồi cũng lộ ra. Quân bộ có thể lội xuống đánh thuyền mắc cạn.'],['quyen','Đúng vậy. Còn khi nước cao thì đừng ai đứng gần thuyền lớn.']],
 rut:[['thao','Sao thuyền không nhúc nhích? Dưới nước có gì thế kia?'],['to','Cọc nhô lên rồi! Chúng mắc cạn cả rồi!'],['quyen','Nổi trống lên! Toàn quân phản công!']],
 thao:[['thao','Một châu nhỏ bé mà dám chống lại Nam Hán ư?'],['quyen','Nước nhỏ hay lớn, sông này vẫn là sông của chúng ta.']],
 k1:[['','Cuối năm 938, đoàn thuyền Nam Hán tan vỡ. Hoằng Tháo tử trận, vua Nam Hán phải thu quân về.'],['ngap','Cha ơi, đất nước mình từ nay có chủ rồi.'],['quyen','Hơn một nghìn năm rồi. Từ nay, việc nước ta do người nước ta định đoạt.'],['','Năm 939, Ngô Quyền xưng vương, đóng đô ở Cổ Loa.']]};
const SU=[['Năm 937, Kiều Công Tiễn giết Dương Đình Nghệ, rồi cầu cứu Nam Hán.','Ngô Quyền là tướng và con rể của Dương Đình Nghệ, đang giữ Ái Châu (vùng Thanh Hóa ngày nay).','Năm 938, Ngô Quyền diệt Tiễn ở Đại La (Hà Nội ngày nay) trước khi quân Nam Hán tới.'],
 ['Cọc gỗ bịt sắt đóng ngầm, thuyền nhẹ nhử địch, chờ nước rút rồi phản công: đúng như sử chép.','Hoằng Tháo, con vua Nam Hán, tử trận trên sông Bạch Đằng cuối năm 938.','Chiến thắng này chấm dứt hơn một nghìn năm Bắc thuộc. Năm 939, Ngô Quyền xưng vương ở Cổ Loa.']];
/* tiếng */
let ac;const keu=(f,d=.15,t='triangle',v=.16,f2=f)=>{if(im)return;try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;o.type=t;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(ac.destination);o.start();o.stop(n+d)}catch{}};
const trongKeu=()=>{keu(130,.5,'sine',.5,55)},chem=()=>{keu(900,.08,'square',.05,300);keu(160,.16,'sawtooth',.12,60)},cham=()=>keu(520,.06,'triangle',.08),nhac=a=>a.forEach((f,i)=>setTimeout(()=>keu(f,.28),i*130));
const im2=()=>{try{speechSynthesis.cancel()}catch{}},doc=t=>{try{im2();const u=new SpeechSynthesisUtterance(t),v=speechSynthesis.getVoices().find(v=>/^vi/i.test(v.lang));u.lang='vi-VN';if(v)u.voice=v;speechSynthesis.speak(u)}catch{}};
function man(i){document.querySelectorAll('.man').forEach(m=>m.classList.toggle('on',m.id===i));scrollTo(0,0);im2()}
/* mở đầu */
function veMo(){phien++;S=null;man('mo');$('dau').className='';$('muc').innerHTML=Object.keys(MO).map(k=>`<button data-m="${k}" aria-pressed="${k===lv}">${MO[k][0]}</button>`).join('');$('moTa').textContent=MO[lv][1];
 $('nutMo').innerHTML=(luu?`<button class="chinh" id="nTiep">Chơi tiếp chương ${luu.ch+1} (${MO[luu.lv][0]})</button>`:'')+`<button ${luu?'':'class="chinh"'} id="nMoi">${luu?'Chơi lại từ đầu':'Bắt đầu'}</button>`;
 $('nMoi').onclick=()=>{trongKeu();doi=doiMoi();vaoChuong(0)};if(luu)$('nTiep').onclick=()=>{trongKeu();doi=luu.doi;lv=luu.lv;vaoChuong(luu.ch)};
 $('doiMo').innerHTML=Object.keys(GIOI).map(k=>`<li>${chanDung(k)}<div><b>${TUONG[k].ten}</b><span>${GIOI[k]}</span></div></li>`).join('');
 $('moc').innerHTML=MOC.map(([n,t,m])=>`<li><div class="so">${n}</div><div><b>${t}</b><span>${m}</span></div></li>`).join('')}
$('muc').onclick=e=>{const k=e.target.dataset.m;if(k){lv=k;giu.set('muc',k);cham();veMo()}};$('tranhMo').innerHTML=canh();
/* lời thoại */
function noi(ds){return new Promise(xong=>{let i=0;const ph=phien;man('thoai');$('canhT').innerHTML=`<div class="nen">${canh(S?.ch===1&&rut(S))}</div><div class="mat trai"></div><div class="mat phai"></div>`;const ben={};
  const het=()=>{im2();if(ph===phien){if(S&&!S.xong)man('tran');xong()}};
  const ve1=()=>{const d=ds[i];if(!d)return het();const[k,c]=d;$('aiNoi').textContent=k?TUONG[k].ten:'';$('cau').textContent=c;
   const t=document.querySelector('#canhT .trai'),p=document.querySelector('#canhT .phai');
   if(k){const b=k==='quyen'||(ben.trai===undefined&&!DANG[k].ac)&&!ds.some(a=>a[0]==='quyen')?'trai':'phai',e=b==='trai'?t:p;if(ben[b]!==k){ben[b]=k;e.innerHTML=`<svg viewBox="0 -14 100 100" aria-hidden="true">${nguoi(k,'')}</svg>`}t.classList.toggle('im',b!=='trai');p.classList.toggle('im',b!=='phai')}else{t.classList.add('im');p.classList.add('im')}};
  $('tiepT').onclick=()=>{cham();im2();i++;ve1()};$('boT').onclick=het;$('docT').onclick=()=>doc(ds[i][1]);ve1()})}
async function vaoChuong(ch){const ph=++phien;daNoi={};S=null;luu={ch,doi,lv};giu.set('luu',luu);await xemBando(ch?BD.c1:[...BD.gt,...BD.c0]);if(ph!==phien)return;await noi(TH['c'+ch]);if(ph!==phien)return;await soDo(ch,'Vào trận');if(ph!==phien)return;S=vao(ch,doi,lv);chon=null;muc=null;ban=false;luotDich=0;nguy=false;nenCu='';man('tran');ve();await bao(CHUONG[ch].ten,CHUONG[ch].muc,'',1900)}
async function danhLai(ch){const ph=++phien;S=null;daNoi={};await soDo(ch,'Vào trận');if(ph!==phien)return;S=vao(ch,doi,lv);chon=muc=null;ban=false;luotDich=0;nguy=false;nenCu='';man('tran');ve()}
let hb;function bao(t,m,c='',ms=900){const b=$('bao');b.innerHTML=`<h3>${t}</h3>${m?`<p>${m}</p>`:''}`;b.className='on '+c;clearTimeout(hb);hb=setTimeout(()=>b.className=c,ms);return nghi(ms)}
/* bàn trận */
let nenCu='';
function nenSvg(ch,r){const o=(_,x,y)=>CHUONG[ch].ban[y][x],S={ch};let a='',b='';const mauO={'.':'#7fae4c',T:'#7fae4c',L:'#7fae4c','=':'#dcb777',H:'#c9542f',C:'#dcb777','#':'#8c5a3a',w:r?'#2b8480':'#17706d',s:r?'#b08a58':'#2f8f8a',x:r?'#b08a58':'#2f8f8a'};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=o(S,x,y),X=x*100,Y=y*100;a+=`<rect x="${X}" y="${Y}" width="101" height="101" fill="${mauO[c]}"/>`;
  if((x+y)%2&&!'wsx#'.includes(c))a+=`<rect x="${X}" y="${Y}" width="100" height="100" fill="#fff" opacity=".07"/>`;
  if(c==='T')b+=cay(X+34,Y+92,.95)+cay(X+68,Y+78,.8);
  if(c==='#')b+=`<path d="M${X+2} ${Y+30}H${X+98}V${Y+98}H${X+2}Z" fill="#8c5a3a" ${N}/><path d="M${X+2} ${Y+30}V${Y+8}H${X+24}V${Y+22}H${X+38}V${Y+8}H${X+62}V${Y+22}H${X+76}V${Y+8}H${X+98}V${Y+30}Z" fill="#b57a4d" ${N}/><path d="M${X+14} ${Y+52}H${X+44}M${X+56} ${Y+74}H${X+84}" stroke="#5e3823" stroke-width="5"/>`;
  if(c==='C')b+=`<path d="M${X+4} ${Y+96}V${Y+14}H${X+96}V${Y+96}" fill="#a8622c" ${N}/><path d="M${X+18} ${Y+96}V${Y+50}Q${X+50} ${Y+18} ${X+82} ${Y+50}V${Y+96}Z" fill="#dcb777" ${N}/>`;
  if(c==='H')b+=`<path d="M${X+6} ${Y+6}H${X+94}V${Y+94}H${X+6}Z" fill="none" stroke="#f5b93a" stroke-width="4"/><circle cx="${X+50}" cy="${Y+50}" r="20" fill="none" stroke="#f5b93a" stroke-width="4"/><circle cx="${X+50}" cy="${Y+50}" r="6" fill="#f5b93a"/>`;
  if(c==='L')b+=`<path d="M${X+10} ${Y+90}L${X+50} ${Y+14}L${X+90} ${Y+90}Z" fill="#fdf1d8" ${N}/><path d="M${X+38} ${Y+90}L${X+50} ${Y+56}L${X+62} ${Y+90}Z" fill="#2b120c"/><circle cx="${X+50}" cy="${Y+42}" r="8" fill="#4f8f4a"/>`;
  if(c==='x')b+=`<g transform="translate(${X} ${Y+(r?0:14)})" opacity="${r?1:.3}">${VE.coc()}</g>`;
  if('ws'.includes(c)&&!(r&&c==='s')&&(x*3+y*5)%4===0)b+=`<path d="M${X+20} ${Y+50}q15 -12 30 0t30 0" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if(r&&c==='s')b+=`<path d="M${X+18} ${Y+66}q14 8 28 0M${X+54} ${Y+34}q12 7 24 0" stroke="#7d5c36" stroke-width="5" fill="none" stroke-linecap="round"/>`}
 if(S.ch===1)b+='<path d="M200 0V1000M600 0V1000" stroke="#2b120c" stroke-width="7"/>';
 b+=`<path d="${Array.from({length:7},(_,i)=>`M${i*100+100} 0V1000`).join('')}${Array.from({length:9},(_,i)=>`M0 ${i*100+100}H800`).join('')}" stroke="#2b120c" stroke-opacity=".13" stroke-width="2"/>`;
 return`<g>${a}${b}</g>`}
function veNen(){const r=rut(S),k=S.ch+''+r;if(k===nenCu)return;nenCu=k;$('ban').innerHTML=`${nenSvg(S.ch,r)}<g id="lNguy"></g><g id="lO"></g><g id="lQ"></g><g id="lBam"></g>`}
$('ban').onclick=e=>{const q=e.target.closest('[data-o]');if(q)bam(...q.dataset.o.split(',').map(Number))};
$('ban').onkeydown=e=>{const q=e.target.closest('[data-o]');if(q&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const k=q.dataset.o;bam(...k.split(',').map(Number));document.querySelector(`[data-o="${k}"]`)?.focus()}};
const thay=u=>`<g transform="translate(9 9) scale(.82)">${quanCo(u.k)}</g>`;
function ve(){if(!S)return;veNen();const c=CHUONG[S.ch],ds=chon&&!chon.di1&&!muc?toi(S,chon):[];
 let h='';ds.forEach(p=>h+=`<rect class="di" x="${p.x*100+4}" y="${p.y*100+4}" width="92" height="92" rx="12"/>`);
 const nh=chon&&!chon.het?(chon.di1?bia(S,chon):S.quan.filter(e=>e.phe==='dich'&&ds.some(p=>trong(chon,p,e)))):[],hb2=chon&&!chon.het?(chon.di1?benh(S,chon):S.quan.filter(e=>e.phe==='ta'&&ds.some(p=>benh(S,chon,p).includes(e)))):[];
 if(muc?.xem){for(const p of toi(S,{...muc.xem,di1:0}))h+=`<rect class="di" x="${p.x*100+4}" y="${p.y*100+4}" width="92" height="92" rx="12" style="fill:#e8402a"/>`}
 $('lO').innerHTML=h;$('lNguy').innerHTML=nguy?[...vungNguy(S)].map(k=>{const[x,y]=k.split(',');return`<rect class="ng" x="${x*100}" y="${y*100}" width="100" height="100"/>`}).join(''):'';
 const q=$('lQ'),con=new Set();S.quan.forEach(u=>{let g=document.getElementById('q-'+u.id);if(!g){g=document.createElementNS('http://www.w3.org/2000/svg','g');g.id='q-'+u.id;g.setAttribute('class','dv');q.append(g)}con.add(g);g.style.transform=`translate(${u.x*100}px,${u.y*100}px)`;
  const ta=u.phe==='ta',vkm={kiem:'#dfe4ea',giao:'#57b04a',riu:'#e8a24a',no:'#9b7be0',thuoc:'#8fe07a'}[T(u).vk];
  g.innerHTML=`<ellipse cx="50" cy="90" rx="38" ry="9" fill="${ta?'#2f7fd0':'#d0321c'}" stroke="#2b120c" stroke-width="3"/><g ${mac(S,u)?'transform="rotate(-13 50 60)"':''} ${ta&&u.het&&!ban?'opacity=".5"':''}>${thay(u)}</g><rect x="10" y="88" width="80" height="11" rx="5" fill="#2b120c"/><rect x="12" y="90" width="${76*u.hp/u.max}" height="7" rx="3" fill="${ta?'#6fd35a':'#ff6a4d'}"/>${T(u).chu||u.k==='quyen'?`<path d="M14 2L18 11L28 12L20 18L23 28L14 23L5 28L8 18L0 12L10 11Z" fill="#f5b93a" stroke="#2b120c" stroke-width="3"/>`:''}${chon===u?'<rect class="chonv" x="4" y="4" width="92" height="92" rx="14"/>':''}${nh.includes(u)||muc?.b===u?'<rect class="nham" x="5" y="5" width="90" height="90" rx="14"/>':hb2.includes(u)?'<rect class="nham hoi" x="5" y="5" width="90" height="90" rx="14"/>':''}`});
 [...q.children].forEach(g=>con.has(g)||g.remove());
 let b='';for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=tai(S,x,y),d=ds.some(p=>p.x===x&&p.y===y);b+=`<rect class="o" data-o="${x},${y}" x="${x*100}" y="${y*100}" width="100" height="100" ${u||d?`tabindex="0" role="button" aria-label="${u?`${T(u).ten}, ${u.phe==='ta'?'quân ta':'địch'}, còn ${u.hp} máu`:'Đi tới cột '+(x+1)+' hàng '+(y+1)}"`:''}/>`}$('lBam').innerHTML=b;
 const tr=c.trieu?(rut(S)?' · Nước rút':` · Còn ${c.trieu-S.luot} lượt thì nước rút`):'';$('tua').innerHTML=`<b>Lượt ${S.luot}${tr}</b><br>${c.muc.split(',')[0]}`;$('bNguy').setAttribute('aria-pressed',nguy);duoi()}
const thanh=(u,d)=>`<div class="mau ${d?'d':''}"><i style="width:${100*u.hp/u.max}%"></i></div>`;
function thongTin(u){const d=DAT[o(S,u.x,u.y)],c=mac(S,u)?'Mắc cạn: thủ giảm 5, không đi được':`${d.ten}${d.thu?`, thủ +${d.thu}`:''}${d.ne?`, né +${d.ne}`:''}`;
 return`<div class="tt">${chanDung(u.k)}<div><h3>${T(u).ten}${u.phe==='ta'?`, cấp ${u.cap}`:''}</h3>${thanh(u,u.phe!=='ta')}Máu ${u.hp}/${u.max} · ${VK[T(u).vk]} · Công ${u.ct} · Thủ ${u.th} · Nhanh ${u.nh}<br>${c}${u.phe==='ta'?` · Kinh nghiệm ${u.xp}/100`:''}</div></div>`}
function duoi(){const n=[],t=$('tip');
 if(ban)t.innerHTML=`<p>${luotDich?'Đến lượt địch.':''}</p>`;
 else if(muc?.b){const{a,b,p}=muc,f=duBao(S,a,b,p),o1=(u,d,k)=>`<div><b>${T(u).ten}</b>Máu ${u.hp}<br>${d?`<span class="s">${d.sat}${d.lan>1?' × 2':''}</span> sát thương<br>Trúng ${d.trung}%${d.k>0?', khắc địch':d.k<0?', bị khắc':''}`:'Không đánh trả được'}</div>`;
  t.innerHTML=`<div class="db">${o1(a,f.a)}${o1(b,f.b)}</div>`;n.push('<button id="nLui">Thôi</button><button class="chinh" id="nDanh">Đánh</button>')}
 else if(chon){t.innerHTML=thongTin(chon);if(chon.di1&&!chon.het)n.push('<button id="nVe">Lùi lại</button>');else n.push('<button id="nBo">Bỏ chọn</button>');if(!chon.het)n.push('<button class="chinh" id="nCho">Đứng đây, xong</button>')}
 else if(muc?.xem){t.innerHTML=thongTin(muc.xem);n.push('<button id="nBo">Đóng</button>')}
 else{const c=S.ch===0?(S.luot===1?'Bấm vào tướng của bạn, bấm ô xanh để đi, rồi bấm địch có khung đỏ để đánh.':'Kiếm thắng rìu, rìu thắng giáo, giáo thắng kiếm. Đứng trong rừng thì khó bị trúng.'):rut(S)?'Thuyền lớn đã mắc cạn, thủ giảm. Quân bộ lội được xuống bãi bồi. Đừng để Hoằng Tháo thoát!':'Nước đang cao: cho hai thuyền nhẹ dụ địch ngược dòng, quân bộ đứng ngoài tầm bắn. Bấm "Tầm địch" để xem.';
  t.innerHTML=`<p>${lv==='kho'&&S.luot>1?'Chọn một tướng.':c}</p>`}
 if(!ban&&!muc&&(!chon||chon.het)){n.push(`<button class="chinh ${S.quan.every(u=>u.phe!=='ta'||u.het)?'goi':''}" id="nHet">Hết lượt</button>`)}
 $('nut').innerHTML=n.join('');const g=(i,f)=>{const b=$(i);if(b)b.onclick=f};
 g('nBo',()=>{chon=muc=null;ve()});g('nLui',()=>{const m=muc;muc=null;if(m.tu){m.a.x=m.tu.x;m.a.y=m.tu.y;m.a.di1=0;goc=null}ve()});g('nVe',()=>{if(goc){chon.x=goc.x;chon.y=goc.y}chon.di1=0;goc=null;cham();ve()});
 g('nCho',()=>{chon.het=chon.di1=1;chon=null;goc=null;cham();ve();tuHet()});g('nDanh',()=>{const{a,b}=muc;muc=null;raDon(a,b)});g('nHet',hetLuot)}
function tuHet(){if(S&&!S.xong&&S.quan.every(u=>u.phe!=='ta'||u.het))setTimeout(()=>{if(S&&!ban&&!S.xong&&S.quan.every(u=>u.phe!=='ta'||u.het))hetLuot()},500)}
function bam(x,y){if(ban||!S||S.xong)return;const u=tai(S,x,y);
 if(muc?.b){if(u===muc.b){const{a,b}=muc;muc=null;return raDon(a,b)}return}
 if(chon&&!chon.het&&u&&u!==chon){const ds=chon.di1?[{x:chon.x,y:chon.y}]:toi(S,chon);
  if(u.phe==='dich'){const v=ds.filter(p=>trong(chon,p,u));if(v.length){const diem=p=>{const f=duBao(S,chon,u,p);return f.a.sat*f.a.trung/100-(f.b?f.b.sat*f.b.trung/100:0)-cach(p,chon)*.1};v.sort((a,b)=>diem(b)-diem(a));const tu=chon.di1?null:{x:chon.x,y:chon.y};if(tu){goc=tu;chon.x=v[0].x;chon.y=v[0].y;chon.di1=1}muc={a:chon,b:u,p:chon,tu};cham();return ve()}}
  else{const v=ds.filter(p=>benh(S,chon,p).includes(u)).sort((a,b)=>cach(a,chon)-cach(b,chon));if(v.length){chon.x=v[0].x;chon.y=v[0].y;const r=chua(S,chon,u);nhac([523,659]);const ten=T(u).ten;const l=r.len.length?chon:null;chon=null;goc=null;ve();bao(`${ten} hồi ${r.n} máu`,'','ta',900).then(()=>l&&lenCap(l)).then(tuHet);return}}}
 if(u){if(u.phe==='ta'){if(chon?.di1&&!chon.het&&chon!==u){return}chon=chon===u&&!u.di1?null:u;muc=null}else{if(chon?.di1&&!chon.het)return;chon=null;muc={xem:u}}cham();return ve()}
 if(chon&&!chon.di1&&toi(S,chon).some(p=>p.x===x&&p.y===y)){goc={x:chon.x,y:chon.y};chon.x=x;chon.y=y;chon.di1=1;cham();return ve()}
 if(chon?.di1&&!chon.het)return;chon=null;muc=null;ve()}
const lenCap=u=>{nhac([392,494,587,784]);return bao(`${T(u).ten} lên cấp ${u.cap}!`,`Máu ${u.max} · Công ${u.ct} · Thủ ${u.th} · Nhanh ${u.nh}`,'ta',1700)};
/* cảnh giao đấu: bấm để bỏ qua */
async function canhDanh(a0,b0,r){const d=$('dau');let bo=false;d.onclick=()=>bo=true;const t=[a0,b0].sort((x,y)=>(x.phe==='dich')-(y.phe==='dich')),hp={[a0.id]:a0.hp,[b0.id]:b0.hp};
 d.innerHTML=`<div class="khung ${S.ch===1?'nuoc':''}"><div class="hai">${t.map(u=>`<div class="ben"><svg viewBox="-5 -14 115 115">${quanCo(u.k)}</svg></div>`).join('')}</div><div class="chu">${t.map(u=>`<div>${T(u).ten}<span></span>${thanh(u,u.phe==='dich')}</div>`).join('')}</div></div>`;d.className='on';
 const ben=id=>d.querySelectorAll('.ben')[t.findIndex(u=>u.id===id)],cho=ms=>nghi(bo?0:ms),lop=(e,c)=>{e.classList.remove('lao','rung','ne');void e.offsetWidth;e.classList.add(c)};await cho(380);
 for(const n of r.nk){const x=ben(n.ai),y=ben(n.bi);lop(x,'lao');await cho(170);if(!bo){n.t?chem():keu(300,.1,'sine',.08,600)}lop(y,n.t?'rung':'ne');const s=document.createElement('div');s.className='so3';s.textContent=n.t?n.sat:'Trượt';y.append(s);
  const i=t.findIndex(u=>u.id===n.bi);d.querySelectorAll('.mau i')[i].style.width=100*n.con/t[i].max+'%';if(n.con<=0)y.classList.add('guc');await cho(560);s.remove()}
 await cho(260);d.className='';d.onclick=null}
async function raDon(a,b){const ph=phien;ban=true;chon=null;goc=null;ve();const x=T(a).chu?a:T(b).chu?b:null;
 if(x&&!daNoi[x.k]&&(a.k==='quyen'||b.k==='quyen')){daNoi[x.k]=1;await noi(TH[x.k]);if(ph!==phien)return}
 const a0={...a},b0={...b},luotTa=a.phe==='ta',r=danh(S,a,b);await canhDanh(a0,b0,r);if(ph!==phien)return;ve();
 for(const id of r.len){const u=S.quan.find(q=>q.id===id);if(u)await lenCap(u);if(ph!==phien)return}
 for(const u of[a,b])if(u.hp<=0&&u.phe==='ta'&&u.k!=='quyen'){await bao(`${T(u).ten} bị thương, phải lui`,lv==='kho'?'':'Sẽ trở lại ở chương sau.','dich',1300);if(ph!==phien)return}
 if(S.xong)return ketThuc();if(luotTa){ban=false;ve();tuHet()}}
async function hetLuot(){if(ban||S.xong)return;const ph=phien;ban=true;luotDich=1;chon=muc=null;ve();await bao('Lượt địch','','dich',650);
 for(const e of S.quan.filter(u=>u.phe==='dich')){if(ph!==phien)return;if(S.xong)break;if(!S.quan.includes(e))continue;const n=nghiDich(S,e);
  if(n.thoat){S.quan=S.quan.filter(q=>q!==e);ve();if(T(e).chu){ket(S,'thua','Hoằng Tháo đã thoát ra biển.');break}await bao('Một thuyền địch thoát ra biển','','dich',800);continue}
  const d=e.x!==n.di.x||e.y!==n.di.y;e.x=n.di.x;e.y=n.di.y;if(d){ve();await nghi(300)}if(ph!==phien)return;if(n.danh)await raDon(e,n.danh);if(ph!==phien||S.xong)return ph===phien&&!$('het').classList.contains('on')?ketThuc():0}
 if(ph!==phien)return;if(S.xong)return ketThuc();const ev=dauLuot(S);
 if(ev.some(v=>v.t==='rut')){ve();trongKeu();keu(420,1,'sine',.2,160);await bao('Nước rút!','Bãi cọc nhô lên, bãi bồi lộ ra.','',1600);if(ph!==phien)return;await noi(TH.rut);if(ph!==phien)return}
 const co=ev.filter(v=>v.t==='coc');if(co.length){ve();keu(90,.35,'sawtooth',.14,45);await bao('Cọc đâm thủng đáy thuyền',`${co.length} thuyền địch mất máu.`,'',1100);if(ph!==phien)return}
 if(S.xong){ve();return ketThuc()}ban=false;luotDich=0;ve();await bao('Lượt ta','','ta',650)}
/* kết thúc chương */
let dangKet=0;
async function ketThuc(){if(dangKet===phien)return;dangKet=phien;const ph=phien,w=S.xong==='thang',ch=S.ch,S0=S;ban=true;ve();await nghi(400);if(ph!==phien)return;
 if(!w){man('het');keu(220,.6,'triangle',.2,110);$('the').innerHTML=`<h2>Lui quân</h2><p>${S.vi}</p><p style="margin-top:10px">${S.vi.includes('thoát')?'Hãy dùng thuyền nhẹ dụ Hoằng Tháo vượt hẳn qua bãi cọc trước lượt 5, rồi chặn đường ra biển.':'Cho Ngô Quyền đứng trong rừng hoặc sau tướng khác, và bấm "Tầm địch" trước khi bước.'}</p><div class="hang"><button class="chinh" id="k1">Đánh lại chương này</button><button id="k2">Về đầu</button></div>`;$('k1').onclick=()=>danhLai(ch);$('k2').onclick=veMo;return}
 nhac([392,523,659,784]);doi=capNhatDoi(S,doi);if(ch===0){luu={ch:1,doi,lv};giu.set('luu',luu)}else{luu=null;giu.set('luu',null)}await noi(TH['k'+ch]);if(ph!==phien)return;if(ch){await xemBando(BD.k1);if(ph!==phien)return}man('het');
 const co=Object.keys(CHUONG[ch].ta).filter(k=>TUONG[k].lon);
 $('the').innerHTML=`<h2>${ch?'Đại thắng Bạch Đằng!':'Đã lấy lại Đại La'}</h2><p>${S0.vi} Trận đánh xong ở lượt ${S0.luot}.</p><h3>Đội quân</h3><ul class="luoi">${co.map(k=>{const u=doi[k],ng=S0.nga.includes(k);return`<li>${chanDung(k)}<div><b>${TUONG[k].ten}, cấp ${u.cap}</b><span>${ng?(lv==='kho'?'Đã ngã, không trở lại':'Bị thương, sẽ trở lại'):`Máu ${u.max} · Công ${u.ct} · Thủ ${u.th} · Nhanh ${u.nh}`}</span></div></li>`}).join('')}</ul>
 <h3>Sử chép</h3><ul class="ss">${SU[ch].map(t=>`<li>${t}</li>`).join('')}</ul><p class="nho">Lời thoại, Cô Sen, Trai chài và cách bày quân là dựng lại cho game. Tên các tướng theo bài của đại tá Đặng Việt Thuỷ. Đọc thêm: <a href="https://giaoduc.net.vn/tieu-diem/nhin-lai-tran-chien-tren-song-bach-dang-nam-938-post187296.gd">Giáo dục Việt Nam</a>, <a href="https://nhandan.vn/ngo-quyen-va-chien-thang-bach-dang-lich-su-post484767.html">Nhân Dân</a>.</p><div class="hang">${ch?'':'<button class="chinh" id="k1">Sang chương 2</button>'}<button id="k2">Về đầu</button></div>`;
 if(!ch)$('k1').onclick=()=>vaoChuong(1);$('k2').onclick=veMo}
$('thoat').onclick=veMo;$('bSd').onclick=async()=>{if(ban||!S)return;const ph=phien;await soDo(S.ch,'Về trận');if(ph===phien){man('tran');ve()}};$('bNguy').onclick=()=>{nguy=!nguy;cham();ve()};const nt=()=>$('tieng').textContent=im?'Bật tiếng':'Tắt tiếng';nt();$('tieng').onclick=()=>{im=!im;giu.set('im',im);nt()};
//BANDO//
/* giữ trận đang đánh khi trang được cập nhật */
const hot=window.claude?.hot;hot?.snapshot?.(()=>S&&!ban&&!S.xong&&$('tran').classList.contains('on')?{fe:1,S,doi,lv,daNoi}:{});
const moLai=d=>{veMo();if(d?.fe&&d.S){({S,doi,lv,daNoi}=d);luu={ch:S.ch,doi,lv};man('tran');ve()}};hot?.ready?hot.ready(moLai):moLai(hot?.data);
