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
- `game/giu-luy/`: "Giữ lũy nước Việt", game giữ từng hàng, không dùng chung code với Mèo Min. Sửa trong `game/giu-luy/src/`, rồi chạy `python3 game/giu-luy/src/ghep.py`. Thử: `ghep.py --thu`, rồi `node src/choithu.js 0,1,2` (chơi tới thẻ thắng hoặc thua) và `node src/bot.js 8` (tỉ lệ thắng). Tranh nằm trong `hinh/`, tranh gốc và lệnh cắt ở kho file của dự án, `game-giu-hang/`.
- `sw.js` bỏ qua mọi thứ trong `game/`, để trang của game khác không đè lên bản Mèo Min lưu sẵn khi mất mạng.

## Đưa lên web

- Cloudflare chạy web theo `wrangler.jsonc`: mỗi lần `main` đổi, nó tự chạy `npx wrangler deploy`.
- Chỉ những file `tools/dong-goi.sh` chép vào `.web/` mới lên web. Game mới trong `game/` được chép tự động (trừ `src/`); file mới ở thư mục gốc mà người chơi cần thì thêm vào đó.
- `cloudflare/may-chu.js` trả từng đoạn của file mp3, vì Safari trên iPhone cần vậy mới phát tiếng.
- `chuyen-nha.js` mang tiến độ của bé từ link GitHub cũ sang link mới. Game mới thì gọi file này ở đầu trang và thêm tên khóa lưu vào `KHOA`. Đổi file này thì cũng phải lên bản mới, vì máy của bé lưu sẵn nó.
