// S7: 물범 한 마리, 내 자리에서 바로 조개 누르기, 오른쪽 동작·꾸미기 메뉴, 바닥에 새겨지는 모래글씨, 동작 소리, 독서 타이머
import './style.css';
import { createScene, QUALITY } from './scene.js';
import { createAudio } from './audio.js';
import { createMusic } from './music.js';
import { createYTMusic } from './youtube.js';
import { xmasSeason, setEdition } from './xmas.js';
import { createSfx } from './sfx.js';
import { createJournal } from './journal.js';
import { createNoteUI, renderMarked } from './noteui.js';
import { createWidePan } from './widepan.js';
import { createShare } from './share.js';
import { FONTS, loadCustomFont, ensureFont, textToCanvas, strokesToCanvas, sandPreview, PAD_ASPECT } from './sandtext.js';

const MAX_ASPECT = 1.75;
document.documentElement.style.setProperty('--max-aspect', MAX_ASPECT);
const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
if (params.get('fill') === '1') document.body.classList.add('fill');
const audio = createAudio();
const S = createScene($('c'), audio);
const music = createYTMusic(createMusic(audio), document.getElementById('yt-box')), sfx = createSfx(audio);
const tip = (text, ms = 3500) => { $('tip').textContent = text; $('tip').hidden = false; clearTimeout(tip.t); tip.t = setTimeout(() => { $('tip').hidden = true; }, ms); };
const journal = createJournal({ onFull: () => setTimeout(() => tip('저장 공간이 가득 찼어요. 📒 남긴 글에서 파일로 내보내 주세요', 6000), 300) });

// ----- 소리: 처음 누를 때 켠다 (브라우저 규칙상 누르기 전에는 소리를 낼 수 없음) -----
let soundOn = false;
/* 누르는 즉시 글자를 바꾼다. 예전에는 소리 파일을 다 받고 나서야 바뀌어서, 몇 번을 눌러도 반응이 없는 것처럼 보였음 */
async function sound(on) {
  soundOn = on; audio.setMuted(!on);
  const b = $('btn-sound'); b.setAttribute('aria-pressed', String(on));
  b.textContent = on ? (audio.ready ? '소리 끄기' : '소리 켜는 중…') : '소리 켜기';
  if (!on) return;
  const ok = await audio.unlock();
  if (soundOn) b.textContent = '소리 끄기';
  if (!ok && soundOn) tip('소리가 안 들리면 폰 옆의 무음 스위치와 볼륨을 확인해 주세요', 5000);
}
$('btn-sound').addEventListener('click', () => sound(!soundOn));
addEventListener('pointerdown', (e) => { if (!soundOn && !e.target.closest('#btn-sound')) sound(true); }, { once: true });
setTimeout(() => audio.prefetch(), 3000);   // 소리 파일은 미리 받아 두기(첫 화면이 다 그려진 뒤)

// ----- 시점: 내 자리 ↔ 하늘에서 둘러보기 -----
S.onView = (v, f) => {
  widePan?.size();
  document.body.classList.toggle('bird', v === 'bird'); document.body.classList.toggle('focus', v === 'focus');
  $('btn-home').hidden = v === 'seat'; $('btn-view').hidden = v === 'bird'; sfx.whoosh();
  if (v === 'bird') tip('끌어서 해변을 둘러보세요. 자리를 누르면 가까이 볼 수 있어요', 4500);
  if (v === 'focus') { const pp = f.mine ? null : S.seatPerson?.(f.seat); tip(f.mine ? '통통 뛰는 조개를 누르면 쪽지를 남기거나 읽을 수 있어요' : pp ? `${pp.nick} 님 자리예요${pp.shell ? ' · 조개를 누르면 쪽지를 읽을 수 있어요' : ''}${pp.sand ? ' · 앞에 모래글씨도 남겼어요' : ''}` : '이 자리의 조개를 누르면 쪽지를 읽을 수 있어요', 5000); }
};
$('btn-view').addEventListener('click', () => S.setView('bird'));
// 세로 휴대폰: 해변 전체를 넓게 그리고 좌우로 밀어서 보기
var widePan = createWidePan(S, $('c'), { onFirstWide: () => setTimeout(() => tip('손가락으로 좌우로 밀면 해변 양옆도 볼 수 있어요 👈👉', 4500), 2500), fixedRes: params.has('record') }); window.__wp = widePan;
$('btn-home').addEventListener('click', () => S.setView('seat'));

// ----- 오른쪽 메뉴: 동작 / 꾸미기 (화면 아래를 비워 조개를 누를 수 있게) -----
const panes = { motion: $('pane-motion'), dress: $('pane-dress') };
function openPane(name) {
  for (const [k, el] of Object.entries(panes)) { const on = k === name && el.hidden; el.hidden = !on; $('rail-' + k).setAttribute('aria-expanded', String(on)); }
  sfx.tick();
}
$('rail-motion').addEventListener('click', () => openPane('motion'));
$('rail-dress').addEventListener('click', () => openPane('dress'));
const closePanes = () => { for (const k in panes) { panes[k].hidden = true; $('rail-' + k).setAttribute('aria-expanded', 'false'); } };
$('c').addEventListener('pointerdown', closePanes);
document.querySelectorAll('[data-motion]').forEach((b) => b.addEventListener('click', () => { sound(true); closePanes(); if (b.dataset.motion === 'tteok') return grillTteok(); S.act(b.dataset.motion); }));
// 동작 소리: 동작의 시간표(cue)에 맞춰 울린다
S.onCue = (name) => {
  if (name === 'page') audio.page(); else if (name === 'gull') audio.gull(); else sfx[name]?.();
};

