const PZ={};window.__PZ=PZ;
PZ.mam={title:'Mâm lễ vật còn thiếu gì?',make(){
 const P=[['🍚','xôi'],[BCI,'bánh chưng'],['🐘','voi chín ngà'],['🐓','gà chín cựa'],['🐎','ngựa chín hồng mao']],X=[['🍎','trái táo'],['🍌','chuối']];
 const mk=(nl,extra,nopt)=>{const L=shuffle(P).slice(0,nl),mi=rnd(0,nl-1),miss=L[mi],pres=L.filter((_,i)=>i!==mi),ex=extra?pick(X):null;const plate=shuffle(ex?[...pres,ex]:pres);
  const opts=[miss,...shuffle(pres).slice(0,nopt-1-(ex?1:0))];if(ex)opts.push(ex);
  return{cls:'mam',say:'Đây là danh sách lễ vật. Mâm còn thiếu món nào nhỉ? Bé chạm vào món còn thiếu nhé!',shown:'Mâm còn thiếu món nào?',
   scene:`<div class="mamL">${L.map(x=>`<span class="pzi" data-n="${x[1]}">${x[0]}</span>`).join('')}</div><div class="mamP">${plate.map(x=>`<span class="pzi" data-n="${x[1]}">${x[0]}</span>`).join('')}<span class="pzi hole clue">?</span></div>`,
   o:opts.map((x,i)=>i===0?O_(`<span class="pzi">${x[0]}</span>`,x[1]):O_(`<span class="pzi">${x[0]}</span>`,x[1],ex&&x===ex?'Món này không có trong danh sách nha!':'Ơ, món này có trên mâm rồi!','🔁',ex&&x===ex?'Món này không có trong danh sách.':'Món này mâm có rồi.')),a:0,
   h1:'Bé so từng món trong danh sách với mâm nhé!',h2:'Món nào khớp thì được đánh dấu. Bé nhìn ô còn trống nhé!',
   lit(){document.querySelectorAll('.mamL .pzi').forEach(l=>{if([...document.querySelectorAll('.mamP .pzi')].some(p=>p.dataset.n===l.dataset.n)){l.classList.add('tk');[...document.querySelectorAll('.mamP .pzi')].find(p=>p.dataset.n===l.dataset.n).classList.add('tk')}else l.classList.add('clue')})},
   yes:`Đủ rồi! Danh sách có ${miss[1]} mà mâm chưa có.`,we:'✨'}};
 return[mk(3,0,3),mk(4,0,4),mk(5,1,4)]}};
PZ.goi0={title:'Chuẩn bị gói bánh',make(){return[
 {say:'Bánh chưng hình vuông như mặt đất! Bé chọn khuôn để làm ra bánh vuông nhé!',shown:'Chọn khuôn làm bánh vuông',scene:`<span class="pzi clue bcm">${BCI}</span>`,
  o:[O_(`<span class="pzi">${KHUON('sq')}</span><small>khuôn vuông</small>`,'khuôn vuông'),O_(`<span class="pzi">${KHUON('ci')}</span><small>khuôn tròn</small>`,'khuôn tròn','Khuôn tròn làm ra bánh tròn rồi! Bánh chưng phải vuông như mặt đất cơ!','🟢','Khuôn tròn làm bánh tròn.'),O_(`<span class="pzi">${KHUON('tri')}</span><small>khuôn tam giác</small>`,'khuôn tam giác','Khuôn tam giác làm ra bánh nhọn có ba góc!','🔺','Khuôn tam giác làm bánh có ba góc.')],a:0,
  h1:'Bé nhìn bánh mẫu xem bánh có mấy góc nhé!',h2:'Bánh mẫu đang sáng lên. Bé đếm góc của bánh nhé!',yes:'Khuôn vuông làm ra bánh vuông! Bánh vuông tượng trưng cho đất.',we:'🟩'},
 {say:'Muốn bếp cháy to thì bé chọn củi nào nhỉ?',shown:'Chọn củi cháy to',scene:`<span class="pzi">${typeof ob==='function'?ob('bep-lua','🔥'):'🔥'}</span>`,
  o:[O_(`<span class="pzi">${typeof ob==='function'?ob('cui','🪵'):'🪵'}</span><small>củi khô</small>`,'củi khô'),O_(`<span class="pzi">🪵<i class="clue">💧</i></span><small>củi ướt</small>`,'củi ướt','Củi ướt bốc khói rồi tắt mất!','💨','Củi ướt khó cháy.'),O_('<span class="pzi">🍃</span><small>lá tươi</small>','lá tươi','Lá tươi cháy yếu lắm, bếp không to được.','💨','Lá tươi cháy không to.')],a:0,
  h1:'Bé nhìn xem củi nào khô ráo nhé!',h2:'Chỗ ướt đang sáng lên. Bé nhìn kỹ nhé!',yes:'Củi khô cháy to, bếp đỏ rực!',we:'🔥'}]}};
