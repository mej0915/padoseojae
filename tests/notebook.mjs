// 누군가 두고 간 노트: 자리 화면에서 노트가 보이는지, 누르면 구절 쪽지가 열리고 넘기기·옮겨 적기가 되는지 확인
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
const { chromium, devices } = createRequire(import.meta.url)('playwright');
const PORT = '4297', out = process.argv[2] || '/tmp';
const srv = spawn('npx', ['vite', 'preview', '--port', PORT, '--strictPort'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 2000));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
let fail = 0;
for (const [n, opt] of [['pc', { viewport: { width: 1280, height: 800 } }], ['iphone', devices['iPhone 13']], ['pixel', devices['Pixel 7']]]) {
  const c = await b.newContext(opt); const p = await c.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto(`http://localhost:${PORT}/?quality=mid`, { waitUntil: 'load' });
  await p.waitForFunction(() => window.__s5 && window.__s5.stats().firstFrameMs !== null, null, { timeout: 90000 });
  await p.waitForTimeout(2500);
  await p.screenshot({ path: `${out}/nb-${n}-0-beach.jpg`, type: 'jpeg', quality: 80 });
  const [x, y] = await p.evaluate(() => window.__s5.screenOf(window.__s5.notebook.position.clone().setY(0.03)).map(Math.round));
  await p.screenshot({ path: `${out}/nb-${n}-1-zoom.png`, clip: { x: Math.max(0, x - 120), y: Math.max(0, y - 90), width: 240, height: 160 } });
  if (n === 'pc') await p.mouse.click(x, y); else await p.touchscreen.tap(x, y);
  await p.waitForTimeout(600);
  const open1 = await p.evaluate(() => !document.getElementById('dlg-note').hidden);
  await p.screenshot({ path: `${out}/nb-${n}-2-open.jpg`, type: 'jpeg', quality: 85 });
  const first = await p.textContent('#note-src');
  await p.click('#note-next'); await p.waitForTimeout(700);
  const second = await p.textContent('#note-src');
  await p.screenshot({ path: `${out}/nb-${n}-3-next.jpg`, type: 'jpeg', quality: 85 });
  await p.click('#note-copy'); await p.waitForTimeout(300);
  const saved = await p.evaluate(() => window.__ui.journal.all.filter((e) => e.kind === 'quote').length);
  await p.click('#note-close'); await p.waitForTimeout(200);
  await p.click('#act-journal').catch(() => p.evaluate(() => document.getElementById('act-journal').click())); await p.waitForTimeout(400);
  await p.screenshot({ path: `${out}/nb-${n}-4-journal.jpg`, type: 'jpeg', quality: 85 });
  const ok = open1 && first !== second && saved === 1 && !errs.length;
  if (!ok) fail++;
  console.log(n, { tap: [x, y], open1, first, second, saved, errs });
  await c.close();
}
await b.close(); srv.kill(); process.exit(fail ? 1 : 0);
