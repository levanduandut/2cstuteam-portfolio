#!/usr/bin/env node
// Hook của Claude Code (PreToolUse, Bash): chặn các lệnh git làm hỏng bản chạy thật.
import { readFileSync } from 'node:fs';
let input = {};
try { input = JSON.parse(readFileSync(0, 'utf8')); } catch { process.exit(0); }
const cmd = (input.tool_input && input.tool_input.command) || '';
const rules = [
  [/git\s+push\b[^\n;&|]*(--force|-f\b|--force-with-lease)/, 'Không được force push.'],
  [/git\s+push\b[^\n;&|]*\b(origin\s+)?(HEAD:)?main\b/, 'Không đẩy thẳng lên main. Tạo nhánh, đẩy nhánh và mở Pull Request để chủ repo gộp.'],
  [/git\s+reset\s+--hard\s+origin/, 'Không reset --hard về origin khi chưa hỏi chủ repo.'],
  [/gh\s+repo\s+(delete|edit|rename|archive)/, 'Không đổi, xóa hay đổi tên repo.'],
  [/gh\s+api\b[^\n;&|]*(collaborators|invitations|pages)/, 'Không đổi người cộng tác hay cấu hình Pages.'],
  [/rm\s+-rf?\s+(\.git|\/|~)/, 'Lệnh xóa nguy hiểm.'],
];
for (const [re, msg] of rules) if (re.test(cmd)) { process.stderr.write(`Bị chặn: ${msg}\nXem AGENTS.md, mục "Quy trình làm việc".\n`); process.exit(2); }
process.exit(0);
