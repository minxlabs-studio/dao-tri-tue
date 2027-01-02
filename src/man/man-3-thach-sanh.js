/* ===== Màn 3: Thạch Sanh (tranh 2D, 8 chặng; kịch bản ở tab "Kịch bản Màn 3" của tài liệu mô tả game) ===== */
Object.assign(MISSIONS[2],{img:'assets/c3-16.webp',winBg:'assets/c3-19.webp',map:'assets/map-l3.jpg',mapL:'assets/map-l3-ngang.jpg',
 stg:[['k-cui','Nhặt củi'],['k-me-lt','Chào bà'],['k-den-sang','Canh miếu'],['k-cung','Ai nói thật'],['k-long','Tìm Đại Bàng'],['k-day-dai','Xuống hang'],['k-dan','Gảy đàn thần'],['k-nieu','Niêu cơm thần']],
 win:['Tiếng đàn thần vang lên, cả nước vui như hội!','Min học được điều hay! Dũng cảm, thật thà thì ai cũng quý!','Bé được tặng một cây đàn nhỏ!'],
 steps:(()=>{const S_=(bg,...lines)=>({s:{bg:`assets/c3-${bg}.webp`,lines}}),G_=(g,t)=>({g,l:1,o:null,t}),B_=(bg,...lines)=>({brk:{bg:`assets/c3-${bg}.webp`,lines}}),UX=f=>`<img class="uxp" src="assets/ux-t-${f}.webp" alt="" draggable="false">`;return[
S_('01','Ngày xưa, có chàng Thạch Sanh sống một mình dưới gốc đa.','Min|Cái cây, tiếng Anh là','EN|tree'),
S_('02','Ngày nào chàng cũng vào rừng đốn củi.','Min|Củi, tiếng Anh là','EN|wood','Min|Muốn nấu cơm thì mình nhặt củi nhé!'),
G_('nhat','cui'),
B_('02','Min|Đủ củi nấu cơm rồi! Bé nhặt giỏi quá!'),
S_('03','Lý Thông đi qua, thấy Thạch Sanh khỏe quá.','Lý Thông|Em về làm em trai của anh nhé!'),
S_('04','Thạch Sanh theo về nhà, gặp mẹ của Lý Thông.'),
{q:{man:1,bg:'assets/c3-04.webp',say:'Gặp người lớn, Thạch Sanh nên làm gì nhỉ?',opts:[[UX('chao'),'Thạch Sanh khoanh tay chào bà',1],[UX('chay'),'Thạch Sanh chạy ào vào nhà'],[UX('quay'),'Thạch Sanh quay mặt đi']],hint:'Gặp người lớn thì mình khoanh tay chào nhé! Bé chọn lại nào!',yes:'Thạch Sanh nói: Con chào bà ạ! Bà vui lắm!'}},
B_('04','Min|Xin chào, tiếng Anh là','EN|hello','Min|Bé chào hỏi lễ phép quá!'),
S_('05','Buổi tối, Lý Thông nhờ Thạch Sanh đi canh miếu trong rừng.','Min|Ban đêm, tiếng Anh là','EN|night','Min|Trời tối quá! Mình tìm cái gì để soi đường nhé!'),
G_('pz','c3den'),
S_('06','Bỗng nhiên, có một cái bóng thật dài bò tới!','Min|Muốn biết là ai thì mình nhìn cái bóng nhé!'),
G_('pz','c3bong'),
S_('07','Thạch Sanh dũng cảm đuổi Chằn Tinh chạy mất!','Min|Con rắn, tiếng Anh là','EN|snake'),
B_('07','Chàng nhặt được một cây cung vàng.','Min|Bé dũng cảm giống Thạch Sanh rồi!'),
S_('08','Hôm sau, Lý Thông chạy đi khoe với vua.','Lý Thông|Chính ta đuổi Chằn Tinh đó!'),
S_('09','Thạch Sanh lại về gốc đa.','Min|Bé nhớ xem ai đuổi Chằn Tinh nhé!'),
G_('pz','c3ai'),
B_('09','Min|Dũng cảm, tiếng Anh là','EN|brave','Min|Mình luôn nói thật nhé!'),
S_('10','Bỗng nhiên, Đại Bàng cắp công chúa bay đi!','Min|Công chúa, tiếng Anh là','EN|princess'),
S_('11','Thạch Sanh giương cung, bắn trúng cánh Đại Bàng.','Lông chim rơi dọc theo đường đi.','Min|Muốn tìm công chúa thì mình đi theo lông chim nhé!'),
G_('mecung','long'),
B_('12','Min|Tìm được hang của Đại Bàng rồi! Bé giỏi quá!'),
S_('12','Hang sâu quá!','Min|Sợi dây, tiếng Anh là','EN|rope','Min|Muốn xuống hang thì mình tìm sợi dây nhé!'),
G_('pz','c3day'),
S_('13','Thạch Sanh đuổi Đại Bàng, cứu được công chúa!'),
S_('14','Trong hang còn có một hoàng tử nhỏ bị nhốt trong cũi.','Min|Muốn mở cũi thì mình cần cái gì nhỉ?'),
G_('pz','c3khoa'),
B_('14','Min|Chìa khóa, tiếng Anh là','EN|key','Hoàng tử nhỏ tặng Thạch Sanh một cây đàn thần.'),
S_('15','Lý Thông lại nhận công là của mình.','Công chúa buồn lắm, không nói gì cả.','Min|Muốn công chúa vui thì mình gảy đàn nhé!'),
G_('danthan'),
B_('16','Công chúa cười rồi, kể hết sự thật cho vua nghe!','Min|Âm nhạc, tiếng Anh là','EN|music'),
S_('17','Quân lính nước khác kéo tới, bụng đói meo.','Thạch Sanh mời mọi người ăn cơm.'),
S_('18','Niêu cơm nhỏ xíu mà ăn mãi không hết!','Min|Cơm, tiếng Anh là','EN|rice','Min|Mình chia cho mỗi chú lính một bát nhé!'),
G_('chiacom'),
{q:{man:1,bg:'assets/c3-19.webp',say:'Lý Thông biết mình nói dối là sai rồi. Lý Thông nên làm gì nhỉ?',opts:[[UX('loi'),'Lý Thông xin lỗi Thạch Sanh',1],[UX('choi'),'Lý Thông lắc đầu, chối'],[UX('chuon'),'Lý Thông bỏ chạy']],hint:'Làm sai thì mình nói lời xin lỗi nhé! Bé chọn lại nào!',yes:'Lý Thông nói: Anh xin lỗi em! Thạch Sanh nói: Em tha lỗi cho anh!'}},
S_('19','Min|Xin lỗi, tiếng Anh là','EN|sorry','Từ đó ai cũng quý chàng Thạch Sanh thật thà.','Min|Mình kể lại chuyện Thạch Sanh nhé!'),
G_('seq')]})()});
['intro','g','mid','dan'].forEach(k=>delete MISSIONS[2][k]);
for(let i=1;i<20;i++)VERT.add('c3-'+String(i).padStart(2,'0'));
/* một câu hỏi hai lựa chọn: [tên ảnh, nhãn], lý do sai, gợi ý */
const PZ2=(title,o)=>({title,make(){return[{cls:'m2',say:o.say,shown:o.shown,scene:`<span class="actor">${KI(o.sc,o.scc)}</span>`,o:[O_(KI(o.a[0],o.a[2])+`<small>${o.a[1]}</small>`,o.a[1]),O_(KI(o.b[0],o.b[2])+`<small>${o.b[1]}</small>`,o.b[1],o.no,KI(o.b[0],'fx'),o.why)],a:0,h1:o.h1,h2:o.h2,yes:o.yes,we:'✨',onwin(){o.sw&&setTimeout(()=>{const a=document.querySelector('.m2 .actor .k2');if(a){a.src=`assets/k-${o.sw}.webp`;a.className='k2';sparkle(a)}},600)}}]}});
PZ.c3den=PZ2('Soi đường ban đêm',{sc:'mieu-toi',sw:'mieu-sang',a:['den-sang','đèn sáng'],b:['chuoi','quả chuối'],say:'Trời tối quá! Cái nào soi sáng được đường đi nhỉ?',shown:'Cái nào soi sáng?',no:'Quả chuối để ăn mà, không sáng đâu!',why:'Quả chuối không phát sáng.',h1:'Ở nhà trời tối, mẹ bật cái gì nhỉ?',h2:'Bé tìm món có lửa sáng nhé!',yes:'Đúng rồi! Đèn sáng lên, nhìn thấy đường rồi!'});
PZ.c3bong=PZ2('Bóng của ai?',{sc:'tran',scc:'bongden',sw:'tran',a:['tran','con trăn'],b:['meo','con mèo'],say:'Cái bóng dài ngoằng này là của ai nhỉ?',shown:'Bóng của ai?',no:'Con mèo có bốn chân, không dài như vậy đâu!',why:'Mèo có bốn chân và hai cái tai.',h1:'Cái bóng này dài thật dài đó!',h2:'Bạn này không có chân, bò trên mặt đất!',yes:'Đúng rồi! Đó là con trăn to Chằn Tinh!'});
PZ.c3ai=PZ2('Ai nói thật?',{sc:'tran',a:['ts','Thạch Sanh'],b:['lt','Lý Thông'],say:'Ai đã đuổi Chằn Tinh chạy mất nhỉ?',shown:'Ai đuổi Chằn Tinh?',no:'Lý Thông ở nhà ngủ khò mà!',why:'Lý Thông không đi canh miếu.',h1:'Bé nhớ lại xem, ai đi canh miếu nhỉ?',h2:'Người đó có cây cung vàng!',yes:'Đúng rồi! Chính Thạch Sanh đuổi Chằn Tinh!'});
/* dây thả thật vào hang: dây ngắn lơ lửng, dây dài chạm đáy */
const DAY=(h,c)=>`<svg class="${c}" viewBox="0 0 60 200" preserveAspectRatio="xMidYMin meet" aria-hidden="true"><path d="M4 10H56" stroke="#3b2417" stroke-width="16" stroke-linecap="round"/><path d="M6 10H54" stroke="#b9793b" stroke-width="8" stroke-linecap="round"/><path d="M30 12V${h}" stroke="#3b2417" stroke-width="18" stroke-linecap="round"/><path d="M30 12V${h}" stroke="#e8b45c" stroke-width="10" stroke-linecap="round"/><path d="M30 24V${h}" stroke="#a9702c" stroke-width="10" stroke-dasharray="3 9"/></svg>`;
const THA=h=>{const s=document.querySelector('.hgd');if(!s)return;s.querySelector('.dayt')?.remove();s.insertAdjacentHTML('beforeend',`<i class="dayt" style="--h:${h}%"></i>`)};
PZ.c3day={title:'Dây nào xuống tới đáy hang?',make(){return[{cls:'m2',say:'Hang sâu lắm! Bé chọn sợi dây dài nhé!',shown:'Chọn sợi dây dài',scene:`<span class="actor hgd">${KI('hang-sau')}</span>`,
  o:[O_(DAY(190,'k2 dayk')+'<small>dây dài</small>','dây dài'),O_(DAY(62,'k2 dayk')+'<small>dây ngắn</small>','dây ngắn','Dây ngắn quá, chưa tới đáy hang!','','Dây ngắn không xuống tới nơi.')],a:0,
  h1:'Hang sâu thì cần dây dài đó!',h2:'Bé tìm sợi dây dài hơn nhé!',yes:'Dây dài xuống tới đáy hang rồi!',we:'',onno(){THA(28)},onwin(){THA(88)}}]}};