const ANI={rooster:['🐓','con gà'],tiger:['🐯','con hổ'],monkey:['🐵','con khỉ'],bird:['🐦','con chim'],elephant:['🐘','con voi']};
PZ.hide={title:'Ai trốn sau bụi lá?',make(){
 const mk=(snd,others,x,ww)=>{const a=ANI[snd];const o=[O_(a[0],a[1]),...others.map(k=>O_(ANI[k][0],ANI[k][1],'Bạn này kêu khác rồi, mình nghe lại nhé!',ANI[k][0]+'💬',ANI[k][1]+' không kêu như vậy.'))];
  return{cls:'hide',snd,say:'Ai đang trốn sau bụi lá nhỉ? Bé nghe tiếng kêu và nhìn chỗ lộ ra nhé!',shown:'Ai trốn sau bụi lá?',
   scene:`<div class="pk clue" style="--x:${x}%;--ww:${ww}%"><b>${a[0]}</b></div><span class="leaf">🌿🌿🌿</span>`,o,a:0,h1:'Bé nghe lại tiếng kêu nhé!',h2:'Chỗ lộ ra sau bụi lá to hơn rồi. Bé nhìn kỹ nhé!',
   yes:`Đúng rồi! Tiếng kêu và dáng lộ ra là của ${a[1]}!`,we:a[0]}};
 return[mk('rooster',['tiger','monkey'],34,30),mk('monkey',['tiger','elephant','bird'],30,26),mk('tiger',['monkey','elephant','rooster'],36,22)]}};
const FPS={voi:'<svg viewBox="0 0 40 40"><ellipse cx="20" cy="23" rx="16" ry="14" fill="#4a3320"/><circle cx="9" cy="9" r="3.2" fill="#4a3320"/><circle cx="20" cy="6" r="3.2" fill="#4a3320"/><circle cx="31" cy="9" r="3.2" fill="#4a3320"/></svg>',
 ga:'<svg viewBox="0 0 40 40"><g stroke="#4a3320" stroke-width="3.6" stroke-linecap="round" fill="none"><path d="M20 36V6"/><path d="M20 28L6 10"/><path d="M20 28L34 10"/></g></svg>',
 ngua:'<svg viewBox="0 0 40 40"><path d="M10 36V18a10 10 0 0 1 20 0v18" stroke="#4a3320" stroke-width="6" fill="none" stroke-linecap="round"/></svg>',
 ho:'<svg viewBox="0 0 40 40"><g fill="#4a3320"><ellipse cx="20" cy="27" rx="10" ry="8.5"/><circle cx="8" cy="15" r="3.6"/><circle cx="15" cy="9" r="3.6"/><circle cx="25" cy="9" r="3.6"/><circle cx="32" cy="15" r="3.6"/></g></svg>'};
PZ.hang={title:'Xếp hàng qua cầu',make(){
 const Z={'🐘':[1.6,'voi'],'🦏':[1.4,'tê giác'],'🐃':[1.15,'trâu'],'🐓':[.8,'gà trống'],'🐭':[.5,'chuột'],'🐤':[.45,'gà con'],'🐜':[.28,'kiến']};
 const mk=(row,gap,wrong)=>{const need=row[gap],nm=Z[need][1],Q=gap>0&&gap<row.length-1?`Con nào đứng giữa ${Z[row[gap-1]][1]} và ${Z[row[gap+1]][1]}?`:gap===0?`Con nào đứng đầu hàng, trước ${Z[row[1]][1]}?`:`Con nào đứng cuối hàng, sau ${Z[row[gap-1]][1]}?`;
  const q=row.map((k,i)=>i===gap?`<span class="hgh clue">?</span>`:`<span class="hgi clue" style="font-size:calc(${Z[k][0]}*var(--hu));--d:${(i*.14).toFixed(2)}s">${k}</span>`).join('');
  return{cls:'ga hang',say:`Qua cầu gỗ hẹp, các bạn xếp hàng từ to đến nhỏ. ${Q} Bé chọn nhé!`,shown:`Xếp từ to đến nhỏ. ${Q}`,
   scene:`<div class="hgr">${q}</div>`,
   o:[need,...wrong].map((k,i)=>[`<span class="hgz" style="font-size:${(.45+Z[k][0]*.55).toFixed(2)}em">${k}</span>`,k]).map(([h,k],i)=>i?O_(h,Z[k][1],Z[k][0]>Z[need][0]?`Bạn ${Z[k][1]} to quá, đứng đây sẽ chắn đường các bạn phía sau.`:`Bạn ${Z[k][1]} nhỏ quá, đứng đây thì hàng bị lệch.`,'',`${cap(Z[k][1])} ${Z[k][0]>Z[need][0]?'to':'nhỏ'} quá, không vừa chỗ này.`):O_(h,nm)),a:0,
   h1:'Bé nhìn cả hàng nhé: bạn đứng trước thì to hơn, bạn đứng sau thì nhỏ hơn.',h2:gap>0&&gap<row.length-1?`Bé tìm bạn nhỏ hơn ${Z[row[gap-1]][1]} nhưng to hơn ${Z[row[gap+1]][1]} nhé!`:gap===0?`Bé tìm bạn to hơn ${Z[row[1]][1]} nhé! Bạn to nhất đứng đầu hàng.`:`Bé tìm bạn nhỏ hơn ${Z[row[gap-1]][1]} nhé!`,yes:gap>0&&gap<row.length-1?`Đúng rồi! ${cap(nm)} nhỏ hơn ${Z[row[gap-1]][1]} nhưng to hơn ${Z[row[gap+1]][1]}, nên đứng giữa hai bạn!`:gap===0?`Đúng rồi! ${cap(nm)} to nhất nên đứng đầu hàng!`:`Đúng rồi! ${cap(nm)} nhỏ nhất nên đứng cuối hàng!`,en:null,we:'🪵'}};
 return[mk(['🐘','🐃','🐓','🐭'],1,['🐜','🐤']),mk(['🐘','🐃','🐓','🐭'],2,['🐜','🦏']),mk(['🐘','🐃','🐓','🐭'],0,['🐜','🐤'])]}};
