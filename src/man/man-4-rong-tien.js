/* ===== Màn 4: Con Rồng cháu Tiên (tranh 2D, 8 chặng; kịch bản ở tab "Kịch bản Màn 4" của tài liệu mô tả game) ===== */
Object.assign(MISSIONS[3],{img:'assets/c4-18.webp',winBg:'assets/c4-18.webp',map:'assets/map-l4.jpg',mapL:'assets/map-l4-ngang.jpg',
 stg:[['k-ngu-tinh','Rồng dưới biển'],['k-hoa','Tiên trên núi'],['k-ngoc','Rồng gặp Tiên'],['k-trung-am','Giữ ấm trứng'],['k-no-1','Trứng nở'],['k-luoi-ca','Bắt cá, trồng lúa'],['k-thuyen','Lên núi, xuống biển'],['k-trong','Trống đồng']],
 win:['Trống đồng vang lên, cả nhà Rồng Tiên cùng vui!','Min học được điều hay! Người Việt mình là anh em một nhà!','Bé được tặng một chiếc đèn lồng thật xinh!'],
 steps:(()=>{const S_=(bg,...lines)=>({s:{bg:`assets/c4-${bg}.webp`,lines}}),G_=(g,t)=>({g,l:1,o:null,t}),B_=(bg,...lines)=>({brk:{bg:`assets/c4-${bg}.webp`,lines}}),UX=f=>`<img class="uxp" src="assets/ux-t-${f}.webp" alt="" draggable="false">`;return[
S_('01','Ngày xưa, dưới biển có chàng Lạc Long Quân, giống Rồng.','Min|Biển, tiếng Anh là','EN|sea'),
S_('02','Con cá to Ngư Tinh hay làm lật thuyền của dân làng.','Min|Mình tìm Ngư Tinh giúp Long Quân nhé!'),
G_('pz','c4ca'),
B_('02','Long Quân đuổi Ngư Tinh đi thật xa. Biển lại êm rồi!','Min|Con cá, tiếng Anh là','EN|fish'),
S_('03','Trên núi cao có nàng Âu Cơ, giống Tiên.','Min|Núi, tiếng Anh là','EN|mountain'),
S_('04','Nàng hái hoa lá, chữa bệnh cho mọi người.','Min|Mình hái hoa giúp nàng Âu Cơ nhé!'),
G_('nhat','hoa'),
B_('04','Min|Bông hoa, tiếng Anh là','EN|flower','Min|Ông cụ hết ốm rồi! Bé giỏi quá!'),
S_('05','Một hôm, Rồng gặp Tiên.','Long Quân|Chào nàng Âu Cơ!'),
S_('06','Long Quân tặng Âu Cơ một viên ngọc trai.'),
{q:{man:1,bg:'assets/c4-06.webp',say:'Được tặng quà, Âu Cơ nên làm gì nhỉ?',opts:[[UX('rhai'),'Âu Cơ nhận bằng hai tay và nói cảm ơn',1],[UX('rgiat'),'Âu Cơ giật lấy viên ngọc'],[UX('rquay'),'Âu Cơ quay mặt đi']],hint:'Được tặng quà thì mình nhận bằng hai tay nhé! Bé chọn lại nào!',yes:'Âu Cơ nói: Cảm ơn chàng! Long Quân vui lắm!'}},
B_('06','Min|Cảm ơn, tiếng Anh là','EN|thank you','Rồng và Tiên thương nhau, nên vợ nên chồng.'),
S_('07','Bỗng nhiên, Âu Cơ sinh ra một bọc trứng thật to!','Min|Quả trứng, tiếng Anh là','EN|egg'),
S_('08','Gió thổi lạnh quá! Trứng cần được giữ ấm.'),
G_('pz','c4chan'),
S_('19','Min|Trứng ấm rồi! Mình đi một vòng canh trứng nhé!'),
G_('mecung','tron'),
B_('19','Min|Bé canh trứng giỏi quá! Trứng ngủ ngon rồi!'),
S_('19','Tách! Tách! Trứng sắp nở rồi!','Min|Mình gõ nhẹ giúp các em bé chui ra nhé!'),
G_('gotrung'),
S_('09','Các em bé chui ra, cười khanh khách!','Min|Em bé, tiếng Anh là','EN|baby'),
B_('10','Một trăm người con lớn nhanh, khỏe mạnh.'),
S_('11','Cha dạy các con đánh cá.','Min|Muốn bắt cá thì mình cần cái gì nhỉ?'),
G_('pz','c4luoi'),
S_('12','Mẹ dạy các con trồng lúa.','Min|Muốn có cơm ăn thì mình trồng cái gì nhỉ?'),
G_('pz','c4lua'),
B_('12','Min|Lúa gạo, tiếng Anh là','EN|rice','Min|Cả nhà có cá, có cơm rồi!'),
S_('13','Cha nhớ biển, mẹ nhớ núi.'),
S_('14','Năm mươi con theo cha xuống biển, năm mươi con theo mẹ lên núi.','Min|Mình đưa các bạn về đúng bên nhé!'),
G_('vebe'),
B_('15','Cả nhà hẹn nhau: có việc gì thì giúp nhau!','Min|Gia đình, tiếng Anh là','EN|family'),
S_('16','Người con cả lên làm vua, gọi là Hùng Vương.'),
S_('17','Dân làng đánh trống đồng mừng nước Văn Lang!','Min|Cái trống, tiếng Anh là','EN|drum','Min|Bé gõ trống cùng Min nhé!'),
G_('gotrong'),
{q:{man:1,bg:'assets/c4-17.webp',say:'Em gái mải múa nên bị ngã. Anh nên làm gì nhỉ?',opts:[[UX('rdo'),'Anh đỡ em dậy',1],[UX('rcuoi'),'Anh cười em'],[UX('rchay'),'Anh chạy đi chơi']],hint:'Em ngã đau lắm, mình đỡ em dậy nhé! Bé chọn lại nào!',yes:'Em nói: Em cảm ơn anh! Anh em mình thương nhau nhé!'}},
S_('18','Người Việt mình là con Rồng cháu Tiên, anh em một nhà.','Min|Mình kể lại chuyện Rồng Tiên nhé!'),
G_('seq')]})()});
['intro','g','mid','dan'].forEach(k=>delete MISSIONS[3][k]);
for(let i=1;i<20;i++)VERT.add('c4-'+String(i).padStart(2,'0'));
PZ.c4ca=PZ2('Tìm Ngư Tinh',{sc:'thuyen',a:['ngu-tinh','cá thật to'],b:['ca-nho','cá nhỏ','nho'],say:'Con cá nào thật to, làm lật được thuyền nhỉ?',shown:'Tìm con cá thật to',no:'Con cá này nhỏ xíu, không lật được thuyền đâu!',why:'Cá nhỏ thì không lật được thuyền.',h1:'Bé tìm con cá to hơn nhé!',h2:'Ngư Tinh to thật to, màu xám đó!',yes:'Đúng rồi! Đây là Ngư Tinh, con cá thật to!'});
PZ.c4chan=PZ2('Giữ ấm cho trứng',{sc:'trung-lanh',sw:'trung-am',a:['chan-am','chăn ấm'],b:['may-mua','mưa lạnh'],say:'Trứng lạnh rồi! Cái nào làm trứng ấm lên nhỉ?',shown:'Cái nào làm trứng ấm?',no:'Mưa làm trứng ướt và lạnh thêm đó!',why:'Mưa lạnh lắm, không làm ấm.',h1:'Khi lạnh, bé đắp cái gì nhỉ?',h2:'Món đó dày, mềm và ấm lắm!',yes:'Chăn ấm quá! Trứng hết lạnh rồi!'});
PZ.c4luoi=PZ2('Bắt cá cùng cha',{sc:'ca-nho',a:['luoi-ca','cái lưới'],b:['hoa','bông hoa'],say:'Muốn bắt cá thì cần cái gì nhỉ?',shown:'Cái nào bắt được cá?',no:'Bông hoa không bắt được cá đâu!',why:'Bông hoa để ngắm cho đẹp.',h1:'Món này đan bằng dây, có nhiều lỗ nhỏ!',h2:'Cha tung nó xuống nước để bắt cá đó!',yes:'Đúng rồi! Cha tung lưới, bắt được nhiều cá quá!'});
PZ.c4lua=PZ2('Trồng lúa cùng mẹ',{sc:'bat',a:['lua-chin','cây lúa'],b:['da','hòn đá'],say:'Muốn có cơm ăn thì mình trồng cái gì nhỉ?',shown:'Trồng gì để có cơm?',no:'Hòn đá không mọc lên được đâu!',why:'Hòn đá không phải là cây.',h1:'Cái nào có lá xanh, lớn lên được nhỉ?',h2:'Hạt cơm mình ăn mọc ra từ cây này đó!',yes:'Đúng rồi! Trồng cây lúa thì có gạo nấu cơm!'});
A.nhat.K.hoa={t:'Hái hoa trên núi',ok:'hoa',no:'da',gio:'<img class="nhg" src="assets/e3-gio.webp" alt="">',n:[2],say:['Bé hái ba bông hoa bỏ vào giỏ nhé!'],show:'Hái 3 bông hoa!',sai:'Đây là hòn đá, không phải bông hoa!',xong:['Đủ ba bông hoa rồi! Mang về cho nàng Âu Cơ thôi!'],tok:'bông hoa',tno:'hòn đá'};
A.mecung.TH.tron={ck:['O'],tok:'min3',giua:'k-trung',go:'Kéo Min đi quanh trứng theo ',r1:' Quả trứng ấm áp quá!',idle:'Mình đi một vòng quanh quả trứng nhé!'};
/* Gõ trứng: mỗi quả chạm hai lần, vỏ nứt rồi em bé chui ra; đếm tới ba */
A.gotrung={title:'Gõ trứng',rounds:1,own:1,
 start(){this.r=0;this.c=0;this.lock=false;this.h=[0,0,0];$('stage').innerHTML=`<div class="gt">${[0,1,2].map(i=>`<button class="gtb" data-g="${i}" aria-label="quả trứng">${KI('trung')}</button>`).join('')}</div>`;
  mood('idle');talk('Bé gõ nhẹ vào quả trứng nhé! Mỗi quả gõ hai lần!',null,'Gõ mỗi quả trứng 2 lần!')},
 tap(b){if(this.lock||GATE)return;const i=+b.dataset.g;if(this.h[i]>1)return;this.h[i]++;noise(.09,.35,0,2600);tone(900,.07,'square',.06);b.classList.remove('rung');void b.offsetWidth;b.classList.add('rung');
  if(this.h[i]===1){b.innerHTML=KI('trung-nut');b.setAttribute('aria-label','quả trứng nứt');$('say').textContent='Nứt rồi! Gõ thêm một lần nữa!';return}
  b.innerHTML=KI('no-'+(i+1));b.classList.add('got');b.setAttribute('aria-label','em bé');this.c++;note(520+this.c*110,.15);sparkle(b);mood('happy','hop');if(this.c<3){speak(cap(NUMS[this.c])+'!');return}
  this.lock=true;speak('Ba!',()=>{if(cur!=='gotrung')return;jingle('ok');burst(24);talk('Ba em bé chui ra rồi! Các em cười vui quá!',()=>cur==='gotrung'&&win())})},
 help(){const t=this.target();if(t){t.classList.remove('hintp');void t.offsetWidth;t.classList.add('hintp')}},
 target(){return this.lock?null:document.querySelector('.gtb:not(.got)')}};
