# Mèo Min phiêu lưu ký

- `index.html` là bản web chạy thật, được ghép nguyên văn từ các file trong `src/`. Sửa trong `src/`, rồi chạy `python3 tools/ghep.py`.
- Script cũ (ghép giọng, ghép màn) còn sửa thẳng `index.html`: chạy xong thì chạy `python3 tools/ghep.py --tach` để đưa chỗ sửa về `src/`.
- Trước khi commit: `python3 tools/ghep.py --kiem`. Gộp nhánh bị xung đột: sửa xung đột trong `src/`, rồi `python3 tools/ghep.py --de`.
- Thứ tự ghép ở `src/THU-TU.txt`. Cả phần code nằm chung một khối, nên file sau dùng được `const` của file trước, và thứ tự là quan trọng.
- Lên bản mới: đổi `VER` (`src/js/18-cham-va-khoi-dong.js`), `CACHE` (`sw.js`) và số bản ở màn mở đầu (`src/khung/2-than-trang.html`).

| Muốn sửa | Mở |
|---|---|
| Bảng tên hình, hình dùng chung | `src/hinh/` |
| Màu của khung, nút, thẻ | `src/css/00-bang-mau.css` (bảng màu chung) |
| Hình dáng khung, nút | `src/css/10-khung-nut-mau-sac.css`, rồi các file `src/css/` khác |
| Lời truyện và trò của từng màn | `src/man/` |
| Kiểu dáng riêng Màn 2 đến Màn 6 | `src/css/man-*.css` |
| Bảng giọng đọc | `src/giong/` |
| Phần chạy chung | `src/js/` |
| File hình | `assets/` |

## Game khác trong thư mục `game/`

- `game/bay-tran/`: "Bày trận sử Việt", game chiến thuật theo lượt, không dùng chung code với Mèo Min. Sửa trong `game/bay-tran/src/`, rồi chạy `python3 game/bay-tran/src/ghep.py`.
- `game/giu-luy/`: "Ý chí Việt Nam" (tên cũ: Giữ lũy nước Việt), game giữ từng hàng, không dùng chung code với Mèo Min. Sửa trong `game/giu-luy/src/`, rồi chạy `python3 game/giu-luy/src/ghep.py`. Thử: `ghep.py --thu`, rồi `node src/choithu.js 0,1,2` (số màn đếm từ 0, chơi tới thẻ thắng hoặc thua) `node src/bot.js 8` (tỉ lệ thắng; `MOI=1` để so người mới có nhử và không nhử), và `node src/nguoichoi.js 0 9` (chơi từng màn bằng cú chạm trong giao diện thật, đồng hồ giả nên nhanh). Hai kiểu màn riêng: `coc` (cắm cọc chờ nước rút, `nhoCoc`) và `don` (đánh đồn, quân tự tiến, `buocDi`), thử độ khó màn đánh đồn bằng `DON=1 node src/bot.js 31,32`. 39 màn ở `CHANG`, năm thời kì ở `THOI`, cây kỹ năng ở `KN`, đều trong `src/luat.js`. Tranh nằm trong `hinh/`, tiếng trong `am/`, bản đồ chọn trận trong `src/ban-do.js`, thẻ hướng dẫn quân mới trong `src/day-quan.js`; tranh gốc và lệnh cắt ở kho file của dự án, `game-giu-hang/`.
- `sw.js` bỏ qua mọi thứ trong `game/`, để trang của game khác không đè lên bản Mèo Min lưu sẵn khi mất mạng.
