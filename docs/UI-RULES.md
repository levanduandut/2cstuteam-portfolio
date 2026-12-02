# Quy tắc giao diện (UI)

Mọi giá trị dùng chung nằm trong `:root` đầu file `index.html`. **Luôn dùng biến, không viết màu hay bo góc rời.**

## Màu

| Biến | Giá trị | Dùng cho |
|---|---|---|
| `--bg` | `#F7F8FA` | nền trang |
| `--surface` | `#FFFFFF` | thẻ, khung |
| `--surface-2` | `#EDEFF3` | chip, nền phụ |
| `--ink` | `#0F1115` | chữ chính, nút đen |
| `--muted` | `#565C69` | chữ phụ |
| `--line` | `#E1E4EA` | viền |
| `--accent` | `#0B7A53` | **màu nhấn duy nhất**: nút, link, icon, số liệu |
| `--accent-tint` / `--accent-soft` | `#E2F4EA` / `#A6D9C0` | nền nhạt và viền của màu nhấn |

- Chỉ **một** màu nhấn (xanh lá). Không thêm cam, tím, xanh dương làm màu giao diện. Màu cam từng bị bỏ vì giống Claude.
- Ngoại lệ duy nhất: thẻ app đặt `--c` theo màu icon của app (cam ActiveFox, tím IA Arena...). Màu đó chỉ dùng cho quầng sáng và bóng của chính thẻ đó.
- Không dùng đen thuần `#000` và trắng thuần làm nền trang. Không thêm dark mode.
- Chữ trên nền xanh đặc phải đủ tương phản (tối thiểu 4.5:1). Nút, ô nhập, nhãn form phải đọc rõ trên nền của nó.

## Hình khối

- Thẻ: bo `--r-card` (22px). Ảnh trong thẻ: `--r-img` (14px). Nút và chip: bo tròn hoàn toàn. **Không trộn kiểu bo khác.**
- Chỉ dùng thẻ khi độ nổi có ý nghĩa. Không lồng thẻ trong thẻ trong thẻ.
- Bóng đổ dùng `--shadow` hoặc bóng nhuộm theo màu nền, không dùng bóng đen thuần.

## Chữ

- Font hệ thống (khai báo trong `--font`), không tải font ngoài. Tiêu đề đậm 800, `letter-spacing` âm (đã có sẵn trong các class `.title`, `.sub-title`).
- Tiêu đề hero tối đa **2 dòng** ở desktop. Nút bấm không được xuống dòng ở desktop.
- Một nhãn cho một ý định: nút liên hệ luôn là "Liên hệ" (EN: "Contact"), nút xem dự án luôn là "Xem dự án". Không thêm "Bắt đầu ngay", "Nói chuyện"... cho cùng ý.
- **Mục bấm để mở rộng** (case study, FAQ) dùng icon mũi tên xuống `ph-caret-down` và xoay lên khi mở. **Không dùng dấu `+`**: người dùng dễ hiểu nhầm là "thêm" hay "tạo mới".
- Không dùng emoji trong giao diện. Icon dùng Phosphor (`<i class="ph ph-...">`), một họ icon duy nhất. Không tự vẽ SVG icon.

## Hình ảnh

- Ảnh dự án là **ảnh chụp thật** của sản phẩm. Không làm ảnh giả bằng các thẻ `div`.
- Ảnh thẻ website chụp ở 1440x900, lưu JPEG vào `portfolio-assets/`. Icon app 256px vào `portfolio-assets/icons/`. Ảnh chụp phải **không có banner cookie** và không lộ dữ liệu khách.
- Mọi `<img>` có `alt` (ảnh trang trí để `alt=""`), có `width` và `height`, ảnh dưới màn hình đầu có `loading="lazy"`.

## Chuyển động

Triết lý: mọi chuyển động phải có lý do (dẫn mắt, thể hiện thứ tự, phản hồi khi chạm). Không làm hiệu ứng cho vui.

- Chỉ animate `transform`, `opacity` và các thuộc tính `translate`, `scale`, `rotate`. **Không animate** `top`, `left`, `width`, `height`.
- Hiện dần khi cuộn: dùng class có sẵn `.reveal`, `.split` (tiêu đề hiện từng chữ), `.preveal` (thẻ app), `.seq` (sơ đồ). Chúng chạy bằng `IntersectionObserver`. **Không viết `addEventListener('scroll')`.**
- Hover: nghiêng thẻ bằng `data-tilt`, nút từ tính bằng `data-magnet`. Các hiệu ứng này chỉ chạy trên máy có chuột.
- **Cấm** `backdrop-filter` và `filter: blur()` trên phần tử chuyển động. Quầng sáng nền dùng `radial-gradient` sẵn, không làm mờ bằng bộ lọc.
- **Cấm** ghim màn hình, cuộn ngang bị chiếm cuộn dọc, `scroll-snap` bắt buộc toàn trang. Lenis chỉ làm mượt cuộn, không được chặn cuộn.
- Mỗi animation mới phải có nhánh trong `@media (prefers-reduced-motion: reduce)` để tắt hoặc hiện ngay.
- Chỉ có **một** marquee trong cả trang (dải logo công nghệ). Không thêm marquee thứ hai.
- Thời lượng thường 0.6 đến 1.2 giây, easing `var(--ease)`. Độ trễ giữa các phần tử trong một nhóm tối đa khoảng 130ms.

## Bố cục

- Chiều rộng nội dung tối đa 1320px (`.wrap`). Khoảng cách các khối theo `.pad`.
- Thanh menu một dòng, cao tối đa 80px. Dưới 960px chuyển sang nút hamburger.
- Lưới website dùng CSS Grid 12 cột (`.bento`, các ô `.s1` đến `.s8`). **Số ô phải khớp đúng số thẻ, không để ô trống** (xem CODE-RULES mục "Thêm thẻ website").
- Ba bố cục liên tiếp giống nhau (ảnh trái chữ phải, rồi đảo lại, rồi lặp lại) là không đẹp: xen kẽ bằng thẻ rộng, lưới, danh sách.

## Mobile (bắt buộc kiểm tra)

- Kiểm tra ở **390x844** (iPhone) và nên thử cả 360px. Không được có thanh cuộn ngang: `document.documentElement.scrollWidth` phải bằng `innerWidth`.
- Dưới 960px: lưới về 1 hoặc 2 cột, sơ đồ xếp dọc, tab thành hàng cuộn ngang, menu thành hamburger. Dưới 560px giảm padding các khối lồng nhau.
- Vùng bấm tối thiểu 44x44px. Chữ nội dung tối thiểu 14px.
- Sơ đồ cao hơn màn hình điện thoại: từng khối tự hiện khi cuộn tới (`.seq.solo`). Không đổi lại thành hiện cả sơ đồ một lúc, vì sẽ không bao giờ chạy trên điện thoại.
- Dùng `min-height: 100dvh`, không dùng `100vh` cho hero.

## Trước khi gửi Pull Request

Xem ở 1440px và 390px, bấm thử: đổi VI/EN, mở menu hamburger, mở từng case study và FAQ, chuyển các tab kiến trúc, gửi thử biểu mẫu (phải mở ứng dụng email). Cuộn từ đầu đến cuối một lần để chắc không có khối nào trống hoặc chớp.