// ----- 꾸미기: 모자, 담요, 안경, 헤드셋 -----
const ITEMS = ['cap', 'blanket', 'headset', 'glasses', 'beard'];
// 크리스마스 에디션: 산타 수염 단추, 기존 버전 ↔ 크리스마스 버전 단추
if (S.xmas) { $('act-beard').hidden = false; document.querySelectorAll('[data-item="beard"]').forEach((b) => { b.hidden = false; }); }
if (S.xmas || xmasSeason()) { const e = $('act-edition'); e.hidden = false; e.querySelector('i').textContent = S.xmas ? '🏖️' : '🎄'; e.querySelector('span').textContent = S.xmas ? '기존 버전으로' : '크리스마스 버전으로'; e.addEventListener('click', () => setEdition(!S.xmas)); }
function syncItems() {
  for (const id of ITEMS) { $('act-' + id).setAttribute('aria-pressed', String(S.worn[id])); document.querySelectorAll(`[data-item="${id}"]`).forEach((b) => b.setAttribute('aria-pressed', String(S.worn[id]))); }
}
async function toggle(id) {
  const on = S.toggleItem(id);
  if (id === 'headset') {
    if (on) { music.start(); audio.setBgScale(musicBg()); sound(true); }   /* S12: 누른 그 순간에 바로 재생 요청 (기다리면 휴대폰이 자동재생으로 보고 막음) */ else { music.hide(); audio.setBgScale(1); }
    $('np').hidden = !on;
  } else sfx.cloth();
  if (id === 'headset') sfx.click();
  syncItems();
}
for (const id of ITEMS) $('act-' + id).addEventListener('click', () => toggle(id));
document.querySelectorAll('[data-item]').forEach((b) => b.addEventListener('click', () => toggle(b.dataset.item)));
music.onChange((m) => { $('np-title').textContent = m.title; $('np-src').textContent = m.source === 'youtube' ? '유튜브 · 헤드셋 음악' : '독서 음악'; $('np-prev').setAttribute('aria-label', music.source === 'youtube' && music.single ? '30초 뒤로' : '이전 곡'); $('np-next').setAttribute('aria-label', music.source === 'youtube' && music.single ? '30초 앞으로' : '다음 곡'); $('np-play').textContent = m.playing ? '⏸' : '▶'; $('np-play').setAttribute('aria-label', m.playing ? '일시정지' : '다시 재생'); $('np').classList.toggle('paused', !m.playing); });
$('np-play').addEventListener('click', () => { if (music.playing) { music.stop(); audio.setBgScale(1); } else { music.start(); audio.setBgScale(musicBg()); } sfx.click(); });
// S9: 음악 들을 때 파도 소리를 켜 둘지(작게) 끌지 고르기. 이 기기에 기억
const WAVE_KEY = 'padoseojae.wavesWithMusic';
let wavesWithMusic = true; try { wavesWithMusic = localStorage.getItem(WAVE_KEY) !== '0'; } catch { /* */ }
function musicBg() { return wavesWithMusic ? 0.35 : 0; }
const syncWave = () => { $('np-wave').setAttribute('aria-pressed', String(wavesWithMusic)); $('np-wave').title = wavesWithMusic ? '파도 소리 켜짐 (누르면 끔)' : '파도 소리 꺼짐 (누르면 켬)'; };
syncWave();
$('np-wave').addEventListener('click', () => { wavesWithMusic = !wavesWithMusic; try { localStorage.setItem(WAVE_KEY, wavesWithMusic ? '1' : '0'); } catch { /* */ } syncWave(); if (music.playing) audio.setBgScale(musicBg()); sfx.click(); tip(wavesWithMusic ? '음악과 함께 파도 소리도 들려요' : '음악만 들려요 (파도 소리 끔)'); });
const syncList = () => { $('np-list-book').setAttribute('aria-pressed', String(music.listKind !== 'xmas')); $('np-list-xmas').setAttribute('aria-pressed', String(music.listKind === 'xmas')); };
$('np-list-book').addEventListener('click', () => { music.setList('book'); syncList(); sfx.click(); tip('📚 책 bgm을 들려줄게요'); });
$('np-list-xmas').addEventListener('click', () => { sfx.click(); if (music.setList('xmas')) { syncList(); tip('🎄 크리스마스 노래만 들려줄게요'); } else tip('🎄 크리스마스 플레이리스트는 곧 준비돼요'); });
$('np-prev').addEventListener('click', () => music.prev()); $('np-next').addEventListener('click', () => music.next());
syncItems();

// ----- 거울: 물범은 돌아보지 않고, 거울 속에만 얼굴이 비친다 -----
let mirrorTimer = 0; const mctx = $('mirror').getContext('2d');
$('act-mirror').addEventListener('click', () => { closePanes(); sfx.chime(); $('dlg-mirror').hidden = false; S.renderMirror(mctx); mirrorTimer = setInterval(() => S.renderMirror(mctx), 90); });
$('mirror-close').addEventListener('click', () => { $('dlg-mirror').hidden = true; clearInterval(mirrorTimer); });

// ----- 모래글씨: 손으로 쓰기 / 글자로 쓰기 -----
const pad = $('pad'), pctx = pad.getContext('2d'); let strokes = [], cur = null, mode = 'hand';
const drawPadNow = () => { padRaf = 0; sandPreview(pctx, pad.width, pad.height, strokesToCanvas(cur ? [...strokes, cur] : strokes, '#000', pad.width, pad.height)); };
let padRaf = 0; const drawPad = () => { if (!padRaf) padRaf = requestAnimationFrame(drawPadNow); };   // 한 화면에 한 번만 다시 그림
const ppos = (e) => { const r = pad.getBoundingClientRect(); return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))]; };
// S8: 손가락 속도로 굵기를 정한다(천천히 = 넓고 깊게, 빠르게 = 가늘게). 끊김 없이 촘촘한 점(합쳐진 이벤트까지)을 모은다
let lastT = 0, lastW = 1.1;
pad.addEventListener('pointerdown', (e) => { pad.setPointerCapture(e.pointerId); e.preventDefault(); try { getSelection()?.removeAllRanges(); } catch { /* */ } const p = ppos(e); lastT = performance.now(); lastW = 1.15; cur = [[p[0], p[1], 1.15]]; drawPad(); sfx.scratchStart(); });
pad.addEventListener('pointermove', (e) => {
  if (!cur) return; let moved = 0;
  for (const ev of (e.getCoalescedEvents?.() || [e])) {
    const p = ppos(ev), l = cur[cur.length - 1]; const d = Math.hypot((p[0] - l[0]) * PAD_ASPECT, p[1] - l[1]); if (d < 0.006) continue;
    const now = ev.timeStamp || performance.now(), dt = Math.max(4, now - lastT); lastT = now;
    const v = d / dt * 1000;                                   // 모래판 높이 기준 초당 이동량
    lastW = lastW * 0.7 + Math.min(1.3, Math.max(0.6, 1.35 - v * 0.16)) * 0.3;
    cur.push([p[0], p[1], +lastW.toFixed(2)]); moved += d;
  }
  if (moved) { drawPad(); sfx.scratchMove(moved * 14); }
});
const endStroke = () => { sfx.scratchStop(); if (cur) { strokes.push(cur); cur = null; drawPad(); } };
pad.addEventListener('pointerup', endStroke); pad.addEventListener('pointercancel', endStroke);
const fontOf = () => FONTS.find((f) => f.id === $('sand-font').value) || FONTS[0];
async function drawPrev() { const f = fontOf(), t = $('sand-text').value; await ensureFont(f, t); sandPreview($('sand-prev').getContext('2d'), 720, 240, textToCanvas(t, f, '#000', 720, 240)); }
function fillFonts() { $('sand-font').innerHTML = FONTS.map((f) => `<option value="${f.id}">${f.label}</option>`).join(''); }
fillFonts(); (window.__ASSETS ? Promise.resolve(false) : loadCustomFont()).then((ok) => { if (ok) { fillFonts(); $('sand-font').value = 'custom'; } });
$('sand-text').addEventListener('input', () => { drawPrev(); sfx.sand(1); }); $('sand-font').addEventListener('change', drawPrev);
function setMode(m) { mode = m; $('tab-hand').setAttribute('aria-pressed', String(m === 'hand')); $('tab-type').setAttribute('aria-pressed', String(m === 'type')); $('pane-hand').hidden = m !== 'hand'; $('pane-type').hidden = m !== 'type'; $('sand-undo').hidden = m !== 'hand'; if (m === 'type') { drawPrev(); $('sand-text').focus(); } else drawPad(); }
$('tab-hand').addEventListener('click', () => setMode('hand')); $('tab-type').addEventListener('click', () => setMode('type'));
$('act-sand').addEventListener('click', () => { closePanes(); $('dlg-sand').hidden = false; setMode(mode); share?.sandOpened(); });
$('sand-undo').addEventListener('click', () => { strokes.pop(); drawPad(); });
$('sand-clear').addEventListener('click', () => { if (mode === 'hand') { strokes = []; drawPad(); } else { $('sand-text').value = ''; drawPrev(); } });
$('sand-cancel').addEventListener('click', () => { $('dlg-sand').hidden = true; });
const SAND_KEY = 'padoseojae.sand.v1';
$('sand-ok').addEventListener('click', async () => {
  let spec;
  if (mode === 'hand') { if (!strokes.length) return tip('모래판에 먼저 글씨를 써 주세요'); spec = { strokes: strokes.map((s) => s.map(([u, v, w = 1]) => [+u.toFixed(4), +v.toFixed(4), w])) }; }
  else { const t = $('sand-text').value.trim(); if (!t) return tip('남길 말을 먼저 적어 주세요'); await ensureFont(fontOf(), t); spec = { text: t, font: fontOf().id }; }
  $('dlg-sand').hidden = true; strokes = []; $('sand-text').value = '';
  if (S.view !== 'seat') S.setView('seat');
  sound(true); S.act('write'); S.writeSand(spec, { delay: 0.75 });
  try { localStorage.setItem(SAND_KEY, JSON.stringify(spec)); } catch { /* 저장 불가: 이번 접속 동안만 */ }
  journal.addSand(spec); share?.sandSaved(spec);
  setTimeout(() => tip('모래에 글씨를 새겼어요. 지금까지 쓴 글은 📒 남긴 글에 모두 모여 있어요', 4500), 2600);
});
// 지난번에 남긴 모래글씨 복원
try { const saved = JSON.parse(localStorage.getItem(SAND_KEY) || 'null'); if (saved && (saved.strokes?.length || saved.text)) ensureFont(FONTS.find((f) => f.id === saved.font) || FONTS[0], saved.text || '가').then(() => S.writeSand(saved, { instant: true })); } catch { /* 없음 */ }

