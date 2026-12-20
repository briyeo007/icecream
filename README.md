# Earnest Ice Cream — Portfolio Project

Earnest Ice Cream을 소재로 만든 비상업 포트폴리오 웹사이트입니다.
운영 사이트: https://ungjunicecream.com/

> Designed & Developed by Brian Ungjun Yeo.
> This is an independent, non-commercial portfolio project and is not affiliated with Earnest Ice Cream.

## 기술

HTML, CSS, JavaScript (프레임워크 없음) · [AOS](https://github.com/michalsnik/aos) 2.3.1 · [Swiper](https://swiperjs.com/) 12 (메인 전용) · Vercel 정적 호스팅

## 페이지

| 파일 | 내용 |
| --- | --- |
| `index.html` | 메인 |
| `flavours.html` | 공식 Fraser St 메뉴 19종 목록, 검색/필터/정렬, 취향 테스트 |
| `flavours/*.html` | 상세, 관련 맛 추천 |
| `community.html` `commitment.html` `events.html` `about.html` `locations.html` | 콘셉트 페이지 |
| `favourites.html` | 즐겨찾기 (LocalStorage `earnest:favourites`) |
| `contact.html` | 제작자 소개, 협업 문의 |
| `404.html` | 에러 페이지 |

## 수정 방법

서브페이지 HTML은 직접 고치지 말고 원본을 고친 뒤 다시 생성합니다. Node.js만 있으면 되고 설치할 패키지는 없습니다.

```
node scripts/build.js
```

- 상품 데이터: `js/flavours.js`
- 페이지 문구와 구조: `scripts/pages.js`
- 공통 헤더/푸터/메타데이터: `scripts/build.js`
- 404 그림과 파비콘: `scripts/art.js`
- 메인 본문: `index.html`을 직접 수정 (빌드는 헤더와 푸터만 동기화)
- 스타일: `css/style.css`(메인, 공통), `css/sub.css`(서브페이지)

생성된 파일도 함께 커밋합니다. Vercel은 배포할 때 `node scripts/build.js --dist`를 실행해 `dist/`를 공개합니다. (`vercel.json`)

## 배포와 롤백

`main`에 푸시하면 Vercel이 운영 사이트에 배포합니다. 확장 이전의 한 페이지 버전은 태그 `backup-before-expansion-20261219`에 남아 있습니다. 되돌릴 때는 Vercel에서 이전 배포로 Instant Rollback을 하거나, main의 병합 커밋을 `git revert -m 1`로 되돌립니다.

## 로컬 실행

VS Code Live Server로 저장소 루트를 엽니다. (http://localhost:5501)

## 상품 정보

[공식 Fraser St 메뉴](https://earnesticecream.com/locations/fraser-st/)(2026년 12월 17일 갱신)와 상품별 페이지를 2026년 12월 19일에 확인해 옮겼습니다. 이름, 원재료, 알레르기, 비건 여부는 공식 표기를 번역했고 설명은 직접 썼습니다. 자동으로 갱신되지 않으며 실시간 판매 여부를 보장하지 않습니다. 가격은 싣지 않습니다.

- 메뉴가 바뀌면 `js/flavours.js`의 `FLAVOURS`와 `MENU` 날짜를 고친 뒤 빌드합니다.

## 상품 사진 관리

`images/flavours/`에 **상품 파일명**으로 사진을 넣으면 목록, 상세페이지, 추천, 즐겨찾기, 취향 테스트, Events에 자동으로 들어갑니다. 코드를 고칠 필요가 없습니다. 사진이 없는 상품은 상품명이 표시됩니다.

이 폴더의 사진은 모두 공개됩니다. 출처와 권한을 `CREDITS.md`에 적어 주세요. 현재 사진 11장은 공식 사이트의 사진이며 사용 허가는 받지 않았습니다. 상세페이지의 "상품 사진 출처"는 공식 페이지로 연결되므로, 직접 찍은 사진으로 바꾸면 `scripts/pages.js`의 문구도 고쳐 주세요.

1. 사진 이름을 아래 표의 파일명으로 바꿉니다. 예: `mint-chip.jpg`
2. `images/flavours/`에 넣습니다.
3. `node scripts/build.js`를 실행하고 Live Server에서 확인합니다.
4. 커밋하고 `main`에 푸시하면 운영 사이트에 반영됩니다.

GitHub 웹에서 `images/flavours/`에 바로 올려도 됩니다. Vercel이 배포할 때 빌드하므로 3번 없이도 운영 사이트에 반영됩니다.

- 교체: 같은 이름으로 덮어씁니다. 확장자가 바뀌면 이전 파일을 지웁니다.
- 삭제: 파일을 지우면 다시 상품명이 표시됩니다.
- 형식: `.webp` `.jpg` `.jpeg` `.png` (같은 상품에 여러 개면 이 순서로 하나만 사용)
- 크기: 정사각형 740x740 이상, 500KB 이하를 권합니다. 정사각형이 아니면 가운데를 기준으로 잘립니다.
- 이름이 틀리거나 파일이 크면 빌드할 때 `[사진]` 안내가 나옵니다.

| 상품 | 파일명 (확장자 제외) |
| --- | --- |
| 위스키 헤이즐넛 | `whiskey-hazelnut` |
| 솔티드 카라멜 | `salted-caramel` |
| 쿠키&크림 | `cookies-cream` |
| 딸기 | `strawberry-balsamic` |
| 타히티안 바닐라 | `tahitian-vanilla` |
| 초콜릿 | `chocolate` |
| 말차 | `matcha-green-tea` |
| 런던 포그 | `london-fog` |
| 민트칩 | `mint-chip` |
| 럼&에그노그 | `rum-egg-nog` |
| 진저브레드 쿠키 | `gingerbread` |
| 페레로 로쉐 | `ferrero-rocher` |
| 비건 쿠키&크림 | `vegan-cookies-cream` |
| 비건 라즈베리 | `vegan-raspberry` |
| 비건 애프터 에이트 | `vegan-after-eight` |
| 비건 오트노그 라테 | `vegan-oat-nog-latte` |
| 클래식 새미 | `classic-sammie` |
| 비건 그래스호퍼 파이 새미 | `vegan-grasshopper-pie-sammie` |
| 펌프킨 치즈케이크 새미 | `pumpkin-cheesecake-sammies` |

### 공개하지 않을 사진

`images/flavours/_local/`의 사진은 Git과 배포에서 제외되고 내 컴퓨터의 미리보기에만 나옵니다. 공식 사진 11장은 `node scripts/fetch-photos.js`로 이 폴더에 내려받습니다.

```
node scripts/build.js --preview
```

`preview/`에 만들어진 사본을 http://localhost:5501/preview/flavours.html 에서 확인합니다. 공개할 사진은 `_local`에서 `images/flavours/`로 옮기면 공개됩니다.

## 예시 정보

이벤트, 매장, 활동은 모두 포트폴리오용 가상 정보입니다.
이미지 출처는 [CREDITS.md](CREDITS.md), 남은 일은 [TODO.md](TODO.md)에 있습니다.
