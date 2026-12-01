import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
const { chromium } = createRequire(import.meta.url)('playwright');
// 사용법: share-config.js 에 가짜 주소(https://fake-test.supabase.co)를 넣고 vite build --outDir /tmp/dist-share 한 뒤 실행 (서버는 가짜 응답으로 대신함)
const srv = spawn('npx', ['http-server', '/tmp/dist-share', '-p', '4310', '-s'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 2500));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const c = await b.newContext({ viewport: { width: 1280, height: 800 } }); const p = await c.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
const db = [{ id: 'a1', created_at: new Date().toISOString(), kind: 'shell', nickname: '파도', title: '월든', body: '숲으로 간 이유를 오늘 알 것 같다' }], posted = [], reports = [];
await p.route('https://fake-test.supabase.co/**', async (route) => {
  const req = route.request(), u = req.url(); 
  if (u.includes('/rpc/report_note')) { reports.push(JSON.parse(req.postData())); return route.fulfill({ status: 204, body: '' }); }
  if (req.method() === 'POST') { const n = JSON.parse(req.postData()); posted.push(n); db.unshift({ id: 'n' + posted.length, created_at: new Date().toISOString(), ...n }); return route.fulfill({ status: 201, body: '' }); }
  return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(db) });
});
await p.goto('http://localhost:4310/?quality=low', { waitUntil: 'load' });
await p.waitForFunction(() => window.__s5 && window.__s5.stats().firstFrameMs !== null, null, { timeout: 90000 });
await p.waitForTimeout(1500);
const beach = await p.evaluate(() => window.__s5.otherShells.map((o) => [o.who, o.title, o.sample]));
// 내 조개 쪽지 + 모두에게 보이기
await p.evaluate(() => window.__s5.pick.onShell(0)); await p.waitForTimeout(600);
await p.check('#share-on'); await p.fill('#share-nick', '은빛물범'); await p.fill('#shell-title', '데미안'); await p.fill('#shell-text', '알을 깨고 나오는 중');
await p.screenshot({ path: '/tmp/share-1-write.jpg', type: 'jpeg', quality: 80 });
await p.click('#shell-ok'); await p.waitForTimeout(800);
// 다른 사람 쪽지 열고 신고
await p.evaluate(() => window.__s5.pick.onOther(window.__s5.otherShells[0])); await p.waitForTimeout(400);
const who = await p.textContent('#shell-who'); const repVis = await p.isVisible('#shell-report');
await p.screenshot({ path: '/tmp/share-2-other.jpg', type: 'jpeg', quality: 80 });
await p.click('#shell-report'); await p.waitForTimeout(600); console.error('after', await p.evaluate(() => [document.getElementById('dlg-shell').hidden, localStorage.getItem('padoseojae.reported'), document.getElementById('shell-report').textContent]));
// 모두의 쪽지 목록
await p.evaluate(() => document.getElementById('act-journal').click()); await p.waitForTimeout(300);
await p.click('#jr-shared'); await p.waitForTimeout(800);
const listN = await p.$$eval('#sh-list li', (l) => l.length);
await p.screenshot({ path: '/tmp/share-3-list.jpg', type: 'jpeg', quality: 80 });
console.log(JSON.stringify({ beach, posted, who, repVis, reports, listN, errs }));
await b.close(); srv.kill();
