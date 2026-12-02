---
paths:
  - "index.html"
---

# Khi sửa index.html (tóm tắt chống hỏng)

Chi tiết đầy đủ ở `docs/UI-RULES.md` và `docs/CODE-RULES.md`. Đây là phần dễ làm hỏng nhất:

1. Mọi chữ hiển thị là cặp `<span class="vi">…</span><span class="en">…</span>`. Thiếu một bên là lỗi.
2. Màu chỉ lấy từ biến `:root`. Một màu nhấn `--accent`. Thẻ app dùng `--c` theo icon.
3. Chuyển động chỉ dùng `transform`, `opacity`, `translate`, `scale`, `rotate`. **Cấm** `backdrop-filter` và `filter: blur()` trên phần tử chuyển động (gây chớp). Chỉ `.nav` được dùng `backdrop-filter`.
4. Hiện dần khi cuộn dùng class có sẵn (`.reveal`, `.split`, `.preveal`, `.seq`) chạy bằng IntersectionObserver. **Cấm** `addEventListener('scroll')`. **Cấm** ghim, giữ cuộn, cuộn ngang chiếm cuộn dọc.
5. Mọi animation mới có nhánh trong `@media (prefers-reduced-motion: reduce)`.
6. Mobile 390px không tràn ngang. Sơ đồ dài tự hiện từng khối (`.seq.solo`), đừng sửa thành hiện cả sơ đồ một lúc.
7. Đường dẫn ảnh tương đối. Mỗi ảnh trong `portfolio-assets/` phải được dùng.
8. Thêm hay bớt thẻ trong lưới thì thiết kế lại cả hàng để **không có ô trống**.
9. Không thêm thư viện, framework, font ngoài. Script ngoài đã có: Lenis, Phosphor (unpkg, ghim phiên bản), Simple Icons.
10. Mục bấm để mở rộng (case study, FAQ) dùng mũi tên `ph-caret-down` xoay khi mở. Không dùng dấu `+`.
11. Sau khi sửa, hook chạy `scripts/check.mjs`. Phải `OK` mới được báo xong.