/* Đưa bé về đúng bên: áo xanh theo cha xuống biển, áo vàng theo mẹ lên núi; kéo em bé hoặc chạm vào cha, mẹ */
A.vebe={title:'Về với cha, về với mẹ',rounds:1,own:1,
 start(){this.r=0;this.k=0;this.w=0;this.lock=false;const x=shuffle([1,2]),v=shuffle([3,4]);this.o=Math.random()<.5?[x[0],v[0],x[1],v[1]]:[v[0],x[0],v[1],x[1]];
  $('stage').innerHTML=`<div class="vb" id="vb"><button class="vbs cha" data-g="0" aria-label="theo cha xuống biển">${KI('lquan','ng')}${KI('thuyen','vt')}<span></span></button><button class="vbs me" data-g="1" aria-label="theo mẹ lên núi">${KI('nui','vt')}${KI('auco','ng')}<span></span></button><div class="vbe"></div></div>`;
  const box=$('vb'),m=box.querySelector('.vbe');let d=null;m.onpointerdown=e=>{if(this.lock||GATE)return;d=[e.clientX,e.clientY];m.setPointerCapture(e.pointerId);m.classList.add('keo')};
  m.onpointermove=e=>{if(d)m.style.translate=`${e.clientX-d[0]}px ${e.clientY-d[1]}px`};
  m.onpointerup=m.onpointercancel=e=>{if(!d)return;const mv=Math.abs(e.clientX-d[0]);d=null;m.classList.remove('keo');m.style.translate='';if(mv<30)return;const b=[...box.querySelectorAll('.vbs')].find(x=>{const q=x.getBoundingClientRect();return e.clientX>q.left&&e.clientX<q.right&&e.clientY>q.top-30&&e.clientY<q.bottom+10});b&&this.give(b)};
  this.be();mood('idle');talk('Bạn áo xanh theo cha xuống biển. Bạn áo vàng theo mẹ lên núi! Bé đưa các bạn về nhé!',null,'Áo xanh theo cha, áo vàng theo mẹ!')},
 be(){const m=document.querySelector('.vbe');if(m){m.innerHTML=KI('be-'+this.o[this.k]);m.classList.remove('toi');void m.offsetWidth;m.classList.add('toi')}},
 tap(b){if(b.classList.contains('vbs'))this.give(b)},
 give(b){if(this.lock||GATE)return;const id=this.o[this.k],s=id<3?0:1,m=document.querySelector('.vbe');
  if(+b.dataset.g!==s){this.w++;m.classList.remove('no','toi');void m.offsetWidth;m.classList.add('no');jingle('no');mood('sad','no-no');const t=s?'Bạn này áo vàng, về với mẹ áo vàng nhé!':'Bạn này áo xanh, về với cha áo xanh nhé!';$('say').textContent=t;speak(t);if(this.w>1)this.help();return}
  b.querySelector('span').insertAdjacentHTML('beforeend',KI('be-'+id));sparkle(b);note(520+this.k*90,.15);mood('happy','hop');this.k++;this.w=0;
  if(this.k<4){const t=s?'Về với mẹ rồi!':'Về với cha rồi!';$('say').textContent=t;this.be();speak(t);return}
  this.lock=true;m.innerHTML='';jingle('ok');burst(24);talk('Các bạn về đúng bên hết rồi! Cha mẹ vẫy tay chào nhau kìa!',()=>cur==='vebe'&&win())},
 help(){const t=this.target();if(t){t.classList.remove('hintp');void t.offsetWidth;t.classList.add('hintp')}},
 target(){return this.lock?null:document.querySelector(`.vbs[data-g="${this.o[this.k]<3?0:1}"]`)}};
