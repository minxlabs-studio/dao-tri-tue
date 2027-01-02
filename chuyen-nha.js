// Chuyển link game từ GitHub sang Cloudflare mà giữ tiến độ của bé. Mọi game trong repo cùng dùng file này.
// Ở link cũ: gói tiến độ vào sau dấu # (phần này không gửi lên máy chủ nào) rồi mở link mới. Ở link mới: cất tiến độ vào máy.
(function(){
  var NHA_MOI=''; // ví dụ 'https://game.minxlabs.studio/'. Để trống thì link cũ vẫn chạy như thường
  var KHOA=/^(daotritue-(meo|be)-v1|baytran2-[a-z]+|giuluy-[a-z]+)$/;
  try{
    if(location.hostname==='minxlabs-studio.github.io'){
      if(!NHA_MOI)return;
      var d={};for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(KHOA.test(k))d[k]=localStorage.getItem(k)}
      var toi=NHA_MOI+location.pathname.replace(/^\/dao-tri-tue\//,'')+'#chuyen='+encodeURIComponent(JSON.stringify(d));
      fetch(NHA_MOI+'chuyen-nha.js',{mode:'no-cors',cache:'no-store'}).then(function(){location.replace(toi)}).catch(function(){}); // mất mạng thì chơi tiếp ở đây
      return;
    }
    var m=/^#chuyen=(.+)$/.exec(location.hash);if(!m)return;
    history.replaceState(null,'',location.pathname+location.search);
    var g=JSON.parse(decodeURIComponent(m[1]));
    Object.keys(g).forEach(function(k){
      var v=g[k];if(!KHOA.test(k)||typeof v!=='string'||v.length>20000||/[<>&`]/.test(v)||/\\u00(3c|3e|26|60|22|27)/i.test(v))return;
      JSON.parse(v);
      if(localStorage.getItem(k)===null)localStorage.setItem(k,v); // link mới đã chơi rồi thì không đè
    });
  }catch(e){}
})();
