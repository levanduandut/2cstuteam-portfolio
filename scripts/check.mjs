#!/usr/bin/env node
// Kiểm tra tự động cho trang portfolio. Chạy: node scripts/check.mjs
// Thoát 0 nếu OK, 1 nếu có lỗi. Chỉ bắt lỗi máy đọc được, vẫn phải xem bằng mắt ở 1440px và 390px.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
const errors = [];
const warns = [];
const fail = (m) => errors.push(m);
const warn = (m) => warns.push(m);
const line = (idx) => html.slice(0, idx).split('\n').length;

// 1. Cú pháp JavaScript trong <script> inline
const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
if (!inline.length) fail('Không tìm thấy khối <script> inline.');
inline.forEach((m, i) => { try { new Function(m[1]); } catch (e) { fail(`Lỗi cú pháp JS (khối ${i + 1}): ${e.message}`); } });

// 2. Thẻ cân bằng
for (const tag of ['div', 'section', 'article', 'ul', 'ol', 'button', 'form', 'nav', 'header', 'footer']) {
  const o = (html.match(new RegExp(`<${tag}[\\s>]`, 'g')) || []).length;
  const c = (html.match(new RegExp(`</${tag}>`, 'g')) || []).length;
  if (o !== c) fail(`Thẻ <${tag}> không cân bằng: mở ${o}, đóng ${c}.`);
}

// 3. Dấu gạch dài bị cấm
for (const ch of ['—', '–']) {
  let i = html.indexOf(ch);
  while (i !== -1) { fail(`Dòng ${line(i)}: có dấu gạch dài "${ch}". Dùng dấu phẩy, hai chấm hoặc gạch nối "-".`); i = html.indexOf(ch, i + 1); }
}

// 4. Song ngữ: số span vi và en phải bằng nhau
const vi = (html.match(/class="vi"/g) || []).length;
const en = (html.match(/class="en"/g) || []).length;
if (vi !== en) fail(`Song ngữ lệch: ${vi} chữ tiếng Việt nhưng ${en} chữ tiếng Anh. Mỗi chữ phải có đủ cặp vi và en.`);
// span vi phải đi liền span en
for (const m of html.matchAll(/<span class="vi">[\s\S]*?<\/span>(?!\s*<span class="en">)/g)) {
  // cho phép span vi lồng span khác: chỉ báo khi sau khối không có en trong 400 ký tự
  const tail = html.slice(m.index, m.index + m[0].length + 400);
  if (!/class="en"/.test(tail)) fail(`Dòng ${line(m.index)}: <span class="vi"> không có <span class="en"> đi kèm.`);
}