// ----- 조개 쪽지: 이 기기에만 저장 (공유 없음) -----
const NOTE_KEY = 'padoseojae.shellnotes.v2'; let notes = {}, shellId = -1;
try { notes = JSON.parse(localStorage.getItem(NOTE_KEY) || '{}') || {}; } catch { notes = {}; }
const saveNotes = () => { try { localStorage.setItem(NOTE_KEY, JSON.stringify(notes)); } catch { /* 저장 불가: 이번 접속 동안만 유지 */ } S.pick.noted = new Set(Object.keys(notes).map(Number)); };
saveNotes();
function openShell(n, mine, who) {
  $('shell-h').textContent = !mine ? '조개 속 쪽지' : n ? '내가 남긴 쪽지' : '조개 속에 쪽지 남기기'; $('shell-title').value = n?.title || ''; $('shell-text').value = n?.text || '';
  $('shell-who').hidden = mine; $('shell-who').textContent = mine ? '' : `${who} 님이 남긴 쪽지${n?.sample === false ? '' : ' (예시)'}`; share?.opened(n, mine);
  for (const id of ['shell-title', 'shell-text']) $(id).readOnly = !mine;
  $('shell-del').hidden = !mine || !n; $('shell-ok').hidden = !mine; document.querySelector('#dlg-shell .hint').hidden = !mine;
  $('dlg-shell').hidden = false;
}
// S10: 밤바다 — 파도 소리 조금 작게, 갈매기 조용, 숄을 두를 때 천 소리
S.onNightLevel = (k) => audio.setNight(k);
S.onNight = (step, k, first) => { if (first) return; if (step === 1) tip('해가 바다 뒤로 넘어가요. 곧 밤바다예요', 4500); if (step === 2) { sfx.cloth(); tip('밤이 되어 랜턴을 켜고 털담요를 둘렀어요', 4500); } };
// S10: 캐릭터 바꾸기 (같은 동작, 다른 친구)
const KIND_KEY = 'padoseojae.kind', KIND_ORDER = S.xmas ? ['seal', 'bear', 'bunny', 'snowman'] : ['seal', 'bear', 'bunny'];
function setKind(k, quiet) { const name = S.setKind(k); try { localStorage.setItem(KIND_KEY, k); } catch { /* */ } $('act-kind').querySelector('span').textContent = name; if (!quiet) { sfx.cloth(); S.act('hello'); } }
try { const k0 = localStorage.getItem(KIND_KEY) || 'seal'; setKind(KIND_ORDER.includes(k0) ? k0 : 'seal', true); } catch { setKind('seal', true); }
$('act-kind').addEventListener('click', () => { const i = KIND_ORDER.indexOf(S.kind); setKind(KIND_ORDER[(i + 1) % KIND_ORDER.length]); });
// ----- S11 해님·달님: 낮 ↔ 밤 -----
function syncDayNight() { const nightNow = S.night > 0.5; const b = $('act-daynight'); b.setAttribute('aria-pressed', String(nightNow)); b.querySelector('i').textContent = nightNow ? '☀️' : '🌙'; b.querySelector('span').textContent = nightNow ? '낮으로' : '밤으로'; $('act-fire').hidden = !(S.night > 0.3); if (S.night <= 0.3 && S.fireOn) setFire(false); }
$('act-daynight').addEventListener('click', () => { sound(true); closePanes(); const toNight = S.night < 0.5; S.setNightTarget(toNight ? 1 : 0); sfx.twinkle(); tip(toNight ? '해가 바다 뒤로 넘어가요…' : '다시 해가 떠요', 3500); });
setInterval(syncDayNight, 400);
// ----- S11 모닥불 (밤에만) + 타닥타닥 -----
function setFire(on) { const ok = S.setFire(on); $('act-fire').setAttribute('aria-pressed', String(ok)); if (ok) { sfx.fireOn(); } else sfx.fireOff(); return ok; }
$('act-fire').addEventListener('click', async () => { await sound(true); closePanes(); const on = !S.fireOn; if (on && !setFire(true)) return tip('모닥불은 밤에만 켤 수 있어요'); if (!on) setFire(false); else tip('모닥불을 켰어요. 동작 메뉴에서 가래떡을 구워 보세요', 4000); });
async function grillTteok() {
  if (S.night < 0.3) return tip('밤이 되면 모닥불에 가래떡을 구울 수 있어요 (🌙 단추)', 4000);
  await sound(true); if (!S.fireOn) { setFire(true); setTimeout(() => S.act('tteok'), 900); } else S.act('tteok');
}
// ----- S11 별똥별: 밤에 가끔 떨어지고, 누르면 소원 -----
const WISH_KEY = 'padoseojae.wishes';
function shootStar() {
  if (S.night > 0.6 && S.view === 'seat' && document.visibilityState === 'visible' && $('star-fall').hidden) {
    const el = $('star-fall'), w = innerWidth, h = innerHeight;
    el.style.left = (w * (0.3 + Math.random() * 0.45)) + 'px'; el.style.top = (h * (0.02 + Math.random() * 0.08)) + 'px';   /* S13: 하늘 높은 곳에서 시작해 바다 위 하늘로 떨어짐 */
    el.hidden = false; el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
    clearTimeout(shootStar.t); shootStar.t = setTimeout(() => { el.hidden = true; }, 6000);
    if (!shootStar.told) { shootStar.told = true; tip('별똥별이 지나가요! 눌러서 소원을 빌어 보세요 🌠', 4500); }
  }
  setTimeout(shootStar, 18000 + Math.random() * 25000);
}
setTimeout(shootStar, 6000);
$('star-fall').addEventListener('pointerdown', () => { if ($('star-fall').hidden) return; $('star-fall').hidden = true; if (soundOn) sfx.twinkle(); $('dlg-wish').hidden = false; let n = 0; try { n = JSON.parse(localStorage.getItem(WISH_KEY) || '[]').length; } catch { /* */ } $('wish-count').textContent = n ? `지금까지 별에 보낸 소원 ${n}개` : ''; $('wish-text').focus(); });
$('wish-close').addEventListener('click', () => { $('dlg-wish').hidden = true; });
$('wish-ok').addEventListener('click', () => { const t = $('wish-text').value.trim(); if (!t) return tip('소원을 먼저 적어 주세요'); try { const a = JSON.parse(localStorage.getItem(WISH_KEY) || '[]'); a.push({ t, at: Date.now() }); localStorage.setItem(WISH_KEY, JSON.stringify(a)); } catch { /* */ } journal.addWish(t); $('wish-text').value = ''; $('dlg-wish').hidden = true; sfx.twinkle(); S.act('clap'); tip('소원이 별을 타고 날아갔어요 ✨', 4000); });
// ----- S11 유리병 편지: 파도가 가끔 데려옴. 열면 책 속 한 문장 -----
const QUOTES = [
  ['책은 한 번에 한 사람에게 말을 건다.', '파도서재 메모'],
  ['오늘 읽은 한 문장이 내일의 나를 조금 바꾼다.', '파도서재 메모'],
  ['가장 중요한 것은 눈에 보이지 않아.', '생텍쥐페리, 「어린 왕자」'],
  ['네가 네 장미에게 들인 시간 때문에 네 장미가 그토록 소중한 거야.', '생텍쥐페리, 「어린 왕자」'],
  ['행복한 가정은 모두 비슷하고, 불행한 가정은 저마다의 이유로 불행하다.', '톨스토이, 「안나 카레니나」'],
  ['내일은 또 다른 날이니까.', '마거릿 미첼, 「바람과 함께 사라지다」'],
  ['나는 생각한다, 그러므로 나는 존재한다.', '데카르트, 「방법서설」'],
  ['새는 알에서 나오려고 투쟁한다. 알은 세계이다.', '헤르만 헤세, 「데미안」'],
  ['우리가 할 수 있는 것은 주어진 시간으로 무엇을 할지 정하는 것뿐이야.', '톨킨, 「반지의 제왕」'],
  ['천천히 서두르라.', '옛 라틴어 격언'],
  ['한 권의 책을 읽은 사람은 그만큼의 바다를 건넌 사람이다.', '파도서재 메모'],
  ['우리는 모두 시궁창에 있지만, 그중 몇몇은 별을 바라보고 있다.', '오스카 와일드, 「윈더미어 부인의 부채」'],
];
const BOTTLE_KEY = 'padoseojae.bottleIdx';
function scheduleBottle(ms) { clearTimeout(scheduleBottle.t); scheduleBottle.t = setTimeout(() => { if (!S.bottleVisible) { S.showBottle(true); tip('파도가 유리병을 데려왔어요. 눌러 보세요', 4500); } }, ms); }
scheduleBottle(45000);
S.pick.onBottle = () => {
  if (soundOn) sfx.shell(); let i = 0; try { i = (+localStorage.getItem(BOTTLE_KEY) || 0) % QUOTES.length; localStorage.setItem(BOTTLE_KEY, String(i + 1)); } catch { i = Math.floor(Math.random() * QUOTES.length); }
  $('bottle-quote').textContent = QUOTES[i][0]; $('bottle-src').textContent = '— ' + QUOTES[i][1]; $('dlg-bottle').hidden = false; S.showBottle(false);
};
$('bottle-close').addEventListener('click', () => { $('dlg-bottle').hidden = true; scheduleBottle(150000 + Math.random() * 120000); });
// ----- 🏰 모래성: 맨 모래에서 시작해 이 화면을 펴 두고 읽은 시간 20분마다 한 단계씩 쌓이고, 100분이면 완성 → 스탬프 하나 -----
// 진행 시간은 날이 바뀌어도 이어진다. 완성한 모래성은 스탬프(완성한 때)로 이 기기에 남는다.
const CASTLE_KEY = 'padoseojae.castle.v1', STEP = 20 * 60, STAGES = 5, FULL = STEP * STAGES;
const castle = (() => {
  let c = null; try { c = JSON.parse(localStorage.getItem(CASTLE_KEY) || 'null'); } catch { /* */ }
  if (!c || typeof c.sec !== 'number' || !Array.isArray(c.stamps)) c = { sec: 0, stamps: [] };
  c.stamps = c.stamps.filter((t) => typeof t === 'number' && t > 0); c.sec = Math.max(0, Math.min(FULL - 1, c.sec || 0)); return c;
})();
const saveCastle = () => { try { localStorage.setItem(CASTLE_KEY, JSON.stringify(castle)); } catch { /* 저장 불가: 이번 접속 동안만 */ } };
const castleLv = () => Math.min(STAGES, Math.floor(castle.sec / STEP));
const STAGE_NAME = ['맨 모래', '모래 더미', '둥근 성벽', '큰 탑', '작은 탑 세 개', '지붕과 깃발'];
let shownLv = castleLv(), justDone = false;   // 방금 완성했으면 다음 단계가 쌓일 때까지 완성된 성을 그대로 보여 준다
S.setCastleLevel(shownLv);
function castleTick(addSec) {
  const before = castle.sec; castle.sec += addSec; let done = 0;
  while (castle.sec >= FULL) { castle.sec -= FULL; done++; castle.stamps.push(Date.now()); }
  saveCastle();
  if (done) { justDone = true; shownLv = STAGES; S.setCastleLevel(STAGES, { animate: true }); sfx.twinkle(); S.act('clap'); tip(`모래성을 완성했어요! 🏰 스탬프 ${castle.stamps.length}개째`, 6000); setTimeout(() => openCastle(true), 1600); return; }
  const lv = castleLv();
  if (lv > Math.floor(before / STEP) && lv > 0) { justDone = false; shownLv = lv; S.setCastleLevel(lv, { animate: true }); sfx.twinkle(); tip(`모래를 조금 더 쌓았어요. ${STAGE_NAME[lv]} (${lv}/${STAGES}단계) 🏖️`, 5000); }
  else if (!justDone && shownLv !== lv) { shownLv = lv; S.setCastleLevel(lv); }
  if ($('dlg-castle') && !$('dlg-castle').hidden) renderCastle();
}
setInterval(() => { if (document.visibilityState === 'visible') castleTick(5); }, 5000);
const sdate = (t) => { const d = new Date(t); return `${String(d.getFullYear()).slice(2)}.${d.getMonth() + 1}.${d.getDate()}`; };
function renderCastle(fresh) {
  const lv = castleLv(), left = Math.ceil((FULL - castle.sec) / 60), n = castle.stamps.length;
  $('castle-now').textContent = justDone && lv === 0 ? '방금 완성했어요! 다음 모래성은 맨 모래부터 다시 쌓아요' : `지금 ${lv}/${STAGES}단계 · ${STAGE_NAME[lv]}`;
  $('castle-bar').style.setProperty('--p', (castle.sec / FULL * 100).toFixed(1) + '%');
  $('castle-bar').setAttribute('aria-valuenow', String(Math.floor(castle.sec / 60)));
  $('castle-left').textContent = `완성까지 ${left}분 더 읽으면 돼요 (20분마다 한 단계)`;
  $('castle-count').textContent = n ? `지금까지 모래성 ${n}개를 완성했어요` : '아직 완성한 모래성이 없어요. 100분을 채우면 첫 스탬프를 찍어요';
  const ul = $('castle-stamps'); ul.textContent = '';
  const slots = Math.max(10, Math.ceil((n + 1) / 5) * 5);
  for (let i = 0; i < slots; i++) {
    const li = document.createElement('li');
    if (i < n) { li.className = 'on' + (fresh && i === n - 1 ? ' fresh' : ''); li.innerHTML = '<span aria-hidden="true">🏰</span>'; const d = document.createElement('small'); d.textContent = sdate(castle.stamps[i]); li.appendChild(d); li.title = `${i + 1}번째 모래성 · ${dstr(castle.stamps[i])}`; }
    else { li.className = 'off'; li.textContent = String(i + 1); }
    ul.appendChild(li);
  }
}
function openCastle(fresh) { closePanes(); renderCastle(fresh); $('dlg-castle').hidden = false; if (fresh) sfx.shell(); }
S.pick.onCastle = () => { sfx.tick(); openCastle(false); };
$('castle-close').addEventListener('click', () => { $('dlg-castle').hidden = true; });
$('jr-castle').addEventListener('click', () => { $('dlg-journal').hidden = true; openCastle(false); });
window.__castle = { add: (min) => castleTick(min * 60), get state() { return { ...castle, lv: castleLv(), shown: shownLv }; }, open: () => openCastle(false) };
// ----- 📓 누군가 두고 간 노트 (구절 쪽지 + 형광펜): noteui.js -----
createNoteUI({ S, journal, audio, sfx, tip, soundOn: () => soundOn });
// ----- S11 꽃게를 다섯 번 누르면 친구 꽃게 -----
let crabTaps = 0;
// S10: 꽃게를 누르면 랜덤 말풍선
const CRAB_SAYS = ['뿅', '뀨', '꼬륵', '챱', '*.*', '+••+', '집게 조심!', '사각사각', '안녕?', '...!', '♪', '킁'];
S.pick.onCrab = (x, y, friend) => {
  if (soundOn) sfx.yip?.();
  if (!friend && ++crabTaps === 5) { S.addCrabFriend(); setTimeout(() => tip('꽃게 친구가 놀러 왔어요 🦀🦀', 4000), 600); }
  const b = document.createElement('div'); b.className = 'bubble'; b.textContent = CRAB_SAYS[Math.floor(Math.random() * CRAB_SAYS.length)];
  b.style.left = (x + $('c').getBoundingClientRect().left) + 'px'; b.style.top = y + 'px'; $('app').appendChild(b); setTimeout(() => b.remove(), 1700);
};
S.pick.onShell = (i) => { shellId = i; sfx.shell(); setTimeout(() => openShell(notes[i], true), 380); };
S.pick.onOther = (os) => openShell(os, false, os.who);
$('shell-cancel').addEventListener('click', () => { $('dlg-shell').hidden = true; });
$('shell-del').addEventListener('click', () => { delete notes[shellId]; saveNotes(); $('dlg-shell').hidden = true; tip('조개에서 쪽지를 꺼냈어요. 📒 남긴 글에는 그대로 남아 있어요', 4500); });
$('shell-ok').addEventListener('click', () => {
  const title = $('shell-title').value.trim(), text = $('shell-text').value.trim();
  if (!title && !text) return tip('책 제목이나 남길 말을 적어 주세요');
  const prev = notes[shellId], ref = prev?.ref || prev?.at || Date.now(); notes[shellId] = { title, text, at: Date.now(), ref }; saveNotes(); journal.putShell(shellId, { ref, title, text }); sfx.shellClose(); $('dlg-shell').hidden = true; tip('조개 속에 쪽지를 넣었어요. 반짝이는 조개를 누르면 다시 읽을 수 있어요'); share.saved({ title, text });
});
// 누른 자리에 작은 물결: 눌렸는지 바로 알 수 있게 (물건이 눌리면 조금 더 또렷하게)
S.pick.onTap = (x, y, hit) => { const r = $('c').getBoundingClientRect(), d = document.createElement('div'); d.className = 'tap-ring' + (hit ? ' hit' : ''); d.style.left = (x + r.left) + 'px'; d.style.top = (y + r.top) + 'px'; $('app').appendChild(d); setTimeout(() => d.remove(), 700); };
// 🌊 모두의 쪽지 (Supabase 설정이 있을 때만)
var share = createShare({ S, tip, sfx });

