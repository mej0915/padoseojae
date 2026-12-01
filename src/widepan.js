// 세로 휴대폰에서도 패드 가로 화면처럼 해변 전체 구도를 그린다(그림판을 4:3로 넓게).
// 화면 밖으로 나간 양옆은 손가락으로 좌우로 밀어서 본다. 내 자리 화면에서만 (둘러보기·가까이 보기는 원래대로).
const ASPECT = 4 / 3;
export function createWidePan(S, canvas, { onFirstWide } = {}) {
  const R = S.renderer, PR0 = R.getPixelRatio();   // 넓게 그릴 때는 화소 밀도를 조금 낮춰 폰이 버거워하지 않게
  let lockW = 0, lockH = 0;
  let active = false, pan = 0, max = 0, drag = null, vel = 0, raf = 0, told = false;
  const clamp = (v) => Math.max(-max, Math.min(max, v));
  const apply = () => { canvas.style.transform = active ? `translateX(calc(-50% + ${pan.toFixed(1)}px))` : ''; };
  function size() {
    const app = canvas.parentElement, vw = app.clientWidth || innerWidth, vh = app.clientHeight || innerHeight;
    // 주소창이 나타났다 사라질 때(높이만 조금 바뀜)는 폭을 그대로 둬서 화면이 늘었다 줄었다 하지 않게 한다
    if (vw !== lockW || Math.abs(vh - lockH) > vh * 0.2) { lockW = vw; lockH = vh; } else lockH = Math.max(lockH, vh);
    const want = vw / vh < 1 && S.view === 'seat', w = want ? Math.round(lockH * ASPECT) : 0;
    const was = canvas.style.width;
    active = want; max = want ? Math.max(0, (w - vw) / 2) : 0; pan = clamp(pan);
    canvas.style.width = want ? w + 'px' : ''; apply();
    R.setPixelRatio(want ? Math.min(PR0, 1.25) : PR0);
    if (canvas.style.width !== was) { dispatchEvent(new Event('resize')); if (want && !told) { told = true; onFirstWide?.(); } }
  }
  const fling = () => { vel *= 0.92; pan = clamp(pan + vel); apply(); if (Math.abs(vel) > 0.3 && Math.abs(pan) < max) raf = requestAnimationFrame(fling); };
  canvas.addEventListener('pointerdown', (e) => { if (!active) return; cancelAnimationFrame(raf); drag = { id: e.pointerId, x: e.clientX, p: pan, lx: e.clientX, t: performance.now() }; vel = 0; });
  addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const now = performance.now(), dt = Math.max(1, now - drag.t); vel = vel * 0.6 + ((e.clientX - drag.lx) / dt) * 16 * 0.4; drag.lx = e.clientX; drag.t = now;
    pan = clamp(drag.p + (e.clientX - drag.x)); apply();
  });
  const up = (e) => { if (!drag || e.pointerId !== drag.id) return; const idle = performance.now() - drag.t; drag = null; if (idle < 80 && Math.abs(vel) > 1) raf = requestAnimationFrame(fling); };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  addEventListener('resize', size); addEventListener('orientationchange', () => setTimeout(size, 200));
  size();
  return { size, get pan() { return pan; }, set pan(v) { pan = clamp(v); apply(); }, get max() { return max; }, get active() { return active; } };
}
