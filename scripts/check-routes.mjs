// 自检：server/ 下每个接口都已在 api/index.js 注册。用法：node scripts/check-routes.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');
const index = fs.readFileSync(path.join(root, 'api', 'index.js'), 'utf8');
const files = fs.readdirSync(path.join(root, 'server'), { recursive: true })
  .map((f) => f.replaceAll('\\', '/'))
  .filter((f) => f.endsWith('.js') && !path.basename(f).startsWith('_'));

for (const f of files) {
  const name = f.slice(0, -3);
  const v = index.split('\n').find((l) => l.endsWith(` from '../server/${f}';`))?.split(' ')[1];
  assert(v, `${f} 没有在 api/index.js import`);
  if (!f.includes('[')) assert(index.includes(v === name ? `\n  ${v},\n` : `\n  '${name}': ${v},\n`), `${f} 没有加进 ROUTES`);
}
console.log(`ok: ${files.length} 个接口`);