// 5. Đường dẫn: không dùng tuyệt đối, ảnh phải tồn tại, ảnh thừa
for (const m of html.matchAll(/(?:src|href)="\/(?!\/)[^"]*"/g)) fail(`Dòng ${line(m.index)}: đường dẫn tuyệt đối ${m[0]}. Dùng đường dẫn tương đối (trang chạy dưới /2cstuteam-portfolio/).`);
const refs = new Set([...html.matchAll(/portfolio-assets\/[^"')\s]+/g)].map((m) => m[0]));
for (const r of refs) if (!existsSync(join(root, r))) fail(`Thiếu file ảnh: ${r}`);
const walk = (d) => readdirSync(join(root, d)).flatMap((f) => statSync(join(root, d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]);
for (const f of walk('portfolio-assets')) {
  if (!refs.has(f)) warn(`Ảnh không dùng: ${f} (xóa đi cho gọn repo).`);
  else if (statSync(join(root, f)).size > 600 * 1024) warn(`Ảnh quá nặng (${Math.round(statSync(join(root, f)).size / 1024)} KB): ${f}`);
}
for (const f of ['favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', '.nojekyll']) if (!existsSync(join(root, f))) fail(`Thiếu file bắt buộc: ${f}`);

// 6. Id menu và các mục bắt buộc
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
for (const m of html.matchAll(/href="#([^"]+)"/g)) if (!ids.has(m[1])) fail(`Dòng ${line(m.index)}: link #${m[1]} không trỏ tới id nào.`);
for (const id of ['top', 'hero', 'websites', 'apps', 'cases', 'skills', 'architecture', 'patterns', 'engage', 'faq', 'contact', 'briefForm', 'menuBtn', 'navLinks']) if (!ids.has(id)) fail(`Thiếu id bắt buộc: #${id}`);

// 7. Các điều cấm
const css = (html.match(/<style>([\s\S]*?)<\/style>/) || [, ''])[1];
const bf = [...css.matchAll(/backdrop-filter/g)].length;
if (bf > 2) fail(`backdrop-filter xuất hiện ${bf} lần (chỉ thanh menu .nav được dùng, 2 lần gồm tiền tố -webkit-). Gây chớp trên phần tử chuyển động.`);
for (const m of css.matchAll(/([^{}]*)\{[^{}]*(?<!backdrop-)filter:\s*blur\([^}]*\}/g)) fail(`CSS: filter: blur() trong "${m[1].trim().slice(0, 60)}". Dùng radial-gradient thay cho làm mờ.`);
if (/prefers-color-scheme:\s*dark/.test(html)) fail('Có prefers-color-scheme: dark. Trang chỉ dùng giao diện sáng.');
if (/addEventListener\(\s*['"]scroll['"]/.test(html)) fail("Có addEventListener('scroll'). Dùng IntersectionObserver hoặc CSS.");
if (/animation-timeline:\s*--pan|view-timeline-name/.test(html)) fail('Phát hiện cuộn ghim/cuộn ngang kiểu cũ (view-timeline). Không được giữ cuộn người dùng.');
if (!/prefers-reduced-motion/.test(css)) fail('Thiếu khối @media (prefers-reduced-motion).');
if (/<meta[^>]+viewport/.test(html) === false) fail('Thiếu thẻ meta viewport.');
if (/(?:min-)?height:\s*100vh/.test(css)) warn('CSS dùng 100vh. Hero nên dùng 100dvh.');
for (const w of [/texas\s*roadhouse/i, /texasroadhouse/i, /txrh/i, /freelance/i, /hợp đồng giao khoán/i]) {
  const m = html.match(w); if (m) fail(`Từ khóa không được xuất hiện trên trang công khai: "${m[0]}" (dòng ${line(html.search(w))}).`);
}
// màu nhấn cũ
const old = html.match(/#CC4118|204,\s*65,\s*24/i); if (old) fail(`Còn màu cam cũ (${old[0]}). Màu nhấn duy nhất là #0B7A53.`);
if (!/--accent:\s*#0B7A53/i.test(css)) fail('--accent phải là #0B7A53.');
if (!/var TEAM_NAME = '2cStuTeam'/.test(html)) warn("TEAM_NAME không còn là '2cStuTeam'. Chỉ đổi khi chủ repo yêu cầu.");
// Ảnh: alt
for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) fail(`Dòng ${line(m.index)}: <img> thiếu alt.`);
// Link ngoài mở tab mới phải có rel
for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) if (!/rel="[^"]*noopener/.test(m[0])) fail(`Dòng ${line(m.index)}: link target="_blank" thiếu rel="noopener".`);
// Link cửa hàng giả
for (const m of html.matchAll(/<a\b[^>]*href="#"[^>]*>/g)) fail(`Dòng ${line(m.index)}: link href="#" rỗng. Bỏ nút nếu chưa có link thật.`);

// Kết quả
warns.forEach((w) => console.log('  cảnh báo: ' + w));
if (errors.length) { console.log(`\nFAIL (${errors.length} lỗi)`); errors.forEach((e) => console.log('  lỗi: ' + e)); process.exit(1); }
console.log(`\nOK (${warns.length} cảnh báo)`);