/* Gõ trống: nghe Min gõ rồi gõ lại đủ một, hai, ba tiếng */
A.gotrong={title:'Gõ trống đồng',rounds:3,own:1,
 start(){this.r=0;this.round()},
 round(){this.c=0;this.lock=true;const n=this.r+1;$('stage').innerHTML=`<div class="gg"><button class="ggt" data-g="0" aria-label="trống đồng">${KI('trong')}${KI('dui','dui')}</button><div class="ggd">${'<i></i>'.repeat(n)}</div></div>`;
  mood('idle');talk(this.r?`Nghe Min gõ ${NUMS[n]} tiếng, rồi bé gõ lại nhé!`:'Bé nghe Min gõ trống, rồi gõ lại nhé!',()=>this.play(),'Nghe rồi gõ lại nhé!')},
 bum(){tone(150,.5,'sine',.5,0,62);tone(300,.22,'triangle',.14,0,150);noise(.07,.22,0,500);const b=document.querySelector('.ggt');if(b){b.classList.remove('go');void b.offsetWidth;b.classList.add('go')}},
 play(){if(cur!=='gotrong')return;this.lock=true;const n=this.r+1,k=this.tk=(this.tk||0)+1,on=()=>cur==='gotrong'&&k===this.tk,d=()=>document.querySelectorAll('.ggd i');for(let j=0;j<n;j++)setTimeout(()=>{if(!on())return;this.bum();d()[j]&&d()[j].classList.add('min')},300+j*850);
  setTimeout(()=>{if(!on())return;d().forEach(x=>x.classList.remove('min'));this.lock=false;this.c=0;$('say').textContent=`Đến lượt bé! Gõ ${n} tiếng!`;},500+n*850)},
 tap(){if(this.lock||GATE)return;this.bum();const x=document.querySelectorAll('.ggd i')[this.c];x&&x.classList.add('on');this.c++;mood('happy','hop');if(this.c<=this.r)return;
  this.lock=true;setTimeout(()=>{if(cur!=='gotrong')return;jingle('ok');burst(20);talk(['Một tiếng! Tùng! Trống kêu to quá!','Hai tiếng! Tùng, tùng! Bé gõ giỏi quá!',HERO.m===5?'Ba tiếng! Tùng, tùng, tùng! Cóc đánh trống vang trời!':'Ba tiếng! Tùng, tùng, tùng! Cả làng cùng múa hát!'][this.r],()=>{if(cur!=='gotrong')return;if(++this.r>=this.rounds)win();else this.round()})},600)},
 help(){if(!this.lock&&!this.c)this.play()},target(){return this.lock?null:document.querySelector('.ggt')}};
STOPS.push({id:'gotrung',n:'Gõ trứng',ic:'🥚',c:'#d97706'},{id:'vebe',n:'Về với cha mẹ',ic:'👪',c:'#0e7490'},{id:'gotrong',n:'Gõ trống đồng',ic:'🥁',c:'#b45309'});
A.seq.EVM[3]={gap:[SQI('c4-05'),'Rồng gặp Tiên','Rồng gặp Tiên'],no:[SQI('c4-09'),'Trứng nở','trứng nở'],di:[SQI('c4-14'),'Lên núi, xuống biển','lên núi và xuống biển']};
A.seq.RDM[3]=[{o:['gap','no','di'],pre:1},{o:['gap','no','di'],pre:0}];
