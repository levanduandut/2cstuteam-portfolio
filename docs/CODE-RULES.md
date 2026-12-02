# Quy tắc mã nguồn

## Cấu trúc

```
index.html            toàn bộ trang: <style> ở đầu, HTML ở giữa, <script> ở cuối
portfolio-assets/     ảnh chụp dự án (jpg) và icons/ (icon app png 256px)
favicon.svg, favicon-32.png, apple-touch-icon.png, logo-512.png   logo 2c
scripts/check.mjs     kiểm tra tự động, chạy trước khi đẩy
docs/                 tài liệu quy tắc
.nojekyll             bắt buộc, để GitHub Pages không xử lý Jekyll
```

- **Một file `index.html`, không build.** Không thêm bundler, framework, npm package. Mở bằng trình duyệt hoặc `python3 -m http.server` là chạy.
- Đường dẫn file luôn **tương đối** (`portfolio-assets/x.jpg`), **không** bắt đầu bằng `/`. Trang chạy dưới đường dẫn con `/2cstuteam-portfolio/`, đường dẫn tuyệt đối sẽ hỏng.
- Thứ tự các mục trên trang (đừng đổi khi chưa hỏi): Hero, dải công nghệ, Website (`#websites`), Ứng dụng (`#apps`), Điểm nhấn theo dự án (`#cases`), Năng lực và Kiến trúc (`#skills`, trong đó `#architecture` và `#patterns`), Quy trình, Hợp tác (`#engage`), FAQ (`#faq`), Liên hệ (`#contact`). Menu trỏ tới các id này: đổi id phải sửa menu.

## Song ngữ

Mọi chữ người dùng nhìn thấy viết thành cặp:

```html
<span class="vi">Liên hệ</span><span class="en">Contact</span>
```

CSS tự ẩn bên không dùng theo `<html lang>`. Quy tắc:
- Đừng viết chữ trần ngoài cặp span (trừ tên riêng như "Next.js", tên sản phẩm, tên miền).
- Thẻ `<option>` dùng `data-vi` và `data-en` (JS đổi chữ khi chuyển ngôn ngữ).
- Chữ sinh bằng JS phải kiểm tra `document.documentElement.lang`.
- Cụm cần dính nhau trên một dòng (ví dụ "dự án") dùng khoảng trắng không ngắt `&nbsp;` hoặc ` `.
- Không dùng dấu gạch dài `—` `–` (script kiểm tra sẽ báo lỗi).

## Thêm nội dung

**Thẻ website** (`.bento`): ô lưới là `.s1` đến `.s8`, mỗi thẻ là `<article class="site sN reveal" data-tilt style="--i:..">` với `.shot` (ảnh), `h3`, mô tả, chip và link (`<a class="more stretch">` để cả thẻ bấm được). Lưới 12 cột, khai báo ở CSS gần `.s1 {`. Thêm thẻ nghĩa là phải **thiết kế lại cả hàng** cho không có ô trống, đừng chỉ chèn thêm. Thứ tự thẻ hiện tại là chủ ý của chủ repo.

**Thẻ app** (`.apps-grid`): `<article class="panel preveal" style="--c:#màu-icon;--icon:url(portfolio-assets/icons/x.png);--i:0..3">`. Ba thẻ đầu là thẻ lớn, các thẻ sau là thẻ nhỏ (CSS `:nth-child`). Link App Store và Google Play phải là link thật và mở được. Không có link thì **bỏ nút**, không để `#`.

**Case study** (`#cases-list`): mỗi mục là `.acc-item` gồm tiêu đề và bốn phần Bài toán, Cách làm, Công nghệ, Kết quả. Chỉ viết điều có thật, mô tả sản phẩm, **không ghi "ai làm gì"** và không ghi số liệu chưa kiểm chứng.

**Tab kiến trúc**: một nút `.tab` đi cùng một `.pane` theo cặp `id="tab-x"` và `id="pane-x"`. Sơ đồ dùng `.dg`, `.am-node`, `.am-link`, `.am-bar`. Mỗi mẫu có nhãn `.stat` dùng `st-on` ("Đang áp dụng"). Đây là chủ ý của chủ repo: trình bày là kiến trúc của team, không viết kiểu "tham chiếu". Đừng đổi.

