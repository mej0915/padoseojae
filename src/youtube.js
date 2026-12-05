// S9 헤드셋 음악 = 은정님이 고른 유튜브 영상(또는 플레이리스트). 깃허브 페이지처럼 직접 올린 웹페이지에서만 동작한다.
//  - claude.ai 공개 페이지처럼 유튜브를 막는 곳이거나 인터넷이 안 되면, 원래 들어 있던 잔잔한 음악으로 자동으로 돌아간다.
//  - 유튜브 규칙상 플레이어는 화면에 보여야 하므로(200×200 이상) 헤드셋을 쓰는 동안 왼쪽 위에 창으로 보여 준다. 접으면 음악도 멈춘다.
//  - 주소 뒤에 ?yt=영상ID 또는 ?ytlist=플레이리스트ID 를 붙이면 다른 곡으로 바꿀 수 있다.
// 순서대로 재생, 끝나면 처음부터. 앞 두 곡은 은정님이 고른 곡, 나머지는 가사 없는 잔잔한 곡을 장르별로 골라 넣음
// (제목에 '광고 없음'이라고 적힌 영상 위주. 실제 광고 여부는 유튜브와 채널이 정하므로 보장할 수 없음)
export const YT_DEFAULT = { videos: [
  'BxFbF8oGlic', 'fS-glIMAoUM',
  'nPk1bo_9CfM',   // 스무스 재즈 (No Ads)
  'gSpQUDDPUpw',   // 카페 보사노바, 부드러운 기타
  '21yPAtV20cw',   // 클래식 피아노를 로파이로
  'f4S3Hn5wHsE',   // 잔잔한 재즈 (No Ads)
  '5852pGvlogw',   // 로파이 카페 음악 (No Mid-Roll Ads)
  'nREb6TRDqwo',   // 밤에 듣는 잔잔한 재즈 (No Ads)
], list: 'PLX1dUi8qyxTg' };   // S13: 은정님 플레이리스트 "책 bgm" (공개, 13곡). 목록이 있으면 위 영상 목록 대신 이 목록을 재생

/* 크리스마스 탭: 은정님 크리스마스 플레이리스트 ID를 여기에 (비어 있으면 탭을 눌러도 '준비 중' 안내). 주소 뒤 ?ytxmas=ID 로 미리 들어 볼 수 있음 */
export const YT_XMAS = { list: 'PLY6a13clJ44o' };   // 은정님 플레이리스트 "크리스마스 bgm"

