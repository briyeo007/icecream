// 공식 상세페이지의 상품 사진을 images/flavours/ 에 저장: node scripts/fetch-photos.js
// 사용 허가를 받지 않은 사진이므로 로컬 미리보기에만 씁니다. (.gitignore 로 커밋과 배포에서 제외)
const fs = require("fs");
const path = require("path");
const { FLAVOURS } = require("../js/flavours.js");

const DIR = path.join(__dirname, "../images/flavours");
const DELAY = 10000; // 공식 사이트 robots.txt 의 Crawl-delay

(async () => {
  fs.mkdirSync(DIR, { recursive: true });
  const todo = FLAVOURS.filter((x) => x.photoUrl && !fs.existsSync(path.join(DIR, `${x.id}.jpg`)));
  for (const [i, x] of todo.entries()) {
    if (i) await new Promise((done) => setTimeout(done, DELAY));
    const res = await fetch(x.photoUrl);
    const type = res.headers.get("content-type") || "";
    if (!res.ok || !type.startsWith("image/jpeg")) throw new Error(`${x.id}: ${res.status} ${type}`);
    fs.writeFileSync(path.join(DIR, `${x.id}.jpg`), Buffer.from(await res.arrayBuffer()));
    console.log(`${i + 1}/${todo.length} ${x.id}`);
  }
  console.log("완료");
})().catch((e) => { console.error(e.message); process.exit(1); });
