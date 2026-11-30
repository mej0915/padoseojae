// 남긴 글 모음: 모래글씨·조개 쪽지·별똥별 소원·옮겨 적은 구절을 하나도 버리지 않고 이 기기(브라우저)에 차곡차곡 모은다.
// 모래글씨는 새로 쓰면 바닥 글씨만 바뀌고, 조개 쪽지는 지워도, 모음에는 그대로 남는다. 파일로 내보내기/불러오기로 옮길 수 있다.
const KEY = 'padoseojae.journal.v1';
const OLD = { sand: 'padoseojae.sand.v1', notes: 'padoseojae.shellnotes.v2', wishes: 'padoseojae.wishes' };

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export function createJournal({ onFull } = {}) {
  let list = [];
  let ok = true;
  try { list = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { list = null; }
  if (!Array.isArray(list)) {   // 처음 한 번: 이미 남겨 둔 글을 모음으로 옮겨 담는다
    list = [];
    try {
      const s = JSON.parse(localStorage.getItem(OLD.sand) || 'null');
      if (s && (s.text || s.strokes?.length)) list.push({ id: uid(), kind: 'sand', at: s.at || Date.now(), ...pickSand(s) });
    } catch { /* */ }
    try {
      const n = JSON.parse(localStorage.getItem(OLD.notes) || '{}') || {};
      for (const [shell, v] of Object.entries(n)) if (v && (v.title || v.text)) list.push({ id: uid(), kind: 'shell', at: v.at || Date.now(), shell: +shell, ref: v.ref || v.at, title: v.title || '', text: v.text || '' });
    } catch { /* */ }
    try {
      const w = JSON.parse(localStorage.getItem(OLD.wishes) || '[]') || [];
      for (const v of w) if (v?.t) list.push({ id: uid(), kind: 'wish', at: v.at || Date.now(), text: v.t });
    } catch { /* */ }
    list.sort((a, b) => a.at - b.at);
    save();
  }
  // 브라우저가 공간이 모자랄 때 먼저 지우지 않도록 "오래 보관"을 부탁한다 (지원하는 브라우저만)
  try { navigator.storage?.persist?.(); } catch { /* */ }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(list)); ok = true; } catch { ok = false; onFull?.(); }
    return ok;
  }
  function pickSand(s) { return s.text ? { text: s.text, font: s.font } : { strokes: s.strokes }; }
  function add(entry) { const e = { id: uid(), at: Date.now(), ...entry }; list.push(e); save(); return e; }
  return {
    get all() { return list.slice(); },
    get saved() { return ok; },
    addSand: (spec) => add({ kind: 'sand', ...pickSand(spec) }),
    addWish: (text) => add({ kind: 'wish', text }),
    // 누군가 두고 간 노트에서 옮겨 적은 구절 (같은 구절은 한 번만)
    addQuote(q) {
      const e = list.find((x) => x.kind === 'quote' && x.text === q.text);
      if (e) { if (q.marks) { e.marks = q.marks; save(); } return null; }
      return add({ kind: 'quote', title: q.book, text: q.text, src: q.src, marks: q.marks || [] });
    },
    setQuoteMarks(id, marks) { const e = list.find((x) => x.id === id); if (e) { e.marks = marks; e.edited = Date.now(); save(); } },
    // 같은 조개 쪽지를 고치면 모음의 그 글도 고친다(ref = 쪽지 처음 쓴 때). 새 쪽지면 새로 담는다
    putShell(shell, note) {
      const e = list.find((x) => x.kind === 'shell' && x.ref === note.ref && note.ref);
      if (e) { e.title = note.title; e.text = note.text; e.edited = Date.now(); save(); return e; }
      return add({ kind: 'shell', shell, ref: note.ref, title: note.title, text: note.text });
    },
    remove(id) { list = list.filter((x) => x.id !== id); save(); },
    exportFile(extra = {}) {
      const blob = new Blob([JSON.stringify({ app: 'padoseojae', v: 1, exported: new Date().toISOString(), entries: list, ...extra }, null, 1)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = `파도서재-남긴글-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    },
    async importFile(file, onData) {
      const data = JSON.parse(await file.text());
      const entries = Array.isArray(data) ? data : data?.entries;
      if (!Array.isArray(entries)) throw new Error('파도서재 파일이 아니에요');
      const have = new Set(list.map((x) => x.id)); let n = 0;
      for (const e of entries) {
        if (!e || !['sand', 'shell', 'wish', 'quote'].includes(e.kind) || have.has(e.id)) continue;
        list.push({ ...e, id: e.id || uid(), at: +e.at || Date.now() }); have.add(e.id); n++;
      }
      list.sort((a, b) => a.at - b.at); save(); onData?.(data); return n;
    },
  };
}
