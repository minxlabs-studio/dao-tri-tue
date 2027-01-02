const $=id=>document.getElementById(id);
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const STICKERS=['🦄','🐳','🦒','🐼','🦊','🐸','🐙','🦖','🐝','🐞','🦜','🐬','🦩','🐨','🐧','🦔','🐿️','🦓','🐠','🦀','🌈','🚀','🎈','🍭','🌻','🍓','🧸','🚂','⛵','🏰','🌟','🍦','🐣','🦋','🐢','🎠'];
const STOPS=[
 {id:'tao',n:'Vườn cây',ic:'🍊',c:'#ff5a5f',x:22,y:87},
 {id:'ao',n:'Bờ ao',ic:'🐟',c:'#1d8fe0',x:74,y:76},
 {id:'anh',n:'Tiếng Anh',ic:'🔤',c:'#e63946',x:26,y:63},
 {id:'rung',n:'Trốn tìm',ic:'🌳',c:'#2bb673',x:74,y:50},
 {id:'xep',n:'Xếp hình',ic:'🏠',c:'#ff9f43',x:26,y:37},
 {id:'nhac',n:'Âm nhạc',ic:'🎵',c:'#8c4de0',x:74,y:24},
 {id:'to',n:'Tô màu',ic:'🎨',c:'#ff7eb6',x:30,y:13}];
const KEY='daotritue-meo-v1';
let S={sound:true,stickers:[],lv:{},done:{},at:0,isl:0,seen:{},wear:{},atId:'tao'};
try{const d=JSON.parse(localStorage.getItem(KEY));if(d)S=Object.assign(S,d)}catch(e){}
try{const old=JSON.parse(localStorage.getItem('daotritue-be-v1'));if(old&&old.stickers&&!S.stickers.length)S.stickers=old.stickers}catch(e){}
if(typeof S.at==='number'&&!S.atId)S.atId='tao';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const MAXL=5;let PL=1;
const lv=()=>PL;
const unlocked=id=>Math.min(S.lv[id]||1,MAXL+1); // highest open level; MAXL+1 means all cleared
const RANKS=[[0,'Hạt mầm','🌱'],[3,'Chồi non','🌿'],[7,'Cây con','🪴'],[12,'Bông hoa','🌼'],[18,'Ngôi sao nhỏ','⭐'],[25,'Nhà thám hiểm','🏅'],[35,'Vua của đảo','👑']];
const cleared=()=>Object.keys(A).reduce((n,id)=>n+unlocked(id)-1,0);
const rankOf=n=>RANKS.filter(r=>n>=r[0]).pop();
const LVINFO={
 tao:['Đếm đến 3','Đếm đến 5','Đếm đến 7','Đếm đến 10','Hái thêm cho đủ'],
 ao:['2 con cá, đoán màu','3 con cá, nhiều màu hơn','4 con cá','Thêm bánh theo hình','4 lựa chọn, màu và hình'],
 anh:['Nghe từ, chọn 1 trong 2','Nghe từ, chọn 1 trong 3','Nối 2 cặp','Nối 3 cặp','Nối 4 cặp, 40 từ'],
 rung:['3 bụi cây','4 bụi cây','6 bụi cây','8 bụi cây','9 bụi cây, nhiều con vật'],
 xep:['Ngôi nhà, 2 lựa chọn','Ngôi nhà, 3 lựa chọn','Chiếc ô tô','Tên lửa','Hình bất ngờ, 4 lựa chọn'],
 nhac:['Nhớ 2 nốt','Nhớ 3 nốt','Nhớ 4 nốt','Nhớ 5 nốt','Nhớ 6 nốt'],
 to:['Vẽ tự do + tranh mèo','Thêm tranh cá','Thêm tranh ngôi nhà','Thêm tranh con bướm','Thêm tranh ô tô']};