// ----- 품질, 가로 채움, 측정값 -----
const order = ['low', 'mid', 'high'];
$('btn-quality').textContent = `품질: ${S.Q.label}`;
$('btn-quality').addEventListener('click', () => {
  const next = order[(order.indexOf(S.qName) + 1) % order.length];
  let saved = false; try { sessionStorage.setItem('s5q', next); saved = true; } catch { /* 저장 불가 */ }
  if (saved && !params.get('quality')) location.reload();
  else { const u = new URL(location.href); u.searchParams.set('quality', next); location.href = u.toString(); }
});
function fillBtn() { $('btn-fill').hidden = innerWidth / innerHeight <= MAX_ASPECT + 0.01; }
fillBtn(); addEventListener('resize', fillBtn);
/* S12: 휴대폰을 가로로 눕히면 양옆 빈 띠 없이 화면을 꽉 채운다 */
{ const mq = matchMedia('(orientation: landscape) and (max-height: 500px)'); let auto = false;
  const apply = () => { if (params.get('fill')) return; if (mq.matches && !document.body.classList.contains('fill')) { document.body.classList.add('fill'); auto = true; } else if (!mq.matches && auto) { document.body.classList.remove('fill'); auto = false; } $('btn-fill').setAttribute('aria-pressed', String(document.body.classList.contains('fill'))); dispatchEvent(new Event('resize')); };
  mq.addEventListener?.('change', apply); apply(); }