PZ.bong={title:'Cái bóng là của ai?',make(){
 const D={elephant:['🐘','voi','cái mũi'],rhino:['🦏','tê giác','cái sừng trên mũi'],buffalo:['🐃','trâu','cặp sừng'],boar:['🐗','lợn rừng','cái nanh']};
 const mk=(t,others,flip,part)=>{const d=D[t];return{cls:'shadow',say:'Một cái bóng thật to hiện ra! Bé tìm bạn có cái bóng này nhé!',shown:'Bóng của ai đây?',
  scene:`<span class="shd clue" style="${flip?'transform:scaleX(-1);':''}${part?'-webkit-mask-image:linear-gradient(90deg,#000 0 60%,transparent 60%);mask-image:linear-gradient(90deg,#000 0 60%,transparent 60%);':''}">${d[0]}</span>`,
  o:[O_(d[0],d[1]),...others.map(k=>O_(D[k][0],D[k][1],`Bạn ${D[k][1]} chưa khớp với cái bóng.`,D[k][0],`${cap(D[k][1])} không khớp với bóng.`))],a:0,
  h1:`Bé nhìn ${d[2]} của cái bóng xem nào!`,h2:'Cái bóng sáng lên rồi. Bé nhìn kỹ hình dáng nhé!',yes:`Bóng có ${d[2]} nên là bạn ${d[1]}!`,en:null,we:d[0]}};
 return[mk('elephant',['rhino','buffalo'],0,0),mk('boar',['buffalo','rhino'],1,0),mk('elephant',['rhino','buffalo','boar'],1,1)]}};
PZ.nga={title:'Voi nào nhiều ngà nhất?',make(){
 const mk=(cs,sz)=>{const mx=Math.max(...cs);return{cls:'nga',say:'Rầm! Rầm! Ba chú voi bước ra! Sơn Tinh cần voi nhiều ngà nhất. Bé chạm vào chú voi đó nhé!',shown:'Voi nào nhiều ngà nhất?',scene:'<span class="pzi">⛰️</span>',
  o:cs.map((n,i)=>O_(`${VOI(n,sz[i])}<i class="cnt">${n}</i>`,`voi ${n} ngà`,`Bạn này chỉ có ${n} ngà thôi.`,'🤔','Bạn này ít ngà.')),a:cs.indexOf(mx),
  h1:'Mình đếm ngà từng bạn nhé!',h2:'Số ngà của từng bạn hiện lên rồi. Bé so nhé!',yes:`Bạn này có ${mx} ngà, nhiều nhất!`,we:'🐘'}};
 return[mk([1,2,5],[1,1,1]),mk([3,4,5],[1,1,1]),mk([3,5,4],[1.15,.7,1])]}};
