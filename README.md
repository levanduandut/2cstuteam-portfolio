# 2cStuTeam portfolio

Trang portfolio một trang, song ngữ Việt/Anh. HTML, CSS, JS thuần, không build.
Trang chạy tại: https://levanduandut.github.io/2cstuteam-portfolio/

- `index.html`: toàn bộ trang (CSS và JS nằm trong file).
- `portfolio-assets/`: ảnh chụp dự án và icon app.
- `AGENTS.md`, `CLAUDE.md`, `.claude/`: **quy tắc cho AI** (Claude Code và các AI khác) để sửa trang mà không làm hỏng ý đồ.
- `docs/UI-RULES.md`, `docs/CODE-RULES.md`: quy tắc giao diện và mã nguồn.
- `scripts/check.mjs`: kiểm tra tự động, chạy `node scripts/check.mjs` trước khi đẩy.

## Chạy thử

```
python3 -m http.server 8000
```

Mở http://localhost:8000

## Quy trình sửa

1. Tạo nhánh: `git switch -c ten-viec`.
2. Sửa (nếu dùng Claude Code, mở bằng `claude` trong thư mục này, nó tự đọc `CLAUDE.md` và `.claude/`).
3. `node scripts/check.mjs` phải báo `OK`, rồi xem ở 1440px và 390px.
4. Đẩy nhánh, mở Pull Request. Chủ repo gộp vào `main` thì trang tự cập nhật sau khoảng một phút.

Trang này công khai: không đưa tên khách NDA, giá, hợp đồng hay thông tin cá nhân vào repo.
