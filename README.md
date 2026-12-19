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
| `flavours.html` | 24종 목록, 검색/필터/정렬, 취향 테스트 |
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
- 일러스트: `scripts/art.js`
- 메인 본문: `index.html`을 직접 수정 (빌드는 헤더와 푸터만 동기화)
- 스타일: `css/style.css`(메인, 공통), `css/sub.css`(서브페이지)

생성된 파일을 커밋하므로 Vercel에는 빌드 설정이 필요 없습니다.

## 로컬 실행

VS Code Live Server로 저장소 루트를 엽니다. (http://localhost:5501)

## 예시 정보

상품, 재료, 알레르기, 이벤트, 매장, 활동은 모두 포트폴리오용 가상 정보입니다.
이미지 출처는 [CREDITS.md](CREDITS.md), 남은 일은 [TODO.md](TODO.md)에 있습니다.