PZ.ga={title:'Đàn gà đi theo hàng',make(){
 const T=['🐓','gà trống'],M=['🐔','gà mái'],C=['🐤','gà con'];
 const mk=(unit,reps,ans)=>{const row=[];for(let i=0;i<unit.length*reps+ (unit.length>2?2:1);i++)row.push(unit[i%unit.length]);const need=unit[row.length%unit.length];const names=row.map(x=>x[1]).join(', ');
  const pool=[T,M,C];return{cls:'ga',say:'Đàn gà của làng đi theo hàng lên đồi! Con tiếp theo là ai nhỉ? Bé chọn đúng con để hàng đi đều nhé!',shown:'Con tiếp theo là ai?',
   scene:`<div class="gar" style="flex-wrap:nowrap;font-size:${row.length>6?.62:row.length>4?.75:1}em">${row.map((x,i)=>`<span class="pzi clue" style="--d:${(i*.14).toFixed(2)}s">${x[0]}</span>`).join('')}<span class="pzi hole">?</span></div>`,
   o:pool.map(x=>x===need?O_(x[0],x[1]):O_(x[0],x[1],'Ôi, cả hàng bị lệch nhịp rồi!','😵‍💫',`${cap(x[1])} làm lệch nhịp của hàng.`)),a:pool.indexOf(need),
   h1:`Bé nghe nhịp của hàng nhé: ${names}.`,h2:'Các bạn trong hàng nhún theo nhịp rồi. Bé nhìn nhé!',yes:`Đúng nhịp rồi! ${names}, ${need[1]}, cứ lặp lại mãi!`,we:'🎶'}};
 return[mk([T,M],2,0),mk([T,T,M],2,0),mk([T,M,C],2,0)]}};
function cauTry(b,ok){const s=$('pzs'),st=s&&s.querySelector('.sbs'),a=st&&st.querySelector('.actor'),k=b.querySelector('.sbk');if(!st||!a||!k)return;
 st.style.backgroundImage=`url(assets/sb-suoi-${k.dataset.k}.webp)`;const W=st.getBoundingClientRect().width,edge=W*.08,far=W*.6;
 if(!a.animate)return;const T=d=>({transform:`translateX(${d}px)`});
 if(ok)a.animate([T(0),T(edge),T(far)],{duration:1800,easing:'ease-in-out',fill:'forwards'});
 else a.animate([T(0),{...T(edge),offset:.25},{...T(edge),offset:.6},{transform:`translateX(${edge*.85}px) rotate(-8deg)`,offset:.72},T(0)],{duration:2600,easing:'ease-in-out'})}
PZ.cau={title:'Đưa ngựa qua suối',make(){
 const XS=(k,n)=>`<span class="xs sbk" data-k="${k}" style="background-image:url(assets/sb-suoi-${k}-k.webp)"></span><small>${n}</small>`;
 const mk=(actor,say,o,a,yes,h1)=>({cls:'cau',say:say+' Bé chọn thứ bắc qua suối để '+(actor==='🐘'?'voi':'ngựa')+' sang bờ bên kia nhé!',shown:'Chọn thứ bắc qua suối để '+(actor==='🐘'?'voi':'ngựa')+' sang bờ bên kia',scene:`<div class="sbs"><img class="actor ${actor==='🐘'?'voi':''}" src="assets/${actor==='🐘'?'o-voi':'e3-ngua'}.webp" alt="" draggable="false"></div>`,o,a,h1,h2:'Chỗ hở và chỗ yếu đang sáng lên rồi. Bé nhìn nhé!',yes,we:actor,onno:(g,o,b)=>cauTry(b,0),onwin:(g,b)=>cauTry(b,1)});
 return[
 mk('🐎','Ngựa chín hồng mao phi tới bờ suối nhưng không qua được!',[
  O_(XS('gay','cầu tre gãy'),'cầu tre','Cầu tre gãy mất một đoạn giữa suối rồi!','🌉💥','Cầu tre bị gãy ở giữa.'),O_(XS('dai','khúc gỗ dài'),'khúc gỗ dài'),O_(XS('da','hai hòn đá'),'đá','Hai hòn đá cách xa nhau quá, ngựa không bước tới được.','🪨💦','Đá cách xa nhau quá.')],1,'Khúc gỗ dài chạm tới cả hai bờ nên ngựa qua được!','Bé nhìn xem thứ nào chạm tới cả hai bờ suối nào!'),
 mk('🐎','Ngựa nặng lắm! Cầu nào chịu được ngựa nhỉ?',[
  O_(XS('tre','cây tre mảnh'),'cây tre mảnh','Cây tre mảnh võng xuống, kêu cọt kẹt! Ngựa lùi lại.','🌉😬','Cây tre mảnh sẽ võng xuống.'),O_(XS('to','khúc gỗ to'),'khúc gỗ to'),O_(XS('day','sợi dây leo'),'dây leo','Dây leo mỏng quá, đứt mất! Ngựa lùi lại!','🌿💥','Dây leo không đủ chắc.')],1,'Khúc gỗ to vừa chắc vừa dài nên ngựa qua được!','Ngựa nặng lắm, bé nhìn xem cầu nào to và chắc?'),
 mk('🐘','Voi còn to hơn ngựa nhiều! Bé chọn cầu cho voi nhé!',[
  O_(XS('ngan','khúc gỗ ngắn'),'khúc gỗ ngắn','Khúc gỗ ngắn quá, không tới bờ bên kia!','🪵😬','Khúc gỗ ngắn không tới bờ bên kia.'),O_(XS('dacau','cầu đá lớn'),'cầu đá lớn'),O_(XS('tre','cây tre mảnh'),'cây tre mảnh','Cây tre mảnh võng xuống, voi lùi lại!','🌉😬','Cây tre quá yếu cho voi.')],1,'Cầu đá lớn vừa dài vừa vững nên voi qua được!','Voi to và nặng lắm, bé nhìn xem cầu nào dài và vững nhất?')]}};