PZ.c3khoa=PZ2('Mở cũi cho hoàng tử',{sc:'cui-khoa',sw:'cui-mo',a:['chia','chìa khóa'],b:['la','cái lá'],say:'Cũi bị khóa rồi! Cái nào mở được khóa nhỉ?',shown:'Cái nào mở được khóa?',no:'Cái lá mềm lắm, không mở được khóa đâu!',why:'Cái lá mềm, không mở được khóa.',h1:'Bé thấy bố mẹ mở cửa bằng cái gì nhỉ?',h2:'Món đó cứng và có răng cưa!',yes:'Cạch! Cũi mở ra rồi, hoàng tử nhỏ vui quá!'});
A.nhat.K.cui={t:'Nhặt củi trong rừng',ok:'cui',no:'da',gio:'<img class="nhg" src="assets/e3-gio.webp" alt="">',n:[2],say:['Bé nhặt ba khúc củi bỏ vào giỏ nhé!'],show:'Nhặt 3 khúc củi!',sai:'Hòn đá không đốt lửa được đâu!',xong:['Đủ ba khúc củi rồi! Mình nấu cơm thôi!'],tok:'khúc củi',tno:'hòn đá'};
/* Gảy đàn thần: nghe rồi chạm lại dây đàn, dài dần 1, 2, 3 nốt */
A.danthan={title:'Gảy đàn thần',rounds:3,own:1,
 D:[['đỏ','#e23b3b',392],['vàng','#f5b50a',494],['xanh','#2f8fe0',587]],
 start(){this.r=0;this.round()},
 round(){this.w=0;this.i=0;this.lock=true;let q;do q=Array.from({length:this.r+1},()=>rnd(0,2));while(q.length>1&&new Set(q).size<2);this.q=q;
  $('stage').innerHTML=`<div class="dan"><img class="dang" src="assets/k-dan-to.webp" alt=""><div class="dand">${this.D.map((d,i)=>`<button class="danb" data-g="${i}" style="--c:${d[1]}" aria-label="dây ${d[0]}"><i></i></button>`).join('')}</div></div>`;
  mood('idle');talk(this.r?`Bé nghe ${NUMS[this.r+1]} tiếng đàn rồi gảy lại theo thứ tự nhé!`:'Bé nghe Min gảy rồi gảy lại nhé!',()=>this.play(),'Nghe rồi gảy lại nhé!')},
 pl(i){const b=document.querySelector(`.danb[data-g="${i}"]`);if(!b)return;b.classList.remove('rung');void b.offsetWidth;b.classList.add('rung');note(this.D[i][2],.7,'triangle',.3);note(this.D[i][2]*2,.4,'sine',.08)},
 play(){if(cur!=='danthan')return;this.lock=true;const k=this.tk=(this.tk||0)+1;this.q.forEach((s,j)=>setTimeout(()=>cur==='danthan'&&k===this.tk&&this.pl(s),300+j*850));setTimeout(()=>{if(cur!=='danthan'||k!==this.tk)return;this.lock=false;this.i=0;$('say').textContent='Đến lượt bé!'},300+this.q.length*850)},
 tap(b){if(this.lock)return;const g=+b.dataset.g;this.pl(g);
  if(g!==this.q[this.i]){this.w++;this.lock=true;mood('sad','no-no');talk(this.w>1?`Dây màu ${this.D[this.q[0]][0]} trước nhé! Mình nghe lại nào!`:'Gần đúng rồi! Mình nghe lại nhé!',()=>this.play());return}
  mood('happy','hop');if(++this.i<this.q.length)return;this.lock=true;setTimeout(()=>{if(cur!=='danthan')return;jingle('ok');burst(20);talk(['Đúng rồi! Tiếng đàn hay quá!','Bé nhớ giỏi quá! Công chúa ngẩng lên nghe kìa!','Tiếng đàn thần vang lên! Công chúa cười rồi!'][this.r],()=>{if(cur!=='danthan')return;if(++this.r>=this.rounds)win();else this.round()})},600)},
 help(){if(!this.lock)this.play()},target(){return this.lock?null:document.querySelector(`.danb[data-g="${this.q[this.i]}"]`)}};
