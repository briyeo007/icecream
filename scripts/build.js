// 서브페이지 생성 스크립트 (의존성 없음)
//   node scripts/build.js            공개용. images/flavours/ 의 상품 사진을 연결합니다.
//   node scripts/build.js --preview  로컬 확인용. images/flavours/_local/ 의 사진까지 넣은 사본을 preview/ 에 만듭니다. (Git 제외)
//   node scripts/build.js --dist     Vercel 배포용. 공개할 파일만 dist/ 에 모읍니다. (Git 제외)
// - 서브페이지 HTML, 404 그림, 파비콘, sitemap.xml 을 만들고
// - index.html 은 공통 <header>/<footer> 만 교체합니다. 나머지 메인 마크업은 건드리지 않습니다.
const fs = require("fs");
const path = require("path");
const art = require("./art.js");
const pages = require("./pages.js");

const ROOT = path.join(__dirname, "..");
const MODE = process.argv.includes("--preview") ? "preview" : process.argv.includes("--dist") ? "dist" : "";
const OUT = path.join(ROOT, MODE);
if (MODE) {
  const unlisted = path.join(ROOT, "images/flavours/_local");
  fs.rmSync(OUT, { recursive: true, force: true });
  for (const item of ["css", "js", "images", "robots.txt"])
    fs.cpSync(path.join(ROOT, item), path.join(OUT, item), { recursive: true, filter: (src) => path.resolve(src) !== unlisted });
}
const SITE = "https://ungjunicecream.com";
const write = (file, text) => {
  const p = path.join(OUT, file);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, text);
};
// 상품 사진 연결: 상품 데이터보다 먼저 준비해야 카드와 상세페이지에 반영됩니다.
const { FLAVOURS: products } = require("../js/flavours.js");
const photos = require("./photos.js")(ROOT, products.map((x) => x.id), MODE === "preview");
for (const x of products) x.photo = photos[x.id]?.src || "";
for (const p of Object.values(photos).filter((p) => p.local)) fs.copyFileSync(path.join(ROOT, p.file), path.join(OUT, "images/flavours", path.basename(p.file)));
write("js/photos.js", `// 자동 생성 파일 (node scripts/build.js). 직접 고치지 마세요.
window.EarnestPhotos = ${JSON.stringify(Object.fromEntries(Object.entries(photos).map(([id, p]) => [id, p.src])), null, 2)};
`);
const earnest = require("../js/flavours.js");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const MAIN_NAV = [["flavours.html", "Our Flavours"], ["community.html", "Community"], ["events.html", "Events"], ["about.html", "About"]];
const MORE_NAV = [["commitment.html", "Our Commitment"], ["locations.html", "Locations"], ["favourites.html", "Favourites"], ["contact.html", "Contact"]];

const header = (base, current, home) => {
  const li = (cls) => ([href, label]) =>
    `            <li${cls}><a href="${base}${href}"${href === current ? ' aria-current="page"' : ""}>${label}</a></li>`;
  const tag = home ? "h1" : "div";
  return `<header>
    <div class="header">
      <${tag} class="site-logo">
        <a href="${base || "./"}">
          <img src="${base}images/EARNEST%20ICE%20CREAM.png" alt="Earnest Ice Cream 홈" width="128" height="70">
        </a>
      </${tag}>

      <!-- 햄버거 버튼 -->
      <button type="button" class="menu-toggle" aria-label="메뉴 열기/닫기" aria-expanded="false" aria-controls="site-menu">
        <span>메뉴버튼</span>
        <span></span>
        <span></span>
      </button>

      <div class="menu-container" id="site-menu">
        <nav aria-label="주 메뉴">
          <ul>
${MAIN_NAV.map(li("")).join("\n")}
${MORE_NAV.map(li(' class="menu-more"')).join("\n")}
          </ul>
        </nav>
      </div>
    </div>
  </header>`;
};

