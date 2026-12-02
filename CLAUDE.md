# 2cStuTeam portfolio (hướng dẫn cho Claude Code)

Bạn đang làm việc trong **trang portfolio công khai** của team 2cStuTeam. Chủ repo là `levanduandut`. Người đang sửa có thể là người cộng tác khác, nhưng **ý đồ thiết kế và nội dung thuộc về chủ repo**. Việc của bạn là làm đúng yêu cầu được giao mà **không làm hỏng trang và không đổi ý đồ**.

@AGENTS.md
@docs/UI-RULES.md
@docs/CODE-RULES.md

## Cách làm việc với người dùng

- Trả lời bằng tiếng Việt, ngắn gọn. Code và tên biến bằng tiếng Anh.
- **Làm đúng và chỉ đúng việc được yêu cầu.** Không tự đổi thiết kế, màu, thứ tự thẻ, tên team, câu chữ, email.
- Nếu yêu cầu **mâu thuẫn với một trong 10 điều tuyệt đối không được phá** (xem AGENTS.md), dừng lại và nói rõ điều nào bị phá, hỏi lại. Đừng im lặng làm theo, cũng đừng im lặng bỏ qua.
- Việc nào thuộc "quyết định của chủ repo" (xem `.claude/rules/owner-decisions.md`), hãy nhắc người dùng hỏi chủ repo trước.
- Hook sẽ tự chạy `scripts/check.mjs` sau mỗi lần sửa `index.html`. Có lỗi thì sửa ngay, đừng bỏ qua.
- Sửa xong, **báo trung thực**: đã kiểm tra gì (desktop 1440, mobile 390), chưa kiểm tra gì. Không nói "xong" khi chưa chạy check và chưa xem hiển thị.

## Lệnh có sẵn

- `/check`: chạy kiểm tra tự động và giải thích lỗi.
- `/add-project`: thêm một dự án (thẻ website, thẻ app hoặc case study) đúng khuôn.
- `/preflight`: danh sách kiểm tra trước khi mở Pull Request.
- Agent `portfolio-reviewer`: rà soát thay đổi so với quy tắc, chỉ đọc, không sửa.
