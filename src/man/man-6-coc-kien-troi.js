/* ===== Màn 6: Cóc kiện Trời (tranh 2D, 8 chặng, kèm tiệc kết cả game; kịch bản ở tab "Kịch bản Màn 6" của tài liệu mô tả game) ===== */
Object.assign(MISSIONS[5],{img:'assets/c6-10.webp',winBg:'assets/c6-19.webp',map:'assets/map-l6.jpg',mapL:'assets/map-l6-ngang.jpg',
 stg:[['k-mam-khat','Trời nắng hạn'],['k-coc','Cóc lên đường'],['k-cua','Thêm bạn mới'],['k-may','Đường mây'],['k-chum-day','Nấp cho kỹ'],['k-trong','Đánh trống'],['k-ongtroi','Gặp ông Trời'],['k-may-mua','Mưa rồi!']],
 win:['Ai cũng no nê và vui như hội!','Min học được điều hay! Nhỏ bé mà biết đoàn kết thì làm được việc lớn!','Bé được tặng một cái trống đồng nhỏ!'],
 fin:['Bé đã cùng Min đi hết sáu truyện cổ tích!','Bé là siêu nhân giỏi nhất!'],
 steps:(()=>{const S_=(bg,...lines)=>({s:{bg:`assets/c6-${bg}.webp`,lines}}),G_=(g,t)=>({g,l:1,o:null,t}),B_=(bg,...lines)=>({brk:{bg:`assets/c6-${bg}.webp`,lines}}),UX=f=>`<img class="uxp" src="assets/ux-c-${f}.webp" alt="" draggable="false">`;return[
S_('01','Ngày xưa, có một năm trời nắng mãi không mưa.','Min|Mặt trời, tiếng Anh là','EN|sun'),
S_('02','Ruộng nứt nẻ, cây khô, con vật khát nước.','Min|Tội nghiệp cái cây quá! Mình xem cây cần gì nhé!'),
G_('pz','c6can'),
B_('02','Min|Mưa, tiếng Anh là','EN|rain','Min|Nhưng trời mãi không mưa. Làm sao bây giờ nhỉ?'),
S_('03','Cóc nhỏ xíu nói:','Cóc|Mình phải lên hỏi ông Trời!','Min|Con cóc, tiếng Anh là','EN|toad'),
S_('04','Cóc nhảy, nhảy, nhảy.','Min|Đường có mấy tảng đá to! Mình giúp Cóc nhảy qua nhé!'),
G_('cocnhay'),
B_('04','Min|Nhảy, tiếng Anh là','EN|jump','Min|Cóc nhảy giỏi quá!'),
S_('05','Cua xin đi cùng.','Min|Con cua, tiếng Anh là','EN|crab'),
{q:{man:1,bg:'assets/c6-05.webp',say:'Cua muốn đi cùng. Cóc nên làm gì nhỉ?',opts:[[UX('moi'),'Cóc vui vẻ mời bạn đi cùng',1],[UX('duoi'),'Cóc đẩy bạn ra'],[UX('ngo'),'Cóc làm ngơ bạn']],hint:'Bạn muốn đi cùng thì mình vui vẻ mời bạn nhé! Bé chọn lại nào!',yes:'Cua nói: Cảm ơn Cóc! Đi đông thật là vui!'}},
S_('06','Gấu, Cọp, Ong, Cáo cũng xin đi.','Min|Có tiếng bạn nào kêu kìa! Mình đoán xem là ai nhé!'),
G_('pz','c6ban'),
B_('06','Min|Người bạn, tiếng Anh là','EN|friend','Min|Cóc có thật nhiều bạn rồi!'),
S_('07','Đường lên trời xa thật xa.','Min|Đám mây, tiếng Anh là','EN|cloud','Min|Mình dắt Cóc đi theo đường mây nhé!'),
G_('mecung','may'),
B_('07','Min|Tới cổng nhà Trời rồi! Các bạn nghỉ chân một chút nhé!'),
S_('08','Tới cổng nhà Trời, có cái trống thật to.','Min|Cái trống, tiếng Anh là','EN|drum'),
S_('09','Cóc bảo các bạn nấp cho kỹ.','Min|Mình tìm chỗ nấp cho từng bạn nhé!'),
G_('nap'),
B_('09','Min|Suỵt! Các bạn nấp kỹ hết rồi!'),
S_('10','Cóc cầm dùi, chuẩn bị đánh trống.','Min|Mình đánh trống cùng Cóc nhé!'),
G_('gotrong'),
S_('11','Gà Trời chạy ra, các bạn ùa ra dọa.'),
S_('12','Thần Sấm cũng chạy ra!','Min|Mình nhờ một bạn ra đuổi Thần Sấm nhé!'),
G_('pz','c6chich'),
B_('12','Thần Sấm cũng chạy mất!','Min|Con ong, tiếng Anh là','EN|bee','Min|Các bạn giúp nhau giỏi quá!'),
S_('13','Ông Trời hỏi:','Ông Trời|Cóc muốn gì?'),
{q:{man:1,bg:'assets/c6-13.webp',say:'Gặp ông Trời, Cóc nên nói thế nào nhỉ?',opts:[[UX('thua'),'Cóc khoanh tay thưa ông',1],[UX('het'),'Cóc hét vào mặt ông'],[UX('khoc'),'Cóc nằm lăn ra khóc']],hint:'Nói với người lớn thì mình khoanh tay thưa nhé! Bé chọn lại nào!',yes:'Ông Trời gật đầu: Cóc ngoan quá! Cóc nói ta nghe nào!'}},
S_('14','Cóc|Thưa ông, dưới kia lâu rồi không mưa ạ!'),
B_('14','Min|Khi xin điều gì, tiếng Anh nói là','EN|please','Min|Ông Trời thương Cóc quá!'),
S_('15','Ông Trời gọi mưa xuống.','Min|Bé chạm vào đám mây cho mưa rơi xuống ruộng nhé!'),
G_('mua'),
S_('16','Ruộng xanh trở lại, cả làng reo vui!','Min|Nước, tiếng Anh là','EN|water','Min|Màu xanh lá, tiếng Anh là','EN|green'),
S_('17','Ông Trời dặn:','Ông Trời|Muốn mưa thì Cóc nghiến răng nhé!'),
S_('18','Từ đó, Cóc nghiến răng là trời đổ mưa.','Min|Mình kể lại chuyện Cóc nhé!'),
G_('seq'),
S_('19','Cả làng mở tiệc thật to, mời các bạn trong sáu truyện cùng về!','Min|Các bạn mang quà tặng bé kìa! Mình mở quà nhé!'),
G_('moqua')]})()});
['intro','g','mid','dan'].forEach(k=>delete MISSIONS[5][k]);
for(let i=1;i<20;i++)VERT.add('c6-'+String(i).padStart(2,'0'));
PZ.c6can=PZ2('Cây đang cần gì?',{sc:'mam-khat',sw:'mam-vui',a:['may-mua','mây mưa'],b:['mat-troi','ông mặt trời'],say:'Ruộng khô quá! Cây đang cần gì nhỉ?',shown:'Cây khô cần gì?',no:'Nắng nữa thì cây càng khô đó!',why:'Nắng làm cây khô thêm.',h1:'Cây khát nước rồi đó!',h2:'Cái này cho nước rơi tí tách!',yes:'Đúng rồi! Cây cần nước mưa để xanh tươi!'});
PZ.c6ban={title:'Bạn nào đang kêu?',make(){return[...PZ2('',{sc:'ong',scc:'bongden',sw:'ong',a:['ong','con ong'],b:['cop','con cọp'],say:'Vo ve, vo ve! Bạn nào kêu vậy nhỉ?',shown:'Ai kêu vo ve?',no:'Cọp kêu gầm gừ cơ!',why:'Cọp kêu gầm gừ.',h1:'Bạn này nhỏ xíu và biết bay!',h2:'Bạn này có cánh, đi tìm hoa làm mật!',yes:'Đúng rồi! Bạn Ong kêu vo ve!'}).make(),
 ...PZ2('',{sc:'cop',scc:'bongden',sw:'cop',a:['cop','con cọp'],b:['cua','con cua'],say:'Gầm gừ, gầm gừ! Bạn nào kêu vậy nhỉ?',shown:'Ai kêu gầm gừ?',no:'Cua không kêu gầm gừ đâu!',why:'Cua không biết gầm.',h1:'Bạn này to và có cái đuôi dài!',h2:'Bạn này có lông vằn đen!',yes:'Đúng rồi! Bạn Cọp kêu gầm gừ!'}).make()]}};
