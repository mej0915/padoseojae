// 와인 한 잔 동작 장면 + 내 자리 물건 누르기(가장 가까운 물건이 눌리는지) 확인
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
const { chromium, devices } = createRequire(import.meta.url)('playwright');
const PORT = '4302', out = process.argv[2] || '/tmp';
const srv = spawn('npx', ['vite', 'preview', '--port', PORT, '--strictPort'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 2000));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const dev = process.argv[3] === 'pc' ? { viewport: { width: 1280, height: 800 } } : devices['iPhone 13'];
const c = await b.newContext(dev); const p = await c.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
await p.goto(`http://localhost:${PORT}/?quality=low`, { waitUntil: 'load' });
await p.waitForFunction(() => window.__s5 && window.__s5.stats().firstFrameMs !== null, null, { timeout: 90000 });
await p.waitForTimeout(1500);
// 누르기: 각 물건 중심을 눌러 맞는 것이 열리는지
const hits = await p.evaluate(() => {
  const S = window.__s5, r = document.getElementById('c').getBoundingClientRect(), got = []; const res = {};
  const pk = S.pick, keep = { ...pk };
  pk.onShell = (i) => got.push('shell' + i); pk.onNotebook = () => got.push('notebook'); pk.onCastle = () => got.push('castle'); pk.onCrab = () => got.push('crab'); pk.onBottle = () => got.push('bottle');
  const tapAt = (x, y) => { got.length = 0; const c = document.getElementById('c'); c.dispatchEvent(new PointerEvent('pointerdown', { clientX: x, clientY: y, bubbles: true, pointerId: 9 })); c.dispatchEvent(new PointerEvent('pointerup', { clientX: x, clientY: y, bubbles: true, pointerId: 9 })); return got.slice(); };
  const at = (v, y = 0.03) => { const [a, b] = S.screenOf(v.clone().setY(y)); return [a + r.left, b + r.top]; };
  res.notebook = tapAt(...at(S.notebook.position));
  res.castle = tapAt(...at(S.objects2.castle.position, 0.15));
  Object.assign(pk, keep); return res;
});
console.log('hits', JSON.stringify(hits));
await p.evaluate(() => window.__s5.act('wine'));
for (const t of (process.argv[4] || '1.5,3.3,5.1,6.4,8.4,9.05,10.3,11.6').split(',').map(Number)) {
  await p.evaluate(() => { window.__s5.ctl.paused = false; });
  await p.waitForFunction((tt) => window.__s5.motion.time >= tt, t, { timeout: 90000, polling: 20 });
  await p.evaluate(() => { window.__s5.ctl.paused = true; }); await p.waitForTimeout(250);
  const [x, y] = await p.evaluate(() => { const r = document.getElementById('c').getBoundingClientRect(); const [a, b] = window.__s5.screenOf(window.__s5.objects.seal.group.position); return [a + r.left, b + r.top].map(Math.round); });
  await p.screenshot({ path: `${out}/wine-${t}.png`, clip: { x: Math.max(0, x - 150), y: Math.max(0, y - 230), width: 300, height: 300 } });
}
console.log('errs', errs);
await b.close(); srv.kill();
