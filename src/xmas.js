// 크리스마스 에디션 시안 (?xmas=snow | tree | lights). 전부 코드로 만든 3D, 그림책 재질(paint.js).
import * as THREE from 'three';
import { paintMat, addOutline } from './paint.js';

const LINE = '#7c573f';
const mesh = (geo, color, o = {}, line = 0.005) => {
  const m = new THREE.Mesh(geo, paintMat(color, { grain: 14, grainAmt: 0.16, rim: 0.25, ...o }));
  m.castShadow = true; if (line) addOutline(m, o.line || LINE, line, 16);
  return m;
};
const rng = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
const BULBS = ['#ff6b5e', '#ffd36a', '#7fd6ff', '#9df0a6', '#ffa8d8'];


/** 산타 모자: 머리를 감싸는 빨간 몸통이 뒤로 축 늘어지고 끝에 흰 방울, 아래는 복슬한 흰 털 단 */
const PROFILE = [[0.266, 0.07], [0.258, 0.15], [0.232, 0.23], [0.18, 0.30], [0.1, 0.35], [0.0, 0.37]];
function headR(y) {
  if (y <= PROFILE[0][1]) return PROFILE[0][0];
  for (let i = 1; i < PROFILE.length; i++) { const [r1, y1] = PROFILE[i], [r0, y0] = PROFILE[i - 1]; if (y <= y1) { const t = (y - y0) / (y1 - y0); return r0 + (r1 - r0) * t; } }
  return 0;
}
export function createSantaHat() {
  const g = new THREE.Group(); g.name = 'santa';
  const Y0 = 0.2, TOP = 0.78, BEND = 0.3;
  const bend = (x, y, z) => { if (y <= BEND) return [x, y, z]; const k = (y - BEND) / (TOP - BEND); return [x + k * k * 0.05, y - k * k * 0.2, z + k * k * 0.3]; };
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24, y = Y0 + (TOP - Y0) * t;
    const r = y < 0.37 ? Math.max(headR(y) + 0.045, (headR(Y0) + 0.045) * (1 - t) * 1.02) : (headR(0.32) + 0.045) * Math.pow(1 - (y - 0.37) / (TOP - 0.37), 1.15) * 0.95 + 0.004;
    pts.push(new THREE.Vector2(i === 24 ? 0 : r, y));
  }
  const geo = new THREE.LatheGeometry(pts, 40), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const [x, y, z] = bend(p.getX(i), p.getY(i), p.getZ(i)); p.setXYZ(i, x, y, z); }
  geo.computeVertexNormals();
  const felt = mesh(geo, '#d8463f', { grain: 10, tint: '#9a6a9a', side: THREE.DoubleSide }, 0.006); g.add(felt);
  // 털 단: 울퉁불퉁한 흰 고리
  const cg = new THREE.TorusGeometry(headR(0.22) + 0.06, 0.042, 12, 48), cp = cg.attributes.position, r = rng(4);
  for (let i = 0; i < cp.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(cp, i); v.multiplyScalar(1 + (r() - 0.5) * 0.04); cp.setXYZ(i, v.x, v.y, v.z); }
  cg.computeVertexNormals();
  const cuff = mesh(cg, '#fbf4ea', { grain: 40, grainAmt: 0.3, tint: '#9a86c4', rim: 0.3 }, 0.005); cuff.rotation.x = Math.PI / 2; cuff.position.y = 0.225; g.add(cuff);
  const pg = new THREE.IcosahedronGeometry(0.06, 3), pp = pg.attributes.position;
  for (let i = 0; i < pp.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(pp, i); v.multiplyScalar(1 + (r() - 0.5) * 0.2); pp.setXYZ(i, v.x, v.y, v.z); }
  pg.computeVertexNormals();
  const pom = mesh(pg, '#fbf4ea', { grain: 40, grainAmt: 0.3, tint: '#9a86c4', rim: 0.3 }, 0.004); pom.position.set(...bend(0, TOP, 0)); g.add(pom);
  g.rotation.x = 0.06; g.scale.setScalar(1.06); g.scale.z = 0.98;
  return g;
}