PZ.chuong={title:'Chuồng nào vừa cho ai?',make(){
 const WID=O_('<span class="pzi">🛖</span><small>chuồng rộng</small>','chuồng rộng'),HI=O_('<span class="pzi">🪺</span><small>ổ rơm trên cao</small>','ổ rơm'),HAY=O_('<span class="pzi">🌾</span><small>chuồng có máng cỏ</small>','chuồng có máng cỏ');
 const w=(o,l,e,why)=>({...o,line:l,e,why});
 const CZ=(f,h,n)=>({...O_(`<span class="chz"><img src="assets/e3-${f}.webp" style="height:${h}em" alt=""><img class="chv" src="assets/o-voi.webp" alt=""></span><small>${n}</small>`,n)});
 return[
 {cls:'chu',say:'Bạn voi ngáp buồn ngủ! Voi nên ngủ ở đâu cho vừa nhỉ? Bé so con voi với từng chỗ ngủ nhé!',shown:'Voi ngủ ở đâu?',scene:'<span class="actor pzi">🐘</span>',o:[CZ('nha-san',1.35,'chuồng rộng'),w(CZ('to-chim',.5,'ổ rơm trên cao'),'Voi chui vào ổ rơm bị kẹt mông! Voi cười khì rồi lùi ra.','😅','Ổ rơm quá bé cho voi.'),w(CZ('gio',.55,'cái máng nhỏ'),'Máng nhỏ xíu, voi không nằm vừa.','😅','Máng cỏ không đủ chỗ cho voi.')],a:0,h1:'Bạn voi to lắm! Bé nghĩ xem cửa chuồng nào lọt?',h2:'Cửa chuồng to nhỏ đang sáng lên rồi.',yes:'Voi to nên ngủ chuồng rộng!',we:'💤'},
 {cls:'chu',say:'Đến lượt bạn gà. Gà nên ngủ ở đâu nhỉ?',shown:'Gà ngủ ở đâu?',scene:'<span class="actor pzi">🐓</span>',o:[w(WID,'Gà vào chuồng voi lọt thỏm, kêu lạnh quá!','🥶','Chuồng voi rộng quá, gà lạc mất.'),O_(HI.h,HI.n),w(HAY,'Gà không ngủ ở máng cỏ đâu.','🤔','Máng cỏ là chỗ ăn của ngựa.')],a:1,h1:'Bé nghĩ xem gà hay ngủ ở chỗ nào?',h2:'Chỗ ngủ nhỏ và cao đang sáng lên rồi.',yes:'Gà ngủ ổ rơm trên cao cho ấm!',we:'💤'},
 {cls:'chu',say:'Bạn ngựa cũng buồn ngủ rồi. Ngựa cần chỗ ngủ có gì nhỉ?',shown:'Ngựa ngủ ở đâu?',scene:'<span class="actor pzi">🐎</span>',o:[w(WID,'Chuồng rộng nhưng ngựa chẳng có cỏ để ăn.','🤔','Chuồng này chưa có cỏ cho ngựa.'),w(HI,'Ngựa không trèo lên ổ cao được!','😅','Ngựa không trèo ổ cao được.'),O_(HAY.h,HAY.n)],a:2,h1:'Ngựa thích ăn gì nhỉ? Bé nhìn xem chỗ nào có?',h2:'Thứ ngựa cần đang sáng lên rồi.',yes:'Ngựa ngủ chuồng có máng cỏ để ăn!',we:'💤'}]}};
