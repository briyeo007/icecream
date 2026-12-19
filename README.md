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

생성된 파일을 커밋하므로 Vercel에는 빌드 설정이 필요 없습니다.

## 배포와 롤백

`main`에 푸시하면 Vercel이 운영 사이트에 배포합니다. 확장 이전의 한 페이지 버전은 태그 `backup-before-expansion-20261219`에 남아 있습니다. 되돌릴 때는 Vercel에서 이전 배포로 Instant Rollback을 하거나, main의 병합 커밋을 `git revert -m 1`로 되돌립니다.

## 로컬 실행

VS Code Live Server로 저장소 루트를 엽니다. (http://localhost:5501)

## 상품 정보

[공식 Fraser St 메뉴](https://earnesticecream.com/locations/fraser-st/)(2026년 12월 17일 갱신)와 상품별 페이지를 2026년 12월 19일에 확인해 옮겼습니다. 이름, 원재료, 알레르기, 비건 여부는 공식 표기를 번역했고 설명은 직접 썼습니다. 자동으로 갱신되지 않으며 실시간 판매 여부를 보장하지 않습니다. 가격은 싣지 않습니다.

- 메뉴가 바뀌면 `js/flavours.js`의 `FLAVOURS`와 `MENU` 날짜를 고친 뒤 빌드합니다.
- 상품 사진: `node scripts/fetch-photos.js`로 공식 사진 11장을 `images/flavours/`에 내려받습니다. 메인 사진처럼 HTML에 로컬 파일로 직접 들어가지만, 허가 전 사진은 공개용 빌드와 Git에서 제외됩니다.
- 사진 11장을 모두 넣은 화면은 `node scripts/build.js --preview`로 만든 `preview/`에서 확인합니다. (Live Server: http://localhost:5501/preview/flavours.html)
- 허가를 받은 사진을 공개하려면 `js/flavours.js`의 `APPROVED_PHOTOS`에 상품 id를, `.gitignore`에 예외를 추가한 뒤 빌드하고 사진을 커밋합니다.

## 예시 정보

이벤트, 매장, 활동은 모두 포트폴리오용 가상 정보입니다.
이미지 출처는 [CREDITS.md](CREDITS.md), 남은 일은 [TODO.md](TODO.md)에 있습니다.