/** 작은 트리: 세 단 잎 + 오너먼트 + 별 + 꼬마전구 (밤에 켜짐) */
export function createTree() {
  const g = new THREE.Group(); g.name = 'xmas-tree';
  const trunk = mesh(new THREE.CylinderGeometry(0.05, 0.065, 0.22, 8), '#8a5a3c'); trunk.position.y = 0.11; g.add(trunk);
  const tiers = [[0.42, 0.5, 0.36], [0.33, 0.42, 0.66], [0.22, 0.36, 0.93]];
  const bulbs = [];
  const r = rng(21);
  tiers.forEach(([rad, h, y], ti) => {
    const cg = new THREE.ConeGeometry(rad, h, 14, 3), cp = cg.attributes.position;
    for (let i = 0; i < cp.count; i++) { const yy = cp.getY(i); if (yy < -h / 2 + 0.001) { const a = Math.atan2(cp.getZ(i), cp.getX(i)); const k = 1 + 0.08 * Math.sin(a * 7); cp.setX(i, cp.getX(i) * k); cp.setZ(i, cp.getZ(i) * k); cp.setY(i, yy - 0.03 * Math.abs(Math.sin(a * 7))); } }
    cg.computeVertexNormals();
    const c = mesh(cg, ti === 1 ? '#3f8a63' : '#357a58', { grain: 18, grainAmt: 0.22 }, 0.006); c.position.y = y; g.add(c);
    // 눈 살짝: 각 단 위쪽 하얀 갓
    const snow = new THREE.Mesh(new THREE.ConeGeometry(rad * 0.38, h * 0.36, 14), paintMat('#fbf6ef', { grain: 30, grainAmt: 0.2 })); snow.position.y = y + h / 2 - h * 0.18 + 0.002; g.add(snow);
    // 오너먼트 + 전구 (나선형)
    const n = 7 - ti * 2;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + ti * 0.7, yy = y - h * 0.28 + r() * 0.05, rr = rad * 0.72;
      const orn = mesh(new THREE.SphereGeometry(0.035, 10, 8), ['#e34b44', '#f2c14e', '#5aa8e0', '#f5f0e6'][(i + ti) % 4], { rim: 0.5 }, 0.003);
      orn.position.set(Math.cos(a) * rr, yy, Math.sin(a) * rr); g.add(orn);
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), paintMat(BULBS[(i + ti * 2) % BULBS.length], { grain: 4 }));
      const a2 = a + Math.PI / n; b.position.set(Math.cos(a2) * rad * 0.62, y - h * 0.05, Math.sin(a2) * rad * 0.62); b.userData.col = BULBS[(i + ti * 2) % BULBS.length]; g.add(b); bulbs.push(b);
    }
  });
  // 별
  const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? 0.045 : 0.1; i ? s.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : s.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  const star = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 1 }), '#ffd04a', { rim: 0.5 }, 0.004);
  star.position.set(0, 1.2, -0.015); g.add(star); bulbs.push(star); star.userData.col = '#ffe07a';
  // 선물 상자 두 개
  const gift = (w, h, d, col, rib, x, z, ry) => { const bx = mesh(new THREE.BoxGeometry(w, h, d), col, {}, 0.005); bx.position.set(x, h / 2, z); bx.rotation.y = ry;
    const r1 = new THREE.Mesh(new THREE.BoxGeometry(w * 1.02, h * 1.02, d * 0.18), paintMat(rib)); bx.add(r1); const r2 = new THREE.Mesh(new THREE.BoxGeometry(w * 0.18, h * 1.02, d * 1.02), paintMat(rib)); bx.add(r2);
    for (const sx of [-1, 1]) { const bow = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.012, 6, 12), paintMat(rib)); bow.position.set(sx * 0.03, h / 2 + 0.02, 0); bow.rotation.y = Math.PI / 2; bow.rotation.x = sx * 0.5; bx.add(bow); }
    g.add(bx); };
  gift(0.2, 0.15, 0.18, '#e9615a', '#fbe7b0', 0.36, -0.12, 0.3);
  gift(0.15, 0.12, 0.15, '#6fb7c9', '#fbf4ea', 0.3, 0.14, -0.4);
  g.userData.bulbs = bulbs;
  return g;
}

