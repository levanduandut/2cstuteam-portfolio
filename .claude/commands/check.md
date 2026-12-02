---
description: Chạy kiểm tra tự động trang portfolio và giải thích lỗi
allowed-tools: Bash(node scripts/check.mjs)
---

Chạy `node scripts/check.mjs`.

- Nếu `OK`: báo ngắn gọn, nhắc rằng script chỉ bắt lỗi máy đọc được và vẫn cần xem hiển thị ở 1440px và 390px.
- Nếu `FAIL`: liệt kê từng lỗi, nói nguyên nhân, **sửa từng lỗi** theo `docs/UI-RULES.md` và `docs/CODE-RULES.md`, rồi chạy lại cho đến khi `OK`. Không sửa script kiểm tra để lỗi biến mất.