**FAQ**: một `.acc-item` với `.acc-answer`. Câu trả lời là cam kết với khách, chỉ viết điều team thật sự làm.

**Email và biểu mẫu**: biểu mẫu không có máy chủ, chỉ tạo một email soạn sẵn (`mailto:`). Email nhận là `duan.dev.it@gmail.com`, xuất hiện ở ba chỗ (nút, link, JS). Đổi email phải đổi cả ba.

## JavaScript

- Chỉ ES5 kiểu `var` và `function` trong khối `<script>` cuối file, đã quen và chạy được mọi trình duyệt. Không thêm thư viện.
- Mọi hiệu ứng pointer chỉ chạy khi `(hover: hover) and (pointer: fine)`.
- Không dùng `window.addEventListener('scroll', ...)` (dùng `IntersectionObserver` hoặc CSS). Không đọc `scrollY` trong vòng lặp.
- Giá trị liên tục theo chuột (vị trí, góc nghiêng) ghi vào **biến CSS** (`style.setProperty`), không dùng state hay đặt lại `innerHTML`.
- Phải chạy được khi script ngoài bị chặn (Lenis, Phosphor, Simple Icons): trang vẫn đọc được, chỉ mất hiệu ứng hoặc icon.
- Tên team đặt ở hằng `TEAM_NAME` cuối file. Đừng viết cứng tên team ở chỗ khác, dùng `data-team`.

## CSS

- Viết trong `<style>` đầu file, theo nhóm có chú thích `/* ----- tên nhóm ----- */`. Thêm quy tắc mới vào đúng nhóm.
- Dùng biến `:root`, không viết màu hex rời (trừ màu nền sơ đồ đã có sẵn hoặc `--c` của thẻ app).
- Chọn lớp theo class, tránh `!important` (chỉ dùng trong khối `prefers-reduced-motion`).
- Mobile: thêm vào các khối `@media (max-width: 960px)` và `(max-width: 560px)` đã có.
- Dùng CSS Grid cho lưới, không tính phần trăm bằng flex.

## Ảnh và tài nguyên

- Mỗi ảnh trong `portfolio-assets/` phải được dùng trong `index.html`. Ảnh thừa thì xóa. Script kiểm tra sẽ báo.
- Ảnh chụp site thật: dùng Chrome điều khiển qua DevTools và **chờ 10 đến 15 giây** (nhiều site có màn hình loading). Chụp `--screenshot` thẳng thường chỉ ra màn hình chờ. Ảnh phải không có banner cookie.
- Ảnh nặng dưới khoảng 300 KB mỗi ảnh nếu được (JPEG chất lượng 85 trở xuống).
- Script ngoài chỉ gồm: `unpkg.com` (Lenis, Phosphor, **ghim phiên bản cụ thể**), `cdn.simpleicons.org`. Thêm nguồn khác cần được chủ repo đồng ý.

## Kiểm tra trước khi đẩy

```
node scripts/check.mjs
```

Lệnh kiểm tra: cú pháp JS, thẻ `div` và `section` cân bằng, dấu gạch dài, cặp song ngữ, đường dẫn tuyệt đối, ảnh thiếu hoặc thừa, id menu trỏ đúng, các điều cấm (dark mode, `addEventListener('scroll')`, `backdrop-filter` ngoài thanh menu, từ khóa bảo mật). Lệnh báo `FAIL` thì không được đẩy. Script chỉ bắt được lỗi máy đọc được, **vẫn phải xem bằng mắt ở 1440px và 390px**.

## Git

- Nhánh riêng cho mỗi việc, Pull Request vào `main`, chủ repo gộp. Mô tả PR nói rõ đã thay đổi gì và đã thử ở khổ nào.
- Commit nhỏ, thông điệp nói việc đã làm. Không commit file ngoài trang (ảnh gốc nặng, file thiết kế, `.env`, khóa).
- `main` là bản chạy thật. Không `git push --force` vào `main`.
