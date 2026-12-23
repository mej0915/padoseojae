// 세로 휴대폰에서도 패드 가로 화면처럼 해변 전체 구도를 잡는다(가상 화면을 4:3로 넓게).
// 실제로는 휴대폰 화면에 보이는 부분만 그리고(화질·속도는 예전 세로 화면 그대로), 손가락으로 좌우로 밀면 보이는 부분이 옆으로 옮겨 간다.
// - 가상 화면 폭은 휴대폰을 돌릴 때(가로 폭이 바뀔 때)만 다시 정한다. 주소창·글자판이 들락날락해도 구도가 바뀌지 않는다.
// - 둘러보기 화면에서는 끌기가 시점 이동이라 밀기는 쉰다.
// - 켠 지 10초 뒤부터, 초당 화면 수가 계속 모자라면 화소 밀도를 조금씩 낮추고 여유가 생기면 되돌린다.
const ASPECT = 4 / 3, DEAD = 10;
export function createWidePan(S, canvas, { onFirstWide, fixedRes = false } = {}) {
  const R = S.renderer, PR0 = R.getPixelRatio();
  let adapt = 1;
  const setPR = () => { const want = Math.max(0.5, PR0 * adapt); if (Math.abs(R.getPixelRatio() - want) > 0.01) { R.setPixelRatio(want); return true; } return false; };
  let slow = 0, fast = 0; const t0 = performance.now();
  setInterval(() => {
    if (fixedRes || document.visibilityState !== 'visible' || performance.now() - t0 < 10000) return;   // 녹화 모드: 영상 중간에 해상도가 바뀌지 않게 고정 const st = S.stats(), cap = st.fpsCap || 30, f = st.fps;
    if (f && f < cap * 0.75) { fast = 0; if (++slow >= 3 && adapt > 0.6) { adapt = Math.max(0.6, adapt * 0.85); slow = 0; if (setPR()) dispatchEvent(new Event('resize')); } }
    else if (f >= cap * 0.95) { slow = 0; if (++fast >= 15 && adapt < 1) { adapt = Math.min(1, adapt / 0.9); fast = 0; if (setPR()) dispatchEvent(new Event('resize')); } }
    else { slow = 0; fast = 0; }
  }, 2000);

  let lockW = 0, lockH = 0, active = false, pan = 0, max = 0, drag = null, vel = 0, raf = 0, told = false;
  const clamp = (v) => Math.max(-max, Math.min(max, v));
  const apply = () => { if (active) S.setOffsetX(max - pan); };   // pan>0: 왼쪽을 봄
  const canPan = () => active && S.view !== 'bird';
  function size() {
    const app = canvas.parentElement, vw = app.clientWidth || innerWidth, vh = app.clientHeight || innerHeight;
    if (vw !== lockW) { lockW = vw; lockH = vh; } else lockH = Math.max(lockH, vh);
    const want = vw / lockH < 1, w = want ? Math.round(lockH * ASPECT) : 0;
    active = want; max = want ? Math.max(0, (w - vw) / 2) : 0; pan = clamp(pan);
    S.setVirtual(w);
    if (S.view === 'bird' && pan) goCenter(); else apply();
    if (want && !told) { told = true; onFirstWide?.(); }
  }
  function goCenter() { cancelAnimationFrame(raf); const from = pan, t1 = performance.now(); const step = () => { const k = Math.min(1, (performance.now() - t1) / 500), e = k * k * (3 - 2 * k); pan = from * (1 - e); apply(); if (k < 1) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); }
  const fling = () => { vel *= 0.92; pan = clamp(pan + vel); apply(); if (Math.abs(vel) > 0.3 && Math.abs(pan) < max) raf = requestAnimationFrame(fling); };
  canvas.addEventListener('pointerdown', (e) => { if (!canPan()) return; cancelAnimationFrame(raf); drag = { id: e.pointerId, x: e.clientX, p: pan, lx: e.clientX, t: performance.now(), on: false }; vel = 0; });
  addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (!drag.on) { if (Math.abs(dx) < DEAD) return; drag.on = true; drag.x += Math.sign(dx) * DEAD; }   // 손가락이 살짝 떨리는 정도로는 움직이지 않게 (누르기와 헷갈리지 않게)
    const now = performance.now(), dt = Math.max(1, now - drag.t); vel = vel * 0.6 + ((e.clientX - drag.lx) / dt) * 16 * 0.4; drag.lx = e.clientX; drag.t = now;
    pan = clamp(drag.p + (e.clientX - drag.x)); apply();
  });
  const up = (e) => { if (!drag || e.pointerId !== drag.id) return; const idle = performance.now() - drag.t, on = drag.on; drag = null; if (on && idle < 80 && Math.abs(vel) > 1) raf = requestAnimationFrame(fling); };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  addEventListener('resize', size); addEventListener('orientationchange', () => setTimeout(size, 200));
  size();
  return { get adapt() { return adapt; }, size, get pan() { return pan; }, set pan(v) { pan = clamp(v); apply(); }, get max() { return max; }, get active() { return active; } };
}