/** 작은 눈사람 (모래 위라 '모래눈사람'처럼 살짝 누런 그림자) */
export function createSnowman() {
  const g = new THREE.Group(); g.name = 'snowman';
  const w = '#fbf7f0';
  const b1 = mesh(new THREE.SphereGeometry(0.2, 18, 14), w, { grain: 30, grainAmt: 0.2, rim: 0.35 }, 0.006); b1.position.y = 0.17; b1.scale.y = 0.9; g.add(b1);
  const b2 = mesh(new THREE.SphereGeometry(0.14, 18, 14), w, { grain: 30, grainAmt: 0.2, rim: 0.35 }, 0.006); b2.position.y = 0.44; g.add(b2);
  for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 6), paintMat('#3b2d2a')); e.position.set(sx * 0.045, 0.48, -0.125); g.add(e); }
  const nose = mesh(new THREE.ConeGeometry(0.022, 0.11, 8), '#f08a3c', {}, 0.003); nose.rotation.x = -Math.PI / 2; nose.position.set(0, 0.44, -0.18); g.add(nose);
  for (const sx of [-1, 1]) { const arm = mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.26, 5), '#7a5238', {}, 0.003); arm.position.set(sx * 0.24, 0.32, 0); arm.rotation.z = sx * -1.0; g.add(arm); }
  for (let i = 0; i < 2; i++) { const bt = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), paintMat('#3b2d2a')); bt.position.set(0, 0.2 + i * 0.08, -0.19 + i * 0.012); g.add(bt); }
  const sc = mesh(new THREE.TorusGeometry(0.12, 0.03, 8, 24), '#5aa8a0', {}, 0.004); sc.rotation.x = Math.PI / 2; sc.position.y = 0.335; g.add(sc);
  const hat = createSantaHat(); hat.scale.setScalar(0.5); hat.position.y = 0.43; hat.rotation.x = 0.0; g.add(hat);
  return g;
}

/** 파라솔 가장자리를 따라 처지는 꼬마전구 줄 */
export function createParasolLights(parasol) {
  const top = parasol.userData.top, tips = [];
  top.traverse((o) => { if (o.userData.tip) tips.push(o.position.clone()); });
  const g = new THREE.Group(); g.name = 'parasol-lights'; top.add(g);
  const bulbs = [], linePts = [];
  for (let i = 0; i < tips.length; i++) {
    const a = tips[i], b = tips[(i + 1) % tips.length];
    for (let k = 0; k < 6; k++) {
      const t = k / 6, p = a.clone().lerp(b, t); p.y -= Math.sin(t * Math.PI) * 0.16 + 0.01; p.multiplyScalar(1.0); linePts.push(p.clone());
      if (k % 2 === 1) { const col = BULBS[(i * 3 + k) % BULBS.length]; const bl = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), paintMat(col, { grain: 4 })); bl.scale.y = 1.3; bl.position.copy(p).y -= 0.03; bl.userData.col = col; g.add(bl); bulbs.push(bl); }
    }
  }
  linePts.push(linePts[0].clone());
  const wire = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(linePts), 200, 0.006, 4, true), paintMat('#3e5b45')); g.add(wire);
  g.userData.bulbs = bulbs;
  return g;
}