PZ.doi={title:'Thỏ chọn đồi an toàn',make(){
 const hill=(h,wl,wl2,flood)=>O_(`<span class="hill" style="--h:${h}%"><i class="wl clue" style="--w:${wl}%"></i>${wl2?`<i class="wl clue" style="--w:${wl2}%"></i>`:''}<b>⛰️</b>${flood?'<i class="fl clue">🌊</i>':''}</span>`,'đồi',null,null,null);
 const mk=(hs,wl,wl2,fl,ai,say,yes)=>({cls:'doi',say,shown:'Thỏ chọn đồi nào?',scene:'<div class="strm"><span class="actor pzi">🐰</span><span class="wv">🌊🌊</span></div>',
  o:hs.map((h,i)=>{const t=h<=(wl2||wl);const o=hill(h,wl,wl2,fl===i);o.line=i===ai?'':fl===i?'Nước chặn mất đường lên đồi này rồi! Thỏ nhảy xuống thuyền của Min.':'Đồi này thấp quá, nước lên tới rồi! Thỏ nhảy xuống thuyền của Min, không bị ướt đâu.';o.e=i===ai?null:'🌊🐰⛵';o.why=fl===i?'Đường lên đồi này bị nước chặn.':'Đồi này thấp hơn vạch nước.';return o}),a:ai,
  h1:'Bé nhìn vạch nước xem nước lên tới đâu nhé!',h2:'Vạch nước kéo ngang qua các đồi rồi. Bé so nhé!',yes,we:'🐰'});
 return[mk([30,88,45],62,0,-1,1,'Thủy Tinh dâng nước! Bạn thỏ cần chạy lên chỗ an toàn. Vạch sóng là chỗ nước sẽ dâng tới. Bé chọn đồi cho thỏ nhé!','Đồi cao hơn nước nên thỏ an toàn!'),
 mk([78,80,50],65,0,1,0,'Nước lại dâng! Bé nhìn vạch nước và đường lên đồi. Thỏ nên chạy lên đồi nào?','Đồi cao hơn nước và có đường lên nên thỏ an toàn!'),
 mk([60,86,70,40],50,72,-1,1,'Nước dâng hai đợt, đợt hai cao hơn! Bé chọn đồi để thỏ không bị ướt nhé!','Đồi cao hơn cả hai vạch nước nên thỏ an toàn!')]}};
PZ.tam={title:'Tắm cho các bạn',make(){
 const W=(c,e,n,l,why)=>O_(`<span class="wtr ${c} clue">${e}</span><small>${n}</small>`,n,l,'🟤💦😖',why);
 const CL=O_('<span class="wtr clear clue">💧✨</span><small>nước giếng trong</small>','nước giếng trong');
 const MUD=(n)=>W('mud','🟤',n,'Ôi, nước này đục quá! Bạn thú bẩn thêm rồi!','Nước bùn làm bẩn thêm.');
 const LEAF=W('leaf','💧🍂','chum nước có lá','Nước có lá rụng, bạn thú vẫn còn lấm lem!','Nước có lá rụng chưa sạch.');
 const mk=(an,o,a)=>({cls:'tam',say:`Bạn ${an[1]} lấm lem bùn đất! Bé chọn nước để tắm cho bạn nhé!`,shown:'Chọn nước sạch để tắm',scene:`<span class="actor pzi mudy">${an[0]}</span>`,o,a,h1:'Bé nhìn xem nước nào trong nhé!',h2:'Từng nguồn nước được phóng to rồi. Bé so nhé!',yes:'Nước trong mới tắm sạch được!',we:'🫧',onwin(){const a=document.querySelector('.actor');a&&a.classList.remove('mudy')}});
 return[mk(['🐘','voi'],[CL,MUD('vũng bùn'),W('moss','🟢','ao rêu xanh','Nước rêu xanh làm bạn thú bẩn thêm!','Nước rêu xanh không sạch.')],0),mk(['🐒','khỉ'],[LEAF,CL,MUD('vũng bùn')],1),mk(['🐓','gà'],[MUD('nước bùn đỏ'),LEAF,CL,W('moss','🟢','ao rêu xanh','Nước rêu xanh làm bạn thú bẩn thêm!','Nước rêu xanh không sạch.')],2)]}};
PZ.chia={title:'Chia bánh cho các bạn',make(){
 const cut=k=>`<span class="cut c${k} clue">${'🟩'.repeat(k)}</span><small>${k} phần</small>`;
 const mk=(fr,f,ks)=>({cls:'chia',say:`Mâm bánh chưng bốc khói, các bạn nhìn thèm! Có ${f} bạn. Bé chọn cách cắt để mỗi bạn một phần bằng nhau nhé!`,shown:`Có ${f} bạn, cắt mấy phần?`,scene:`<div class="gar"><span class="pzi">${BCI}</span><span class="pzi">➡️</span>${fr.map(x=>`<span class="pzi clue">${x}</span>`).join('')}</div>`,
  o:ks.map(k=>k===f?O_(cut(k),k+' phần'):O_(cut(k),k+' phần',k<f?`Chỉ có ${k} phần mà có ${f} bạn! Một bạn đứng nhìn đĩa trống.`:`Có ${k} phần mà chỉ ${f} bạn, chia chưa đều.`,k<f?'🍽️😢':'🤔',k<f?'Cắt thế thì thiếu phần.':'Cắt thế thì chia chưa đều.')),a:ks.indexOf(f),
  h1:'Có mấy bạn nhỉ?',h2:'Các bạn giơ tay rồi. Bé đếm cùng Min nhé!',yes:`${f} bạn thì cắt ${f} phần, ai cũng có một phần bằng nhau!`,we:'😋'});
 return[mk(['🐘','🐒'],2,[1,2,3]),mk(['🐘','🐒','🐓','🐎'],4,[2,3,4]),mk(['🐘','🐒','🐓','🐱'],4,[2,3,4])]}};

