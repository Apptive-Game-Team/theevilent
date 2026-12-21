# ArcaneCasters Website

![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

**ArcaneCasters**의 플레이 방법, 마법 도감, 소식과 만화를 제공하는 [공식 웹사이트](https://theevilent.com/)

[전체 프로젝트](https://github.com/Apptive-Game-Team/ArcaneCasters) · [게임 플레이](https://theevilent.itch.io/arcane-casters) · [아키텍처](#시스템-아키텍처) · [핵심 설계](#핵심-설계) · [시작하기](#시작하기) · [테스트](#테스트)

## 시스템 아키텍처

![공식 웹사이트에서 itch.io를 통해 Unity 클라이언트로 이어지는 플레이 경로](docs/architecture/website-system.svg)

- **[홈](src/pages/Home.tsx)** — 플레이 방법과 전투 화면 소개, itch.io에서 게임 시작
- **[마법 도감](src/pages/MagicCompendium.tsx)** — 마법별 상세 정보 확인과 개별 링크 공유
- **[소식](src/pages/News.tsx)과 [만화](src/pages/ComicLibrary.tsx)** — 업데이트 내역 확인과 회차별 만화 열람

## 핵심 설계

- **[다국어](src/i18n/LanguageProvider.tsx)** — 페이지를 이동해도 한국어·영어 선택 유지
- **[정적 페이지](scripts/build-public-pages.mjs)** — 빌드 시 공개 페이지별 HTML과 사이트맵 생성
- **[Vercel 라우팅](vercel.json)** — 마법과 만화 상세 주소는 해당 HTML로 연결, 계정과 랭킹은 `spa.html`에서 처리

## 시작하기

- **개발 환경** — Node.js 20.19 이상(20.x) 또는 22.12 이상, npm

```bash
npm ci
npm run dev
```

## 테스트

```bash
npm run lint
npm run build
npm run preview
```

- **빌드 확인** — [Vercel 설정](vercel.json)에 지정한 저장소 루트에서 빌드 후 `dist` 출력 확인
- **화면 확인** — 마법 상세 주소로 직접 접속한 뒤 언어 전환과 새로고침 확인

---

**ArcaneCasters** · [Overview](https://github.com/Apptive-Game-Team/ArcaneCasters) · [Client](https://github.com/Apptive-Game-Team/ArcaneCastersClient) · [Game](https://github.com/Apptive-Game-Team/ArcaneCastersGameRust) · [Lobby](https://github.com/Apptive-Game-Team/ArcaneCastersLobby) · [Account](https://github.com/Apptive-Game-Team/AccountServer) · [Admin](https://github.com/Apptive-Game-Team/ArcaneCastersAdmin) · **Website** · [Database](https://github.com/Apptive-Game-Team/ArcaneCastersDatabase)
