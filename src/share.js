// 🌊 모두의 쪽지: 조개 쪽지를 '모두에게 보이기'로 남기면 Supabase에 올라가고, 둘러보기 화면의 다른 자리 조개와 '모두의 쪽지' 목록에서 서로 읽는다.
// - 로그인 없이 별명만. 고치기·지우기는 없고, 신고가 3번 쌓이면 서버에서 자동으로 숨긴다.
// - 설정(share-config.js)이 비어 있으면 아무것도 하지 않는다.
import { SUPABASE } from './share-config.js';

const NICK_KEY = 'padoseojae.nick', ON_KEY = 'padoseojae.shareOn', REPORTED_KEY = 'padoseojae.reported';
const ls = { get: (k, d = '') => { try { return localStorage.getItem(k) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* */ } } };

export function createShare({ S, tip, sfx }) {
  const $ = (id) => document.getElementById(id);
  const on = !!(SUPABASE.url && SUPABASE.anonKey);
  const base = SUPABASE.url.replace(/\/$/, '') + '/rest/v1';
  // 새 방식 키(sb_publishable_…)는 JWT가 아니라 apikey 머리말로만 보낸다. 옛 anon 키(eyJ…)는 Authorization에도 함께
  const headers = { apikey: SUPABASE.anonKey, 'Content-Type': 'application/json', ...(SUPABASE.anonKey.startsWith('eyJ') ? { Authorization: `Bearer ${SUPABASE.anonKey}` } : {}) };
  let reported = new Set(); try { reported = new Set(JSON.parse(ls.get(REPORTED_KEY, '[]'))); } catch { /* */ }
  let latest = [];

  async function list(limit = 40) {
    const r = await fetch(`${base}/notes?select=id,created_at,kind,nickname,title,body&order=created_at.desc&limit=${limit}`, { headers });
    if (!r.ok) throw new Error('불러오기 실패 ' + r.status);
    return (await r.json()).filter((n) => !reported.has(n.id));
  }
  async function post(note) {
    const r = await fetch(`${base}/notes`, { method: 'POST', headers: { ...headers, Prefer: 'return=minimal' }, body: JSON.stringify(note) });
    if (!r.ok) throw new Error((await r.text().catch(() => '')) || '올리기 실패 ' + r.status);
  }
  async function report(id) {
    reported.add(id); ls.set(REPORTED_KEY, JSON.stringify([...reported]));
    await fetch(`${base}/rpc/report_note`, { method: 'POST', headers, body: JSON.stringify({ note_id: id }) }).catch(() => {});
  }
  // 둘러보기 화면: 다른 자리 조개에 실제 사람들의 최근 쪽지를 넣는다 (모자라면 예시 그대로)
  async function refreshBeach() {
    try { latest = await list(); } catch { return; }
    const shells = S.otherShells || [];
    latest.filter((n) => n.kind === 'shell').slice(0, shells.length).forEach((n, i) => Object.assign(shells[i], { id: n.id, who: n.nickname, title: n.title, text: n.body, sample: false }));
  }

  // ----- 조개 쪽지 창: '모두에게도 보이기' + 별명, 다른 사람 쪽지에는 신고 단추 -----
  $('share-row').hidden = !on;
  $('share-on').checked = ls.get(ON_KEY) === '1'; $('share-nick').value = ls.get(NICK_KEY);
  const syncNick = () => { $('share-nick').hidden = !$('share-on').checked; };
  $('share-on').addEventListener('change', () => { ls.set(ON_KEY, $('share-on').checked ? '1' : '0'); syncNick(); if ($('share-on').checked && !$('share-nick').value) $('share-nick').focus(); }); syncNick();
  $('share-nick').addEventListener('change', () => ls.set(NICK_KEY, $('share-nick').value.trim()));
  let current = null;
  $('shell-report').addEventListener('click', async () => {
    if (!current?.id) return;
    await report(current.id); $('dlg-shell').hidden = true; tip('신고했어요. 이 기기에서는 이제 보이지 않아요', 4000); refreshBeach();
  });

  // ----- 🌊 모두의 쪽지 목록 -----
  $('jr-shared').hidden = !on;
  async function renderShared() {
    const ul = $('sh-list'); ul.textContent = ''; $('sh-count').textContent = '불러오는 중…';
    let items = []; try { items = await list(60); } catch { $('sh-count').textContent = '지금은 불러올 수 없어요. 잠시 후 다시 열어 주세요'; return; }
    $('sh-count').textContent = items.length ? `최근 쪽지 ${items.length}개` : '아직 모두에게 보이는 쪽지가 없어요. 첫 쪽지를 남겨 보세요';
    for (const n of items) {
      const li = document.createElement('li');
      const h = document.createElement('div'); h.className = 'jr-head'; const d = new Date(n.created_at); h.textContent = `${n.nickname} · ${d.getMonth() + 1}.${d.getDate()}`; li.appendChild(h);
      if (n.title) { const b = document.createElement('b'); b.textContent = `『${n.title}』`; li.appendChild(b); }
      const p = document.createElement('p'); p.textContent = n.body; li.appendChild(p);
      const row = document.createElement('div'); row.className = 'jr-btns'; const rb = document.createElement('button'); rb.type = 'button'; rb.textContent = '신고'; rb.className = 'jr-del';
      rb.onclick = async () => { await report(n.id); li.remove(); tip('신고했어요. 이 기기에서는 이제 보이지 않아요', 3000); };
      row.appendChild(rb); li.appendChild(row); ul.appendChild(li);
    }
  }
  $('jr-shared').addEventListener('click', () => { $('dlg-journal').hidden = true; $('dlg-shared').hidden = false; renderShared(); });
  $('sh-close').addEventListener('click', () => { $('dlg-shared').hidden = true; });
  $('sh-refresh').addEventListener('click', () => { sfx.tick?.(); renderShared(); });

  if (on) { refreshBeach(); setInterval(() => { if (document.visibilityState === 'visible') refreshBeach(); }, 120000); }

  return {
    on,
    /** 조개 쪽지 창을 열 때: 내 쪽지면 공유 칸 보이기, 다른 사람 쪽지면 신고 단추 */
    opened(n, mine) { current = mine ? null : n; if (on && mine) document.querySelector('#dlg-shell .hint').textContent = '\'모두에게도 보이기\'를 켜지 않으면 이 기기에만 저장돼요'; $('share-row').hidden = !on || !mine; $('shell-report').hidden = !on || mine || !n?.id; },
    /** 내 쪽지를 저장할 때: '모두에게도 보이기'를 켰으면 올린다 */
    async saved({ title, text }) {
      if (!on || !$('share-on').checked) return;
      const nickname = $('share-nick').value.trim().slice(0, 12); if (!nickname) { tip('모두에게 보이려면 별명을 적어 주세요. 쪽지는 이 기기에 저장했어요', 5000); return; }
      ls.set(NICK_KEY, nickname);
      try { await post({ kind: 'shell', nickname, title: title.slice(0, 40), body: (text || title).slice(0, 200) }); tip('모두의 쪽지에도 남겼어요 🌊', 3500); refreshBeach(); }
      catch { tip('모두에게 올리지 못했어요. 쪽지는 이 기기에 저장했어요', 5000); }
    },
  };
}