$('btn-fill').addEventListener('click', () => { const on = document.body.classList.toggle('fill'); $('btn-fill').setAttribute('aria-pressed', String(on)); dispatchEvent(new Event('resize')); });
$('hud').hidden = params.get('hud') !== '1';
setInterval(() => {
  if ($('hud').hidden) return; const s = S.stats();
  $('hud').textContent = `초당 ${s.fps}장 (상한 ${s.fpsCap}) · 한 장 ${s.workMs}ms\n품질 ${QUALITY[s.quality].label} · ${s.size[0]}×${s.size[1]} ×${s.pixelRatio} · 그리기 ${s.calls}회`;
}, 500);

window.__s5 = S; window.__ui = { music, audio, sfx, toggle, notes: () => notes, journal };

// ----- 독서 타이머: 시간이 다 되면 물범이 기지개 + 박수, 작은 종소리 -----
const TIMER_KEY = 'padoseojae.timer.v1';
let timer = null;   // { end, min }
const fmt = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
function syncTimer() {
  const on = !!timer; $('btn-timer').classList.toggle('on', on);
  $('timer-text').textContent = on ? fmt(timer.end - Date.now()) : '타이머';
  $('timer-h').textContent = on ? `${timer.min}분 읽는 중` : '얼마나 읽을까요?';
  $('timer-mins').hidden = on; $('timer-stop').hidden = !on; $('timer-hint').textContent = on ? '타이머를 끄고 그냥 쉴 수도 있어요' : '시간이 다 되면 물범이 기지개를 켜고 알려 줘요';
}
function startTimer(min) {
  timer = { end: Date.now() + min * 60000 / (Number(params.get('timescale')) > 1 && params.get('fasttimer') ? 60 : 1), min };
  try { localStorage.setItem(TIMER_KEY, JSON.stringify(timer)); } catch { /* 저장 불가 */ }
  $('dlg-timer').hidden = true; syncTimer(); sound(true); sfx.tick(); S.act('page'); tip(`${min}분 동안 함께 읽어요`);
}
let onTimerDone = null;   // 녹화 모드: 타이머가 끝나면 영상 저장
function stopTimer(done) {
  const min = timer?.min; timer = null; try { localStorage.removeItem(TIMER_KEY); } catch { /* */ } syncTimer();
  if (done) {
    sfx.done(); S.act('stretch'); setTimeout(() => S.act('clap'), 3700); onTimerDone?.();
    $('toast').textContent = `${min}분 독서 완료 ✓  오늘도 한 장 넘겼어요`; $('toast').hidden = false; clearTimeout(stopTimer.t); stopTimer.t = setTimeout(() => { $('toast').hidden = true; }, 12000);
  }
}
try { const t = JSON.parse(localStorage.getItem(TIMER_KEY) || 'null'); if (t && t.end > Date.now()) timer = t; } catch { /* */ }
$('btn-timer').addEventListener('click', () => { closePanes(); syncTimer(); $('dlg-timer').hidden = false; sfx.tick(); });
document.querySelectorAll('[data-min]').forEach((b) => b.addEventListener('click', () => startTimer(+b.dataset.min)));
$('timer-stop').addEventListener('click', () => { stopTimer(false); $('dlg-timer').hidden = true; tip('타이머를 껐어요'); });
$('timer-close').addEventListener('click', () => { $('dlg-timer').hidden = true; });
$('toast').addEventListener('click', () => { $('toast').hidden = true; });
setInterval(() => { if (!timer) return; if (Date.now() >= timer.end) stopTimer(true); else $('timer-text').textContent = fmt(timer.end - Date.now()); }, 500);
syncTimer();
window.__timer = { start: startTimer, finish: () => { if (timer) timer.end = Date.now() - 1; } };
setTimeout(() => { if (S.view === 'seat') tip('반짝이는 조개를 누르면 쪽지를 남길 수 있어요 · 오른쪽에서 동작을 골라 보세요', 5500); }, 1800);

