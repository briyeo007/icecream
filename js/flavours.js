// 아이스크림 예시 데이터 24종 (포트폴리오용 가상 상품 — 실제 판매 상품 정보가 아닙니다)
// 브라우저와 scripts/build.js(Node)가 함께 사용합니다.
// taste: 달콤함 / 상큼함 / 진함 / 식감 (1–5)
(function (root) {
  const CATEGORIES = { classic: "클래식", seasonal: "시즌", vegan: "비건" };
  const TASTES = { sweet: "달콤함", tart: "상큼함", rich: "진함", crunch: "식감" };

  const f = (id, cat, ko, en, taste, desc, story, ingredients, allergens, pair, art, season) => ({
    id, cat, ko, en, desc, story, ingredients, allergens, pair, art, season: season || "",
    taste: { sweet: taste[0], tart: taste[1], rich: taste[2], crunch: taste[3] },
  });

  const FLAVOURS = [
    // ── 클래식 ──
    f("cookies-and-cream", "classic", "쿠키&크림", "Cookies & Cream", [4, 1, 4, 5],
      "진한 초콜릿 쿠키를 큼직하게 부숴 넣은 바닐라 크림입니다.",
      "쿠키를 두 번에 나누어 넣는 레시피를 상상했습니다. 먼저 넣은 쿠키는 크림에 스며들어 촉촉해지고, 나중에 넣은 쿠키는 끝까지 바삭하게 남습니다.",
      ["우유", "생크림", "초콜릿 쿠키", "바닐라"], ["우유", "밀", "대두"], "차가운 우유 한 잔",
      { base: "#EFE8E1", bits: [["chunk", "#3B2E2A", 22]] }),
    f("mint-chip", "classic", "민트칩", "Mint Chip", [3, 1, 3, 4],
      "시원한 민트향과 달콤한 초콜릿칩이 어우러집니다.",
      "생민트 잎을 우유에 천천히 우려낸 듯한 부드러운 향을 떠올렸습니다. 얇게 부순 초콜릿이 입안에서 톡 끊어지며 시원함을 마무리합니다.",
      ["우유", "생크림", "민트 잎", "다크 초콜릿"], ["우유", "대두"], "따뜻한 브라우니",
      { base: "#D3E6D6", bits: [["shard", "#3F302B", 20]], top: "leaf" }),
    f("salted-caramel", "classic", "솔티드 카라멜", "Salted Caramel", [5, 1, 5, 1],
      "깊은 캐러멜 풍미와 바다소금이 어우러진 맛입니다.",
      "설탕을 짙은 호박색이 될 때까지 태우면 단맛 뒤에 쌉싸름함이 생깁니다. 마지막에 더한 소금 한 꼬집이 그 사이를 또렷하게 이어 줍니다.",
      ["우유", "생크림", "카라멜", "바다소금"], ["우유"], "에스프레소",
      { base: "#E3B983", swirl: "#A9662F", bits: [["dot", "#FFFFFF", 14]] }),
    f("vanilla-bean", "classic", "바닐라빈", "Vanilla Bean", [4, 1, 4, 1],
      "바닐라빈 씨앗이 콕콕 박힌, 가장 기본에 충실한 한 스쿱입니다.",
      "기본이 좋으면 설명이 짧아집니다. 우유와 크림, 바닐라빈만으로 채운 맛이라 어떤 토핑이나 디저트 옆에서도 자연스럽습니다.",
      ["우유", "생크림", "바닐라빈", "달걀노른자"], ["우유", "달걀"], "갓 구운 사과파이",
      { base: "#F7EBCB", bits: [["dot", "#5A4636", 34]] }),
    f("dark-chocolate", "classic", "다크 초콜릿", "Dark Chocolate", [3, 1, 5, 2],
      "카카오의 쌉싸름함을 앞세운 진하고 묵직한 초콜릿입니다.",
      "단맛을 한 걸음 뒤로 물리고 카카오의 향을 앞에 두었습니다. 천천히 녹을수록 과일 같은 산뜻함이 살짝 올라옵니다.",
      ["우유", "생크림", "다크 초콜릿", "코코아"], ["우유", "대두"], "산딸기와 바다소금",
      { base: "#6A4434", swirl: "#472B21", bits: [["shard", "#2F1C16", 10]] }),
    f("roasted-coffee", "classic", "로스티드 커피", "Roasted Coffee", [3, 1, 4, 2],
      "갓 내린 커피의 고소함을 그대로 얼린 듯한 맛입니다.",
      "원두를 우유에 하룻밤 담가 두는 콜드 브루 방식을 떠올렸습니다. 쓴맛은 부드럽고 향은 길게 남습니다.",
      ["우유", "생크림", "커피 원두"], ["우유"], "아몬드 비스코티",
      { base: "#C39B78", bits: [["dot", "#3E2A20", 26]], top: "bean" }),
    f("strawberry-milk", "classic", "딸기 우유", "Strawberry Milk", [4, 3, 3, 2],
      "으깬 딸기와 우유를 섞은, 어릴 적 그 분홍색 맛입니다.",
      "딸기를 곱게 갈지 않고 포크로 으깨 과육을 남기는 상상에서 출발했습니다. 새콤함이 먼저, 우유의 고소함이 나중에 옵니다.",
      ["우유", "생크림", "딸기", "레몬즙"], ["우유"], "버터 쿠키",
      { base: "#F3B8BD", bits: [["chunk", "#D4545F", 12]], top: "berry" }),
    f("toasted-hazelnut", "classic", "구운 헤이즐넛", "Toasted Hazelnut", [3, 1, 5, 4],
      "오븐에서 막 꺼낸 헤이즐넛의 고소함을 담았습니다.",
      "견과는 구울 때 비로소 향이 열립니다. 절반은 페이스트로 풀고 절반은 굵게 다져, 부드러움과 씹는 재미를 함께 남겼습니다.",
      ["우유", "생크림", "헤이즐넛", "흑설탕"], ["우유", "견과류"], "다크 초콜릿 한 조각",
      { base: "#D8B58D", bits: [["nut", "#8A5A34", 16]] }),

    // ── 시즌 ──
    f("strawberry-basil", "seasonal", "딸기 바질", "Strawberry Basil", [3, 4, 2, 2],
      "잘 익은 딸기에 바질의 초록 향을 더한 봄의 맛입니다.",
      "텃밭에서 나란히 자라는 두 가지를 한 그릇에 담는다는 생각으로 만들었습니다. 바질은 딸기의 단맛을 더 선명하게 보여 줍니다.",
      ["우유", "생크림", "딸기", "바질"], ["우유"], "발사믹 글레이즈",
      { base: "#F0A7AC", bits: [["leafbit", "#5E8A4E", 14], ["chunk", "#CF4B57", 7]], top: "leaf" }, "봄"),
    f("cherry-blossom", "seasonal", "벚꽃 체리", "Cherry Blossom", [4, 3, 2, 2],
      "은은한 꽃향과 체리 리플이 겹겹이 이어집니다.",
      "봄이 짧아서 더 기다려지는 것처럼, 향이 스치듯 지나가는 맛을 그렸습니다. 체리 리플이 그 자리를 새콤하게 채웁니다.",
      ["우유", "생크림", "체리", "벚꽃잎"], ["우유"], "따뜻한 녹차",
      { base: "#F8DDE0", swirl: "#C94F66", top: "cherry" }, "봄"),
    f("blueberry-corn", "seasonal", "블루베리 콘", "Blueberry Corn", [4, 3, 3, 2],
      "달큰한 여름 옥수수와 블루베리가 만난 의외의 조합입니다.",
      "7월의 시장에서는 옥수수와 블루베리가 같은 좌판에 놓입니다. 옥수수의 고소한 단맛 위로 보랏빛 리플이 번집니다.",
      ["우유", "생크림", "옥수수", "블루베리"], ["우유"], "버터 팝콘",
      { base: "#F6E3A1", swirl: "#6E5A96", bits: [["round", "#4C4478", 10]] }, "여름"),
    f("key-lime-pie", "seasonal", "키 라임 파이", "Key Lime Pie", [3, 5, 3, 4],
      "새콤한 라임 크림에 통밀 크래커를 부숴 넣었습니다.",
      "파이 한 조각을 통째로 얼려 스쿱으로 뜬다면 어떨까, 하는 장난스러운 질문에서 시작했습니다. 짭짤한 크러스트가 산미를 받쳐 줍니다.",
      ["우유", "생크림", "라임", "통밀 크래커"], ["우유", "밀"], "탄산수와 민트",
      { base: "#EEF0C4", bits: [["chunk", "#C08F55", 14], ["dot", "#7DA043", 16]], top: "lime" }, "여름"),
    f("peach-crumble", "seasonal", "복숭아 크럼블", "Peach Crumble", [4, 3, 3, 5],
      "구운 복숭아와 바삭한 오트 크럼블이 가득합니다.",
      "오븐 문을 여는 순간의 향을 떠올렸습니다. 부드러운 복숭아와 굵은 크럼블이 번갈아 나와 마지막 한 입까지 지루하지 않습니다.",
      ["우유", "생크림", "복숭아", "귀리", "버터"], ["우유", "밀"], "얼그레이 홍차",
      { base: "#F8CBA0", swirl: "#EE9560", bits: [["chunk", "#B67C45", 14]] }, "여름"),
    f("sweet-pumpkin", "seasonal", "단호박 스파이스", "Pumpkin Spice", [4, 1, 4, 2],
      "찐 단호박에 시나몬과 생강을 살짝 더했습니다.",
      "향신료는 단호박을 가리지 않을 만큼만 넣는 것이 좋습니다. 첫 입은 달콤하고 뒤로 갈수록 몸이 따뜻해지는 맛입니다.",
      ["우유", "생크림", "단호박", "시나몬", "생강"], ["우유"], "구운 피칸",
      { base: "#E8A355", swirl: "#B96A2B", bits: [["dot", "#7A4320", 18]] }, "가을"),
    f("honey-fig", "seasonal", "무화과 허니", "Honey Fig", [4, 2, 4, 3],
      "꿀에 졸인 무화과의 씨앗이 톡톡 씹힙니다.",
      "무화과는 잘 익은 날이 며칠 되지 않습니다. 그 며칠을 꿀로 붙잡아 두는 마음으로 천천히 졸인 리플을 상상했습니다.",
      ["우유", "생크림", "무화과", "꿀"], ["우유"], "블루치즈 크래커",
      { base: "#F1E2CC", swirl: "#8E4A5B", bits: [["dot", "#D8A63C", 20]] }, "가을"),
    f("candy-cane", "seasonal", "캔디 케인", "Candy Cane", [5, 1, 3, 5],
      "페퍼민트 사탕을 부숴 넣은 겨울의 반짝이는 맛입니다.",
      "창밖에 눈이 내리는 날에도 아이스크림은 어울립니다. 사탕 조각이 조금씩 녹아 분홍빛 줄무늬를 만듭니다.",
      ["우유", "생크림", "페퍼민트 사탕"], ["우유"], "진한 핫초콜릿",
      { base: "#FBF3F0", swirl: "#EFA6AA", bits: [["shard", "#CF3E48", 18]], top: "cane" }, "겨울"),

    // ── 비건 ──
    f("orange-creamsicle", "vegan", "오렌지 크림시클", "Orange Creamsicle", [4, 4, 2, 1],
      "상큼한 오렌지와 코코넛 크림이 반반 섞인 맛입니다.",
      "막대 아이스크림의 겉과 속을 한 번에 떠먹는 기분을 담았습니다. 오렌지의 산뜻함이 코코넛 크림을 가볍게 만들어 줍니다.",
      ["코코넛 밀크", "오렌지", "바닐라"], ["코코넛"], "바닐라 웨이퍼",
      { base: "#FFC471", swirl: "#FFF3DC", top: "orange" }),
    f("coconut-mango", "vegan", "코코넛 망고", "Coconut Mango", [4, 3, 3, 2],
      "부드러운 코코넛에 잘 익은 망고를 듬뿍 넣었습니다.",
      "망고 과육을 얼려 그대로 섞는 상상에서 출발했습니다. 한 입마다 과일의 온도와 크림의 온도가 조금씩 다릅니다.",
      ["코코넛 밀크", "망고", "라임즙"], ["코코넛"], "찹쌀밥과 검은깨",
      { base: "#FFF4DD", swirl: "#F5A623", bits: [["chunk", "#F7B23B", 12]] }),
    f("black-sesame", "vegan", "흑임자", "Black Sesame", [2, 1, 5, 2],
      "볶은 흑임자를 곱게 갈아 낸 깊고 고소한 맛입니다.",
      "할머니 댁의 흑임자죽을 차갑게 다시 만난다면 이런 모습일 것 같습니다. 단맛을 낮추고 고소함을 길게 남겼습니다.",
      ["귀리 음료", "흑임자", "비정제 설탕"], ["참깨", "귀리"], "인절미 한 조각",
      { base: "#8B8783", swirl: "#56524F", bits: [["dot", "#2B2826", 30]] }),
    f("raspberry-sorbet", "vegan", "라즈베리 소르베", "Raspberry Sorbet", [3, 5, 1, 1],
      "라즈베리 그 자체에 가까운, 새콤하고 맑은 소르베입니다.",
      "물과 설탕, 과일. 재료가 적을수록 과일의 하루가 그대로 드러납니다. 식사 사이의 입가심으로도 좋습니다.",
      ["라즈베리", "물", "설탕", "레몬즙"], [], "스파클링 음료",
      { base: "#D6496A", bits: [["dot", "#8E1F3E", 22]], top: "berry" }),
    f("matcha-oat", "vegan", "말차 오트", "Matcha Oat", [2, 1, 4, 1],
      "말차의 기분 좋은 쌉싸름함을 오트가 감싸 줍니다.",
      "찻잔에 거품을 내는 시간처럼 차분한 맛입니다. 우유 대신 귀리를 써서 말차의 풀향이 더 또렷하게 드러납니다.",
      ["귀리 음료", "말차", "비정제 설탕"], ["귀리"], "팥 앙금",
      { base: "#A9BE7B", swirl: "#7E9A52" }),
    f("peanut-chocolate", "vegan", "피넛 초콜릿", "Peanut Chocolate", [4, 1, 5, 4],
      "초콜릿 사이로 짭짤한 땅콩버터 리플이 흐릅니다.",
      "짠맛과 단맛이 서로 밀고 당기는 조합입니다. 굳은 땅콩버터가 쫀득하게 씹히는 순간을 가장 좋아할지도 모릅니다.",
      ["코코넛 밀크", "코코아", "땅콩버터", "소금"], ["땅콩", "코코넛"], "얇게 썬 바나나",
      { base: "#7B5240", swirl: "#DDA860", bits: [["nut", "#C98F4B", 10]] }),
    f("lemon-ginger", "vegan", "레몬 진저", "Lemon Ginger", [2, 5, 1, 2],
      "레몬의 산미 끝에 생강의 따뜻함이 남습니다.",
      "차갑지만 따뜻한 맛이 있습니다. 첫 입에는 눈이 번쩍 뜨이고, 삼킨 뒤에는 생강 향이 천천히 올라옵니다.",
      ["레몬", "물", "설탕", "생강"], [], "꿀 대신 메이플 시럽",
      { base: "#FBEA94", bits: [["dot", "#C79A34", 16]], top: "lemon" }),
    f("cardamom-pear", "vegan", "카다멈 배", "Cardamom Pear", [3, 2, 2, 3],
      "아삭한 배에 카다멈의 이국적인 향을 입혔습니다.",
      "배는 조용한 과일이라 향신료가 이야기를 대신해 줍니다. 얇게 저민 배 조각이 사각사각 씹히며 깔끔하게 끝납니다.",
      ["코코넛 밀크", "배", "카다멈"], ["코코넛"], "구운 호두",
      { base: "#EFEBD0", bits: [["chunk", "#D4CB8C", 10], ["dot", "#7B6B43", 16]], top: "leaf" }),
  ];

  const byId = (id) => FLAVOURS.find((x) => x.id === id);

  // 같은 카테고리와 맛 프로필이 가까운 순서로 추천
  const related = (x, n) => FLAVOURS.filter((y) => y.id !== x.id)
    .map((y) => ({
      y,
      d: Object.keys(TASTES).reduce((s, k) => s + Math.abs(x.taste[k] - y.taste[k]), 0) + (x.cat === y.cat ? 0 : 1.5),
    }))
    .sort((a, b) => a.d - b.d).slice(0, n).map((r) => r.y);

  // 목록/추천/즐겨찾기에서 함께 쓰는 카드 (base: 루트까지의 상대 경로)
  const card = (x, base, level) => {
    const h = level || "h3";
    return `<li class="flavour-card" data-id="${x.id}">
  <a href="${base}flavours/${x.id}.html">
    <span class="thumb"><img src="${base}images/flavours/${x.id}.svg" alt="" width="200" height="220" loading="lazy"></span>
    <span class="card-meta">${CATEGORIES[x.cat]}${x.season ? " · " + x.season : ""}</span>
    <${h}>${x.ko.replace("&", "&amp;")}</${h}>
    <p>${x.desc}</p>
  </a>
  <button type="button" class="fav-btn" data-fav="${x.id}" aria-pressed="false" aria-label="${x.ko.replace("&", "&amp;")} 즐겨찾기"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 20.5 4.2 12.8a4.9 4.9 0 0 1 7-6.9l.8.8.8-.8a4.9 4.9 0 0 1 7 6.9z"/></svg></button>
</li>`;
  };

  const api = { FLAVOURS, CATEGORIES, TASTES, byId, related, card };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Earnest = api;
})(typeof window !== "undefined" ? window : globalThis);