const footer = (base) => `<footer>
    <div class="footer-inner">
      <span class="logo"></span>
      <p class="address"><span>제작</span> Designed &amp; Developed by Brian Ungjun Yeo.</p>
      <p class="notice"><span class="time">안내</span> This is an independent, non-commercial portfolio project and is not affiliated with Earnest Ice Cream.</p>

      <ul class="footer-links">
${MORE_NAV.map(([h, l]) => `        <li><a href="${base}${h}">${l}</a></li>`).join("\n")}
      </ul>

      <div class="social">
        <a href="https://www.instagram.com/earnesticecream/" target="_blank" rel="noopener noreferrer" title="새창">Earnest Ice Cream 공식 인스타그램</a>
        <a href="https://www.facebook.com/EarnestIceCream" target="_blank" rel="noopener noreferrer" title="새창">Earnest Ice Cream 공식 페이스북</a>
        <a href="https://www.tiktok.com/@earnesticecream" target="_blank" rel="noopener noreferrer" title="새창">Earnest Ice Cream 공식 틱톡</a>
      </div>

      <p>Earnest Ice Cream © 2025</p>
    </div>
  </footer>`;

const layout = ({ file, base = "", current = file, title, desc, body, noindex }) => `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)} | Earnest Ice Cream</title>
  <meta name="description" content="${esc(desc)}">
${noindex ? '  <meta name="robots" content="noindex">' : `  <link rel="canonical" href="${SITE}/${file}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Earnest Ice Cream — Portfolio Project">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${SITE}/${file}">
  <meta property="og:image" content="${SITE}/images/og.png">
  <meta property="og:locale" content="ko_KR">
  <meta name="twitter:card" content="summary_large_image">`}
  <meta name="theme-color" content="#32373C">
  <link rel="icon" href="${base}images/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Just+Another+Hand&amp;family=Noto+Sans+KR:wght@100..900&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://unpkg.com/aos@2.3.1/dist/aos.css" integrity="sha384-/rJKQnzOkEo+daG0jMjU1IwwY9unxt1NBw3Ef2fmOJ3PW/TfAg2KXVoWwMZQZtw9" crossorigin="anonymous">
  <link rel="stylesheet" href="${base}css/style.css">
  <link rel="stylesheet" href="${base}css/sub.css">
  <noscript><style>[data-aos]{opacity:1!important;transform:none!important}</style></noscript>
  <script defer src="https://unpkg.com/aos@2.3.1/dist/aos.js" integrity="sha384-wziAfh6b/qT+3LrqebF9WeK4+J5sehS6FA10J1t3a866kJ/fvU5UwofWnQyzLtwu" crossorigin="anonymous"></script>
  <script defer src="${base}js/photos.js"></script>
  <script defer src="${base}js/flavours.js"></script>
  <script defer src="${base}js/main.js"></script>
  <script defer src="${base}js/app.js"></script>
</head>
<body class="sub" data-base="${base}">
  <a class="skip-link" href="#main">본문 바로가기</a>

  ${header(base, current)}

  <main id="main">
${body.trim()}
  </main>

  ${footer(base)}
</body>
</html>
`;

// 사이트 공용 그림
write("images/melted.svg", art.melted());
write("images/favicon.svg", art.favicon());

// 페이지 (삭제된 상품의 상세페이지가 남지 않도록 폴더를 비우고 다시 생성)
fs.rmSync(path.join(OUT, "flavours"), { recursive: true, force: true });
const { FLAVOURS } = earnest;
const ctx = { ...earnest, esc, isLocalPhoto: (x) => Boolean(photos[x.id]?.local) };
const all = [...pages.main(ctx), ...FLAVOURS.map((x, i) => pages.detail(ctx, x, i))];
for (const p of all) write(p.file, layout(p));

// 메인: 공통 헤더/푸터만 동기화
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8").replace(/\r\n/g, "\n")
  .replace(/<header>[\s\S]*?<\/header>/, () => header("", "index.html", true))
  .replace(/<footer>[\s\S]*?<\/footer>/, () => footer(""));
write("index.html", html);

write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${["", ...all.filter((p) => !p.noindex).map((p) => p.file)].map((u) => `  <url><loc>${SITE}/${u}</loc></url>`).join("\n")}
</urlset>
`);
console.log(`${all.length} pages, ${FLAVOURS.length} products, ${Object.keys(photos).length} photos${MODE ? ` (${MODE}/)` : ""}`);
