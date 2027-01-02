// Lời riêng của bản giữ hàng. Truyện mở đầu, chuyện thật và câu đố lấy từ cu-su.js.
const LOI={
 loa:['Ba hàng đầu tiên','Trồng ruộng để có lúa, dùng lúa gọi lính nỏ. Giặc đi thẳng theo từng hàng.'],
 langbac:['Nhử giặc vào bẫy','Quân tiên phong giáp dày, tên bắn thẳng vô ích. Cho Quân nhử ra chặn, rồi chạm vào để lùi: giặc đuổi theo và bị quân ở hai hàng bên đánh vào sườn.'],
 datrach:['Đánh đêm','Đêm xuống, không có lúa trên trời rơi, và ba cột ngoài cùng tối mịt. Chỉ trông vào ruộng của mình.'],
 bd938:['Ba hàng sông','Ba hàng giữa là sông, giặc đi thuyền. Quân ta tự đóng bè khi đặt xuống nước. Nước lên thì cắm cọc và để thuyền đi qua, nước rút thì đánh úp.'],
 nguyet:['Giặc bắc thang','Lính vác thang trèo được qua lũy tre. Lính cầm cờ thúc cả hàng chạy nhanh, hãy nhử cho nó sập bẫy trước.'],
 dbd1258:['Kị binh nhảy qua','Ngựa Mông Cổ nhảy qua quân đầu tiên gặp phải. Đặt lũy tre hoặc hố chông làm mồi ở phía trước.'],
 hamtu:['Vừa sông vừa bãi','Hai hàng trên là sông, ba hàng dưới là bãi. Ngựa chỉ chạy trên bãi.'],
 bd1288:['Thủy triều','Cả năm hàng là sông. Nước lên thuyền đi nhanh, nước rút thuyền mắc cạn, đi rất chậm.'],
 lang:['Ải đá','Có bốn tảng đá chắn mất ô đặt quân. Xe phá thành cán nát mọi thứ, hãy để dành hố chông hoặc rơm lửa.'],
 rachgam:['Hai nhánh sông','Hai hàng là sông, ba hàng là bờ. Quân Xiêm kéo tới rất đông.'],
 ngochoi:['Thần tốc','Không cần lúa. Quân tiếp viện kéo tới liên tục, có ai thì đặt ngay người đó. Phá cổng đồn để thắng.']};
// Tổng phản công của từng trận: [tên đòn, câu mô tả, ai ra lệnh, tranh]
const CHIEU={
 loa:['Nỏ thần','Tên bay rợp trời, trúng mọi tên giặc.','An Dương Vương','loa'],
 langbac:['Voi trận','Voi xông lên trên mọi hàng.','Hai Bà Trưng','langbac'],
 datrach:['Tập kích đêm','Đuốc bật sáng cả đầm, giặc hoảng loạn đứng im.','Triệu Quang Phục','datrach'],
 bd938:['Cọc nhô lên','Nước rút, thuyền giặc mắc vào bãi cọc.','Ngô Quyền','bd938'],
 nguyet:['Nam quốc sơn hà','Thơ vang trong đền, quân ta hăng lên đẩy lùi giặc.','Lý Thường Kiệt','nguyet'],
 dbd1258:['Đánh úp Đông Bộ Đầu','Quân ta đánh vào sau lưng giặc.','Vua Trần Thái Tông','dbd1258'],
 hamtu:['Sát Thát!','Quân ta hồi sức, đánh nhanh gấp đôi.','Trần Nhật Duật','hamtu'],
 bd1288:['Bè lửa','Bè lửa trôi xuống trên mọi hàng.','Trần Hưng Đạo','bd1288'],
 lang:['Đá lăn','Đá lăn từ vách núi, quật ngã cả hàng.','Nghĩa quân Lam Sơn','lang'],
 rachgam:['Pháo hai bờ','Đại bác mai phục nã xuống đám đông nhất.','Nguyễn Huệ','ngochoi'],
 ngochoi:['Hỏa hổ','Ống phun lửa quét sạch mọi hàng.','Vua Quang Trung','ngochoi'],
 danang:['Đại bác trên lũy','Súng trên lũy nã xuống đám đông nhất.','Nguyễn Tri Phương','danang'],
 caugiay:['Phục binh Cầu Giấy','Quân mai phục đánh vào sau lưng giặc.','Hoàng Tá Viêm','caugiay'],
 votan:['Voi trận','Voi xông lên trên mọi hàng.','Hai Bà Trưng','langbac']};
