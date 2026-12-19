// 공식 상세페이지의 상품 사진 11장을 images/flavours/_local/ 에 저장: node scripts/fetch-photos.js
// 사용 허가를 받지 않은 사진이므로 로컬 미리보기에만 씁니다. (.gitignore 로 커밋과 배포에서 제외)
const fs = require("fs");
const path = require("path");

const UPLOADS = "https://earnesticecream.com/wp-content/uploads/";
const PHOTOS = {
  "whiskey-hazelnut": "2015/02/EIC_whiskey_hazelnut_cream-740x740.jpg",
  "salted-caramel": "2015/02/EIC_salted_caramel2-740x740.jpg",
  "cookies-cream": "2015/04/EIC_cookies_and_cream-740x740.jpg",
  "tahitian-vanilla": "2015/04/EIC_tahitian_vanilla-1-740x740.jpg",
  "matcha-green-tea": "2015/04/EIC_matcha_green_tea-740x740.jpg",
  "london-fog": "2015/04/EIC_london_fog-1-740x740.jpg",
  "mint-chip": "2015/04/EIC_mint_chip-1-740x740.jpg",
  "rum-egg-nog": "2015/02/EIC_rum_eggnog2-740x740.jpg",
  "ferrero-rocher": "2023/11/20231128_EIC_NMouellic_50166-Edit-2-1-740x740.jpg",
  "vegan-cookies-cream": "2015/09/EIC_vegan_cookie_cream-740x740.jpg",
  "vegan-raspberry": "2015/07/20210604_EIC_NMouellic_5712-1-1-740x740.jpg",
};
const DIR = path.join(__dirname, "../images/flavours/_local");
const DELAY = 10000; // 공식 사이트 robots.txt 의 Crawl-delay

(async () => {
  fs.mkdirSync(DIR, { recursive: true });
  const todo = Object.entries(PHOTOS).filter(([id]) => !fs.existsSync(path.join(DIR, `${id}.jpg`)));
  for (const [i, [id, file]] of todo.entries()) {
    if (i) await new Promise((done) => setTimeout(done, DELAY));
    const res = await fetch(UPLOADS + file);
    const type = res.headers.get("content-type") || "";
    if (!res.ok || !type.startsWith("image/jpeg")) throw new Error(`${id}: ${res.status} ${type}`);
    fs.writeFileSync(path.join(DIR, `${id}.jpg`), Buffer.from(await res.arrayBuffer()));
    console.log(`${i + 1}/${todo.length} ${id}`);
  }
  console.log("완료");
})().catch((e) => { console.error(e.message); process.exit(1); });
