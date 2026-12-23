// Sinh tokens.css từ tokens.json. Chạy: node design-tokens/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const tokens = JSON.parse(readFileSync(new URL('tokens.json', import.meta.url), 'utf8'));
const PREFIX = '--gt-';
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const fail = (msg) => { throw new Error(msg); };

// Trải cây JSON thành danh sách phẳng: "semantics.surface.brand.cta" -> token
const flat = new Map();
(function walk(node, path) {
  if ('$value' in node) return flat.set(path.join('.'), node);
  for (const [k, v] of Object.entries(node)) if (!k.startsWith('$')) walk(v, [...path, k]);
})(tokens, []);

const aliasOf = (v) => (typeof v === 'string' && v.match(/^\{(.+)\}$/)?.[1]) || null;
// Tên biến CSS bỏ tên bộ ở đầu: semantics.surface.brand.cta -> --gt-surface-brand-cta
const cssName = (path) => PREFIX + path.split('.').slice(1).map(slug).join('-');
const cssValue = (path, v) => {
  const alias = aliasOf(v);
  if (alias) return flat.has(alias) ? `var(${cssName(alias)})` : fail(`${path} trỏ tới "${alias}" nhưng không có token này`);
  return Array.isArray(v) ? v.map((f) => (/ /.test(f) ? `"${f}"` : f)).join(', ') : v;
};

const sets = {};
const dark = [];
const seen = new Map();
for (const [path, t] of flat) {
  const name = cssName(path);
  if (seen.has(name)) fail(`Trùng tên ${name}: ${seen.get(name)} và ${path}`);
  seen.set(name, path);
  (sets[path.split('.')[0]] ??= []).push(`  ${name}: ${cssValue(path, t.$value)};`);
  const d = t.$extensions?.modes?.dark;
  if (d) dark.push(`  ${name}: ${cssValue(path, d.$value)};`);
}
// Token component trỏ về semantics bằng var(). Khai báo lại ở mode dark để giá trị được tính theo mode đó.
const themed = sets.components.join('\n');

writeFileSync(new URL('tokens.css', import.meta.url), `/* Tự sinh từ tokens.json bằng build.mjs. Đừng sửa tay. */
:root {
${Object.entries(sets).map(([set, l]) => `  /* ${set} */\n${l.join('\n')}`).join('\n\n')}
}

/* Mode dark: đặt data-theme="dark" trên <html> hoặc trên một khối bất kỳ */
[data-theme="dark"] {
${dark.join('\n')}

${themed}
}
`);
console.log(`tokens.css: ${seen.size} biến, ${dark.length} biến đổi ở mode dark`);
