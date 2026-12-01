// 노트 형광펜 + 세로 휴대폰 넓은 화면/좌우 밀기 확인
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
const { chromium, devices } = createRequire(import.meta.url)('playwright');
const PORT = '4298', out = process.argv[2] || '/tmp';
const srv = spawn('npx', ['vite', 'preview', '--port', PORT, '--strictPort'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 2000));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
let fail = 0;
const ALL = [['iphone', devices['iPhone 13']], ['pixel', devices['Pixel 7']], ['pc', { viewport: { width: 1280, height: 800 } }]];
for (const [n, opt] of ALL.filter(([k]) => !process.argv[3] || process.argv[3].split(',').includes(k))) {
  const c = await b.newContext(opt); const p = await c.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto(`http://localhost:${PORT}/?quality=mid`, { waitUntil: 'load' });
  await p.waitForFunction(() => window.__s5 && window.__s5.stats().firstFrameMs !== null, null, { timeout: 90000 });
  await p.waitForTimeout(2500);
  const info = await p.evaluate(() => ({ cw: document.getElementById('c').clientWidth, vw: innerWidth, size: window.__s5.stats().size }));
  await p.screenshot({ path: `${out}/w-${n}-0-center.jpg`, type: 'jpeg', quality: 75 });
  const mobile = n !== 'pc';
  if (mobile) {
    // 손가락으로 오른쪽으로 밀기 → 왼쪽 부분이 보임
    const cdp = await c.newCDPSession(p);
    const swipe = async (x0, x1) => { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x0, y: 620 }] }); for (let i = 1; i <= 12; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x0 + (x1 - x0) * i / 12, y: 620 }] }); await p.waitForTimeout(16); } await p.waitForTimeout(120); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
    await swipe(60, 380); await p.waitForTimeout(700);
    info.panLeft = await p.evaluate(() => [window.__wp.pan, window.__s5.offsetX, window.__s5.virtualSize]);
    await p.screenshot({ path: `${out}/w-${n}-1-left.jpg`, type: 'jpeg', quality: 75 });
    await swipe(380, 20); await p.waitForTimeout(200); await swipe(380, 20); await p.waitForTimeout(700);
    await p.screenshot({ path: `${out}/w-${n}-2-right.jpg`, type: 'jpeg', quality: 75 });
    await swipe(60, 240); await p.waitForTimeout(700); await p.evaluate(() => { window.__wp.pan = 0; }); await p.waitForTimeout(300);
  }
  // 노트 열기
  const [x, y] = await p.evaluate(() => { const r = document.getElementById('c').getBoundingClientRect(); const [a, b] = window.__s5.screenOf(window.__s5.notebook.position.clone().setY(0.03)); return [Math.round(a + r.left), Math.round(b + r.top)]; });
  info.nb = [x, y]; console.log('step nb', x, y);
  if (mobile) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y);
  await p.waitForTimeout(700);
  info.open = await p.evaluate(() => !document.getElementById('dlg-note').hidden);
  // 형광펜: 첫 줄 앞부분을 마우스로 옆으로 쓸기
  if (!info.open) { console.log(n, 'NOT OPEN', JSON.stringify(info), await p.evaluate(() => ({ pan: window.__wp?.pan, view: window.__s5.view }))); await p.screenshot({ path: `${out}/w-${n}-x.jpg`, type: 'jpeg', quality: 70 }); fail++; await c.close(); continue; }
  const spans = await p.$$eval('#note-text span', (ss) => ss.slice(0, 12).map((s) => { const r = s.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }));
  await p.mouse.move(spans[0][0], spans[0][1]); await p.mouse.down(); for (let i = 1; i < 9; i++) await p.mouse.move(spans[i][0], spans[i][1], { steps: 2 }); await p.mouse.up();
  await p.waitForTimeout(200);
  console.log('step hl'); info.hl = await p.$$eval('#note-text span.hl', (s) => s.length);
  await p.screenshot({ path: `${out}/w-${n}-3-note.jpg`, type: 'jpeg', quality: 85 });
  console.log('step copy'); await p.click('#note-copy', { timeout: 8000 }); await p.waitForTimeout(200); await p.click('#note-close');
  await p.evaluate(() => document.getElementById('act-journal').click()); await p.waitForTimeout(400);
  info.jmarks = await p.$$eval('.jr-list mark', (s) => s.length);
  await p.screenshot({ path: `${out}/w-${n}-4-journal.jpg`, type: 'jpeg', quality: 80 });
  info.errs = errs;
  if (!info.open || !info.hl || !info.jmarks || errs.length) fail++;
  console.log(n, JSON.stringify(info));
  await c.close();
}
await b.close(); srv.kill(); process.exit(fail ? 1 : 0);
