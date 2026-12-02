# 2cStuTeam portfolio: đọc file này trước khi sửa

Trang portfolio một trang, song ngữ Việt/Anh của team 2cStuTeam. Mục đích: **gây ấn tượng với khách hàng và bên mời thầu**, nên trang phải đẹp, đúng sự thật và không được hỏng.
Trang này **công khai** trên GitHub Pages: https://levanduandut.github.io/2cstuteam-portfolio/

Chi tiết nằm ở hai tài liệu, đọc cả hai trước khi sửa giao diện hoặc mã:

- [docs/UI-RULES.md](docs/UI-RULES.md): quy tắc giao diện, màu, chuyển động, mobile.
- [docs/CODE-RULES.md](docs/CODE-RULES.md): cấu trúc file, cách thêm thẻ dự án, song ngữ, ảnh, git.

## 10 điều tuyệt đối không được phá

1. **Không đưa thông tin bảo mật lên trang.** Không tên khách hàng bị ràng buộc NDA (đặc biệt không nhắc Texas Roadhouse), không hợp đồng, không giá, không timeline, không số điện thoại hay email cá nhân của người khác. Repo công khai, mọi thứ commit lên đều ai cũng đọc được.
2. **Không bịa.** Không thêm logo khách, lời nhận xét, số liệu, giải thưởng, chứng chỉ khi chưa có dữ liệu thật. Phần **Kiến trúc của chúng tôi** (sáu kiến trúc) được chủ repo chọn trình bày là kiến trúc team đang áp dụng, nhãn "Đang áp dụng". **Không đổi lại thành "mẫu tham chiếu" hay "tham khảo"**, không tự thêm nhãn "một phần" hay "chỉ tham khảo".
3. **Giao diện sáng, một màu nhấn xanh lá `#0B7A53`.** Không thêm dark mode, không thêm màu nhấn thứ hai. Riêng thẻ app giữ màu thương hiệu của từng icon (biến `--c`).
4. **Không giữ cuộn, không ghim màn hình khi cuộn** (scroll hijack, pin, scroll ngang bị chiếm cuộn dọc). Người dùng đã từng không cuộn xuống được và rất khó chịu. Cuộn dọc luôn đi qua bình thường.
5. **Không dùng dấu gạch dài `—` hoặc `–`** ở bất kỳ chữ nào trên trang. Dùng dấu phẩy, dấu hai chấm, hoặc gạch nối `-`.
6. **Mọi chữ hiển thị phải có cả tiếng Việt và tiếng Anh** (`<span class="vi">` và `<span class="en">`). Thiếu một bên là lỗi.
7. **Không dùng `backdrop-filter` hay `filter: blur()` trên phần tử đang chuyển động, nghiêng hoặc hiện dần.** Đã gây chớp, mất chữ. Chỉ thanh menu trên cùng được dùng `backdrop-filter`.
8. **Mobile 390px không được tràn ngang**, menu hamburger phải dùng được, hiệu ứng phải chạy được trên điện thoại.
9. **Tôn trọng `prefers-reduced-motion`.** Mọi animation mới phải có nhánh tắt cho người bật giảm chuyển động.
10. **Chạy `node scripts/check.mjs` trước khi đẩy.** Lệnh báo lỗi thì không đẩy.

## Quy trình làm việc

1. Tạo nhánh mới từ `main`, không sửa thẳng vào `main`: `git switch -c ten-viec-ban-lam`.
2. Sửa nhỏ, từng việc một. Mở trang bằng `python3 -m http.server 8000` rồi xem ở 1440px và 390px (cả hai).
3. `node scripts/check.mjs` phải hiện `OK`.
4. Đẩy nhánh và mở Pull Request. **Chủ repo (levanduandut) xem và gộp**. Gộp vào `main` nghĩa là lên trang thật sau khoảng một phút.
5. Không xóa, đổi tên hay sắp xếp lại nội dung (thứ tự thẻ, tên team, màu, câu chữ) khi chưa được chủ repo đồng ý. Đó là ý đồ của chủ repo, không phải lỗi.

## Nếu bạn là AI agent

- Chỉ làm đúng việc được giao, **không tự "cải thiện" thiết kế, màu, bố cục hay câu chữ**.
- Không đổi thứ tự các thẻ Website và App, không đổi tên team, không đổi email.
- Không thêm thư viện hay script bên ngoài. Hiện chỉ có ba nguồn: Lenis và Phosphor Icons (unpkg, ghim phiên bản), Simple Icons (logo công nghệ).
- Khi không chắc chắn, hỏi chủ repo thay vì đoán.