// ----- 📒 남긴 글: 모래글씨·조개 쪽지·소원을 모두 모아 보기 (이 기기에 저장, 파일로 내보내기/불러오기) -----
const KIND_LABEL = { sand: '✍️ 모래글씨', shell: '🐚 조개 쪽지', wish: '🌠 소원', quote: '📓 옮겨 적은 구절' };
let jFilter = 'all';
const dstr = (t) => { const d = new Date(t); return `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
function renderJournal() {
  const all = journal.all.reverse(), shown = all.filter((e) => jFilter === 'all' || e.kind === jFilter);
  $('jr-count').textContent = all.length ? `모두 ${all.length}개 · 이 기기(브라우저)에 저장돼요` : '';
  document.querySelectorAll('[data-jf]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.jf === jFilter)));
  const ul = $('jr-list'); ul.textContent = '';
  if (!shown.length) { const li = document.createElement('li'); li.className = 'empty'; li.textContent = all.length ? '이 종류로 남긴 글은 아직 없어요' : '아직 남긴 글이 없어요. 모래글씨나 조개 쪽지를 남겨 보세요'; ul.appendChild(li); return; }
  for (const e of shown) {
    const li = document.createElement('li');
    const head = document.createElement('div'); head.className = 'jr-head'; head.textContent = `${KIND_LABEL[e.kind]} · ${dstr(e.at)}`; li.appendChild(head);
    if (e.kind === 'sand' && e.strokes) {
      const cv = document.createElement('canvas'); cv.width = 360; cv.height = 120; cv.className = 'jr-sand';
      sandPreview(cv.getContext('2d'), 360, 120, strokesToCanvas(e.strokes, '#000', 360, 120)); li.appendChild(cv);
    } else {
      if (e.title) { const b = document.createElement('b'); b.textContent = `『${e.title}』`; li.appendChild(b); }
      if (e.text) { const p = document.createElement('p'); if (e.marks?.length) renderMarked(p, e.text, e.marks); else p.textContent = e.text; li.appendChild(p); }
      if (e.src) { const p = document.createElement('p'); p.className = 'jr-src'; p.textContent = '— ' + e.src; li.appendChild(p); }
    }
    const row = document.createElement('div'); row.className = 'jr-btns';
    if (e.kind === 'sand') { const b = document.createElement('button'); b.type = 'button'; b.textContent = '다시 모래에 새기기'; b.onclick = async () => { const spec = e.strokes ? { strokes: e.strokes } : { text: e.text, font: e.font }; await ensureFont(FONTS.find((f) => f.id === e.font) || FONTS[0], e.text || '가'); $('dlg-journal').hidden = true; if (S.view !== 'seat') S.setView('seat'); sound(true); S.act('write'); S.writeSand(spec, { delay: 0.75 }); try { localStorage.setItem(SAND_KEY, JSON.stringify(spec)); } catch { /* */ } }; row.appendChild(b); }
    const del = document.createElement('button'); del.type = 'button'; del.textContent = '지우기'; del.className = 'jr-del';
    del.onclick = () => { if (del.dataset.sure) { journal.remove(e.id); renderJournal(); } else { del.dataset.sure = '1'; del.textContent = '정말 지울까요?'; setTimeout(() => { if (del.isConnected) { delete del.dataset.sure; del.textContent = '지우기'; } }, 3000); } };
    row.appendChild(del); li.appendChild(row); ul.appendChild(li);
  }
}
function mergeCastle(c) {   // 불러온 파일의 모래성 스탬프를 더한다 (같은 때 찍은 스탬프는 하나로)
  if (!c || !Array.isArray(c.stamps)) return; const have = new Set(castle.stamps);
  for (const t of c.stamps) if (typeof t === 'number' && t > 0 && !have.has(t)) { castle.stamps.push(t); have.add(t); }
  castle.stamps.sort((a, b) => a - b); if (typeof c.sec === 'number' && c.sec > castle.sec && c.sec < FULL) castle.sec = c.sec; saveCastle(); castleTick(0);
}
$('act-journal').addEventListener('click', () => { closePanes(); sfx.tick(); renderJournal(); $('dlg-journal').hidden = false; });
$('jr-close').addEventListener('click', () => { $('dlg-journal').hidden = true; });
document.querySelectorAll('[data-jf]').forEach((b) => b.addEventListener('click', () => { jFilter = b.dataset.jf; renderJournal(); }));
$('jr-export').addEventListener('click', () => { if (!journal.all.length && !castle.stamps.length) return tip('아직 내보낼 글이 없어요'); journal.exportFile({ castle }); tip('남긴 글을 파일로 저장했어요. 다른 기기에서 불러올 수 있어요', 4500); });
$('jr-import').addEventListener('click', () => $('jr-file').click());
$('jr-file').addEventListener('change', async () => {
  const f = $('jr-file').files[0]; $('jr-file').value = ''; if (!f) return;
  try { const n = await journal.importFile(f, (data) => mergeCastle(data?.castle)); renderJournal(); tip(n ? `남긴 글 ${n}개를 불러왔어요` : '새로 불러올 글이 없어요 (이미 모두 있어요)', 4000); } catch { tip('이 파일은 불러올 수 없어요. 파도서재에서 내보낸 파일인지 확인해 주세요', 5000); }
});

// 모래글씨: 쓰는 중에 길게 누르기·끌기로 생기는 글자 선택을 막음
$('dlg-sand').addEventListener('selectstart', (e) => { if (!/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) e.preventDefault(); });

// ----- 새 버전 확인: 홈 화면에 추가한 앱은 예전 화면을 붙잡고 있어서, 열 때마다 새 버전이 나왔는지 보고 바뀌었으면 새로 연다 -----
(() => {
  const cur = document.querySelector('script[type="module"][src*="assets/index-"]')?.getAttribute('src')?.match(/index-[\w-]+\.js/)?.[0];
  if (!cur) return;   // 개발 서버·한 파일짜리에서는 하지 않음
  let busy = false;
  const typing = () => [...document.querySelectorAll('.dlg')].some((d) => !d.hidden);   // 무언가 쓰는 중이면 방해하지 않음
  async function check(auto) {
    if (busy) return; busy = true;
    try {
      const html = await (await fetch(`./index.html?check=${Date.now()}`, { cache: 'no-store' })).text();
      const latest = html.match(/index-[\w-]+\.js/)?.[0];
      if (latest && latest !== cur) {
        const go = () => { const q = new URLSearchParams(location.search); q.set('v', latest.slice(6, -3)); location.replace(`${location.pathname}?${q}`); };
        let tried = ''; try { tried = sessionStorage.getItem('padoseojae.upd') || ''; sessionStorage.setItem('padoseojae.upd', latest); } catch { /* */ }
        if (auto && !typing() && tried !== latest) go(); else tip('새 버전이 나왔어요. 앱을 다시 열면 바뀌어요', 6000);
      }
    } catch { /* 오프라인 등: 다음에 */ }
    busy = false;
  }
  check(true);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(true); });
  addEventListener('pageshow', (e) => { if (e.persisted) check(true); });
})();

// ----- 홈 화면 앱(PWA): 서비스 워커를 등록해 인터넷이 없어도 열리게 한다 (빌드한 화면에서만) -----
if (import.meta.env.PROD && 'serviceWorker' in navigator && location.protocol !== 'file:') {
  addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then((reg) => {
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
    }).catch(() => { /* 지원하지 않는 곳: 그냥 웹페이지로 */ });
  });
}

// ----- 녹화 모드 (?record): 유튜브용 긴 영상을 만들 때. 버튼·안내를 모두 숨기고, 파도 소리를 켜고,
// 25~55초마다 책장 넘기기·커피·바다 보기 같은 조용한 동작을 소리와 함께 자동으로 보여 준다. 음악(유튜브)은 켜지 않는다.
// &timer=25 를 붙이면 녹화 시작과 함께 독서 타이머가 돌고, 끝나면 기지개·박수로 마무리한다.
// 앱 안에서 바로 녹화: 해변 그림(캔버스)과 앱 소리를 그대로 담아, 타이머가 끝나거나 Esc를 누르면 영상 파일로 내려받는다.
//   (화면의 버튼·커서·알림은 영상에 들어가지 않는다.) &save=0 이면 예전처럼 화면만 정리하고 녹화는 바깥 프로그램으로.
// 주인만: 처음 한 번 암호를 넣으면 그 브라우저에 기억한다. 암호 자체는 코드에 없고 해시(SHA-256)만 있다.
if (params.has('record')) {
  const OWNER_HASH = '8531213b10334cc2feb004c0594c04fba112e58edd16f7a3a46ec79993847ca9', OWNER_KEY = 'pado-rec-owner';
  const sha = async (t) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map((b) => b.toString(16).padStart(2, '0')).join('');
  const isOwner = () => { try { return localStorage.getItem(OWNER_KEY) === OWNER_HASH; } catch { return false; } };
  const canSave = params.get('save') !== '0' && typeof MediaRecorder !== 'undefined' && !!$('c').captureStream;
  const st = document.createElement('style');
  st.textContent = `body.rec > *:not(#app):not(#rec-start):not(#rec-badge), body.rec #app > *:not(#c) { display: none !important; } body.rec, body.rec * { cursor: none !important; }
    #rec-start { position: fixed; inset: 0; z-index: 99; display: grid; place-items: center; background: rgba(40, 28, 22, .45); cursor: auto !important; }
    #rec-start * { cursor: auto !important; }
    #rec-start .box { display: grid; gap: 10px; justify-items: center; max-width: 420px; padding: 0 16px; text-align: center; color: #fff6e8; }
    #rec-start button { font-family: inherit; font-weight: 700; font-size: 26px; line-height: 1.4; padding: 22px 36px; border: 0; border-radius: 20px; background: #fff6e8; color: #4a3626; box-shadow: 0 8px 28px rgba(0,0,0,.25); }
    #rec-start button.go { background: #e2483d; color: #fff; animation: recPulse 1.6s ease-in-out infinite; }
    @keyframes recPulse { 50% { transform: scale(1.05); box-shadow: 0 10px 36px rgba(226,72,61,.55); } }
    #rec-start small { display: block; font-weight: 400; font-size: 15px; opacity: .85; margin-top: 6px; }
    #rec-start input { font-family: inherit; font-size: 18px; line-height: 1.4; padding: 12px 16px; border: 0; border-radius: 12px; width: 220px; text-align: center; }
    #rec-start p { margin: 0; font-size: 14px; opacity: .9; }
    #rec-badge { position: fixed; right: 12px; bottom: 10px; z-index: 98; font: 12px/1.4 system-ui, sans-serif; color: #fff; background: rgba(180,30,30,.75); padding: 5px 10px; border-radius: 10px; opacity: .85; pointer-events: none; }`;
  document.head.appendChild(st);
  document.body.classList.add('rec');
  const ov = document.createElement('div'); ov.id = 'rec-start';
  document.body.appendChild(ov);

  // 조용한 동작들 (책장 넘기기가 가장 자주). 간격은 &every=40 처럼 초 단위로 바꿀 수 있다 (기본 25~55초)
  // 낮·밤 두 편으로 나눠 찍기: &mode=day → 낮으로 시작해 마지막 30%(20분이면 6분)에 노을이 진다.
  //                          &mode=night → 노을 진 상태로 시작해 처음 60%(12분)에 걸쳐 천천히 밤이 되고, 밤이 되면 모닥불을 켜고 가래떡도 굽는다.
  const MODE = ['day', 'night'].includes(params.get('mode')) ? params.get('mode') : '';
  const ss = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
  if (MODE === 'day') { S.setDusk(0); S.setNight(0); }
  if (MODE === 'night') { S.setDusk(1); S.setNight(0); }
  let recT0 = 0, recTotal = 20 * 60000;
  function skyTick() {   // 녹화 시작 뒤 흐른 비율(p)에 맞춰 하늘을 바꾼다
    if (!recT0 || !MODE) return;
    const p = Math.min(1, (Date.now() - recT0) / recTotal);
    if (MODE === 'day') { S.setDusk(ss((p - 0.7) / 0.3)); S.setNight(0); }
    else { S.setDusk(1); S.setNight(ss(p / 0.6)); if (S.night > 0.55 && !S.fireOn) setFire(true); }
  }
  setInterval(skyTick, 250);
  const CALM = MODE === 'night' ? ['page', 'page', 'coffee', 'sea', 'doze', 'doze', 'tteok', 'tteok']
    : ['page', 'page', 'page', 'coffee', 'coffee', 'sea', 'sea', 'doze', 'stretch', 'hello'];
  const EVERY = Math.max(10, Number(params.get('every')) || 40);
  if (!S.worn.blanket) S.toggleItem('blanket');   // 녹화 때는 목도리를 두른 물범
  let last = '';
  const next = () => {
    let m = CALM[Math.floor(Math.random() * CALM.length)]; if (m === last && m !== 'page') m = 'page'; if (m === 'tteok' && !S.fireOn) m = 'page'; last = m;
    if (S.view !== 'seat') S.setView('seat');
    if (!S.motion.current) { S.act(m); (window.__recActs ||= []).push(m); }   // __recActs: 자동 검증용
    setTimeout(next, EVERY * (0.62 + Math.random() * 0.76) * 1000);   // 기본 약 25~55초마다
  };

  // --- 영상 녹화기 ---
  let rec = null, chunks = [], t0 = 0, badgeT = 0, mime = '', stream = null, wantStop = false, errNote = '';
  const badge = document.createElement('div'); badge.id = 'rec-badge'; badge.hidden = true; document.body.appendChild(badge);
  // 브라우저가 "된다"고 해도 화면이 크면 인코더가 바로 멈추는 형식이 있어, 시작 직후 멈추면 다음 형식으로 자동으로 다시 시작한다
  const MIMES = ['video/mp4;codecs=avc1.640034,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', '']
    .filter((m) => { try { return !m || MediaRecorder.isTypeSupported(m); } catch { return false; } });
  function fitRes() {   // 영상 크기: 긴 쪽 1920(유튜브 1080p) 이하로 고정. &res=2560 처럼 바꿀 수 있음
    const c = $('c'), maxW = Number(params.get('res')) || 1920, R = S.renderer;
    if (!R) return;
    const want = Math.min(R.getPixelRatio(), maxW / Math.max(c.clientWidth, c.clientHeight));
    if (Math.abs(R.getPixelRatio() - want) > 0.001) { R.setPixelRatio(want); dispatchEvent(new Event('resize')); }
  }
  function startRec(i = 0) {
    const c = $('c');
    if (!stream) {
      stream = c.captureStream(30);
      if (audio.ctx && audio.out) { const dest = audio.ctx.createMediaStreamDestination(); audio.out.connect(dest); dest.stream.getAudioTracks().forEach((t) => stream.addTrack(t)); }
    }
    const mp = Number(params.get('mbps')) || Math.min(12, Math.max(5, Math.round(c.width * c.height / 1e6 * 2.5)));   // 화면 크기에 맞춘 화질 (&mbps=8 로 직접 지정)
    mime = MIMES[i] ?? '';
    let r;
    try { r = new MediaRecorder(stream, { ...(mime ? { mimeType: mime } : {}), videoBitsPerSecond: mp * 1e6, audioBitsPerSecond: 192000 }); r.start(1000); }
    catch (err) { errNote = `${mime || '기본'}: ${err?.name || err}`; console.warn('[rec] 시작 실패', errNote); if (i + 1 < MIMES.length) return startRec(i + 1); throw err; }
    rec = r; window.__rec = r; chunks = []; wantStop = false; t0 = Date.now();
    r.ondataavailable = (e) => { if (r === rec && e.data && e.data.size) chunks.push(e.data); };
    r.onerror = (e) => { errNote = `${mime || '기본'}: ${e?.error?.name || e?.error?.message || '인코더 오류'}`; console.warn('[rec] 녹화 오류', errNote); };
    r.onstop = () => {
      if (r !== rec) return;
      if (!wantStop && Date.now() - t0 < 10000 && i + 1 < MIMES.length) { console.warn('[rec] 저절로 멈춤 → 다른 형식으로 다시 시작', mime); startRec(i + 1); return; }
      saveRec();
    };
    const tickBadge = () => { const s = Math.floor((Date.now() - t0) / 1000); badge.textContent = `● 녹화 ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} · ${c.width}×${c.height} · Esc 누르면 저장`; };
    clearInterval(badgeT); badge.hidden = false; tickBadge(); badgeT = setInterval(tickBadge, 1000);
  }
  addEventListener('beforeunload', (e) => { if (rec && rec.state === 'recording') { e.preventDefault(); e.returnValue = ''; } });
  function stopRec() { wantStop = true; if (rec && rec.state !== 'inactive') rec.stop(); }
  function saveRec() {
    clearInterval(badgeT); badge.hidden = true;
    const type = (rec.mimeType || mime || 'video/webm').split(';')[0], ext = type.includes('mp4') ? 'mp4' : 'webm';
    const blob = new Blob(chunks, { type }); chunks = [];
    const d = new Date(), p2 = (n) => String(n).padStart(2, '0');
    const name = `파도서재-${MODE === 'day' ? '낮-' : MODE === 'night' ? '밤-' : ''}${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}-${p2(d.getHours())}${p2(d.getMinutes())}.${ext}`;
    const url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 120000);
    const mb = (blob.size / 1048576).toFixed(0);
    ov.innerHTML = `<div class="box"><button type="button">영상을 저장했어요<small>${name} · ${mb}MB · 다운로드 폴더를 확인해 주세요</small></button><p>${wantStop ? '' : `녹화가 저절로 멈췄어요 (${errNote || '이유 모름'}) · 이 문장을 캡처해 보내 주세요<br>`}누르면 화면으로 돌아가요</p></div>`;
    document.body.appendChild(ov); ov.querySelector('button').addEventListener('click', () => ov.remove());
    window.__recSaved = { name, bytes: blob.size, type };   // 자동 검증용
  }
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && rec && rec.state === 'recording') { e.preventDefault(); stopRec(); } });

  function showStart() {
    const save = canSave ? '<small>타이머가 끝나거나 Esc를 누르면 영상 파일로 저장돼요 · 녹화 중엔 이 창을 가리지 마세요</small>' : '<small>누르면 소리가 켜지고 화면의 버튼이 모두 사라져요</small>';
    ov.innerHTML = `<div class="box"><button type="button" class="go">● 여기를 눌러 녹화 시작${save}</button><p>아직 녹화 전이에요. 누르면 이 안내가 사라지고 오른쪽 아래에 녹화 시간이 보여요</p></div>`;
    ov.querySelector('button').addEventListener('click', async (e) => {
      e.stopPropagation(); ov.remove();
      await sound(true);
      if (canSave) { try { fitRes(); await new Promise((r) => setTimeout(r, 300)); startRec(); } catch (err) { console.warn('[rec] 녹화 시작 실패', err); tip('이 브라우저에서는 앱 안 녹화를 할 수 없어요. 화면 녹화 프로그램을 써 주세요', 6000); } }
      const tm = Number(params.get('timer')) || (MODE ? 20 : 0); if (tm > 0) startTimer(tm);   // ?record&timer=25 : 25분 뒤 기지개·박수와 완료 소리로 마무리 (낮·밤은 기본 20분)
      recT0 = Date.now(); if (timer) recTotal = Math.max(1000, timer.end - recT0);
      if (canSave) onTimerDone = () => setTimeout(stopRec, 9000);   // 기지개·박수까지 담고 저장
      setTimeout(next, 6000);
    });
  }
  function showLock(msg = '') {
    ov.innerHTML = `<form class="box"><p>녹화 모드는 주인만 쓸 수 있어요</p><input type="password" autocomplete="current-password" placeholder="녹화 암호"><button type="submit">확인</button><p>${msg}</p></form>`;
    const f = ov.querySelector('form'), inp = f.querySelector('input'); setTimeout(() => inp.focus(), 50);
    f.addEventListener('submit', async (e) => {
      e.preventDefault(); e.stopPropagation();
      let h = ''; try { h = await sha(inp.value.trim()); } catch { /* https가 아니면 못 씀 */ }
      if (h === OWNER_HASH) { try { localStorage.setItem(OWNER_KEY, OWNER_HASH); } catch { /* */ } showStart(); }
      else showLock('암호가 맞지 않아요');
    });
    ov.addEventListener('pointerdown', (e) => e.stopPropagation());
  }
  if (isOwner()) showStart(); else showLock();
}
