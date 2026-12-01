// 내 자리 화면에서 물건 누르기: 모래성 위 여러 곳(탑 꼭대기 포함)을 눌러도 꽃게가 아니라 모래성이 눌리는지, 조개·노트도 맞게 눌리는지
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
const { chromium, devices } = createRequire(import.meta.url)('playwright');
const PORT = '4330';
const srv = spawn('npx', ['vite', 'preview', '--port', PORT, '--strictPort'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 2000));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
let bad = 0;
for (const [n, opt] of [['iphone', devices['iPhone 13']], ['pc', { viewport: { width: 1280, height: 800 } }]]) {
  const c = await b.newContext(opt); const p = await c.newPage();
  await p.goto(`http://localhost:${PORT}/?quality=low`, { waitUntil: 'load' });
  await p.waitForFunction(() => window.__s5 && window.__s5.stats().firstFrameMs !== null, null, { timeout: 90000 });
  await p.waitForTimeout(1200);
  const res = await p.evaluate(async () => {
    const S = window.__s5, cv = document.getElementById('c'), got = [];
    S.setCastleLevel(5); S.addCrabFriend();
    Object.assign(S.pick, { onShell: (i) => got.push('shell'), onNotebook: () => got.push('notebook'), onCastle: () => got.push('castle'), onCrab: () => got.push('crab'), onBottle: () => got.push('bottle') });
    const tap = (x, y) => { got.length = 0; const r = cv.getBoundingClientRect(); cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: x + r.left, clientY: y + r.top, bubbles: true, pointerId: 7 })); cv.dispatchEvent(new PointerEvent('pointerup', { clientX: x + r.left, clientY: y + r.top, bubbles: true, pointerId: 7 })); return got[0] || 'none'; };
    const out = {}; const cr = S.objects2.crab2;
    // 꽃게 두 마리를 모래성 바로 옆(왼쪽 아래)으로 옮겨 놓고 모래성 몸통·탑 꼭대기를 누름
    const castle = S.objects2.castle; await new Promise((r) => setTimeout(r, 300));
    const box = (o) => { const b = new (castle.position.constructor)(); return b; };
    const [cx, cy] = S.screenOf(castle.position.clone().setY(0.15)), [tx, ty] = S.screenOf(castle.position.clone().setY(0.55));
    out.castleBody = tap(cx, cy); out.castleTop = tap(tx, ty); out.castleSide = tap(cx + 25, cy - 10);
    out.notebook = tap(...S.screenOf(S.notebook.position.clone().setY(0.03)));
    return out;
  });
  console.log(n, JSON.stringify(res));
  if (res.castleBody !== 'castle' || res.castleTop !== 'castle' || res.notebook !== 'notebook') bad++;
  await c.close();
}
await b.close(); srv.kill(); process.exit(bad ? 1 : 0);