export function createYTMusic(fallback, box) {
  const q = new URLSearchParams(location.search);
  const videos = q.get('yt') ? q.get('yt').split(',') : YT_DEFAULT.videos, video = videos[0];
  let list = q.get('ytlist') || YT_DEFAULT.list;
  let errs = 0, player = null, ready = false, failed = false, playing = false, title = '유튜브 음악', wantPlay = false;
  const listeners = new Set();
  const emit = () => listeners.forEach((f) => f({ playing: api.playing, title: api.title, source: useYT() ? 'youtube' : 'built-in' }));
  const useYT = () => ready && !failed;
  fallback.onChange(() => { if (!useYT()) emit(); });

  let loaded = false;
  function load() {
    if (loaded) return; loaded = true;
    if (!box || q.get('yt') === 'off') { failed = true; return; }
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      const vars = { autoplay: 0, controls: 1, playsinline: 1, rel: 0, modestbranding: 1, loop: 1 };
      if (list) Object.assign(vars, { listType: 'playlist', list }); else vars.playlist = videos.join(',');   // 영상 목록(하나면 자기 자신)을 반복
      player = new window.YT.Player(box.querySelector('.yt-frame'), {
        width: 200, height: 200, ...(list ? {} : { videoId: video }), playerVars: vars,   /* S13: videoId: undefined 를 넘기면 유튜브가 'Invalid video id'로 플레이어를 아예 안 만든다 */
        events: {
          onReady: () => { ready = true; setTimeout(checkList, 1500); try { player.setVolume(70); } catch { /* */ } emit(); if (wantPlay) { box.hidden = false; try { player.playVideo(); } catch { /* */ } } },
          onStateChange: (e) => {
            const YT = window.YT.PlayerState; playing = e.data === YT.PLAYING || e.data === YT.BUFFERING; if (e.data === YT.PLAYING) { errs = 0; if (fallback.playing) fallback.stop(); if (!wantPlay) player.pauseVideo(); }
            try { const t = player.getVideoData()?.title; if (t) title = t; } catch { /* */ }
            if (e.data === YT.ENDED && videos.length === 1 && !list) { player.seekTo(0); player.playVideo(); }
            emit();
          },
          onError: (e) => {   // 퍼가기가 막힌 영상 등은 건너뛰고, 전부 안 될 때만 원래 음악으로
            if (list && (e.data === 2 || e.data === 100 && errs === 0 || errs >= 2)) { useVideos('error ' + e.data); return; }   /* S13: 플레이리스트가 안 되면 영상 목록으로 */
            errs++; if (errs < videos.length && (list || videos.length > 1)) { try { player.nextVideo(); } catch { /* */ } return; }
            failed = true; box.hidden = true; if (wantPlay) fallback.start(); emit();
          },
        },
      });
    };
    /* S13: 플레이리스트를 못 불러오면(없음·비공개·퍼가기 금지) 고른 영상 목록으로 바꿔 재생 */
    function useVideos(why) {
      if (!list) return; console.info('[yt] 플레이리스트 사용 불가 → 영상 목록:', why); list = ''; errs = 0;
      try { if (wantPlay) player.loadPlaylist(videos); else player.cuePlaylist(videos); player.setLoop(true); } catch { /* */ }
    }
    function checkList() { if (!list) return; let n = 0; try { n = (player.getPlaylist() || []).length; } catch { /* */ } if (!n) useVideos('empty'); }
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.async = true;
    s.onerror = () => { failed = true; emit(); };
    document.head.appendChild(s);
    setTimeout(() => { if (!ready && wantPlay && !fallback.playing) fallback.start(); emit(); }, 12000);   /* S12: 느린 망이면 그동안 원래 음악, 유튜브가 늦게라도 준비되면 이어서 씀 */
  }

  const api = {
    /* S12: 유튜브가 실제로 소리를 내기 시작할 때까지 원래 음악을 끊지 않는다 (휴대폰에서 자동재생이 막혀 무음이 되던 문제) */
    start() { wantPlay = true; load();
      if (useYT()) { box.hidden = false; try { player.playVideo(); } catch { /* */ } emit();
        clearTimeout(api._chk); api._chk = setTimeout(() => { if (wantPlay && !playing && !fallback.playing) { fallback.start(); emit(); } }, 2500); }
      else fallback.start(); },
    stop() { wantPlay = false; clearTimeout(api._chk); if (useYT()) { try { player.pauseVideo(); } catch { /* */ } playing = false; emit(); } fallback.stop(); },
    hide() { api.stop(); box.hidden = true; },
    next() { if (useYT()) { if (list || videos.length > 1) player.nextVideo(); else player.seekTo(Math.min((player.getCurrentTime() || 0) + 30, (player.getDuration() || 1e9) - 1), true); } else fallback.next(); },
    prev() { if (useYT()) { if (list || videos.length > 1) player.previousVideo(); else player.seekTo(Math.max(0, (player.getCurrentTime() || 0) - 30), true); } else fallback.prev(); },
    onChange(f) { listeners.add(f); }, get playing() { return (useYT() && playing) || fallback.playing; }, get title() { return useYT() && playing ? title : fallback.playing ? fallback.title : title; },
    get source() { return useYT() && !fallback.playing ? 'youtube' : 'built-in'; }, get single() { return !list && videos.length === 1; },
    /** 플레이리스트 고르기: 'book'(책 bgm) | 'xmas'(크리스마스). 크리스마스 목록이 아직 없으면 false */
    setList(kind) {
      const id = kind === 'xmas' ? (q.get('ytxmas') || YT_XMAS.list) : (q.get('ytlist') || YT_DEFAULT.list);
      if (kind === 'xmas' && !id) return false;
      if (kind === api.listKind && list === id) return true;   // 이미 그 목록이면 그대로
      api.listKind = kind; list = id; errs = 0;
      if (useYT() && list) {
        /* 유튜브 플레이어가 첫 번째 목록 바꾸기 요청을 가끔 무시해서 두 번 눌러야 바뀌던 문제: 바뀌었는지 확인하고 안 바뀌었으면 한 번 더 요청 */
        const before = (() => { try { return (player.getPlaylist() || []).join(','); } catch { return ''; } })();
        const go = () => { try { const o = { list, listType: 'playlist', index: 0 }; if (wantPlay) player.loadPlaylist(o); else player.cuePlaylist(o); player.setLoop(true); } catch { /* */ } };
        go(); const want = list; clearTimeout(api._sw);
        const check = (n) => { api._sw = setTimeout(() => { if (list !== want) return; let now = ''; try { now = (player.getPlaylist() || []).join(','); } catch { /* */ } if (!now || now === before) { go(); if (n < 3) check(n + 1); } }, 900); };
        check(0);
      }
      return true;
    },
    listKind: 'book',
  };
  /* S12: 유튜브 플레이어는 무거워서 장면이 다 뜨고 한숨 돌린 뒤 조용히 불러온다 */
  setTimeout(() => (window.requestIdleCallback || ((f) => setTimeout(f, 1)))(load, { timeout: 4000 }), 20000);   /* 처음 몇 초는 해변이 부드럽게 뜨도록 20초 뒤로 미룸 (음악 단추를 누르면 그때 바로 불러옴) */
  return api;
}
