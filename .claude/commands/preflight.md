---
description: Danh sách kiểm tra trước khi mở Pull Request
allowed-tools: Bash(node scripts/check.mjs), Bash(git status:*), Bash(git diff:*), Bash(git log:*)
---

Chuẩn bị mở Pull Request. Làm lần lượt và báo kết quả từng mục (đạt, không đạt, chưa kiểm tra được):

1. `git status` và `git diff --stat`: chỉ có các file liên quan đến việc được giao? Có file lạ (ảnh gốc nặng, `.env`, file thiết kế)?
2. `node scripts/check.mjs` phải `OK`.
3. Đối chiếu thay đổi với `.claude/rules/owner-decisions.md`: có đổi thứ tự, tên, màu, câu chữ, email nào không? Nếu có, nêu rõ để chủ repo duyệt.
4. Có chữ mới nào thiếu tiếng Việt hoặc tiếng Anh? Có dấu `—` `–`? Có tên khách hoặc thông tin bảo mật?
5. Có animation mới? Đã có nhánh `prefers-reduced-motion`? Có dùng `backdrop-filter` hay `filter: blur` trên phần tử chuyển động?
6. Hiển thị: nhắc người dùng xem ở 1440px và 390px (đổi VI/EN, mở hamburger, mở case study và FAQ, chuyển tab kiến trúc, cuộn từ đầu đến cuối). Nói thẳng phần nào bạn chưa tự xem được.
7. Soạn mô tả Pull Request: đã thay đổi gì, vì sao, đã thử ở khổ nào, có điểm nào cần chủ repo quyết định.

**Không tự đẩy lên `main`.** Chỉ đẩy nhánh và đề nghị người dùng mở Pull Request.