/** 내리는 눈: 동그란 송이 점 묶음 */
export function createSnow(center, n = 600) {
  const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d');
  const gr = x.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
  const tex = new THREE.CanvasTexture(c);
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), seeds = [];
  const r = rng(77), BX = 9, BY = 5, BZ0 = -6, BZ1 = 4;
  for (let i = 0; i < n; i++) { seeds.push({ x: (r() - 0.5) * BX * 2, y: r() * BY, z: BZ0 + r() * (BZ1 - BZ0), sp: 0.25 + r() * 0.35, ph: r() * 10, sw: 0.1 + r() * 0.2 }); }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ map: tex, size: 0.13, transparent: true, depthWrite: false, opacity: 0.95, color: '#ffffff', sizeAttenuation: true });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; pts.position.copy(center);
  pts.userData.update = (t) => {
    for (let i = 0; i < n; i++) { const s = seeds[i]; let y = s.y - t * s.sp; y = ((y % BY) + BY) % BY; pos[i * 3] = s.x + Math.sin(t * 0.7 + s.ph) * s.sw; pos[i * 3 + 1] = y; pos[i * 3 + 2] = s.z + Math.cos(t * 0.5 + s.ph) * s.sw * 0.6; }
    geo.attributes.position.needsUpdate = true;
  };
  return pts;
}

// ----- 크리스마스 에디션 켜고 끄기 -----
//  ?xmas=off 또는 '기존 버전' 단추 → 원래 해변. 12월에는 기본으로 켜짐. ?xmas=1 이면 언제든 켜짐
const ED_KEY = 'padoseojae.edition';
export function xmasSeason(date = new Date()) { return date.getMonth() === 11; }
export function xmasOn() {
  const q = new URLSearchParams(location.search).get('xmas');
  if (q) return q !== 'off' && q !== '0';
  let saved = null; try { saved = localStorage.getItem(ED_KEY); } catch { /* */ }
  if (saved === 'classic') return false;
  if (saved === 'xmas') return true;
  return xmasSeason();
}
export function setEdition(xmas) {
  try { localStorage.setItem(ED_KEY, xmas ? 'xmas' : 'classic'); } catch { /* */ }
  const u = new URL(location.href); u.searchParams.delete('xmas'); location.replace(u.toString());
}
/** 켜진 장식 목록. ?xmas=snow,lights 처럼 골라 볼 수도 있음 */
export function xmasFeatures() {
  if (!xmasOn()) return null;
  const q = new URLSearchParams(location.search).get('xmas');
  const all = ['snow', 'tree', 'lights', 'parasol', 'mat', 'beard'];
  if (!q || q === '1' || q === 'all' || q === 'on') return new Set(all);
  return new Set(q.split(','));
}

/** 산타 수염: 콧수염 두 갈래 + 턱 아래로 몽글몽글 늘어진 흰 수염 (머리 뼈 기준, 얼굴은 -z) */
export function createSantaBeard() {
  const g = new THREE.Group(); g.name = 'beard';
  const mat = paintMat('#ffffff', { grain: 40, grainAmt: 0.12, tint: '#b8a8d8', rim: 0.5 });
  const r = rng(31);
  const puff = (x, y, z, s) => {
    const pg = new THREE.IcosahedronGeometry(s, 2), pp = pg.attributes.position;
    for (let i = 0; i < pp.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(pp, i); v.multiplyScalar(1 + (r() - 0.5) * 0.22); pp.setXYZ(i, v.x, v.y, v.z); }
    pg.computeVertexNormals();
    const m = new THREE.Mesh(pg, mat); m.position.set(x, y, z); m.castShadow = true; g.add(m); return m;
  };
  // 턱수염: 볼 아래에서 시작해 가운데로 모이며 아래로
  const rows = [[0.07, 6, 0.19, 0.055], [0.01, 5, 0.155, 0.06], [-0.05, 4, 0.115, 0.058], [-0.11, 3, 0.07, 0.052], [-0.16, 1, 0, 0.045]];
  for (const [y, n, w, s] of rows) for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0 : i / (n - 1) - 0.5, x = t * 2 * w, a = Math.asin(Math.max(-0.95, Math.min(0.95, x / 0.27)));
    const zr = y > 0.05 ? 0.255 : 0.25 - (0.05 - y) * 0.25;
    puff(x, y, -Math.cos(a) * zr, s * (0.9 + r() * 0.25));
  }
  // 콧수염: 코 아래 양쪽으로 말려 올라감
  for (const sx of [-1, 1]) { const m1 = puff(sx * 0.045, 0.095, -0.262, 0.036); m1.scale.set(1.5, 0.8, 0.8); const m2 = puff(sx * 0.1, 0.105, -0.24, 0.03); m2.scale.set(1.3, 0.8, 0.8); }
  return g;
}

