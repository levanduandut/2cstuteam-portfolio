---
description: Thêm một dự án (thẻ website, thẻ app hoặc case study) đúng khuôn của trang
argument-hint: <website|app|case> <tên dự án>
---

Thêm dự án: $ARGUMENTS

Trước khi làm, đọc `docs/CODE-RULES.md` mục "Thêm nội dung" và `.claude/rules/owner-decisions.md`. Sau đó:

1. **Hỏi người dùng những gì còn thiếu, không bịa**: tên, một câu mô tả sản phẩm (không ghi ai làm gì), công nghệ, link thật (site, App Store, Google Play), và **dự án này có bị NDA không**. Nếu có NDA, không đưa lên, nhắc dùng khung "Và nhiều dự án khác".
2. Ảnh: chụp ảnh thật của sản phẩm theo `docs/CODE-RULES.md` mục "Ảnh và tài nguyên" (1440x900, JPEG, không banner cookie, không lộ dữ liệu khách). Với app: icon 256px lấy từ AppIcon của app.
3. Viết chữ **đủ cặp vi và en**, không dùng `—` `–`.
4. **Website**: thêm `<article class="site sN reveal" ...>` vào `.bento` và thiết kế lại cả hàng để không có ô trống. **App**: thêm `<article class="panel preveal" style="--c:...;--icon:...;--i:...">` vào `.apps-grid`. **Case study**: thêm `.acc-item` vào `#cases-list`.
5. Thứ tự thẻ là quyết định của chủ repo: **đặt thẻ mới ở cuối** trừ khi người dùng nói chỗ khác, và nói rõ trong báo cáo.
6. Cập nhật các dòng đếm ("Tám website", "Bảy sản phẩm", "Tám dự án") nếu có, ở cả tiếng Việt và tiếng Anh.
7. Chạy `node scripts/check.mjs`, rồi xem ở 1440px và 390px.
