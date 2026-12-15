// S5 해변 환경 프로토타입 장면: 하늘(2D) + 3D 바닥(바다·파도·모래) + 크기 비교용 소품 + 둘러보기 카메라 + 종이결 마무리
import * as THREE from 'three';
import { createBeach, STAGE, DRY_MIN } from './beach.js';
import { createWaves } from './waves.js';
import { paintMat, addOutline, blobTexture, NOISE } from './paint.js';
import { createSeal } from './seal.js';
import { createMotionPlayer } from './motions.js';
import * as PR from './props.js';
import { createCap, createHeadset } from './chibi.js';
import { createSeasonHat, createScarf } from './hats.js';
import * as XM from './xmas.js';
import { textToCanvas, FONTS, sandMask, engraveCanvas } from './sandtext.js';
import { createBoat, createIsland, createGull, createCrab, createMotes } from './life.js';

/** 품질 3단계. 모바일 기본 = 보통, PC 기본 = 높음. ?quality=low|mid|high 로 강제 */
export const QUALITY = {
  low: { label: '낮음', pixelRatio: 1, shadow: 1024, fps: 30, map: 512, msaa: 0, finish: false },
  mid: { label: '보통', pixelRatio: 1.5, shadow: 1024, fps: 30, map: 2048, msaa: 0, finish: true },
  high: { label: '높음', pixelRatio: 2, shadow: 2048, fps: 60, map: 2048, msaa: 4, finish: true },
};
export function pickQuality() {
  const forced = new URLSearchParams(location.search).get('quality');
  if (QUALITY[forced]) return forced;
  try { const saved = sessionStorage.getItem('s5q'); if (QUALITY[saved]) return saved; } catch { /* 저장 불가 환경 */ }
  const mobile = matchMedia?.('(pointer: coarse)').matches || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
  return mobile ? 'mid' : 'high';
}

const FINISH_FRAG = /* glsl */`
uniform sampler2D tScene; uniform vec2 uRes, uSun; uniform float uDpr, uPaper, uDof, uFocus, uDusk, uHor, uSkyK, uNight, uSink, uTime, uSunR; uniform vec3 uLamp0, uLamp1, uLamp2, uLamp3; uniform vec2 uSunD; uniform float uOX, uMoonX, uXDark, uBird;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
${NOISE}
void main(){
  vec2 px = gl_FragCoord.xy / uDpr;
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 w = (vec2(vnoise(vec3(px * 0.045, 1.0)), vnoise(vec3(px * 0.045, 7.0))) - 0.5) * uPaper;
  vec2 uvw = uv + w * 1.4 * uDpr / uRes;
  // 몰입감: 캐릭터가 있는 높이만 또렷하게, 먼 바다와 하늘, 화면 맨 앞은 부드럽게 흐림
  float far = smoothstep(0.14, 0.46, uv.y - uFocus), near = smoothstep(0.30, 0.55, uFocus - uv.y);
  float blur = uDof * max(far * 0.8, near * 0.45);
  vec3 c = texture2D(tScene, uvw).rgb;
  if (blur > 0.02) {
    vec2 rad = blur * 4.2 * uDpr / uRes; vec3 acc = c; 
    for (int i = 0; i < 12; i++) { float a = float(i) * 2.399963, rr = sqrt((float(i) + 0.5) / 12.0); acc += texture2D(tScene, uvw + vec2(cos(a), sin(a)) * rr * rad).rgb; }
    c = acc / 13.0;
    c = mix(c, mix(vec3(dot(c, vec3(0.3, 0.59, 0.11))), c, 0.9) * 1.02 + vec3(0.008, 0.005, 0.003), far * uDof);     // 먼 곳은 살짝 옅게
  } else {
    // S7: 또렷한 곳은 살짝 선명하게(언샤프): 윤곽선과 질감이 뭉개지지 않게
    vec2 o1 = 1.2 * uDpr / uRes;
    vec3 nb = (texture2D(tScene, uvw + vec2(o1.x, 0.0)).rgb + texture2D(tScene, uvw - vec2(o1.x, 0.0)).rgb + texture2D(tScene, uvw + vec2(0.0, o1.y)).rgb + texture2D(tScene, uvw - vec2(0.0, o1.y)).rgb) * 0.25;
    c = max(c + (c - nb) * 0.55, vec3(0.0));
  }
  // S10 해가 바다 뒤로: 그림 속 해를 위에서부터 하늘빛으로 덮어 점점 내려가 사라지는 것처럼
  if (uSink > 0.001) {
    vec2 dS = (uv - uSunD) * vec2(uRes.x / uRes.y, 1.0); float dl = length(dS);
    float disc = 1.0 - smoothstep(uSunR * 1.05, uSunR * 1.9, dl);
    float line = uSunD.y + uSunR * 1.3 - uSink * uSunR * 2.6;           // 이 높이보다 위쪽은 이미 진 부분
    float gone = disc * smoothstep(line - 0.003, line + 0.003, uv.y) * step(uHor + 0.002, uv.y);
    vec3 skyL = texture2D(tScene, uvw + vec2(uSunR * 2.6 * uRes.y / uRes.x, 0.0)).rgb, skyR = texture2D(tScene, uvw - vec2(uSunR * 2.6 * uRes.y / uRes.x, 0.0)).rgb;
    c = mix(c, (skyL + skyR) * 0.5, gone);
    float bandSea = (1.0 - step(uHor, uv.y)) * exp(-abs(uv.x - uSunD.x) * 9.0);    // 바다에 비친 해길도 함께 흐려짐
    c = mix(c, c * 0.78, bandSea * uSink);
  }
  vec4 o = linearToOutputTexel(vec4(c, 1.0));
  float paper = 0.955 + 0.06 * fbm(vec3(px * 0.22, 2.0)) + 0.025 * (vnoise(vec3(px * 1.3, 4.0)) - 0.5);
  o.rgb *= mix(1.0, paper, uPaper * 0.8);
  // 채색 (S7: 색감은 유지하고 대비를 올림) — 어두운 곳을 더 깊게, 밝은 곳은 그대로, 채도 조금 더
  float lum = dot(o.rgb, vec3(0.3, 0.59, 0.11));
  o.rgb = mix(vec3(lum), o.rgb, 1.14);
  o.rgb = clamp((o.rgb - 0.045) / 0.955, 0.0, 1.0);                         // 검은 쪽 기준점을 내림(뿌연 막 걷어냄)
  o.rgb = mix(o.rgb, o.rgb * o.rgb * (3.0 - 2.0 * o.rgb), 0.48);           // S자 대비
  vec3 shadowTint = vec3(0.93, 0.9, 1.02), lightTint = vec3(1.03, 1.0, 0.95);  // 그늘은 살짝 보랏빛, 빛은 살짝 따뜻하게
  float l2 = dot(o.rgb, vec3(0.3, 0.59, 0.11));
  o.rgb *= mix(shadowTint, lightTint, smoothstep(0.2, 0.75, l2));
  float sunD = length((uv - uSun) * vec2(uRes.x / uRes.y, 1.0));
  o.rgb += vec3(1.0, 0.72, 0.42) * (0.10 * exp(-sunD * 2.4) + 0.08 * exp(-sunD * 7.0));
  // S9 공기 원근: 멀어질수록(화면 위쪽, 수평선 쪽) 채도를 조금씩 낮추고 하늘빛으로 살짝 옅게 — 부드러운 파스텔 느낌
  { float farK = smoothstep(uFocus + 0.04, uFocus + 0.42, uv.y); float lm = dot(o.rgb, vec3(0.3, 0.59, 0.11));
    o.rgb = mix(o.rgb, mix(vec3(lm), o.rgb, 0.62) * 0.96 + vec3(0.05, 0.045, 0.06), farK * 0.55); }
  // S8 노을: 머무는 시간이 길어질수록(uDusk 0→1) 하늘은 주황·분홍·보라로, 땅은 따뜻하고 낮게, 그늘은 보랏빛으로
  if (uDusk > 0.001) {
    float l3 = dot(o.rgb, vec3(0.3, 0.59, 0.11));
    float sky = smoothstep(uHor - 0.015, uHor + 0.06, uv.y) * uSkyK;
    float up = smoothstep(uHor, uHor + 0.5, uv.y);
    vec3 skyGrad = mix(mix(vec3(1.0, 0.6, 0.3), vec3(0.98, 0.5, 0.5), smoothstep(0.0, 0.45, up)), vec3(0.52, 0.42, 0.7), smoothstep(0.35, 1.0, up));
    vec3 skyC = skyGrad * (0.62 + 0.55 * l3);
    o.rgb = mix(o.rgb, skyC, sky * uDusk * 0.72);
    vec3 warm = o.rgb * mix(vec3(0.66, 0.56, 0.72), vec3(1.12, 0.84, 0.64), smoothstep(0.12, 0.8, l3));
    o.rgb = mix(o.rgb, warm, (1.0 - sky) * uDusk * 0.8);
    float band = exp(-abs(uv.y - uHor) * 22.0) * uSkyK;                       // 수평선 근처 바다에 노을빛 띠
    o.rgb += vec3(1.0, 0.5, 0.25) * band * 0.16 * uDusk;
    o.rgb += vec3(1.0, 0.45, 0.2) * 0.22 * exp(-sunD * 3.2) * uDusk;          // 해 주변이 붉게 번짐
  }
  // S10 밤바다: 푸르고 어둡게. 랜턴·파라솔 아래만 따뜻하게 밝음. 하늘엔 별이 하나둘, 달 하나
  if (uNight > 0.001) {
    vec3 day = o.rgb; float lmN = dot(o.rgb, vec3(0.3, 0.59, 0.11));
    vec3 nightC = lmN * vec3(0.30, 0.37, 0.62) + o.rgb * 0.10 + vec3(0.015, 0.02, 0.05);
    o.rgb = mix(o.rgb, nightC, uNight * 0.92);
    vec2 asp = vec2(uRes.x / uRes.y, 1.0);
    float p2 = uLamp2.z > 0.001 ? exp(-pow(length((uv - uLamp2.xy) * asp) / uLamp2.z, 2.0)) : 0.0;
    float p3 = uLamp3.z > 0.001 ? exp(-pow(length((uv - uLamp3.xy) * asp) / uLamp3.z, 2.0)) : 0.0;   /* 둘러보기: 다른 사람 자리에 켠 랜턴 */
    float p0 = exp(-pow(length((uv - uLamp0.xy) * asp) / max(uLamp0.z, 1e-3), 2.0)), p1 = exp(-pow(length((uv - uLamp1.xy) * asp) / max(uLamp1.z, 1e-3), 2.0));
    o.rgb = mix(o.rgb, day * vec3(1.05, 0.78, 0.52), clamp(p0 * 0.5 + p1 * 0.34 + p2 * 0.66 + p3 * 0.55, 0.0, 1.0) * uNight);
    /* S12: 밤에는 불빛(랜턴·모닥불·물범 둘레)에서 먼 바다와 하늘을 더 어둡게 */
    /* 밝은 둘레는 좁게, 어둠은 바깥에서 안쪽으로 부드럽게 (가우스 대신 완만한 꼬리로 그라데이션) */
    float halo = 1.0 / (1.0 + pow(length((uv - uLamp0.xy) * asp) / max(uLamp0.z * 1.0, 1e-3), 2.6));
    float keep = clamp(p0 * 1.0 + p1 * 0.35 + p2 * 1.0 + p3 * 1.0 + halo * 0.7, 0.0, 1.0);
    o.rgb *= 1.0 - uNight * 0.8 * (1.0 - keep) * (1.0 - 0.5 * uBird);   /* 둘러보기(위에서 보기)에서는 다른 자리도 보이게 덜 어둡게 */
    o.rgb = mix(o.rgb, o.rgb * vec3(0.82, 0.86, 1.08), uNight * (1.0 - keep) * 0.6);
    o.rgb *= 1.0 - uXDark * uNight * (1.0 - keep * 0.7) * (1.0 - 0.6 * uBird);   /* 크리스마스: 밤을 더 어둡게 (눈이 잘 보이게) */
    /* 밤하늘은 깜깜하게: 하늘은 불빛과 상관없이 많이 어둡게, 먼 바다도 한 번 더 (별·달은 이 뒤에 더해져서 그대로 밝음) */
    { float skyM = smoothstep(uHor - 0.02, uHor + 0.05, uv.y) * uSkyK;
      o.rgb *= 1.0 - uNight * skyM * 0.75;
      o.rgb *= 1.0 - uNight * (1.0 - skyM) * 0.3 * (1.0 - keep) * (1.0 - uBird); }
    float skyN = step(uHor + 0.006, uv.y);
    vec2 cellP = (px + vec2(uOX, 0.0)) / 22.0, cell = floor(cellP), f = fract(cellP);
    float hs = h21(cell), on = step(0.66, h21(cell + 9.1));
    vec2 sp = vec2(h21(cell + 1.3), h21(cell + 7.7)) * 0.8 + 0.1;
    float d = length(f - sp) * 22.0, sz = 0.7 + 1.5 * h21(cell + 3.3);
    float appear = smoothstep(hs, hs + 0.15, uNight * 1.15);
    float tw = 0.6 + 0.4 * sin(uTime * (1.2 + 2.5 * hs) + hs * 50.0);
    float star = on * appear * tw * (1.0 - smoothstep(0.0, sz, d)) * smoothstep(uHor + 0.01, uHor + 0.12, uv.y);
    o.rgb += vec3(1.0, 0.96, 0.86) * star * skyN;
    vec2 mc = vec2(uMoonX, min(uHor + 0.3, 0.86)); float md = length((uv - mc) * asp);
    float moon = (1.0 - smoothstep(0.028, 0.031, md)) * smoothstep(0.02, 0.026, length((uv - mc - vec2(0.012, 0.006)) * asp));   // 초승달
    o.rgb += (vec3(1.0, 0.95, 0.8) * moon * 0.9 + vec3(0.5, 0.55, 0.8) * exp(-md * 14.0) * 0.12) * uNight * skyN;
  }
  float v = length((uv - 0.5) * vec2(1.0, 0.9));
  o.rgb *= mix(vec3(1.0), vec3(0.74, 0.69, 0.82), smoothstep(0.42, 0.95, v));
  gl_FragColor = vec4(o.rgb, 1.0);
}`;

