// 📓 누군가 두고 간 노트: 모래 위 공책을 누르면 실제 책 속 구절을 옮겨 적은 쪽지가 열린다.
// - 넘길 때마다 다른 구절 (한 바퀴 다 보기 전에는 겹치지 않음)
// - 형광펜: 글자 위를 손가락/마우스로 옆으로 쓸면 칠해지고, 칠한 곳에서 시작해 쓸면 지워진다. 낱말을 톡 누르면 그 낱말만 칠/지움.
//   칠한 자리는 이 기기에 구절마다 저장되고, '옮겨 적기'를 하면 남긴 글에도 같이 담긴다.
import { NOTE_QUOTES, KIND_NAME, sourceLine } from './quotes.js';

const IDX_KEY = 'padoseojae.noteIdx', MARK_KEY = 'padoseojae.noteMarks.v1';
const qKey = (q) => `${q.author}|${q.book}|${q.where}`;

/** 칠한 글자 위치(Set) ↔ [시작, 끝) 구간 목록 */
export const toRanges = (set) => { const a = [...set].sort((x, y) => x - y), r = []; for (const i of a) { const last = r[r.length - 1]; if (last && last[1] === i) last[1]++; else r.push([i, i + 1]); } return r; };
const fromRanges = (r) => { const s = new Set(); for (const [a, b] of r || []) for (let i = a; i < b; i++) s.add(i); return s; };

/** 글을 칠한 부분은 <mark>로 감싸 el 안에 그린다 (남긴 글 목록에서도 씀) */
export function renderMarked(el, text, ranges, perChar = false) {
  el.textContent = ''; const on = fromRanges(ranges);
  if (perChar) { [...text].forEach((ch, i) => { const s = document.createElement('span'); s.textContent = ch; s.dataset.i = i; if (on.has(i)) s.className = 'hl'; el.appendChild(s); }); return; }
  let i = 0; const chars = [...text];
  while (i < chars.length) { const m = on.has(i); let j = i; while (j < chars.length && on.has(j) === m) j++; const piece = chars.slice(i, j).join(''); if (m) { const k = document.createElement('mark'); k.textContent = piece; el.appendChild(k); } else el.appendChild(document.createTextNode(piece)); i = j; }
}

