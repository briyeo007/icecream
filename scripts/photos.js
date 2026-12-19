// images/flavours/ 에서 상품 사진을 찾습니다. 파일명은 <상품 id>.webp / .jpg / .jpeg / .png
// - images/flavours/        공개할 사진
// - images/flavours/_local/ 사용 허가 전 사진 (Git과 배포에서 제외, --preview 에만 사용)
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const DIR = "images/flavours";
const LOCAL = `${DIR}/_local`;
const TYPES = [".webp", ".jpg", ".jpeg", ".png"]; // 같은 상품의 파일이 여럿이면 앞의 형식을 사용
const MAX = 500 * 1024;

// 결과: { 상품 id: { src, file, local } }
module.exports = (root, ids, includeLocal) => {
  const found = {};
  for (const dir of includeLocal ? [DIR, LOCAL] : [DIR]) {
    const full = path.join(root, dir);
    if (!fs.existsSync(full)) continue;
    const files = fs.readdirSync(full, { withFileTypes: true }).filter((e) => e.isFile() && !e.name.startsWith(".")).map((e) => e.name)
      .sort((a, b) => TYPES.indexOf(path.extname(a).toLowerCase()) - TYPES.indexOf(path.extname(b).toLowerCase()) || (a < b ? -1 : 1));
    for (const name of files) {
      const ext = path.extname(name), id = path.basename(name, ext).toLowerCase(), file = `${dir}/${name}`;
      if (!TYPES.includes(ext.toLowerCase())) console.warn(`[사진] ${file}: 지원하지 않는 형식입니다. (${TYPES.join(" ")})`);
      else if (!ids.includes(id)) console.warn(`[사진] ${file}: 같은 이름의 상품이 없어 사용하지 않습니다. README의 파일명 표를 확인하세요.`);
      else if (found[id]) { if (found[id].local === (dir === LOCAL)) console.warn(`[사진] ${file}: ${found[id].file} 을 대신 사용합니다.`); }
      else {
        const data = fs.readFileSync(path.join(root, file));
        if (data.length > MAX) console.warn(`[사진] ${file}: ${Math.round(data.length / 1024)}KB 입니다. 500KB 이하로 줄이는 것을 권합니다.`);
        // 같은 이름으로 사진을 바꿔도 캐시된 이전 사진이 보이지 않도록 내용 해시를 붙임
        const hash = crypto.createHash("sha256").update(data).digest("hex").slice(0, 8);
        found[id] = { file, local: dir === LOCAL, src: `${DIR}/${name}?v=${hash}` };
      }
    }
  }
  return found;
};
