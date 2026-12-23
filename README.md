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

## 녹화 모드 (유튜브용 영상)
`?record&timer=25&quality=high` 로 열고 "녹화 시작"을 누르면 해변 화면과 앱 소리를 앱 안에서 바로 녹화합니다.
타이머가 끝나면(기지개·박수 뒤) 또는 Esc를 누르면 영상 파일(Chrome·Safari: mp4)이 다운로드 폴더에 저장됩니다.
- 주인만 사용: 처음 한 번 녹화 암호를 넣으면 그 브라우저에 기억합니다(코드에는 암호의 SHA-256만 있음).
- 녹화 중에는 창을 가리거나 다른 탭으로 옮기지 마세요(브라우저가 그리기를 멈춥니다).
- `&save=0`: 앱 안 녹화 없이 화면만 정리(바깥 녹화 프로그램용). `&mbps=8`: 영상 화질(초당 메가비트) 직접 지정.