PZ.duong={title:'Chọn đường lên núi',make(){
 const DM=(k,extra,n)=>`<span class="dm sbd" style="background-image:url(assets/sb-nui-${k}.webp)">${extra}</span><small>${n}</small>`;
 return[{cls:'duong',say:'Nước dâng cao rồi! Dân làng cần chạy lên núi. Đường nào lên núi mà chân vẫn khô? Bé chọn nhé!',shown:'Đường nào lên núi mà chân vẫn khô?',scene:'<div class="strm"><span class="actor pzi">🏘️</span><span class="wv">🌊🌊</span><span class="pzi">⛰️</span></div>',
 o:[O_(DM('ngap','<i class="clue dmx" style="left:46%;top:70%"></i>','đường men sông bị ngập'),'đường men sông','Đường men sông bị nước tràn lên rồi, đi vào là ướt hết chân! Mọi người quay lại.','🌊','Đường men sông đã bị ngập.'),
    O_(DM('da','<i class="clue dmx" style="left:70%;top:50%"></i>','đường có đá lở'),'đường đá lở','Đá lở chắn mất đường rồi! Mọi người quay lại.','🪨⛔','Đường này bị đá chặn.'),
    O_(DM('len','','đường lên dần'),'đường lên dần')],a:2,
 h1:'Bé nhìn xem đường nào xa sông và không có gì chắn nhé!',h2:'Chỗ nguy hiểm trên từng đường đang sáng lên rồi.',yes:'Đường này cao dần, xa sông và không bị chắn nên đi được!',we:'⛰️'}]}};
PZ.cuu={title:'Giúp từng người lên núi',make(){const H={tr:O_('<span class="pzi">🐃</span><small>cưỡi trâu</small>','trâu'),gi:O_('<span class="pzi">🧺</span><small>cái giỏ</small>','giỏ'),me:O_('<span class="pzi">🤱</span><small>mẹ bế</small>','mẹ bế')};
 const w=(o,l,e,why)=>({...o,line:l,e,why});
 const mk=(who,say,o,a,yes)=>({cls:'cuu',say,shown:say,scene:`<span class="actor pzi">${who}</span>`,o,a,h1:'Bé nghĩ xem ai đi chậm, ai nhỏ xíu, ai cần được ôm?',h2:'Bé nhìn kỹ người cần giúp nhé!',yes,we:'🙌'});
 return[mk('👵','Bà cụ chống gậy đi chậm lắm! Ai giúp bà lên núi nhỉ?',[H.tr,w(H.gi,'Bà đâu ngồi vừa trong giỏ!','😅','Giỏ nhỏ không đựng được bà.'),w(H.me,'Mẹ bế em bé rồi, không bế được bà.','🤔','Mẹ đang bế em bé.')],0,'Bà cụ đi chậm nên cưỡi trâu lên núi!'),
 mk('🐓','Đàn gà nhỏ xíu, chạy lung tung! Cách nào đưa gà lên núi nhỉ?',[w(H.tr,'Gà đậu trên lưng trâu thì bay tán loạn, cánh vỗ phành phạch!','🐓💨','Gà nhảy xuống khỏi lưng trâu.'),H.gi,w(H.me,'Mẹ không bế nổi cả đàn gà.','🤔','Mẹ bế sao hết đàn gà.')],1,'Cho gà vào giỏ là gà lên núi an toàn!'),
 mk('👶','Em bé nhỏ xíu, chưa biết đi! Ai đưa em lên núi nhỉ?',[w(H.tr,'Em bé ngồi trên lưng trâu một mình thì nguy hiểm lắm.','😟','Em bé chưa tự ngồi vững.'),w(H.gi,'Giỏ nhỏ xíu, em bé ngồi không vừa.','😅','Giỏ không dành cho em bé.'),H.me],2,'Mẹ bế em bé thật chắc lên núi!')]}};
