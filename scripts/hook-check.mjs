#!/usr/bin/env node
// Hook của Claude Code: sau khi AI sửa index.html thì tự chạy scripts/check.mjs.
// Có lỗi thì in ra stderr và thoát 2, Claude sẽ nhận được thông báo và phải sửa.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

let input = {};
try { input = JSON.parse(readFileSync(0, 'utf8')); } catch { process.exit(0); }
const file = (input.tool_input && (input.tool_input.file_path || input.tool_input.path)) || '';
if (!/index\.html$/.test(file)) process.exit(0);

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const r = spawnSync(process.execPath, [join(root, 'scripts', 'check.mjs')], { encoding: 'utf8' });
if (r.status !== 0) {
  process.stderr.write('scripts/check.mjs báo lỗi sau khi sửa index.html. Sửa hết lỗi dưới đây rồi mới làm tiếp:\n' + r.stdout + r.stderr);
  process.exit(2);
}
process.exit(0);