export function createNoteUI({ S, journal, audio, sfx, tip, soundOn }) {
  const $ = (id) => document.getElementById(id);
  let order = [], at = 0, q = null, marks = {};
  try { const v = JSON.parse(localStorage.getItem(IDX_KEY) || 'null'); if (v && Array.isArray(v.order) && v.order.length === NOTE_QUOTES.length) { order = v.order; at = v.at | 0; } } catch { /* */ }
  try { marks = JSON.parse(localStorage.getItem(MARK_KEY) || '{}') || {}; } catch { marks = {}; }
  if (!order.length) { order = NOTE_QUOTES.map((_, i) => i); for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; } }
  const saveMarks = () => { try { localStorage.setItem(MARK_KEY, JSON.stringify(marks)); } catch { /* */ } };
  const textEl = $('note-text');
  let on = new Set();

  function paint() { textEl.querySelectorAll('span').forEach((s) => s.classList.toggle('hl', on.has(+s.dataset.i))); }
  function commit() {
    const r = toRanges(on); if (r.length) marks[qKey(q)] = r; else delete marks[qKey(q)]; saveMarks();
    const e = journal.all.find((x) => x.kind === 'quote' && x.text === q.text); if (e) journal.setQuoteMarks?.(e.id, r);   // 이미 옮겨 적은 구절이면 남긴 글 쪽도 같이
  }
  function show(flip) {
    q = NOTE_QUOTES[order[at % order.length]]; at = (at + 1) % order.length;
    try { localStorage.setItem(IDX_KEY, JSON.stringify({ order, at })); } catch { /* */ }
    const fill = () => {
      on = fromRanges(marks[qKey(q)]);
      $('note-kind').textContent = KIND_NAME[q.kind]; renderMarked(textEl, q.text, marks[qKey(q)], true); $('note-src').textContent = '— ' + sourceLine(q);
      $('note-orig-box').hidden = !q.orig; $('note-orig-box').open = false; $('note-orig').textContent = q.orig || '';
      $('note-hint').textContent = (q.orig ? '실제 책에 있는 구절이에요. 원문을 우리말로 옮겼어요. ' : '실제 책에 있는 구절이에요. ') + '마음에 닿는 곳을 옆으로 쓸면 형광펜이 칠해져요';
      $('note-copy').disabled = false; $('note-copy').textContent = '📒 옮겨 적기';
    };
    if (!flip) return fill();
    const pg = document.querySelector('.note-page'); pg.classList.remove('flip'); void pg.offsetWidth; pg.classList.add('flip'); setTimeout(fill, 220);
  }

  // ----- 형광펜: 옆으로 쓸기(세로로 끌면 쪽지가 스크롤) -----
  const charAt = (x, y) => { const el = document.elementFromPoint(x, y); return el && el.parentElement === textEl && el.dataset.i != null ? +el.dataset.i : -1; };
  const isSpace = (i) => /\s/.test([...q.text][i] || ' ');
  let stroke = null;
  textEl.addEventListener('pointerdown', (e) => {
    const i = charAt(e.clientX, e.clientY); if (i < 0) return;
    stroke = { a: i, b: i, erase: on.has(i), base: new Set(on), moved: false, x: e.clientX, id: e.pointerId };
    textEl.setPointerCapture?.(e.pointerId);
  });
  textEl.addEventListener('pointermove', (e) => {
    if (!stroke || e.pointerId !== stroke.id) return;
    if (Math.abs(e.clientX - stroke.x) > 6) stroke.moved = true;
    const i = charAt(e.clientX, e.clientY); if (i < 0 || !stroke.moved) return;
    stroke.b = i; on = new Set(stroke.base);
    const [lo, hi] = stroke.a < i ? [stroke.a, i] : [i, stroke.a];
    for (let k = lo; k <= hi; k++) { if (stroke.erase) on.delete(k); else if (!isSpace(k) || (k > lo && k < hi)) on.add(k); }
    paint();
  });
  const end = (e) => {
    if (!stroke || e.pointerId !== stroke.id) return;
    if (!stroke.moved) {   // 톡: 그 낱말을 칠하거나 지운다
      const ch = [...q.text]; let lo = stroke.a, hi = stroke.a;
      if (!isSpace(lo)) { while (lo > 0 && !/\s/.test(ch[lo - 1])) lo--; while (hi < ch.length - 1 && !/\s/.test(ch[hi + 1])) hi++;
        for (let k = lo; k <= hi; k++) stroke.erase ? on.delete(k) : on.add(k); }
      paint();
    }
    if (soundOn() && !stroke.erase) sfx.tick?.();
    stroke = null; commit();
  };
  textEl.addEventListener('pointerup', end);
  textEl.addEventListener('pointercancel', (e) => { if (stroke && e.pointerId === stroke.id) { on = stroke.base; paint(); stroke = null; } });

  S.pick.onNotebook = () => { if (soundOn()) audio.page(); show(false); $('dlg-note').hidden = false; };
  $('note-next').addEventListener('click', () => { if (soundOn()) audio.page(); show(true); });
  $('note-copy').addEventListener('click', () => {
    if (!q) return; const r = toRanges(on);
    const e = journal.addQuote({ book: q.book, text: q.text, src: sourceLine(q), marks: r }); sfx.tick?.();
    $('note-copy').disabled = true; $('note-copy').textContent = '옮겨 적었어요 ✓';
    tip(e ? '📒 남긴 글에 옮겨 적었어요' + (r.length ? ' (형광펜도 같이)' : '') : '이미 옮겨 적은 구절이에요', 3000);
  });
  $('note-close').addEventListener('click', () => { $('dlg-note').hidden = true; });
  setTimeout(() => { let seen = true; try { seen = !!localStorage.getItem(IDX_KEY); } catch { /* */ } if (S.view === 'seat' && !seen) tip('모래 위에 누군가 두고 간 노트가 있어요. 눌러 보세요 📓', 5000); }, 24000);
}
