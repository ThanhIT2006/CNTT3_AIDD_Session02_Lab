# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Nguyễn Ngọc Thanh
- Lớp: K24-CNTT3
- Bản Claude Code (`claude --version`): Không có trên máy (thực hiện qua Antigravity, Node v24.22.1)
- Chế độ đã dùng: Hỏi trước (Manual / từng bước có kiểm tra)
- Ngày làm: 2026-12-08

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 0`: # tests 8, # pass 8, # fail 0 | Giữ: đúng theo HOP_DONG.md |
| 1 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 1`: # tests 12, # pass 12, # fail 0 | Giữ: lệnh rename đổi đúng tên, giữ trạng thái và kiểm đầu vào |
| 2 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 2`: # tests 19, # pass 19, # fail 0; `node todo.js add "Họp" --due 2026-02-30` mã thoát 1 | Giữ: kiểm ngày bằng Date.UTC nên đúng ở mọi múi giờ |
| 3 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 3`: # tests 25, # pass 25, # fail 0; `node todo.js delete 9` mã thoát 1 | Giữ: giữ nguyên nextId nên không dùng lại số đã xóa |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | `?? todo.js` (1 tệp mới) | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | `M todo.js` (1 tệp sửa) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | `M todo.js` (1 tệp sửa) | 19 / 19 | 19 / 19 | 1 | 0 |
| 3 | `M todo.js` (1 tệp sửa) | 25 / 25 | 25 / 25 | 1 | 0 |