export const CHAIR_POS = new THREE.Vector3(0, 0, -0.8);

function createShell(color) {   // S4 props.js의 조개(형태 동일)
  const g = new THREE.Group();
  const geo = new THREE.SphereGeometry(0.15, 36, 14, 0, Math.PI * 2, 0, Math.PI / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z) || 1, a = Math.atan2(z, x);
    const rib = 1 + 0.11 * Math.cos(a * 11) * Math.min(1, r / 0.1);
    p.setX(i, x * rib); p.setZ(i, z * rib);
  }
  geo.computeVertexNormals();
  const body = new THREE.Mesh(geo, paintMat(color, { grain: 28, grainAmt: 0.25, tint: '#b07ab0', rim: 0.35 }));
  body.scale.set(1.0, 0.55, 0.9); body.castShadow = true;
  addOutline(body, '#a4645a', 0.006, 28);
  g.add(body); g.rotation.set(0.12, 0.5, -0.1);
  return g;
}

export function createScene(canvas, audio = null) {
  const qName = pickQuality(), Q = QUALITY[qName];
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'default' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, Q.pixelRatio));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.info.autoReset = false;
  const gl = renderer.getContext();
  const halfOK = renderer.capabilities.isWebGL2 && (renderer.extensions.has('EXT_color_buffer_half_float') || renderer.extensions.has('EXT_color_buffer_float'));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 2000);
  camera.rotation.order = 'YXZ';
  const refCam = new THREE.PerspectiveCamera(40, 1, 0.05, 2000);
  const beach = createBeach(renderer, { mapW: Q.map });
  scene.add(beach.sky, beach.ground);
  const waves = createWaves(Number(new URLSearchParams(location.search).get('seed')) || 20261115);

  const hemi = new THREE.HemisphereLight('#efd2dc', '#d9b08e', 0.9); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#ffd6a8', 1.35);
  sun.position.set(1.6, 4.0, -7.8); sun.target.position.set(0, 0, -0.3); scene.add(sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(Q.shadow * 2, Q.shadow * 2);
  Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 7, bottom: -7, near: 1, far: 22 });
  sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.02; sun.shadow.radius = 5;
  scene.add(sun);
  const fill = new THREE.DirectionalLight('#fff0dc', 1.3); fill.position.set(-2.4, 3.6, 3.2); scene.add(fill);

  // 그림자만 받는 투명 바닥 (바닥 셰이더 위에 겹침)
  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(24, 16), new THREE.ShadowMaterial({ color: '#5e2f4c', opacity: 0.58 }));
  catcher.rotation.x = -Math.PI / 2; catcher.position.set(0, 0.002, 1); catcher.receiveShadow = true; scene.add(catcher);

  // ----- 캐릭터: 물범 하나. 돗자리에 비스듬히 앉아 얼굴이 3/4쯤 보이게 -----
  const SPOT = new THREE.Vector3(CHAIR_POS.x + 0.05, 0, CHAIR_POS.z + 0.1);
  const SEAL_YAW = -2.25;
  const XF = XM.xmasFeatures(), XON = !!XF, xw = (k) => !!XF && XF.has(k);
  const myMat = xw('mat') ? XM.createFurMat() : PR.createMat(true); myMat.scale.setScalar(1.12); myMat.position.set(SPOT.x + 0.08, 0, SPOT.z + 0.08); myMat.rotation.y = 0.1; scene.add(myMat);
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.1), new THREE.MeshBasicMaterial({ map: blobTexture(), transparent: true, depthWrite: false }));
  blob.rotation.x = -Math.PI / 2; blob.position.set(SPOT.x, 0.03, SPOT.z + 0.05); scene.add(blob);
  const seal = createSeal(XON ? { shawlMap: XM.xmasFleeceTexture() } : {}); scene.add(seal.group);
  let onCue = null;
  const motion = createMotionPlayer(seal.group, { onCue: (n, m) => onCue?.(n, m) });
  seal.group.rotation.order = 'YXZ'; seal.group.position.set(SPOT.x, 0.03, SPOT.z); seal.group.rotation.set(0, SEAL_YAW, 0);
  const sealCap = XON ? XM.createSantaHat() : createSeasonHat(); seal.bones.head.add(sealCap);   // S8: 머리 모양을 따라 쓰는 모자 (겨울엔 비니)
  // S9 강아지 친구 몽글이: 물범 오른쪽 돗자리 위
  const sealSet = XON ? XM.createEarmuffs(0.265) : createHeadset(0.265); sealSet.position.set(0, 0.13, 0); sealSet.visible = false; seal.bones.head.add(sealSet);
  const SX = seal.extras;
  const sealScarf = createScarf(XON); sealScarf.visible = false; seal.bones.spine.add(sealScarf);   // S9: 담요 대신 목도리
  const sealBeard = XM.createSantaBeard(); seal.bones.head.add(sealBeard);   // 크리스마스: 산타 수염 (꾸미기에서 떼기)
  const worn = { cap: true, blanket: false, headset: false, glasses: false, beard: xw('beard') };
  const applyWorn = () => { sealCap.visible = worn.cap; sealSet.visible = worn.headset; SX.blanket.visible = false; sealScarf.visible = worn.blanket; SX.glasses.visible = worn.glasses; sealBeard.visible = worn.beard; };
  applyWorn();
  let blinkT = 2.2;
  const sealChar = { group: seal.group, head: seal.bones.head, front: -1,
    update(t, dt) {
      motion.update(dt);
      // 아보카도: 오뚝이처럼 바닥을 축으로 살랑살랑 뒤뚱거림
      if (seal.kind === 'avocado') { seal.body.rotation.z = 0.055 * Math.sin(t * 2.3); seal.body.rotation.x = 0.02 * Math.sin(t * 4.6); } else if (seal.body.rotation.z) seal.body.rotation.set(0, 0, 0);
      blinkT -= dt; if (blinkT < -0.13) blinkT = 2.4 + Math.random() * 3.4 + (Math.random() < 0.2 ? -2.1 : 0);   // 가끔 두 번 연달아 깜빡
      const closed = motion.state.eyes > 0.5 || blinkT < 0;
      const sleepy = motion.state.eyes <= 0.5 || motion.state.sleepy; for (const l of SX.lids) { l.visible = closed; l.rotation.z = sleepy ? Math.PI : 0; l.position.y = (sleepy ? 0.178 : 0.162) + (seal.kind === 'avocado' ? seal.avoLidDy : 0); } for (const e of SX.eyes) e.visible = !closed;
      SX.mug.visible = !!motion.state.show.mug; SX.wine.visible = !!motion.state.show.wine; { const b = motion.state.blush || 0; for (const m of SX.blushes) { m.material.opacity = 0.45 + 0.5 * b; m.material.color.setRGB(0.95, 0.63 - 0.3 * b, 0.63 - 0.3 * b); m.scale.set(1 + 0.45 * b, 0.7 + 0.35 * b, 1); } } SX.leaf.visible = !!motion.state.show.leaf; SX.skewer.visible = !!motion.state.show.skewer;
    } };
  const chars = [sealChar], charIdx = 0;
  function toggleItem(id) { worn[id] = !worn[id]; applyWorn(); return worn[id]; }
  const act = (name) => motion.play(name);

  // ----- 소품: 무대 좌표(가로 화면용 / 세로 화면용)로 자리를 정해 어떤 화면에서도 화면 안에 놓이게 한다 -----
  const items = [], updaters = [];
  const put = (o, dxL, syL, dxP, syP, sP = 1, rot = null) => {
    if (rot !== null) o.rotation.y = rot;
    scene.add(o); items.push({ o, dxL, syL, dxP, syP, sP, s0: o.scale.x, y0: o.position.y }); if (o.userData.update) updaters.push(o); return o;
  };
  const parasol = xw('parasol') ? PR.createParasol('#d8463f', '#fbf4ea', '#3f8a63') : PR.createParasol(); parasol.scale.setScalar(0.86); scene.add(parasol);
  // S10 밤: 파라솔 방울 불빛 + 랜턴
  const tips = []; parasol.traverse((o) => { if (o.userData.tip) tips.push(o); });
  const lantern = PR.createLantern(); lantern.position.set(SPOT.x + 0.5, 0.03, SPOT.z + 0.22); lantern.scale.setScalar(1.25); scene.add(lantern); updaters.push(lantern);
  const fire = PR.createCampfire(); fire.position.set(SPOT.x + 0.38, 0.02, SPOT.z + 0.95); fire.scale.setScalar(0.95); scene.add(fire); updaters.push(fire);   // S11: 밤에만 보이는 모닥불 자리
  let fireWant = 0, fireK = 0;
  const glowScene = new THREE.Scene();
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,240,200,1)'); g.addColorStop(0.2, 'rgba(255,200,120,.75)'); g.addColorStop(0.5, 'rgba(255,170,90,.22)'); g.addColorStop(1, 'rgba(255,150,80,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const mkGlow = (s) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, opacity: 0 })); sp.scale.setScalar(s); glowScene.add(sp); return sp; };
  const tipGlows = tips.map(() => mkGlow(0.3)), lanternGlow = mkGlow(0.75), fireGlow = mkGlow(1.6);
  // S11 반딧불과 파랗게 빛나는 물가(밤)
  /* S12: 반딧불·야광 파도를 점 하나의 묶음으로 (그리기 1번씩) */
  const mkDots = (n, size, color) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('aA', new THREE.BufferAttribute(new Float32Array(n), 1));
    const m = new THREE.ShaderMaterial({ uniforms: { map: { value: glowTex }, uC: { value: new THREE.Color(color) }, uS: { value: size }, uH: { value: 400 } }, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute float aA; varying float vA; uniform float uS, uH; void main(){ vA = aA; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = aA > 0.003 ? uS * projectionMatrix[1][1] * uH / -mv.z : 0.0; }',
      fragmentShader: 'uniform sampler2D map; uniform vec3 uC; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(t.rgb * uC, t.a * vA); \n#include <colorspace_fragment>\n}' });
    const pts = new THREE.Points(g, m); pts.frustumCulled = false; glowScene.add(pts); return pts; };
  const flyPts = mkDots(22, 0.12, '#e4ff9c'), shorePts = mkDots(46, 0.32, '#6fe6ff');
  if (XON) flyPts.visible = shorePts.visible = false;   // 크리스마스: 눈이 내리니 반딧불·물가 빛 점은 빼고, 기본 버전에서만 보임
  const flies = Array.from({ length: 22 }, () => ({ x: -3 + Math.random() * 6, y: 0.25 + Math.random() * 1.1, z: SPOT.z - 0.8 + Math.random() * 2.6, ph: Math.random() * 20, sp: 0.3 + Math.random() * 0.5 }));
  const shore = Array.from({ length: 46 }, (_, i) => ({ i, ph: Math.random() * 10, base: new THREE.Vector3() }));
  function placeShore() { if (!L) return; const hw = (W / L.scale) / 2; shore.forEach((u, i) => { const sx = STAGE.focusX - hw * 1.1 + (i / (shore.length - 1)) * hw * 2.2, sy = 748 + 26 * Math.sin(i * 1.7) * Math.random(); u.base.copy(groundFromStage(sx, sy)).setY(0.03); }); }
  const warmEm = new THREE.Color('#ffc874');
  // S7: 소품을 줄여 여백을 둔다 (돗자리 하나, 탁자, 모래성, 팻말, 바위, 조개 4개, 조약돌 몇 개, 풀 두 포기, 꽃게 한 마리)
  put(PR.createTable(), 255, 812, 150, 828, 0.85);
  const castle = put(PR.createCastle(), 545, 880, 168, 985, 0.72, -0.3);     // 읽은 시간만큼 맨 모래에서 쌓아 올리는 내 모래성 (누르면 스탬프 판)
  put(PR.createRocks(), -600, 776, -250, 760, 0.35);
  put(PR.createStarfish('#ef8466'), -470, 935, -232, 940, 0.85, 0.4);
  // 내 조개 4개: 앞쪽 빈 모래에 넉넉히 떨어뜨려 놓아 손가락으로도 누르기 쉽게 (무대 좌표, 가로 화면 / 세로 화면)
  const shellSpots = [[-345, 875, -190, 870], [-330, 992, -165, 1000], [250, 975, 160, 1003], [395, 890, 205, 885]];
  const shellCols = ['#f4a99c', '#f6e3cf', '#e5c3ea', '#f7c9a8'];
  const shells = shellSpots.map(([a, b, c, d], i) => put(i === 2 ? PR.createConch(shellCols[i]) : PR.createShell(shellCols[i]), a, b, c, d, 0.9, 0.6 + i * 1.7));
  shells.forEach((sh, i) => { const k = 0.9; sh.scale.setScalar(k); items[items.length - shells.length + i].s0 = k; });
  const pebbles = [[-560, 870], [470, 820], [-120, 1000], [600, 960], [130, 905]].map(([a, b], i) =>
    put(PR.createPebble(0.032 + (i % 3) * 0.01, i % 2 ? '#a99486' : '#bba59e'), a, b, a * 0.32, b + (i % 3) * 8, 1, i));
  put(PR.createGrass(16, 0.75), -735, 1006, -232, 1012, 0.7);
  put(PR.createGrass(12, 0.6), 748, 1010, 236, 1016, 0.7, 1.2);
  const crab = put(createCrab('#e8694c', 4, 0), 415, 820, -150, 806, 0.6);   // S10: 넓게 돌아다님 (화면 밖으로도)
  const crab2 = put(createCrab('#f2a06a', 3.5, 2.3), 300, 860, -60, 850, 0.42); crab2.visible = false;   // S11: 다섯 번 누르면 나타나는 친구 꽃게
  const bottle = put(PR.createBottle(), -260, 792, -120, 786, 1.1, 0.5); bottle.visible = false; bottle.userData.y0 = 0;
  const notebook = put(PR.createNotebook(), -110, 945, -40, 952, 1.5, 0.35);   // 누군가 두고 간 노트: 누르면 책 속 구절
  // 크리스마스 에디션: 눈, 눈사람, 파라솔 꼬마전구
  let snowDay = null, snowNight = null;
  if (XON) {
    const glowBulbs = [];
    if (xw('snow')) { snowDay = XM.createSnow(new THREE.Vector3(SPOT.x, 0, SPOT.z)); scene.add(snowDay); updaters.push(snowDay);
      snowNight = XM.createSnow(new THREE.Vector3(SPOT.x, 0, SPOT.z)); snowNight.material.depthTest = true; snowNight.material.opacity = 0; glowScene.add(snowNight); updaters.push(snowNight); }   // 밤엔 화면 마무리(어둡게) 뒤에 그려서 눈이 또렷하게
    if (xw('snowman')) put(XM.createSnowman(), -215, 935, -215, 935, 0.85, -0.25);
    if (xw('tree')) { const tree = put(XM.createTree(), -235, 850, -235, 850, 0.85, 0.2); glowBulbs.push(...tree.userData.bulbs); }
    if (xw('lights')) { const pl = XM.createParasolLights(parasol); glowBulbs.push(...pl.userData.bulbs); }
    const gl = glowBulbs.map((b) => { const sp = mkGlow(0.22); sp.material.color.set(b.userData.col); sp.material.depthTest = true; return sp; });
    const tw = new THREE.Vector3();
    updaters.push({ userData: { update: (t) => { const nk = dusk.night;
      if (snowDay) { snowDay.material.opacity = 0.95 * (1 - nk); snowDay.visible = nk < 0.98; snowNight.material.opacity = 0.9 * nk; }
      glowBulbs.forEach((b, i) => { const f = 0.7 + 0.3 * Math.sin(t * 2.1 + i * 1.7); b.material.emissive?.set(b.userData.col).multiplyScalar(0.25 + 0.75 * nk * f); b.getWorldPosition(tw); gl[i].position.copy(tw); gl[i].material.opacity = nk * f; }); } } });
  }
  // 조개 반짝임: 누를 수 있다는 표시
  const sparkTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.translate(32, 32);
    const g = x.createRadialGradient(0, 0, 0, 0, 0, 30); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,246,214,0.55)'); g.addColorStop(1, 'rgba(255,230,180,0)'); x.fillStyle = g; x.fillRect(-32, -32, 64, 64);
    x.fillStyle = 'rgba(255,255,255,0.95)'; for (const r of [0, Math.PI / 2]) { x.save(); x.rotate(r); x.beginPath(); x.moveTo(-30, 0); x.quadraticCurveTo(0, 2.5, 30, 0); x.quadraticCurveTo(0, -2.5, -30, 0); x.fill(); x.restore(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const sparks = shells.map(() => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: sparkTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); sp.scale.setScalar(0.2); scene.add(sp); return sp; });
  const shellHop = shells.map(() => 0);
  // 먼 바다와 하늘
  const boat1 = createBoat(7.5); boat1.position.set(-22, 0, -125); scene.add(boat1); updaters.push(boat1);
  const boat2 = createBoat(9, '#8f7aa6', '#ffe9d6'); boat2.position.set(30, 0, -300); scene.add(boat2); updaters.push(boat2);
  const island = createIsland(); island.position.set(-58, 0, -560); island.scale.setScalar(1.35); scene.add(island); updaters.push(island);
  const gulls = [createGull({ cx: -6, cy: 7, cz: -34, rx: 15, rz: 6, speed: 0.2, ph: 0 }), createGull({ cx: 6, cy: 8.5, cz: -44, rx: 18, rz: 8, speed: -0.16, ph: 2.2, size: 1.1 }), createGull({ cx: -2, cy: 4.2, cz: -17, rx: 7, rz: 3, speed: 0.27, ph: 4.1, size: 0.8 })];
  for (const o of gulls) { scene.add(o); updaters.push(o); }
  const motes = createMotes(Q.finish ? 46 : 24); scene.add(motes); updaters.push(motes);

  // ----- 하늘에서 보기(버드뷰)용: 다른 사람들의 자리와 흔적. 지금은 꾸며 둔 예시이고, 나중에 실제 이용자 자리로 바뀔 곳 -----
  const others = new THREE.Group(); others.visible = false; scene.add(others);
  const addOther = (o, x, z, ry = 0, sc = 1) => { o.position.x = x; o.position.z = z; o.rotation.y = ry; o.scale.setScalar(sc); others.add(o); if (o.userData.update) updaters.push(o); return o; };
  const labelTex = (text, bg = 'rgba(255,248,236,0.92)', fg = '#5a4034') => {
    const [t1, t2] = String(text).split('\n'); const c = document.createElement('canvas'); c.width = 512; c.height = t2 ? 210 : 112; const x = c.getContext('2d');
    const F = '"Gaegu", "Nanum Pen Script", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
    x.font = `600 44px ${F}`; let tw = x.measureText(t1).width; if (t2) { x.font = `400 40px ${F}`; tw = Math.max(tw, x.measureText(t2).width); } tw = Math.min(496, tw + 56);
    x.fillStyle = bg; x.beginPath(); x.roundRect(256 - tw / 2, 14, tw, c.height - 28, 42); x.fill(); x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `600 44px ${F}`; x.fillText(t1, 256, t2 ? 60 : 58, 450);
    if (t2) { x.font = `400 40px ${F}`; x.fillStyle = '#7a6052'; x.fillText(t2, 256, 142, 450); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const labels = [], spots = [{ x: SPOT.x, z: SPOT.z, mine: true, seat: -1 }], otherShells = [];
  const sampleNotes = [['바다의 뚜껑', '파도 소리 들으면서 읽으니까 문장이 더 천천히 들어온다'], ['작은 것들의 신', '오늘은 스무 쪽. 내일 또 올게'], ['어린 왕자', '길들인다는 건 시간을 쓰는 일'], ['달러구트 꿈 백화점', '졸리지만 한 장만 더'], ['모모', '시간은 삶이고 삶은 마음속에 있다'], ['긴긴밤', '노을이 예뻐서 책을 잠깐 덮었다']];
  const addLabel = (text, x, z, y = 0.6, bg) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTex(text, bg), transparent: true, depthTest: false, depthWrite: false })); sp.scale.set(3.7, String(text).includes('\n') ? 1.52 : 0.81, 1); sp.position.set(x, y, z); sp.renderOrder = 50; sp.userData.text = text; sp.userData.bg = bg; others.add(sp); labels.push(sp); return sp; };
  const sandTexts = [], sampleSand = [];
  const addSandText = (text, x, z, ry, w = 2.6) => {
    const mat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: 0.85 });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 3), mat); m.rotation.set(-Math.PI / 2, 0, ry); m.position.set(x, 0.006, z); m.renderOrder = 2; others.add(m);
    const draw = () => { const c = document.createElement('canvas'); c.width = 768; c.height = 256; const g = c.getContext('2d'); g.globalAlpha = 0.7; g.drawImage(textToCanvas(text, FONTS[0], '#fff0d8'), 2, 3); g.globalAlpha = 1; g.drawImage(textToCanvas(text, FONTS[0], '#8a5644'), 0, 0); mat.map?.dispose(); mat.map = new THREE.CanvasTexture(c); mat.map.colorSpace = THREE.SRGBColorSpace; mat.needsUpdate = true; };
    draw(); sandTexts.push(draw); sampleSand.push(m);
  };
  const stepMat = new THREE.MeshBasicMaterial({ color: '#7a4a3c', transparent: true, opacity: 0.3, depthWrite: false });
  const stepGeo = new THREE.CircleGeometry(0.07, 10);
  const addSteps = (x0, z0, x1, z1) => { const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 0.32), ang = Math.atan2(x1 - x0, z1 - z0);
    for (let i = 0; i <= n; i++) { const u = i / n, sd = i % 2 ? 1 : -1, m = new THREE.Mesh(stepGeo, stepMat); m.rotation.set(-Math.PI / 2, 0, ang); m.scale.set(0.7, 1.25, 1);
      m.position.set(x0 + (x1 - x0) * u + Math.cos(ang) * 0.09 * sd + Math.sin(u * 9) * 0.05, 0.005, z0 + (z1 - z0) * u - Math.sin(ang) * 0.09 * sd); m.renderOrder = 2; others.add(m); } };
  // 다른 사람 자리: 자리마다 이름표·조개·모래글씨를 기억해 두고, 실제 사람이 남긴 글이 오면 바꿔 끼운다 (setPeople)
  const seats = [];
  const SAND_AT = [[0.35, 1.5], [-0.4, 1.3], [0.35, 1.45], [0.35, 1.45], [0.1, 1.5], [0.35, 1.45]];   // 자리마다 모래글씨 놓을 곳 (옆 자리와 안 겹치게)
  [[-5.4, 1.2, '#6fa8c9', 0.3, '소미 · 읽는 중'], [4.9, 0.4, '#f2c14e', -0.4, '바다곰 · 읽는 중'], [-2.9, 4.0, '#b98ad0', 0.8, null], [3.2, 3.6, '#7cc4a0', -0.2, '달빛 · 쉬는 중'], [8.2, 2.6, '#ee8f78', 0.5, null]].forEach(([x, z, col, ry, name], i) => {
    const p = addOther(PR.createParasol(col, '#fbeeda'), x, z, ry, 0.86); p.rotation.z = 0.08 * (i % 2 ? 1 : -1);
    addOther(PR.createMat(), x + 0.9, z + 0.6, ry + 0.4, 0.9);
    const osh = addOther(i % 2 ? PR.createConch() : PR.createShell(shellCols[i % 6]), x - 0.5, z + 1.0, i, 1.0);
    const entry = { o: osh, who: name ? name.split(' ')[0] : '누군가', title: sampleNotes[i][0], text: sampleNotes[i][1] }; otherShells.push(entry);
    spots.push({ x: x + 0.3, z: z + 0.4, mine: false, seat: i });
    if (i % 3 === 0) addOther(PR.createBall(), x + 1.7, z - 0.3, 0, 0.9);
    const label = addLabel(name || '', x, z - 1.5, 0.6); label.visible = !!name;
    const pMats = []; p.userData.top.traverse((o) => { if (o.isMesh && o.material?.emissive && !o.userData.isOutline) pMats.push(o.material); });
    seats.push({ pMats, x, z, ry, name, entry, label, sample: { ...entry }, sand: null, at: SAND_AT[i] });
  });
  // 밤: 다른 사람 자리마다 꺼져 가는 모닥불 잔불(은은한 빛). 그 자리를 가까이 보면 랜턴 하나가 켜져 조개와 모래글씨를 비춘다
  const emberTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,170,90,1)'); g.addColorStop(0.25, 'rgba(240,90,40,.6)'); g.addColorStop(1, 'rgba(200,60,30,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  seats.forEach((st, i) => {
    st.ember = addOther(PR.createCampfire(), st.x - 1.0, st.z + 0.55, i * 1.1, 0.62);   // 불꽃 없이 돌·장작만
    st.emberGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: emberTex, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, opacity: 0 })); st.emberGlow.scale.setScalar(0.95); st.emberGlow.position.set(st.x - 1.0, 0.1, st.z + 0.55); glowScene.add(st.emberGlow);
  });
  const visitLamp = PR.createLantern(); visitLamp.scale.setScalar(1.25); visitLamp.visible = false; scene.add(visitLamp); updaters.push(visitLamp);
  const visitGlow = mkGlow(0.8); let visitK = 0, visitSeat = -1, labelsLit = false;
  addOther(PR.createCastle(), -6.6, 4.4, 0.5, 0.9); addOther(PR.createCastle(), 6.3, 4.6, -0.8, 0.75);
  // 비어 있는 자리: 돗자리와 조개만 남고, 발자국이 멀어진다
  addOther(PR.createMat(), 5.6, -0.4 + 2.6, -0.3, 0.9); addOther(PR.createShell('#f7c9b6'), 6.5, 2.9, 1, 0.9); addOther(PR.createConch(), 5.0, 3.0, 2, 0.8);
  spots.push({ x: 5.7, z: 2.6, mine: false, seat: -1 });
  addSteps(6.2, 2.9, 10.5, 5.6);
  addSteps(-5.0, 1.9, -3.4, -0.9); addSteps(3.0, 3.2, 1.6, 5.8); addSteps(-8.0, 4.0, -10.5, 2.0);
  addSandText('오늘도 수고했어', -3.3, 1.9, 0.12); addSandText('소미 다녀감', 2.6, 1.5, -0.1, 2.0); addSandText('또 올게 바다야', -6.6, 2.5, 0.2, 2.4); addSandText('한 장만 더', 7.2, 1.0, -0.15, 2.0);
  // 실제 사람들: [{ nick, shell: {id,title,text}|null, sand: spec|null }] 를 앞자리부터 채운다. 빈 자리는 예시 그대로(이름표 없이)
  const setLabel = (sp, text) => { sp.userData.text = text; sp.material.map?.dispose(); sp.material.map = labelTex(text, sp.userData.bg); sp.scale.y = text.includes('\n') ? 1.52 : 0.81; sp.visible = !!text; };
  const cut = (t, n) => { const a = [...String(t || '').replace(/\s+/g, ' ').trim()]; return a.length > n ? a.slice(0, n).join('') + '…' : a.join(''); };
  function setPeople(people = []) {
    const real = people.length > 0;
    sampleSand.forEach((m) => { m.visible = !real; });
    seats.forEach((st, i) => {
      const pp = people[i]; st.person = pp || null;
      if (st.sand) { st.sand.visible = false; }
      if (!pp) { Object.assign(st.entry, st.sample); st.entry.o.visible = true; setLabel(st.label, real ? '' : (st.name || '')); return; }
      const sh = pp.shell;
      setLabel(st.label, sh ? `${cut(pp.nick, 12)}\n${sh.title ? '『' + cut(sh.title, 10) + '』 ' : ''}${cut(sh.text || sh.title, sh.title ? 8 : 14)}` : cut(pp.nick, 12));
      if (sh) Object.assign(st.entry, { id: sh.id, who: pp.nick, title: sh.title, text: sh.text, sample: false }); st.entry.o.visible = !!sh;
      if (pp.sand) {
        if (!st.sand) {
          const mat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false });
          st.sand = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 2.3 / 3), mat); st.sand.rotation.set(-Math.PI / 2, 0, st.ry * 0.2); st.sand.position.set(st.x + st.at[0], 0.007, st.z + st.at[1]); st.sand.renderOrder = 2; others.add(st.sand);
          st.sandCv = document.createElement('canvas'); st.sandCv.width = 768; st.sandCv.height = 256; mat.map = new THREE.CanvasTexture(st.sandCv); mat.map.colorSpace = THREE.SRGBColorSpace;
        }
        engraveCanvas(st.sandCv, pp.sand); st.sand.material.map.needsUpdate = true; st.sand.visible = true;
      }
    });
  }
  [[-1.8, 2.6], [1.4, 4.3], [-4.2, 3.1], [6.9, 3.9], [-7.3, 1.5], [9.2, 4.4], [0.6, 5.4], [-9.4, 4.9]].forEach(([x, z], i) => addOther(i % 3 ? PR.createShell(shellCols[i % 6]) : PR.createStarfish(i % 2 ? '#f6b56a' : '#e88aa0'), x, z, i * 1.3, 0.85));
  // 내 자리 표시
  const myRing = new THREE.Mesh(new THREE.RingGeometry(1.25, 1.36, 48), new THREE.MeshBasicMaterial({ color: '#fff3c8', transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }));
  myRing.rotation.x = -Math.PI / 2; myRing.position.set(CHAIR_POS.x, 0.012, CHAIR_POS.z + 0.1); others.add(myRing);
  const myLabel = addLabel('내 자리', CHAIR_POS.x, CHAIR_POS.z - 1.7, 0.6, 'rgba(255,255,255,0.96)');
  document.fonts?.ready?.then(() => setTimeout(() => { sandTexts.forEach((d) => d()); labels.forEach((sp) => { sp.material.map.dispose(); sp.material.map = labelTex(sp.userData.text, sp.userData.bg); }); }, 300));
  let view = 'seat', onView = null; const bird = { k: 0, b: 0 }, focus = { x: SPOT.x, z: SPOT.z, mine: true };
  function setView(v, spot = null) { view = v; if (v === 'focus') Object.assign(focus, spot || spots[0]); if (v !== 'bird') { look.tx = 0; look.ty = 0; } if (v !== 'focus') pick.on = false; onView?.(v, focus); }
  const cam = { pos: new THREE.Vector3(), pitch: 0, fov: 40, init: false }, camT = { pos: new THREE.Vector3(), pitch: 0, fov: 40 };
  const pick = { on: false, onShell: null, onOther: null, noted: new Set(), hover: -1 };

  // ----- 마무리 패스 -----
  const rt = new THREE.WebGLRenderTarget(1, 1, { type: halfOK ? THREE.HalfFloatType : THREE.UnsignedByteType, samples: Q.msaa });
  if (!halfOK) rt.texture.colorSpace = THREE.SRGBColorSpace;
  const finishU = { uOX: { value: 0 }, uMoonX: { value: 0.2 }, tScene: { value: rt.texture }, uRes: { value: new THREE.Vector2() }, uDpr: { value: 1 }, uPaper: { value: Q.finish ? 1 : 0 }, uSun: { value: new THREE.Vector2(0.7, 0.75) }, uDof: { value: 1 }, uFocus: { value: 0.35 }, uDusk: { value: 0 }, uHor: { value: 0.6 }, uSkyK: { value: 1 }, uNight: { value: 0 }, uSink: { value: 0 }, uTime: { value: 0 }, uSunR: { value: 0.04 }, uLamp0: { value: new THREE.Vector3() }, uLamp1: { value: new THREE.Vector3() }, uSunD: { value: new THREE.Vector2(0.65, 0.7) }, uLamp2: { value: new THREE.Vector3() }, uLamp3: { value: new THREE.Vector3() }, uXDark: { value: XON ? 0.5 : 0 }, uBird: { value: 0 } };
  const finishScene = new THREE.Scene();
  const finish = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: finishU, depthTest: false, depthWrite: false, vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: FINISH_FRAG,
  }));
  finish.frustumCulled = false; finishScene.add(finish);
  const ortho = new THREE.OrthographicCamera();

  // ----- 카메라: 기본 구도는 S4와 같은 풀이(수평선·의자 발밑을 그림 좌표에 맞춤). 둘러보기는 실제로 카메라를 옮긴다 -----
  // W: 구도를 잡는 (가상) 화면 폭, Wa: 실제 캔버스 폭, OX: 가상 화면에서 실제 캔버스 왼쪽 끝의 위치(css px).
  // 세로 휴대폰은 가상 화면을 4:3로 넓게 잡고, 보이는 부분(Wa)만 그린다 → 화질·속도는 예전 그대로, 양옆은 OX를 옮겨서 본다.
  let W = 1, Wa = 1, H = 1, L = null, simT = 0, virtualW = 0, OX = 0;
  const base = { pos: new THREE.Vector3(), pitch: 0, fov: 40, f: 1, d: 5 };
  const look = { on: false, x: 0, y: 0, tx: 0, ty: 0, k: 0 };          // x,y: -1~1 (현재값), tx,ty: 목표, k: 둘러보기 전환 0~1
  const gPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), gRay = new THREE.Raycaster(), gNdc = new THREE.Vector2(), gHit = new THREE.Vector3(), tmp = new THREE.Vector3();
  function groundFromStage(sx, sy) {
    const px = L.tx + sx * L.scale, py = L.ty + sy * L.scale;
    gNdc.set((px / W) * 2 - 1, -(py / H) * 2 + 1); gRay.setFromCamera(gNdc, refCam);
    return gRay.ray.intersectPlane(gPlane, gHit) ? gHit.clone() : new THREE.Vector3();
  }
  /** 월드 점 → 현재 카메라 화면(css px) */
  function screenOf(v) { tmp.copy(v).project(camera); return [(tmp.x + 1) / 2 * Wa, (1 - tmp.y) / 2 * H]; }
  /** 월드 점 → 기준 구도에서의 무대 좌표 */
  function stageOf(v) { tmp.copy(v).project(refCam); return [(((tmp.x + 1) / 2) * W - L.tx) / L.scale, (((1 - tmp.y) / 2) * H - L.ty) / L.scale]; }

  function layout() {
    Wa = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight; W = Math.max(Wa, virtualW || 0); OX = Math.max(0, Math.min(W - Wa, OX));
    renderer.setSize(Wa, H, false);
    const dpr = renderer.getPixelRatio();
    rt.setSize(Math.round(Wa * dpr), Math.round(H * dpr));
    finishU.uRes.value.set(Math.round(Wa * dpr), Math.round(H * dpr)); finishU.uDpr.value = dpr;
    L = beach.layout(W, H, dpr);
    const s = L.scale, cy = H / 2, SCALE_C = L.portrait ? 178 : 205, TA = 0.3;     // S7: 290 → 205/178, 한 걸음 물러난 시점
    const yH = L.horizonFrac * H; finishU.uHor.value = 1 - L.horizonFrac;
    const feetStage = Math.min(805, L.stageBottom - 0.2 * (L.stageBottom - L.stageTop));
    const yC = L.ty + feetStage * s;
    const A = cy - yH, B = (yC - cy) / A;
    const u = (-(B + 1) + Math.sqrt((B + 1) ** 2 + 4 * B * TA * TA)) / (2 * B * TA);
    const f = A / u, d = f / (SCALE_C * s), camY = TA * d;
    base.pitch = Math.atan(u); base.f = f; base.d = d; base.fov = THREE.MathUtils.radToDeg(2 * Math.atan((H / 2) / f));
    base.pos.set(0, camY, d + CHAIR_POS.z - 0.36);
    refCam.fov = base.fov; refCam.aspect = W / H; refCam.position.copy(base.pos); refCam.rotation.order = 'YXZ'; refCam.rotation.set(-base.pitch, 0, 0);
    refCam.updateProjectionMatrix(); refCam.updateMatrixWorld(); refCam.matrixWorldInverse.copy(refCam.matrixWorld).invert();
    beach.setRef(new THREE.Matrix4().multiplyMatrices(refCam.projectionMatrix, refCam.matrixWorldInverse));
    L.feetStage = feetStage; L.camY = camY; L.camDist = d;
    // 소품 배치: 무대 좌표 → 바닥 3D 좌표
    const hw = (W / s) / 2, bottom = L.stageBottom, cx = STAGE.focusX, k = THREE.MathUtils.clamp((hw - 237) / 360, 0, 1), mix = THREE.MathUtils.lerp;
    for (const it of items) {
      const g = groundFromStage(cx + mix(it.dxP, it.dxL, k), Math.min(mix(it.syP, it.syL, k), bottom + 4));
      it.o.position.set(g.x, it.y0, g.z); it.o.scale.setScalar(it.s0 * mix(it.sP, 1, k)); it.o.userData.s0 = it.o.scale.x;
    }
    parasol.position.set(mix(-0.5, -0.92, k), 0, CHAIR_POS.z - 0.42);
    applyOffset();
    applyCamera(true);
    placeShore?.();
  }

  /** 가상 화면에서 보이는 부분이 바뀔 때: 바탕 그림 셰이더와 해 위치를 실제 캔버스 기준으로 */
  function applyOffset() {
    if (!L) return; const s = L.scale; beach.setOffset(OX); finishU.uOX.value = OX; finishU.uMoonX.value = ((W - Wa) / 2 + 0.2 * Wa - OX) / Wa;   // 별과 달도 가상 화면에 붙어 함께 옮겨 감
    finishU.uSun.value.set((L.tx + 1000 * s - OX) / Wa, 1 - (L.ty + 232 * s) / H); finishU.uSunR.value = 30 * s / H; finishU.uSunD.value.set((L.tx + 1000 * s - OX) / Wa, 1 - (L.ty + 338 * s) / H);   // 그림 속 해 원반 위치
  }
  let camDt = 0;
  function applyCamera(snap) {
    const k = look.k, x = look.x * k, y = look.y * k;
    const idle = (1 - k) * (L.portrait ? 0.035 : 0.07), truck = x * 0.95 + Math.sin(simT * 0.21) * idle, fwd = (y < 0 ? -y * 1.0 : -y * 0.45) + 0.25 * k + (Math.sin(simT * 0.13 + 1.0) * 0.5 + 0.5) * idle;     // 위로 끌면 앞으로, 아래로 끌면 조금 뒤로
    const yaw = Math.atan2(truck, base.d) * 0.18, zoom = 1 + 0.08 * k;
    const wide = W / H > 1 ? 1 : 0;
    const seatFov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(base.fov) / 2) / zoom));
    if (view === 'bird') { camT.pos.set(look.x * BIRD_X[wide], wide ? 13.5 : 15, 3.4 + look.y * BIRD_Z); camT.pitch = -1.32; camT.fov = wide ? 52 : 64; }
    else if (view === 'focus') {   // 세로 휴대폰은 실제로 보이는 폭(Wa)이 좁아서 조금 더 물러나고, 가상 화면 중 보이는 부분의 가운데에 자리가 오게 옆으로 맞춘다
      const tall = Wa / H < 0.8, hh = tall ? 6.4 : wide ? 4.3 : 5.6, dz = tall ? 4.2 : wide ? 3.3 : 3.6; camT.fov = tall ? 52 : wide ? 44 : 54; camT.pitch = -0.93;
      const sliceX = W > Wa + 0.5 ? ((OX + Wa / 2) / W) * 2 - 1 : 0, shift = sliceX * Math.tan(THREE.MathUtils.degToRad(camT.fov) / 2) * (W / H) * Math.hypot(hh, dz + 0.4);
      camT.pos.set(focus.x - shift, hh, focus.z + dz);
    }   // 한 번 더 물러난 화면: 조개와 글씨가 한눈에 보이고 누르기 쉽다
    else { camT.pos.set(base.pos.x + truck, base.pos.y - 0.1 * Math.max(0, fwd), base.pos.z - fwd); camT.pitch = -base.pitch; camT.fov = seatFov; }
    if (!cam.init || snap === true) { cam.pos.copy(camT.pos); cam.pitch = camT.pitch; cam.fov = camT.fov; cam.init = true; }
    else { const a = Math.min(1, camDt * 3.2); cam.pos.lerp(camT.pos, a); cam.pitch += (camT.pitch - cam.pitch) * a; cam.fov += (camT.fov - cam.fov) * a; }
    camera.fov = cam.fov; camera.aspect = W / H; camera.position.copy(cam.pos);
    const away = THREE.MathUtils.clamp((-cam.pitch - base.pitch) / 0.5, 0, 1);
    camera.rotation.set(cam.pitch, yaw * (1 - away), 0);
    if (W > Wa + 0.5) camera.setViewOffset(W, H, OX, 0, Wa, H); else if (camera.view?.enabled) camera.clearViewOffset();
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    bird.k = away; finishU.uBird.value = away; bird.b = THREE.MathUtils.clamp((-cam.pitch - 1.0) / 0.3, 0, 1);
    beach.setSky(-(base.f * Math.tan(yaw)) / L.scale, zoom);                      // 하늘은 무한히 멀리: 회전만큼만 옆으로
  }
  addEventListener('resize', layout);
  layout();

  // ----- 둘러보기: 끌어서 제한된 범위 안에서 이동 -----
  let drag = null, tap = null; const BIRD_X = [6.5, 4.5], BIRD_Z = 4.0, dragA = new THREE.Vector3(), dragB = new THREE.Vector3();   // 둘러보기에서 옆으로/앞뒤로 움직일 수 있는 거리
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  canvas.addEventListener('pointerup', (e) => {
    if (!tap || Math.hypot(e.clientX - tap.x, e.clientY - tap.y) > 8) return;
    const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera);
    const mx = e.clientX - r.left, my = e.clientY - r.top;
    if (view === 'bird') {      // 누른 곳에서 가장 가까운 자리(내 자리, 다른 사람 자리)를 가까이 본다
      if (!ray.ray.intersectPlane(gPlane, gHit)) return; let best = null, bd = 2.6;
      for (const sp of spots) { const d = Math.hypot(gHit.x - sp.x, gHit.z - sp.z); if (d < bd) { bd = d; best = sp; } }
      if (best) setView(best.mine ? 'seat' : 'focus', best); return;   // 내 자리를 누르면 바로 내 자리로
    }
    if (view === 'seat') {      // 내 자리: 누른 곳에서 가장 가까운 물건 하나만 (반경 안에서, 반경 대비 거리가 가장 짧은 것)
      const t = seatTargetAt(mx, my); pick.onTap?.(mx, my, !!t); if (t) t.fire(); return;
    }
    if (view === 'focus') {     // 조개 누르기 (작은 화면에서도 누르기 쉽게 넉넉히)
      let best = null, bd = 56;
      shells.forEach((sh, i) => { const [sx, sy] = screenOf(sh.position); const d = Math.hypot(sx - mx, sy - my); if (d < bd) { bd = d; best = () => pick.onShell?.(i); } });
      otherShells.forEach((os) => { if (!os.o.visible) return; const [sx, sy] = screenOf(os.o.position); const d = Math.hypot(sx - mx, sy - my); if (d < bd) { bd = d; best = () => pick.onOther?.(os); } });
      best?.();
    }
  });
  // 내 자리 화면에서 누를 수 있는 물건들: 보이는 부분의 화면 위 네모(css px)로 판정한다.
  //  - 손가락 크기만큼(최소 46px) 넉넉히 넓히되, 물건 자체 위를 누른 경우가 넓힌 테두리만 걸친 경우보다 항상 먼저
  //  - 둘 다 물건 위라면 화면에서 더 작은 물건(앞에 놓인 작은 꽃게, 조개 등)이 먼저
  const hitBox = new THREE.Box3(), hitTmp = new THREE.Box3(), hitV = new THREE.Vector3();
  function screenBox(obj, minPx = 46) {
    hitBox.makeEmpty(); obj.updateWorldMatrix(true, true);
    const walk = (o) => { if (!o.visible || o.userData.noHit) return;
      if (o.isMesh && o.geometry) { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); hitTmp.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld); hitBox.union(hitTmp); }
      for (const c of o.children) walk(c); };
    walk(obj);
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    if (hitBox.isEmpty()) { const [x, y] = screenOf(hitV.setFromMatrixPosition(obj.matrixWorld)); x0 = x1 = x; y0 = y1 = y; }
    else for (let i = 0; i < 8; i++) { hitV.set(i & 1 ? hitBox.max.x : hitBox.min.x, i & 2 ? hitBox.max.y : hitBox.min.y, i & 4 ? hitBox.max.z : hitBox.min.z); const [x, y] = screenOf(hitV); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const px = Math.max(6, (minPx - (x1 - x0)) / 2), py = Math.max(6, (minPx - (y1 - y0)) / 2);
    return { x0, y0, x1, y1, px, py, area: Math.max(1, (x1 - x0) * (y1 - y0)), cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
  }
  function seatTargets() {
    const list = [], add = (obj, fire, extra = {}) => list.push({ ...screenBox(obj), fire, ...extra });
    shells.forEach((sh, i) => add(sh, () => { shellHop[i] = 1; pick.onShell?.(i); }, { shell: i }));
    for (const cr of [crab, crab2]) if (cr.visible) add(cr, () => { const [x, y] = screenOf(cr.userData.worldPos(tmp2)); cr.userData.poke(); pick.onCrab?.(x, y, cr === crab2); });
    if (notebook.visible) add(notebook, () => pick.onNotebook?.());
    if (bottle.visible) add(bottle, () => pick.onBottle?.());
    if (pick.onCastle) add(castle, () => pick.onCastle?.());
    return list;
  }
  function seatTargetAt(mx, my) {
    let best = null, bk = Infinity;
    for (const t of seatTargets()) {
      const inside = mx >= t.x0 && mx <= t.x1 && my >= t.y0 && my <= t.y1, near = mx >= t.x0 - t.px && mx <= t.x1 + t.px && my >= t.y0 - t.py && my <= t.y1 + t.py;
      if (!near) continue;
      const k = (inside ? 0 : 1e9) + (inside ? t.area : Math.hypot(mx - t.cx, my - t.cy));
      if (k < bk) { bk = k; best = t; }
    }
    return best;
  }
  function shellAt(mx, my) { let best = -1, bd = Math.max(40, Math.min(W, H) * 0.075); shells.forEach((sh, i) => { const [sx, sy] = screenOf(sh.position); const d = Math.hypot(sx - mx, sy - (my + 6)); if (d < bd) { bd = d; best = i; } }); return best; }
  canvas.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || view !== 'seat') { pick.hover = -1; return; } const r = canvas.getBoundingClientRect(); const t = seatTargetAt(e.clientX - r.left, e.clientY - r.top); pick.hover = t && t.shell != null ? t.shell : -1; canvas.style.cursor = t ? 'pointer' : ''; });
  canvas.addEventListener('pointerdown', (e) => { tap = { x: e.clientX, y: e.clientY }; if (view !== 'bird') return; drag = { x: e.clientX, y: e.clientY, tx: look.tx, ty: look.ty }; canvas.setPointerCapture?.(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    // 지도처럼: 손가락이 짚은 모래가 손가락을 그대로 따라온다. 카메라는 위에서 평행 이동만 하므로 두 화면 점이 가리키는 바닥 차이 = 옮길 거리
    const r = canvas.getBoundingClientRect(), hit = (cx, cy, out) => { ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); return ray.ray.intersectPlane(gPlane, out); };
    if (!hit(drag.x, drag.y, dragA) || !hit(e.clientX, e.clientY, dragB)) return;
    const wide = W / H > 1 ? 1 : 0;
    look.tx = THREE.MathUtils.clamp(drag.tx + (dragA.x - dragB.x) / BIRD_X[wide], -1, 1);
    look.ty = THREE.MathUtils.clamp(drag.ty + (dragA.z - dragB.z) / BIRD_Z, -1, 1);
  });
  const endDrag = () => { drag = null; };
  canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
  function setLook(on) { look.on = on; if (!on) { look.tx = 0; look.ty = 0; } }

  // ----- 모래에 글씨 남기기: 손글씨·글자 그림(가로:세로 3:1)을 물가 띠에 찍는다. 파도가 닿는 쪽부터 조금씩 지워진다 -----
  // S8: 모래글씨를 하트와 같은 방식으로 "모래 상태 지도"에 판다 → 바닥 셰이더가 홈의 그늘·밝은 벽을 그려 모래에 자연스럽게 남는다.
  //      물범 앞 마른 모래(파도가 닿지 않는 곳)라 지워지지 않고, 쓰는 순서대로 파이며, 새로 쓰면 앞 글씨는 쓸려 평평해진다.
  let sandW = null; const SAND_TALL = 1.6;
  function sandBox() {
    const hw = (W / L.scale) / 2, k = THREE.MathUtils.clamp((hw - 237) / 360, 0, 1);
    const w = THREE.MathUtils.lerp(300, 400, k);
    return { cx: STAGE.focusX + THREE.MathUtils.lerp(-5, -40, k), cy: THREE.MathUtils.lerp(950, 946, k), w, h: w / 3 * SAND_TALL };
  }
  const sandCanvas = (spec, p) => { const m = sandMask(spec, p, 768, 256 * SAND_TALL | 0); return m; };
  function writeSand(spec, { instant = false, delay = 0.7 } = {}) {
    if (sandW && sandW.drawn > 0) sandW.erasing = { mask: sandCanvas(sandW.spec, 1), box: sandW.box, left: 4 };
    const box = sandBox();
    const prevErase = sandW?.erasing;
    sandW = { spec, box, p: instant ? 1 : 0, wait: instant ? (simT < 1 ? 1 - simT : 0) : delay, dur: spec.strokes ? 2.0 : 1.7, drawn: 0, erasing: prevErase, instant };
    return sandW;
  }
  function updateSand(dt) {
    const d = sandW; if (!d || !printed) return;
    if (d.erasing && d.erasing.left > 0) { const e = d.erasing; beach.stamp(e.mask, e.box.cx, e.box.cy, e.box.w, e.box.h, 0.3, true); e.left--; return; }   // 앞 글씨를 몇 번에 나눠 메움
    if (d.wait > 0) { d.wait -= dt; return; }
    if (d.drawn >= 1) return;
    d.p = d.instant ? 1 : Math.min(1, d.p + dt / d.dur);
    if (d.p - d.drawn > 0.035 || d.p >= 1) { beach.stamp(sandCanvas(d.spec, d.p), d.box.cx, d.box.cy, d.box.w, d.box.h, 1); d.drawn = d.p; }
  }
  // ----- 거울: 물범은 그대로 두고, 앞에서 본 얼굴만 따로 그려 거울 속에 보여 준다 -----
  const mirrorRT = new THREE.WebGLRenderTarget(256, 256); mirrorRT.texture.colorSpace = THREE.SRGBColorSpace;
  const mirrorCam = new THREE.PerspectiveCamera(24, 1, 0.1, 30), mirrorBuf = new Uint8Array(256 * 256 * 4), mirrorBg = new THREE.Color('#cfe7ea'), headP = new THREE.Vector3();
  function renderMirror(ctx2d) {
    const ch = chars[charIdx], yaw = ch.group.rotation.y, f = ch.front, dx = Math.sin(yaw) * f, dz = Math.cos(yaw) * f, isSeal = ch === sealChar;
    ch.head.getWorldPosition(headP);
    mirrorCam.position.set(headP.x + dx * 2.6 + dz * 0.2, headP.y + (isSeal ? 0.22 : 0.02), headP.z + dz * 2.6 - dx * 0.2); mirrorCam.lookAt(headP.x, headP.y + (isSeal ? 0.16 : -0.06), headP.z);
    const vis = scene.children.map((o) => o.visible);
    scene.children.forEach((o) => { if (!o.isLight && o !== chars[charIdx].group) o.visible = false; });
    const bg = scene.background; scene.background = mirrorBg;
    renderer.setRenderTarget(mirrorRT); renderer.render(scene, mirrorCam); renderer.setRenderTarget(null);
    scene.background = bg; scene.children.forEach((o, i) => { o.visible = vis[i]; });
    renderer.readRenderTargetPixels(mirrorRT, 0, 0, 256, 256, mirrorBuf);
    const img = ctx2d.createImageData(256, 256);
    for (let y = 0; y < 256; y++) img.data.set(mirrorBuf.subarray((255 - y) * 1024, (256 - y) * 1024), y * 1024);
    ctx2d.putImageData(img, 0, 0);
  }

  // ----- 시험 글씨: 모래 상태 지도의 "파인 깊이"에 글자를 찍는다 (S6 모래글씨의 기술 검증) -----
  function stampTest(text = '파도서재') {
    const c = document.createElement('canvas'); c.width = 512; c.height = 128;
    const x = c.getContext('2d'); x.clearRect(0, 0, 512, 128);
    x.font = '700 84px "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.lineJoin = 'round'; x.lineWidth = 9; x.strokeStyle = 'rgba(0,0,0,0.55)'; x.strokeText(text, 256, 68);   // 가장자리는 얕게
    x.fillStyle = '#000'; x.fillText(text, 256, 68);
    const hw = (W / L.scale) / 2, narrow = hw < 420, w = narrow ? hw * 0.55 : 360, cx = narrow ? STAGE.focusX - hw + w / 2 + 14 : STAGE.focusX - 330, cy = 735;   // 좁은 화면은 왼쪽 끝에 작게
    beach.stamp(c, cx, cy, w, w / 4, 1);          // 의자 왼쪽, 파도가 닿는 띠(무대 y 690~780)에 걸치게
    return { cx, cy, w, h: w / 4 };
  }

  // ----- 모래 위 발자국과 낙서 (모래 상태 지도에 찍음. 물이 닿는 쪽은 파도에 조금씩 지워진다) -----
  let printed = false, nextPage = 14, washT = 0, canopyK = 1, lastCanopy = 1; const tmp2 = new THREE.Vector3(), tmp3 = new THREE.Vector3(), tmp4 = new THREE.Vector3();
  function stampPrints() {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d');
    x.fillStyle = 'rgba(0,0,0,0.85)';
    for (let i = 0; i < 15; i++) {            // 오른쪽 아래에서 의자 옆까지 걸어온 발자국
      const u = i / 14, px = 480 - u * 400 - Math.sin(u * 3) * 30, py = 236 - u * 190 + Math.sin(u * 5) * 6, side = i % 2 ? 1 : -1;
      x.save(); x.translate(px + side * 5, py + side * 6); x.rotate(-0.6 - u * 0.3 + side * 0.25); x.beginPath(); x.ellipse(0, 0, 9, 5, 0, 0, 6.3); x.fill(); x.restore();
    }
    const hw = (W / L.scale) / 2, k = THREE.MathUtils.clamp((hw - 237) / 360, 0, 1);
    beach.stamp(c, STAGE.focusX + THREE.MathUtils.lerp(120, 390, k), 915, THREE.MathUtils.lerp(260, 520, k), THREE.MathUtils.lerp(180, 230, k), 0.8);
    const h = document.createElement('canvas'); h.width = h.height = 128; const y = h.getContext('2d');
    y.strokeStyle = 'rgba(0,0,0,0.95)'; y.lineWidth = 9; y.lineCap = 'round'; y.lineJoin = 'round'; y.beginPath();
    y.moveTo(64, 108); y.bezierCurveTo(8, 66, 20, 18, 64, 44); y.bezierCurveTo(108, 18, 120, 66, 64, 108); y.stroke();
    beach.stamp(h, STAGE.focusX + THREE.MathUtils.lerp(-120, -250, k), 792, 84, 52, 1);
  }

  // ----- 렌더 루프 -----
  const timescale = Number(new URLSearchParams(location.search).get('timescale')) || 1;
  // ----- S8 노을: 화면을 연 뒤 시간이 지날수록 천천히 노을이 진다 (약 25분에 가장 깊게, 그 뒤로는 그대로) -----
  const duskQ = Number(new URLSearchParams(location.search).get('dusk'));
  const nightQ = Number(new URLSearchParams(location.search).get('night'));
  // S10: 0~10분 노을이 깊어지고, 10~14분 해가 바다 뒤로 지고, 11~19분에 걸쳐 밤이 된다
  const dusk = { start: performance.now(), minutes: 10, forced: Number.isFinite(duskQ) && new URLSearchParams(location.search).has('dusk') ? duskQ : null, v: 0, night: 0, sink: 0, nightForced: Number.isFinite(nightQ) && new URLSearchParams(location.search).has('night') ? nightQ : null };
  let onNight = null, lastNightStep = -1, shawlK = 0;
  const C0 = { sun: new THREE.Color('#ffd6a8'), sunD: new THREE.Color('#ff9a5c'), fill: new THREE.Color('#fff0dc'), fillD: new THREE.Color('#e9b2b8'), sky: new THREE.Color('#efd2dc'), skyD: new THREE.Color('#d9a0b8'), night: new THREE.Color('#8fa2d8') };
  const fwd = new THREE.Vector3();
  function updateDusk() {
    const m = (performance.now() - dusk.start) / 60000, ss = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
    if (dusk.to !== undefined) { const cur = dusk.nightForced ?? dusk.night; const step = camDt / 7; const nv = cur + Math.max(-step, Math.min(step, dusk.to - cur)); dusk.nightForced = nv; if (nv === dusk.to) dusk.to = undefined; }   // S11 해님·달님 단추: 약 7초에 걸쳐 바뀜
    let night = dusk.nightForced ?? ss((m - 11) / 8), sink = dusk.nightForced !== null ? Math.min(1, dusk.nightForced * 3) : ss((m - 10) / 4);
    const t = night > 0 ? 1 : (dusk.forced ?? Math.min(1, m / dusk.minutes));
    const v = t * t * (3 - 2 * t); dusk.v = v; dusk.night = night; dusk.sink = sink;
    finishU.uDusk.value = v * (1 - night * 0.6); finishU.uNight.value = night; finishU.uSink.value = sink; finishU.uTime.value = simT;
    // 밤: 빛을 낮추고 푸르게, 파라솔 방울·랜턴에 불
    const nk = night;
    for (let i = 0; i < tips.length; i++) { tips[i].material.emissive.copy(warmEm).multiplyScalar(nk * 0.9); tips[i].getWorldPosition(tmp2); tipGlows[i].position.copy(tmp2); tipGlows[i].material.opacity = nk * (0.75 + 0.25 * Math.sin(simT * 2.3 + i)); }
    lantern.userData.setOn(ss((night - 0.15) / 0.3)); lantern.userData.glowAt.getWorldPosition(tmp2); lanternGlow.position.copy(tmp2); lanternGlow.material.opacity = ss((night - 0.15) / 0.3) * (0.85 + 0.15 * Math.sin(simT * 7.3));
    { const [lx, ly] = screenOf(tmp2); finishU.uLamp0.value.set(lx / Wa, 1 - ly / H, 0.32 * Math.min(1, H / W * 1.6, Wa / H * 1.15)); }
    { tmp2.set(parasol.position.x, 1.3, parasol.position.z); const [px2, py2] = screenOf(tmp2); finishU.uLamp1.value.set(px2 / Wa, 1 - py2 / H, 0.42 * Math.min(1, H / W * 1.6, Wa / H * 1.15)); }
    // S11 모닥불·반딧불·물가 빛
    if (night < 0.25) fireWant = 0;   // 낮에도 불 꺼진 모닥불 자리(돌·장작)는 남겨 둠
    fireK += (fireWant - fireK) * Math.min(1, camDt * 1.5); fire.userData.setOn(fireK);
    { const nOn = ss((night - 0.3) / 0.4) * (others.visible ? 1 : 0);   // 다른 사람 자리의 잔불과 찾아간 자리의 랜턴
      if (Math.abs(nOn - (seats.lit ?? -1)) > 0.01) { seats.lit = nOn; for (const st of seats) for (const m of st.pMats) m.emissive.copy(m.color).multiplyScalar(0.55 * nOn); }   // 밤: 다른 사람 파라솔이 어둠에 묻히지 않게 은은하게
      seats.forEach((st, i) => { st.emberGlow.visible = nOn > 0.01; st.emberGlow.material.opacity = nOn * (0.42 + 0.14 * Math.sin(simT * 2.1 + i * 1.7) * Math.sin(simT * 0.9 + i)); });
      const want = view === 'focus' && focus.seat >= 0 ? 1 : 0;
      if (want && focus.seat !== visitSeat) { visitSeat = focus.seat; visitK = 0; const st = seats[visitSeat]; visitLamp.position.set(st.x - 0.05, 0.03, st.z + 1.2); }
      visitK += (want - visitK) * Math.min(1, camDt * 1.6); const lk = visitK * ss((night - 0.15) / 0.3);
      visitLamp.visible = visitK > 0.02 && visitSeat >= 0; visitLamp.userData.setOn(lk);
      if (visitLamp.visible) { visitLamp.userData.glowAt.getWorldPosition(tmp2); visitGlow.position.copy(tmp2); visitGlow.material.opacity = lk * (0.85 + 0.15 * Math.sin(simT * 7.3));
        const [vx, vy] = screenOf(tmp2.set(visitLamp.position.x + 0.1, 0.1, visitLamp.position.z + 0.05)); finishU.uLamp3.value.set(vx / Wa, 1 - vy / H, 0.36 * Math.min(1, H / W * 1.6, Wa / H * 1.6) * lk); }
      else { visitGlow.material.opacity = 0; finishU.uLamp3.value.z = 0; } }
    // 꽃게: 모닥불이 켜져 있으면 가까이 가지 않게 (가까워지면 깜짝 놀라 땀 흘리며 물러남)
    for (const cr of [crab, crab2]) { if (fireK > 0.3) { cr.updateWorldMatrix(true, false); const lp = cr.worldToLocal(tmp3.copy(fire.position)); const sc = cr.getWorldScale(tmp4).x || 1; cr.userData.heat = { x: lp.x, z: lp.z, r: 0.7 / sc }; } else cr.userData.heat = null; }
    fire.userData.glowAt.getWorldPosition(tmp2); fireGlow.position.copy(tmp2); fireGlow.material.opacity = fireK * (0.36 + 0.1 * Math.sin(simT * 9.1) * Math.sin(simT * 3.7));
    { const [fx, fy] = screenOf(tmp2); finishU.uLamp2.value.set(fx / Wa, 1 - fy / H, 0.5 * Math.min(1, H / W * 1.6, Wa / H * 1.15) * fireK); }
    { const fp = flyPts.geometry.attributes.position.array, fa = flyPts.geometry.attributes.aA.array, kF = ss((night - 0.5) / 0.4); flies.forEach((u, i) => { fp[i * 3] = u.x + Math.sin(simT * u.sp + u.ph) * 0.5; fp[i * 3 + 1] = u.y + Math.sin(simT * u.sp * 1.7 + u.ph * 2) * 0.2; fp[i * 3 + 2] = u.z + Math.cos(simT * u.sp * 0.8 + u.ph) * 0.4; fa[i] = kF * Math.max(0, Math.sin(simT * 1.3 + u.ph * 3)) ** 2; });
      const sp = shorePts.geometry.attributes.position.array, sa = shorePts.geometry.attributes.aA.array, kS = ss((night - 0.4) / 0.4) * (0.25 + 0.75 * (wave.wash || 0)); shore.forEach((u, i) => { sp[i * 3] = u.base.x; sp[i * 3 + 1] = u.base.y; sp[i * 3 + 2] = u.base.z; sa[i] = kS * (0.5 + 0.5 * Math.sin(simT * 3 + u.ph)); });
      for (const d of [flyPts, shorePts]) { d.geometry.attributes.position.needsUpdate = true; d.geometry.attributes.aA.needsUpdate = true; d.material.uniforms.uH.value = renderer.domElement.height * 0.5; } }
    // 밤이 깊어지면 도톰한 숄을 어깨에 두름
    shawlK += ((night > 0.4 ? 1 : 0) - shawlK) * Math.min(1, camDt * 2.5);
    SX.shawl.visible = shawlK > 0.02; SX.shawl.scale.setScalar(0.85 + 0.15 * shawlK); SX.shawl.position.y = (1 - shawlK) * 0.12;
    const step = night > 0.4 ? 2 : night > 0.02 ? 1 : 0; if (step !== lastNightStep) { const prev = lastNightStep; lastNightStep = step; if (prev >= 0) onNight?.(step, night); else onNight?.(step, night, true); }
    onNightLevel?.(night);
    { const dayOnly = night < 0.3; boat1.visible = boat2.visible = dayOnly; for (const g of gulls) g.visible = dayOnly; }   // 밤에는 배는 돌아가고 갈매기도 쉬러 감
    sun.color.copy(C0.sun).lerp(C0.sunD, v); sun.intensity = (1.35 - 0.25 * v) * (1 - 0.85 * night);
    fill.color.copy(C0.fill).lerp(C0.fillD, v).lerp(C0.night, night); fill.intensity = (1.3 - 0.45 * v) * (1 - 0.5 * night);
    hemi.color.copy(C0.sky).lerp(C0.skyD, v).lerp(C0.night, night); hemi.intensity = (0.9 - 0.2 * v) * (1 - 0.45 * night);
    // 지금 카메라에서 수평선이 화면 어디인지 (둘러보기·하늘에서 보기에서도 노을 하늘이 바다 위에만 들도록)
    camera.getWorldDirection(fwd); fwd.y = 0;
    if (fwd.lengthSq() < 1e-6) { finishU.uHor.value = 9; return; }
    fwd.normalize(); tmp2.set(camera.position.x + fwd.x * 1500, 0, camera.position.z + fwd.z * 1500);
    const [, hy] = screenOf(tmp2); finishU.uHor.value = 1 - hy / H;
  }
  const setDusk = (x) => { dusk.forced = x; };
  const setNight = (x) => { dusk.nightForced = x; };
  let onNightLevel = null;
  const ctl = { paused: false };   // 시험용: 캡처하는 순간 시간을 멈춤
  let last = performance.now(), lastDraw = 0, firstFrame = null, frames = 0, fpsT = last, fps = 0, workMs = 0, workAcc = 0, wave = waves.at(0);
  const info = { calls: 0, triangles: 0 };
  function frame(now) {
    requestAnimationFrame(frame);
    if (now - lastDraw < 1000 / Q.fps - 2) return;
    const w0 = performance.now();
    const dt = ctl.paused ? 0 : Math.min(0.1, (now - last) / 1000) * timescale; last = now; lastDraw = now; simT += dt;
    { const kf = Math.min(1, dt / timescale * (drag ? 14 : 4.5)); look.x += (look.tx - look.x) * kf; look.y += (look.ty - look.y) * kf; }   // 끄는 동안은 손가락에 바짝 붙어서
    look.k += ((look.on ? 1 : 0) - look.k) * Math.min(1, dt / timescale * 3.5);
    camDt = dt / timescale; applyCamera();
    wave = waves.at(simT);
    chars[charIdx].update(simT, dt);
    if (simT > nextPage && view === 'seat' && !motion.current) { nextPage = simT + 22 + Math.random() * 20; act(Math.random() < 0.8 ? 'page' : 'sea'); }
    for (const o of updaters) o.userData.update(simT, dt);
    parasol.userData.top.rotation.z = Math.sin(simT * 0.7) * 0.012; parasol.userData.top.rotation.x = Math.sin(simT * 0.53 + 1) * 0.01;
    if (!printed && simT > 0.6) { printed = true; stampPrints(); }
    others.visible = bird.k > 0.03;
    { const toGlow = dusk.night > 0.3; if (toGlow !== labelsLit) { labelsLit = toGlow; for (const sp of labels) (toGlow ? glowScene : others).add(sp); } }   // 밤: 별명 말풍선은 어둡게 칠한 뒤에 그려서 또렷하게
    for (const sp of labels) sp.visible = !!sp.userData.text && (!labelsLit || others.visible);
    if (others.visible) { for (const sp of labels) sp.material.opacity = bird.b; myRing.material.opacity = (0.55 + 0.3 * Math.sin(simT * 2.4)) * bird.b; myRing.scale.setScalar(1 + 0.04 * Math.sin(simT * 2.4)); }
    const hop = view === 'focus' ? 1 : 0;
    canopyK += ((view === 'focus' && focus.mine ? 0.28 : 1) - canopyK) * Math.min(1, dt / timescale * 3); if (Math.abs(canopyK - lastCanopy) > 0.005) { lastCanopy = canopyK; parasol.userData.top.traverse((o) => { if (o.material && !o.userData.isOutline) { o.material.transparent = canopyK < 0.99; o.material.opacity = canopyK; } }); }
    otherShells.forEach((os, i) => { os.o.position.y = hop * Math.abs(Math.sin(simT * 3 + i * 1.7)) * 0.04; });
    finishU.uDof.value += ((view === 'seat' ? 1 : view === 'focus' ? 0.35 : 0) - finishU.uDof.value) * Math.min(1, dt / timescale * 3);
    { const [, fy] = screenOf(tmp2.set(SPOT.x, 0.55, SPOT.z)); finishU.uFocus.value = 1 - fy / H; }
    shells.forEach((sh, i) => {
      const base0 = sh.userData.y0 ?? (sh.userData.y0 = sh.position.y);
      shellHop[i] = Math.max(0, shellHop[i] - dt / timescale * 1.6);
      const hp = shellHop[i] > 0 ? Math.sin(Math.PI * (1 - shellHop[i])) : 0;
      sh.position.y = base0 + hp * 0.12; sh.rotation.z = hp * 0.35;
      const ph = (simT * 0.42 + i * 0.29) % 1, tw = Math.max(0, Math.sin(Math.PI * Math.min(1, ph / 0.22)));    // 조개마다 돌아가며 반짝
      const sp = sparks[i]; sp.position.set(sh.position.x + 0.06, sh.position.y + 0.14 * sh.scale.x / 0.9, sh.position.z);
      sp.material.opacity = view === 'bird' ? 0 : (ph < 0.22 ? tw : 0) * (pick.noted.has(i) ? 1 : 0.85) + (pick.hover === i ? 0.6 : 0);
      sp.scale.setScalar(0.16 + 0.12 * tw + (pick.hover === i ? 0.08 : 0)); sp.material.rotation = simT * 0.6 + i;
      sh.scale.setScalar(sh.userData.s0); if (pick.hover === i) sh.scale.multiplyScalar(1.12);
    });
    updateSand(dt / timescale);
    updateDusk();
    if (audio?.ready && (washT += dt) > 0.2) { washT = 0; audio.setWash(wave.wash); }

    renderer.info.reset();
    beach.update(simT, dt, wave, timescale);
    renderer.setRenderTarget(rt); renderer.render(scene, camera);
    renderer.setRenderTarget(null); renderer.render(finishScene, ortho);
    if (dusk.night > 0.01) { const ac = renderer.autoClear; renderer.autoClear = false; renderer.render(glowScene, camera); renderer.autoClear = ac; }
    info.calls = renderer.info.render.calls; info.triangles = renderer.info.render.triangles;
    gl.flush();
    workAcc += performance.now() - w0; frames++;
    if (firstFrame === null && beach.ready.done) { firstFrame = Math.round(now); setTimeout(warmUp, 2500); }
    if (now - fpsT >= 1000) { fps = Math.round((frames * 1000) / (now - fpsT)); workMs = +(workAcc / frames).toFixed(1); frames = 0; workAcc = 0; fpsT = now; }
  }
  /* S12: 숨어 있는 것(모닥불, 숄, 유리병, 친구 꽃게, 반딧불 등)의 그림 준비를 한가할 때 미리 해 둔다.
     처음 나타나는 순간 화면이 멈칫하던(셰이더 준비) 버벅임을 없앰 */
  function warmUp() {
    try {
      const hidden = []; scene.traverse((o) => { if (!o.visible) { hidden.push(o); o.visible = true; } });
      const p = renderer.compileAsync ? renderer.compileAsync(scene, camera) : (renderer.compile(scene, camera), null);
      renderer.compile(glowScene, camera);
      for (const o of hidden) o.visible = false;
      p?.catch?.(() => {});
    } catch { /* 준비 못 해도 그냥 처음 나올 때 준비됨 */ }
  }
  requestAnimationFrame(frame);

  return {
    /** 세로 휴대폰 넓은 구도: 가상 화면 폭(0이면 끔)과 보이는 부분의 위치(css px) */
    setVirtual(vw) { if (Math.round(vw) !== Math.round(virtualW)) { virtualW = vw; OX = (Math.max(Wa, vw) - Wa) / 2; layout(); } },
    setOffsetX(x) { OX = Math.max(0, Math.min(W - Wa, x)); applyOffset(); },
    get offsetX() { return OX; }, get virtualSize() { return [W, Wa, H]; },
    setView, get view() { return view; }, set onView(f) { onView = f; }, pick, writeSand, renderMirror, toggleItem, worn, act, motion, ctl, set onCue(f) { onCue = f; }, get sandWriting() { return sandW; }, setDusk, get dusk() { return dusk.v; }, setNight, get night() { return dusk.night; }, set onNight(f) { onNight = f; }, set onNightLevel(f) { onNightLevel = f; }, setKind: (k) => seal.setKind(k), get kind() { return seal.kind; }, objects2: { lantern, tips, fire, bottle, castle, crab2 },
    setNightTarget: (v) => { dusk.to = v; if (dusk.nightForced === null) dusk.nightForced = dusk.night; if (v === 0) dusk.forced = 0; },
    setFire: (on) => { fireWant = on && dusk.night > 0.25 ? 1 : 0; return fireWant === 1; }, get fireOn() { return fireWant === 1; },
    showBottle: (on) => { bottle.visible = on; }, get bottleVisible() { return bottle.visible; },
    showNotebook: (on) => { notebook.visible = on; }, get notebook() { return notebook; }, otherShells, setPeople, seatPerson: (i) => seats[i]?.person || null,
    setCastleLevel: (n, o) => castle.userData.setLevel(n, o), addCrabFriend: () => { crab2.visible = true; },
    Q, qName, renderer, camera, refCam, beach, look, setLook, stampTest, groundFromStage, screenOf, stageOf,
    objects: { crab, shells, pebbles, parasol, seal }, xmas: XON, motion,
    get layoutInfo() { return L; }, get wave() { return wave; }, get simT() { return simT; },
    stats: () => ({ fps, workMs, calls: info.calls, triangles: info.triangles, firstFrameMs: firstFrame, quality: qName, pixelRatio: renderer.getPixelRatio(), size: [W, H], halfFloat: halfOK, map: beach.mapSize, fpsCap: Q.fps }),
  };
}