/** 털매트: 동글넓적한 크림색 털 러그 + 빨강·초록 뜨개 테두리 */
export function createFurMat() {
  const g = new THREE.Group(); g.name = 'mat';
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  x.fillStyle = '#f2e7d6'; x.fillRect(0, 0, 256, 256);
  const r = rng(9);
  for (let i = 0; i < 2600; i++) { const px = r() * 256, py = r() * 256, rad = 1.5 + r() * 3.5; const gr = x.createRadialGradient(px - 1, py - 1, 0, px, py, rad); gr.addColorStop(0, 'rgba(255,252,246,.95)'); gr.addColorStop(0.7, 'rgba(232,218,198,.5)'); gr.addColorStop(1, 'rgba(170,140,115,0)'); x.fillStyle = gr; x.beginPath(); x.arc(px, py, rad, 0, 6.3); x.fill(); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(3, 2);
  const shape = new THREE.Shape(); shape.absellipse(0, 0, 0.8, 0.52, 0, Math.PI * 2);
  const geo = new THREE.ShapeGeometry(shape, 48), p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) { const d = Math.hypot(p.getX(i) / 0.8, p.getY(i) / 0.52); p.setZ(i, 0.022 * (1 - d * d) + 0.004 * r()); uv.setXY(i, p.getX(i) + 0.8, p.getY(i) + 0.52); }
  geo.computeVertexNormals();
  const rug = new THREE.Mesh(geo, paintMat('#ffffff', { map: tex, grain: 30, grainAmt: 0.2, tint: '#a08ac8', rim: 0.2 })); rug.rotation.x = -Math.PI / 2; rug.position.y = 0.006; rug.receiveShadow = true; g.add(rug);
  // 테두리: 빨강·초록이 번갈아 도는 도톰한 털실 줄
  const N = 64, pts = []; for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * 0.8, 0.02 + 0.006 * Math.sin(a * 9), Math.sin(a) * 0.52)); }
  const curve = new THREE.CatmullRomCurve3(pts, true);
  const bc = document.createElement('canvas'); bc.width = 256; bc.height = 16; const bx = bc.getContext('2d');
  for (let i = 0; i < 16; i++) { bx.fillStyle = i % 2 ? '#3f8a63' : '#d8463f'; bx.fillRect(i * 16, 0, 16, 16); bx.fillStyle = '#fbf4ea'; bx.fillRect(i * 16 + 6, 5, 4, 6); }
  const btex = new THREE.CanvasTexture(bc); btex.colorSpace = THREE.SRGBColorSpace; btex.wrapS = THREE.RepeatWrapping; btex.repeat.set(4, 1);
  const border = new THREE.Mesh(new THREE.TubeGeometry(curve, 160, 0.03, 8, true), paintMat('#ffffff', { map: btex, grain: 20, tint: '#a08ac8', rim: 0.25 }));
  border.castShadow = true; border.receiveShadow = true; addOutline(border, LINE, 0.004, 14); g.add(border);
  return g;
}