A.rescue={title:'Đưa mọi người lên núi',rounds:1,own:1,
 ALL:[['👵','bà cụ chống gậy'],['👶','em bé'],['🐓','đàn gà'],['🐃','con trâu']],
 start(){const n=Math.min(4,Math.max(2,(HERO.lv||2)+1));this.n=n;this.t=0;this.w=0;this.lock=false;
  const lv=shuffle([...Array(n).keys()]);let sd=shuffle(lv.map((_,i)=>i%2));
  this.g=(n===3?this.ALL.slice(0,3):shuffle(this.ALL.slice(0,n))).map((x,i)=>({e:x[0],n:x[1],y:lv[i],sd:sd[i],done:false}));
  /* mỗi bậc chỉ một người; hai bên bờ dùng chung độ cao bậc để bé so */
  this.draw();mood('idle');talk('Nước đang dâng! Mỗi lần, bé chọn người đứng gần nước nhất để đưa lên núi trước nhé!',null,'Ai đứng gần nước nhất?')},
 draw(){const land=innerWidth>innerHeight,st=$('stage'),W=Math.min((st.clientWidth||innerWidth)*(land?.8:.99),680),Hav=land?innerHeight*.68:innerHeight*.7,N=this.n,U=Math.max(34,Math.min(Hav/(N+1.45),80));this.U=U;
  const H=U*(N+1.45),cw=W*.14,sw=(W-cw)/(2*N+1.2),c=W/2,wl=(this.t+.68)*U,Y=h=>H-h;
  const seg=[];seg.push([c-cw/2,c+cw/2,0]);for(let k=1;k<=N;k++){seg.push([c-cw/2-k*sw,c-cw/2-(k-1)*sw,k*U]);seg.push([c+cw/2+(k-1)*sw,c+cw/2+k*sw,k*U])}
  seg.push([0,c-cw/2-N*sw,N*U+U*.3]);seg.push([c+cw/2+N*sw,W,N*U+U*.3]);
  const ground=seg.map(([x0,x1,h])=>`<rect x="${x0-.5}" y="${Y(h)}" width="${x1-x0+1}" height="${h+2}" fill="#b07a45"/><rect x="${x0-.5}" y="${Y(h)}" width="${x1-x0+1}" height="${Math.min(U*.22,10)}" fill="#7cc35a"/>`).join('');
  const water=seg.filter(q=>q[2]<wl).map(([x0,x1,h])=>`<rect x="${x0-.5}" y="${Y(wl)}" width="${x1-x0+1}" height="${wl-h}" fill="#3d9be0" fill-opacity=".85"/>`).join('');
  const surf=seg.filter(q=>q[2]<wl).map(([x0,x1])=>[x0,x1]);const lo=Math.min(...surf.map(q=>q[0])),hi=Math.max(...surf.map(q=>q[1]));
  const cs=Math.min(U*1.25,sw*(land?1.5:1.95));const posX=g=>{const k=g.y+1;return g.sd?c+cw/2+(k-.5)*sw:c-cw/2-(k-.5)*sw};
  $('stage').innerHTML=`<div class="rs" style="--U:${U}px;width:${W}px;height:${H}px"><svg class="rsv" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${ground}<g class="rsw clue">${water}<line x1="${lo}" x2="${hi}" y1="${Y(wl)}" y2="${Y(wl)}" stroke="#fff" stroke-width="3" stroke-dasharray="7 5"/></g></svg>
   <span class="rsm" style="left:${W-U*1.3}px;top:2px">⛰️</span><span class="rsm" style="left:${U*.1}px;top:2px">⛰️</span>
   <div class="rsd">${this.g.filter(g=>g.done).map(g=>`<b>${g.e}</b>`).join('')}</div>
   ${this.g.map((g,i)=>g.done?'':`<button class="rsg" data-g="${i}" aria-label="${g.n}" style="left:${posX(g)-cs/2}px;bottom:${(g.y+1)*U-2}px;width:${cs}px;height:${cs*1.05}px;font-size:${cs*.75}px">${g.e}</button>`).join('')}</div>`},
 low(){return this.g.map((x,i)=>[x,i]).filter(a=>!a[0].done).sort((a,b)=>a[0].y-b[0].y)[0]},
 tap(b){if(this.lock)return;const i=+b.dataset.g,[lg,li]=this.low(),s=document.querySelector('.rs');
  if(i===li){lg.done=true;this.t++;this.w=0;note(520+this.t*80,.15);sparkle(b);
   const left=this.g.filter(x=>!x.done).length;this.draw();
   if(!left){this.lock=true;mood('happy','hop');jingle('ok');burst(30);talk('Mọi người lên núi an toàn rồi! Ai gần nước nhất thì đi trước!',win)}
   else{mood('happy','hop');SOFT=0;speak(`${cap(lg.n)} đứng gần nước nhất nên đi trước. Nước lại dâng thêm một chút!`)}}
  else{const w=++this.w;jingle('no');mood('sad','no-no');b.classList.remove('no');void b.offsetWidth;b.classList.add('no');const lb=document.querySelector(`.rsg[data-g="${li}"]`);if(lb){fxo(lb,'💦',1500);lb.classList.add('splash');setTimeout(()=>lb.classList.remove('splash'),1500)}
   let h='';if(w===1)h='Bé nhìn xem ai đứng gần nước nhất nhé!';else if(w===2){s.classList.add('lit');h='Nước và người đứng thấp nhất đang sáng lên rồi!'}else{const o=[...document.querySelectorAll('.rsg:not(.fade)')].filter(x=>+x.dataset.g!==li&&x!==b)[0];if(o&&document.querySelectorAll('.rsg:not(.fade)').length>2){o.classList.add('fade');h='Bạn này đứng cao rồi, chưa cần đi trước.'}}
   $('say').textContent=`Nước đang tới gần ${lg.n} đó!`;speak(`Nước đang liếm gần chân ${lg.n} đó, nhưng chưa ướt đâu. ${h}`)}}};