const chieuCua=t=>CHIEU[t.votan?'votan':t.id];
// phần game tự thêm vào hoặc sử còn bàn, hiện dưới mục Chuyện thật
const GAME_THEM={
 loa:'Nỏ thần là truyền thuyết. Quân nhử và quân tiên phong ở trận này là game đặt ra.',
 langbac:'Thắng trận và cho voi xông lên là game đặt ra, lấy ý từ tranh dân gian vẽ Hai Bà cưỡi voi.',
 datrach:'Đuốc bật sáng cả đầm là game đặt ra. Sử chép nghĩa quân giấu khói lửa ban ngày, ban đêm mới ra đánh.',
 bd938:'Cọc gỗ bịt sắt, triều lên che cọc, triều xuống thuyền mắc cọc đều có trong sử. Nước lên xuống từng nửa phút, bãi cọc hỏng sau hai lần là game đặt ra. Sử không ghi rõ quân số hai bên. Một số bãi cọc đào được có thể thuộc trận năm 1288.',
 nguyet:'Chưa rõ ai viết bài thơ, sách giáo khoa nay ghi là khuyết danh. Thơ đẩy lùi được giặc là game đặt ra.',
 dbd1258:'Hai màn đầu là game đặt ra. Sử chép quân Trần đánh úp trong đêm, cả thủy lẫn bộ.',
 hamtu:'Hai chữ Sát Thát có trong sử. Hô lên mà hồi sức, đánh nhanh gấp đôi là game đặt ra.',
 bd1288:'Bãi cọc và con nước có trong sử. Bè lửa quét mọi hàng là cách game kể lại.',
 lang:'Giả thua rồi phục kích có trong sử. Đá lăn từ vách núi là game đặt ra.',
 rachgam:'Chặn đầu, khóa đuôi và đại bác hai bờ có trong sử. Kị binh và xe phá thành trên bờ là game đặt ra.',
 ngochoi:'Hoàng Lê nhất thống chí chép quân Tây Sơn ghép ván, phủ rơm ướt, khiêng đi trước che đạn. Ở Hà Hồi, quân ta vây đồn trong đêm, gọi loa và quân Thanh xin hàng, nên đánh cổng Hà Hồi là game đặt thêm. Voi trận có trong sử. Hỏa hổ được nhiều sách nhắc tới, còn dùng thế nào ở Ngọc Hồi thì chưa rõ. Số quân Thanh mỗi nguồn chép một khác.',
 danang:'Đại bác giặc cán qua lũy và số quân từng đợt là game đặt ra.',
 caugiay:'Gác-ni-ê tử trận ở làng Thủ Lệ, gần Cầu Giấy. Quân Cờ Đen đánh mũi đầu, game không vẽ riêng.'};
const MO_RIENG={loa:['An Dương Vương dựng nước Âu Lạc và xây thành Cổ Loa, lũy đất cuộn nhiều vòng như vỏ ốc.','Theo truyền thuyết, tướng Cao Lỗ chế ra chiếc nỏ bắn được nhiều mũi tên. Quân Triệu Đà kéo đến. Hãy giữ lấy lũy!'],
 votan:['Giặc kéo tới không dứt, mỗi đợt một đông.','Giữ được bao nhiêu đợt?']};
const THOI_LOI={loa:0,langbac:0,datrach:0,bd938:1,nguyet:1,dbd1258:1,hamtu:1,bd1288:1,lang:2,rachgam:3,ngochoi:3,danang:3,caugiay:3};

// lính Pháp dùng chung luật với giặc đời trước, chỉ khác tên
const TEN_PHAP={bo:'Lính bộ Pháp',khien:'Lính đẩy ván che',ky:'Kị binh Pháp',thang:'Lính vác thang',giap:'Lính công binh',cung:'Lính bắn súng',co:'Lính cầm cờ',xe:'Đại bác Pháp',tuong:'Chỉ huy Pháp',tien:'Lính xung kích'};