/** 크리스마스 털담요(밤에 두르는 숄) 무늬: 빨간 바탕에 흰 눈꽃·노르딕 띠 */
export function xmasFleeceTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  x.fillStyle = '#c9433d'; x.fillRect(0, 0, 256, 256);
  const r = rng(5);
  for (let i = 0; i < 1300; i++) { const px = r() * 256, py = r() * 256, rad = 2 + r() * 4; const gr = x.createRadialGradient(px - 1, py - 1, 0, px, py, rad); gr.addColorStop(0, 'rgba(240,120,110,.55)'); gr.addColorStop(1, 'rgba(120,30,30,0)'); x.fillStyle = gr; x.beginPath(); x.arc(px, py, rad, 0, 6.3); x.fill(); }
  // 노르딕 띠 (위·아래) + 눈꽃
  for (const y0 of [18, 200]) { x.fillStyle = '#f6eee2'; x.fillRect(0, y0, 256, 6); x.fillRect(0, y0 + 32, 256, 6); x.fillStyle = '#2f7a55'; x.fillRect(0, y0 + 8, 256, 22);
    x.fillStyle = '#f6eee2'; for (let i = 0; i < 16; i++) { const cx = i * 16 + 8; x.beginPath(); x.moveTo(cx, y0 + 11); x.lineTo(cx + 6, y0 + 19); x.lineTo(cx, y0 + 27); x.lineTo(cx - 6, y0 + 19); x.closePath(); x.fill(); } }
  const flake = (cx, cy, s) => { x.strokeStyle = '#f6eee2'; x.lineWidth = 2.2; x.lineCap = 'round'; for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; x.beginPath(); x.moveTo(cx - Math.cos(a) * s, cy - Math.sin(a) * s); x.lineTo(cx + Math.cos(a) * s, cy + Math.sin(a) * s); x.stroke(); } };
  for (const [cx, cy] of [[40, 100], [128, 130], [216, 100], [84, 160], [172, 160]]) flake(cx, cy, 11);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 1); return t;
}

/** 크리스마스: 헤드셋 대신 귀마개 (초록 동그란 귀덮개 + 산타모자 단 같은 흰 털 테두리, 빨간 띠). createHeadset 과 같은 자리·크기 */
export function createEarmuffs(r = 0.285) {
  const g = new THREE.Group(); g.name = 'earmuffs';
  const band = mesh(new THREE.TorusGeometry(r + 0.03, 0.018, 8, 28, Math.PI), '#d8463f', {}, 0.004); g.add(band);
  const fluff = paintMat('#fbf4ea', { grain: 40, grainAmt: 0.3, tint: '#9a86c4', rim: 0.3 });
  const r2 = rng(17), R = r * 0.36;
  for (const s of [-1, 1]) {
    const cup = new THREE.Group(); cup.position.set(s * (r + 0.03), -0.01, 0); cup.rotation.y = s * Math.PI / 2; g.add(cup);
    // 초록 귀덮개: 바깥으로 볼록한 동그란 쿠션
    const dome = mesh(new THREE.SphereGeometry(R, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), '#3f8a63', { grain: 12, rim: 0.4 }, 0.005);
    dome.rotation.x = Math.PI / 2; dome.scale.set(1, 0.55, 1); cup.add(dome);
    // 흰 털 테두리 (모자 단과 같은 울퉁불퉁한 고리)
    const tg = new THREE.TorusGeometry(R, 0.03, 10, 36), tp = tg.attributes.position;
    for (let i = 0; i < tp.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(tp, i); v.multiplyScalar(1 + (r2() - 0.5) * 0.05); tp.setXYZ(i, v.x, v.y, v.z); }
    tg.computeVertexNormals();
    const rim = new THREE.Mesh(tg, fluff); rim.castShadow = true; addOutline(rim, LINE, 0.004, 12); cup.add(rim);
  }
  return g;
}