PZ.c6chich=PZ2('Ai đuổi được Thần Sấm?',{sc:'tsam',a:['ong','con ong'],b:['gatroi','con gà'],say:'Bạn nào biết chích để đuổi Thần Sấm nhỉ?',shown:'Bạn nào biết chích?',no:'Gà không biết chích đâu!',why:'Gà không biết chích.',h1:'Bạn này nhỏ xíu mà có cái kim nhọn!',h2:'Bạn này bay vo ve vo ve!',yes:'Đúng rồi! Ong bay ra, Thần Sấm sợ quá!'});
A.mecung.CHU.M={a:1.2,n:'mờ',d:[[0,1],[0,.7],[0,.4],[0,.12],[.03,.02],[.1,.1],[.3,.42],[.5,.74],[.7,.42],[.9,.1],[.97,.02],[1,.12],[1,.4],[1,.7],[1,1]],t:'Đường mây này giống chữ mờ! Bé kéo Cóc đi theo nhé!'};
A.mecung.CHU[3]={a:.72,n:'số ba',d:Array.from({length:22},(_,i)=>{const t=(-150+235*i/21)*Math.PI/180;return[.46+.46*Math.cos(t),.245+.245*Math.sin(t)]}).concat(Array.from({length:22},(_,i)=>{const t=(-85+235*i/21)*Math.PI/180;return[.48+.52*Math.cos(t),.745+.255*Math.sin(t)]})),t:'Đường mây này lượn như số ba! Bé kéo Cóc lên cổng nhà Trời nhé!'};
A.mecung.TH.may={ck:['M','3'],bg:'o-bg-troi',lane:['#7fb0d4','#ffffff','#bfe0f5'],tok:'k-coc-ngoi',g1:'k-ong',g2:'k-trong',go:'Kéo Cóc theo ',r1:' Ong đang đợi Cóc kìa!',r2:' Tới cổng nhà Trời rồi!',idle:'Mình đi theo đường mây nhé!'};
/* Cóc nhảy qua ba tảng đá: chạm tảng đá kế tiếp, vừa nhảy vừa đếm */
A.cocnhay={title:'Cóc nhảy qua đá',rounds:1,own:1,
 start(){this.r=0;this.c=0;this.lock=false;$('stage').innerHTML=`<div class="cn"><span class="cnd d0">${KI('da-phang')}</span>${[1,2,3].map(i=>`<button class="cnd cnb d${i}" data-g="${i}" aria-label="tảng đá ${NUMS[i]}">${KI('da-phang')}<b>${i}</b></button>`).join('')}<span class="cnc d0"><i>${KI('coc-ngoi')}</i></span></div>`;this.sang();
  mood('idle');talk('Bé chạm vào tảng đá gần Cóc nhất để Cóc nhảy nhé!',null,'Chạm tảng đá cho Cóc nhảy!')},
 sang(){document.querySelectorAll('.cnb').forEach(b=>b.classList.toggle('ke',+b.dataset.g===this.c+1))},
 tap(b){if(this.lock||GATE||!b.classList.contains('cnb'))return;const i=+b.dataset.g;if(i<=this.c)return;
  if(i>this.c+1){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');mood('sad','no-no');$('say').textContent='Tảng đá này xa quá!';speak('Tảng đá này xa quá! Cóc nhảy từng tảng một nhé!');return}
  this.lock=true;this.c=i;const c=document.querySelector('.cnc');c.innerHTML=`<i class="nhay">${KI('coc-nhay')}</i>`;c.className='cnc d'+i;tone(260+i*60,.2,'sine',.25,0,520+i*80);
  setTimeout(()=>{if(cur!=='cocnhay')return;c.innerHTML=`<i>${KI(i<3?'coc-ngoi':'coc-vui')}</i>`;noise(.06,.2,0,600);note(520+i*110,.15);sparkle(b);b.classList.add('got');mood('happy','hop');this.sang();
   if(i<3){speak(cap(NUMS[i])+'!');$('say').textContent=cap(NUMS[i])+'! Nhảy tiếp nào!';this.lock=false;return}
   speak('Ba!',()=>{if(cur!=='cocnhay')return;jingle('ok');burst(24);talk('Cóc nhảy qua ba tảng đá rồi!',()=>cur==='cocnhay'&&win())})},620)},
 help(){const t=this.target();if(t){t.classList.remove('hintp');void t.offsetWidth;t.classList.add('hintp')}},
 target(){return this.lock?null:document.querySelector(`.cnb[data-g="${this.c+1}"]`)}};
/* Nấp cho kỹ: mỗi bạn chọn một trong hai chỗ, bạn chạy vào nấp rồi ló đầu ra */
A.nap={title:'Tìm chỗ nấp',rounds:3,own:1,
 Q:[{b:'cua',ok:['chum-day','chum nước'],no:['bui-cay','bụi cây'],say:'Bạn Cua thích nước! Cua nấp vào đâu nhỉ?',shown:'Cua nấp vào đâu?',sai:'Bụi cây khô lắm! Cua thích chỗ có nước cơ!',yes:'Tõm! Cua nấp trong chum nước!'},
  {b:'ong',ok:['cua-mo','cánh cửa'],no:['chum-day','chum nước'],say:'Bạn Ong biết bay! Ong nấp vào đâu cho khô cánh nhỉ?',shown:'Ong nấp vào đâu?',sai:'Chum nước làm ướt cánh Ong mất!',yes:'Vo ve! Ong nấp sau cánh cửa!'},
  {b:'cop',ok:['bui-cay','bụi cây to'],no:['da-phang','hòn đá nhỏ'],say:'Bạn Cọp to lắm! Cọp nấp vào đâu cho kín nhỉ?',shown:'Cọp nấp vào đâu?',sai:'Hòn đá nhỏ xíu, không che được Cọp đâu!',yes:'Suỵt! Cọp nấp sau bụi cây to!'}],
 start(){this.r=0;this.round()},
 round(){this.lock=false;this.w=0;const q=this.q=this.Q[this.r],o=shuffle([1,0]);$('stage').innerHTML=`<div class="np r${this.r}"><span class="npb">${KI(q.b)}</span><div class="npo">${o.map(k=>`<button class="nps${k?' ok':''}${!k&&this.r===2?' be':''}" data-g="${k}" aria-label="${(k?q.ok:q.no)[1]}">${KI((k?q.ok:q.no)[0])}<small>${(k?q.ok:q.no)[1]}</small></button>`).join('')}</div></div>`;
  mood('idle');const bs=[...document.querySelectorAll('.nps')];talk(q.say,docTen(bs.map(b=>[b,b.getAttribute('aria-label')]),q.say,()=>cur==='nap'&&this.q===q&&!this.lock&&bs[0].isConnected),q.shown)},
 tap(b){if(this.lock||GATE||!b.classList.contains('nps'))return;const q=this.q,f=document.querySelector('.npb'),z=f.getBoundingClientRect(),t=b.querySelector('.k2').getBoundingClientRect(),x=t.left+t.width/2-z.left-z.width/2;this.lock=true;
  if(b.dataset.g==='1'){const y=t.top-z.top-z.height*.18;f.classList.add('sau');f.animate([{translate:'0 0',scale:1},{translate:`${x*.5}px ${Math.min(-20,y*.2)}px`,scale:.9},{translate:`${x}px ${y}px`,scale:.62}],{duration:750,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>{if(cur!=='nap')return;noise(.1,.2,0,900);b.classList.add('got');sparkle(b);mood('happy','hop');jingle('ok');burst(16);talk(q.yes,()=>{if(cur!=='nap')return;if(++this.r>=this.rounds)win();else this.round()})};return}
  this.w++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');mood('sad','no-no');jingle('no');f.animate([{translate:'0 0'},{translate:`${x*.45}px 30px`},{translate:'0 0'}],{duration:700});$('say').textContent=q.sai;speak(q.sai);if(this.w>1)this.help();setTimeout(()=>{if(cur==='nap')this.lock=false},720)},
 help(){const t=this.target();if(t){t.classList.remove('hintp');void t.offsetWidth;t.classList.add('hintp')}},
 target(){return document.querySelector('.nps.ok')}};
/* Gọi mưa: chạm mây nào thì ruộng dưới mây đó xanh lại, không có sai */
A.mua={title:'Gọi mưa xuống',rounds:1,own:1,
 start(){this.r=0;this.c=0;this.lock=false;$('stage').innerHTML=`<div class="mu">${[0,1,2].map(i=>`<div class="muc"><button class="mub" data-g="${i}" aria-label="đám mây">${KI('may-mua')}</button><span class="mum">${'<i></i>'.repeat(7)}</span><span class="mur">${KI('ruong-kho')}</span></div>`).join('')}</div>`;
  mood('idle');talk('Bé chạm vào từng đám mây để gọi mưa nhé!',null,'Chạm 3 đám mây!')},
 tap(b){if(this.lock||GATE||!b.classList.contains('mub')||b.classList.contains('got'))return;b.classList.add('got');this.c++;const n=this.c,p=b.parentNode;p.classList.add("muroi");noise(.9,.18,0,1400);note(520+n*110,.15);mood('happy','hop');
  setTimeout(()=>{if(cur!=='mua')return;const r=p.querySelector('.mur');r.innerHTML=KI('ruong-xanh');r.classList.add('xanh');sparkle(r)},900);
  if(n<3){speak(cap(NUMS[n])+'!');$('say').textContent='Mưa rồi! Ruộng xanh lại kìa!';return}
  this.lock=true;speak('Ba!');setTimeout(()=>{if(cur!=='mua')return;jingle('ok');burst(30);talk('Mưa rơi khắp nơi! Ba thửa ruộng xanh hết rồi!',()=>cur==='mua'&&win())},1300)},
 help(){const t=this.target();if(t){t.classList.remove('hintp');void t.offsetWidth;t.classList.add('hintp')}},
 target(){return this.lock?null:document.querySelector('.mub:not(.got)')}};
/* Mở quà: sáu món quà của sáu truyện, kết thúc cả game */
A.moqua={title:'Mở sáu món quà',rounds:1,own:1,
 Q:[['banh-chung','Bánh chưng của Sơn Tinh!'],['khe','Quả khế ngọt của chim thần!'],['dan','Cây đàn của Thạch Sanh!'],['den-long','Đèn lồng của nhà Rồng Tiên!'],['tre','Cây tre của Gióng!'],['trong','Trống đồng của Cóc!']],
 start(){this.r=0;this.c=0;this.lock=false;$('stage').innerHTML=`<div class="mq">${this.Q.map((q,i)=>`<button class="mqb" data-g="${i}" aria-label="hộp quà">${KI('gio-qua')}</button>`).join('')}</div>`;
  mood('idle');talk('Có sáu giỏ quà của sáu truyện! Bé chạm vào từng giỏ để mở nhé!',null,'Chạm để mở quà!')},
 tap(b){if(this.lock||GATE||!b.classList.contains('mqb')||b.classList.contains('got'))return;this.lock=true;b.classList.add('got');this.c++;const q=this.Q[+b.dataset.g];b.innerHTML=KI(q[0]);sparkle(b);burst(10);note(480+this.c*70,.18);mood('happy','hop');$('say').textContent=q[1];
  speak(q[1],()=>{if(cur!=='moqua')return;if(this.c<6){this.lock=false;return}jingle('ok');burst(50);talk('Bé có đủ sáu món quà Việt Nam rồi!',()=>cur==='moqua'&&win())})},
 help(){const t=this.target();if(t){t.classList.remove('hintp');void t.offsetWidth;t.classList.add('hintp')}},
 target(){return this.lock?null:document.querySelector('.mqb:not(.got)')}};
STOPS.push({id:'cocnhay',n:'Cóc nhảy qua đá',ic:'🐸',c:'#4d7c0f'},{id:'nap',n:'Tìm chỗ nấp',ic:'🌳',c:'#15803d'},{id:'mua',n:'Gọi mưa xuống',ic:'🌧️',c:'#0369a1'},{id:'moqua',n:'Mở quà',ic:'🎁',c:'#be123c'});
A.seq.EVM[5]={kho:[SQI('c6-02'),'Ruộng khô','ruộng khô nứt nẻ'],trong:[SQI('c6-10'),'Cóc đánh trống','Cóc đánh trống nhà Trời'],mua:[SQI('c6-16'),'Trời mưa','trời mưa, cả làng vui']};
A.seq.RDM[5]=[{o:['kho','trong','mua'],pre:1},{o:['kho','trong','mua'],pre:0}];


