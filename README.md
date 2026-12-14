# 파도서재

노란 물범과 강아지 친구 몽글이가 함께 있는 해변 독서 공간입니다.

- 웹페이지: https://mej0915.github.io/padoseojae/
- 화면 파일: `docs/` (깃허브 페이지가 이 폴더를 보여 줍니다)
- 원본 코드: `src/`, `index.html` · 수정 후 `npm install` → `npm run build:pages` 로 `docs/`를 다시 만듭니다.
- 헤드셋 음악: 은정님 유튜브 플레이리스트 "책 bgm" (`PLX1dUi8qyxTg`). `src/youtube.js` 의 `YT_DEFAULT.list` 에서 바꿉니다 (비우면 영상 목록 `videos` 재생). 주소 뒤 `?yt=영상ID` 또는 `?ytlist=플레이리스트ID` 로도 바꿀 수 있어요.
- 소리 출처·라이선스: `public/audio/SOURCES.md`

## 홈 화면 앱 (PWA)
- 아이폰 사파리: 공유 버튼 → "홈 화면에 추가" / 안드로이드 크롬: ⋮ → "홈 화면에 추가" 또는 "앱 설치"
- 홈 화면 아이콘으로 열면 주소창 없이 전체 화면으로 열리고, 한 번 연 뒤에는 인터넷이 없어도 열립니다 (유튜브 음악·함께 쓰는 글은 인터넷이 필요).
- 아이콘·설정: `public/icons/`, `public/manifest.webmanifest`, `index.html`의 `<head>`
- 오프라인 보관: `sw.template.js`를 틀로 `npm run build`가 `sw.js`를 만듭니다 (`vite.config.js`). 새로 올리면 열 때 자동으로 새 버전으로 바뀝니다.