/* Chia cơm: mỗi chú lính một bát; chạm chú lính hoặc kéo bát cơm từ niêu tới chú lính */
A.chiacom={title:'Chia cơm cho các chú lính',rounds:1,own:1,
 start(){this.r=0;this.c=0;this.lock=false;$('stage').innerHTML=`<div class="cc" id="cc"><div class="ccl">${[1,2,3].map((k,i)=>`<button class="ccb" data-g="${i}" aria-label="chú lính">${KI('linh-'+k)}<i></i></button>`).join('')}</div><div class="ccn">${KI('nieu')}<span class="ccm">${KI('bat')}</span></div></div>`;
  const box=$('cc'),m=box.querySelector('.ccm');let d=null;m.onpointerdown=e=>{if(this.lock||GATE)return;d=[e.clientX,e.clientY];m.setPointerCapture(e.pointerId);m.classList.add('keo')};
  m.onpointermove=e=>{if(d)m.style.translate=`${e.clientX-d[0]}px ${e.clientY-d[1]}px`};
  m.onpointerup=m.onpointercancel=e=>{if(!d)return;d=null;m.classList.remove('keo');m.style.translate='';const b=[...box.querySelectorAll('.ccb')].find(x=>{const q=x.getBoundingClientRect();return e.clientX>q.left-20&&e.clientX<q.right+20&&e.clientY>q.top-20&&e.clientY<q.bottom+20});b&&this.give(b)};
  mood('idle');talk('Bé đưa cho mỗi chú lính một bát cơm nhé!',null,'Mỗi chú một bát cơm!')},
 tap(b){this.give(b)},
 give(b){if(this.lock||GATE)return;if(b.classList.contains('got')){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');mood('sad','no-no');$('say').textContent='Chú này có cơm rồi!';speak('Chú này có cơm rồi! Mình đưa cho chú chưa có nhé!');return}
  b.classList.add('got');b.querySelector('i').innerHTML=KI('bat');this.c++;note(520+this.c*110,.15);sparkle(b);mood('happy','hop');if(this.c<3){speak(cap(NUMS[this.c])+'!');return}
  this.lock=true;speak('Ba!',()=>{if(cur!=='chiacom')return;jingle('ok');burst(24);talk('Ba chú lính, ba bát cơm! Niêu cơm vẫn còn đầy kìa!',()=>cur==='chiacom'&&win())})},
 help(){const t=this.target();if(t){t.classList.remove('hintp');void t.offsetWidth;t.classList.add('hintp')}},
 target(){return this.lock?null:document.querySelector('.ccb:not(.got)')}};
STOPS.push({id:'danthan',n:'Gảy đàn thần',ic:'🎵',c:'#b45309'},{id:'chiacom',n:'Chia cơm',ic:'🍚',c:'#0e7490'});
A.seq.EVM[2]={tran:[SQI('c3-07'),'Đuổi Chằn Tinh','đuổi Chằn Tinh'],cuu:[SQI('c3-13'),'Cứu công chúa','cứu công chúa'],com:[SQI('c3-18'),'Chia cơm','chia cơm']};
A.seq.RDM[2]=[{o:['tran','cuu','com'],pre:1},{o:['tran','cuu','com'],pre:0}];

