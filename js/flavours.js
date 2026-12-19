// 공식 Fraser St 메뉴 상품 데이터 (비공식 포트폴리오용)
// 출처: https://earnesticecream.com/locations/fraser-st/ 와 상품별 상세페이지 (source)
// 상품명, 원재료, 알레르기, 비건 여부는 공식 표기를 번역했고 desc/story 문장은 직접 작성했습니다.
// 브라우저와 scripts/build.js(Node)가 함께 사용합니다.
(function (root) {
  const MENU = {
    url: "https://earnesticecream.com/locations/fraser-st/",
    updated: "2026년 12월 17일", // 공식 메뉴의 Last updated
    checked: "2026년 12월 19일", // 이 사이트에서 확인한 날
  };
  const CATEGORIES = { icecream: "아이스크림", vegan: "비건", sandwich: "샌드위치" };
  const FAMILIES = {
    chocolate: "초콜릿", cookie: "쿠키", fruit: "과일", mint: "민트", nut: "견과", tea: "차",
    coffee: "커피", spice: "향신료", caramel: "캐러멜", vanilla: "바닐라", liquor: "술",
  };

  const GUMS = "로커스트빈검, 구아검, 카라기난";
  const VEGAN_GUMS = "로커스트빈검*, 구아검*, 이눌린. *유기농";
  const COOKIE = "초콜릿 바닐라 크림 쿠키*[당류(슈거파우더*, 사탕수수당*, 사탕수수 시럽*), 강화 밀가루*, 카놀라유*, 코코아*, 베이킹소다, 대두 레시틴*, 바다소금, 향료*, 바닐라 추출물*]";

  // kind: 종류 / families: 원재료와 공식 설명에서 확인되는 맛 계열 / bits: 씹히는 재료
  const f = (id, ko, en, families, bits, desc, story, ingredients, allergens, extra) => ({
    id, ko, en, families, bits, desc, story, ingredients, allergens,
    kind: "icecream", vegan: false,
    source: `https://earnesticecream.com/flavours/${id}/`, ...extra,
  });
  const VEGAN = { vegan: true }, SAMMIE = { kind: "sandwich" };

  // 공식 메뉴(Pints) 순서, 샌드위치는 뒤에
  const FLAVOURS = [
    f("whiskey-hazelnut", "위스키 헤이즐넛", "Whiskey Hazelnut", ["nut", "liquor"], "구운 헤이즐넛",
      "위스키 아이스크림에 짭짤하게 구운 헤이즐넛을 넣었습니다.",
      "버터와 소금으로 볶은 헤이즐넛이 부드러운 크림 사이에서 고소하게 씹힙니다. 첫날부터 만들어 온 대표 맛으로, 라이 위스키가 들어갑니다.",
      `크림, 물, 설탕, 구운 헤이즐넛(헤이즐넛, 버터, 소금), 라이 위스키, 탈지분유, 우유, 달걀노른자, ${GUMS}`,
      ["유제품", "달걀", "글루텐(미량/접촉)", "알코올", "견과류(헤이즐넛)"]),
    f("salted-caramel", "솔티드 카라멜", "Salted Caramel", ["caramel"], "",
      "깊게 캐러멜화한 설탕에 크림과 소금을 더했습니다.",
      "설탕을 진하게 태워 낸 풍미를 크림이 감싸고, 소금이 단맛의 균형을 잡아 줍니다. 원재료가 짧아 캐러멜 맛이 또렷합니다.",
      `크림, 물, 설탕, 탈지분유, 우유, 달걀노른자, 소금, ${GUMS}`,
      ["유제품", "달걀"]),
    f("cookies-cream", "쿠키&크림", "Cookies + Cream", ["cookie", "chocolate", "vanilla"], "초콜릿 바닐라 크림 쿠키",
      "유기농 초콜릿 샌드 쿠키를 듬뿍 넣은 바닐라 크림입니다.",
      "주인공은 크림보다 쿠키입니다. 진한 초콜릿 풍미의 유기농 쿠키가 바삭한 식감을 더합니다.",
      `크림, 물, ${COOKIE}, 설탕, 탈지분유, 우유, 달걀노른자, 바닐라 추출물*, ${GUMS}. *유기농`,
      ["유제품", "달걀", "글루텐", "알코올(미량)", "코코아", "대두"]),
    f("strawberry-balsamic", "딸기", "Strawberry", ["fruit"], "",
      "제철에 딴 딸기에 화이트 발사믹을 살짝 더했습니다.",
      "원재료에서 가장 먼저 적힌 이름이 딸기입니다. 한창때 수확해 얼린 지역 농장의 딸기를 쓰고, 화이트 발사믹으로 단맛의 균형을 맞춥니다.",
      `딸기, 크림, 설탕, 물, 탈지분유, 화이트 발사믹(화이트 와인 식초, 농축 포도즙), 우유, 달걀노른자, 사과 펙틴, 구연산, 소금, ${GUMS}`,
      ["유제품", "달걀"]),
    f("tahitian-vanilla", "타히티안 바닐라", "Tahitian Vanilla", ["vanilla"], "",
      "꽃향기가 감도는 타히티 품종 바닐라를 담았습니다.",
      "햇볕에 말린 바닐라빈에서 차갑게 추출한 향을 씁니다. 묵직한 나무 향보다 밝고 화사한 쪽에 가까운 바닐라입니다.",
      `크림, 물, 설탕, 탈지분유, 우유, 달걀노른자, 타히티안 바닐라 추출물, ${GUMS}`,
      ["유제품", "달걀", "알코올(미량)"]),
    f("chocolate", "초콜릿", "Chocolate", ["chocolate"], "",
      "다크 초콜릿과 밀크 초콜릿을 함께 녹여 넣었습니다.",
      "쌉싸름함과 부드러움 사이에서 균형을 잡은 초콜릿입니다. 코코아 파우더까지 더해 카카오 풍미를 채웠습니다.",
      `크림, 물, 설탕, 탈지분유, 다크 초콜릿(카카오매스, 설탕, 카카오버터, 대두 레시틴, 천연 바닐라향), 밀크 초콜릿(설탕, 카카오버터, 분유, 카카오매스, 카놀라 및/또는 해바라기 레시틴, 천연 바닐라향), 우유, 코코아 파우더, 달걀노른자, 유기농 바닐라 추출물, 소금, 커피 추출물, ${GUMS}`,
      ["유제품", "달걀", "알코올(미량)", "코코아", "대두"]),
    f("matcha-green-tea", "말차", "Matcha Green Tea", ["tea"], "",
      "일본 니시오에서 기른 말차를 크림에 그대로 섞었습니다.",
      "그늘에서 키운 유기농 말차 가루를 아이스크림 베이스에 바로 풀어 넣습니다. 밝은 색과 은은한 캐러멜 느낌이 특징입니다.",
      `크림, 물, 설탕, 탈지분유, 우유, 달걀노른자, 유기농 말차 가루, ${GUMS}`,
      ["유제품", "달걀"]),
    f("london-fog", "런던 포그", "London Fog", ["tea", "vanilla"], "",
      "홍차와 베르가모트, 바닐라가 어우러진 밀크티 맛입니다.",
      "밴쿠버에서 시작된 음료 런던 포그를 아이스크림으로 옮겼습니다. 아삼과 다즐링 홍차 가루에 베르가모트 오일로 향을 더합니다.",
      `크림, 물, 설탕, 탈지분유, 우유, 달걀노른자, 홍차 가루(아삼, 다즐링), 유기농 바닐라 추출물, 베르가모트 오일, 스위트 크림향, ${GUMS}`,
      ["유제품", "달걀", "알코올(미량)"]),
    f("mint-chip", "민트칩", "Mint Chip", ["mint", "chocolate"], "다크 초콜릿",
      "시원한 페퍼민트 크림에 다크 초콜릿 조각을 넣었습니다.",
      "인공 색소를 넣지 않아 초록색이 아닌 흰색입니다. 페퍼민트 오일의 상쾌함 사이로 다크 초콜릿이 바삭하게 씹힙니다.",
      `크림, 물, 설탕, 다크 초콜릿(카카오매스, 설탕, 카카오버터, 대두 레시틴, 천연 바닐라향), 탈지분유, 우유, 달걀노른자, 페퍼민트 오일, ${GUMS}`,
      ["유제품", "달걀", "코코아", "대두"]),
    f("rum-egg-nog", "럼&에그노그", "Rum + Egg Nog", ["liquor", "spice", "vanilla"], "",
      "겨울 음료 에그노그에 다크 럼을 더한 맛입니다.",
      "유기농 넛메그와 바닐라로 향을 내고 다크 럼으로 마무리합니다. 미량이 아니라 술이 재료로 들어가는 맛이니 고를 때 참고하세요.",
      `크림, 물, 설탕, 탈지분유, 럼, 우유, 달걀노른자, 유기농 바닐라 추출물, 유기농 넛메그, 소금, 강황, ${GUMS}`,
      ["유제품", "달걀", "알코올"]),
    f("gingerbread", "진저브레드 쿠키", "Gingerbread Cookie", ["cookie", "spice"], "진저브레드 쿠키, 설탕 절임 생강",
      "따뜻한 향신료 크림에 부드러운 생강 쿠키를 넣었습니다.",
      "시나몬, 생강, 넛메그, 정향이 바탕이 됩니다. 직접 구운 쿠키 사이로 설탕에 절인 생강이 알싸하게 씹힙니다.",
      `크림, 물, 설탕, 진저브레드 쿠키[밀가루*, 당류(흑설탕, 백설탕, 당밀), 버터, 달걀, 베이킹소다, 바닐라 추출물*, 소금, 시나몬*, 생강*, 정향*, 올스파이스*], 탈지분유, 설탕 절임 생강(생강, 설탕), 우유, 달걀노른자, 바닐라 추출물*, 시나몬*, 당밀, 생강*, 소금, 넛메그*, 정향*, ${GUMS}. *유기농`,
      ["유제품", "달걀", "글루텐", "알코올(미량)"]),
    f("ferrero-rocher", "페레로 로쉐", "Ferrero Rocher", ["chocolate", "nut"], "구운 헤이즐넛, 초콜릿 코팅 푀이틴",
      "헤이즐넛 초콜릿 크림에 바삭한 푀이틴을 더했습니다.",
      "같은 이름의 초콜릿 과자를 아이스크림으로 풀어낸 맛입니다. 얇고 바삭한 크레이프 조각 푀이틴이 웨이퍼를, 구운 헤이즐넛이 고소함을 맡습니다.",
      `크림, 물, 당류(설탕, 포도당), 초콜릿 코팅 푀이틴[초콜릿(설탕, 카카오버터, 분유, 카카오매스, 해바라기 레시틴, 대두 레시틴, 천연 바닐라향), 푀이틴(밀가루, 설탕, 버터 지방, 유당, 우유 단백질, 소금, 맥아 추출물(보리), 베이킹소다), 코코넛 오일], 탈지분유, 구운 헤이즐넛(헤이즐넛, 버터, 소금), 헤이즐넛 페이스트(헤이즐넛), 코코아 파우더, 우유, 달걀노른자, 유기농 바닐라 추출물, 소금, ${GUMS}`,
      ["유제품", "달걀", "글루텐", "알코올(미량)", "코코아", "견과류(헤이즐넛)", "대두"]),
    f("vegan-cookies-cream", "비건 쿠키&크림", "Vegan Cookies + Cream", ["cookie", "chocolate", "vanilla"], "초콜릿 바닐라 크림 쿠키",
      "코코넛 밀크 바닐라 베이스에 쿠키를 가득 넣었습니다.",
      "유제품 쿠키&크림에 쓰는 것과 똑같은 유기농 초콜릿 샌드 쿠키가 들어갑니다. 크림만 코코넛 밀크로 바뀐 셈입니다.",
      `코코넛 밀크, ${COOKIE}, 당류(설탕*, 쌀 시럽 고형분* 및/또는 덱스트로스, 메이플 시럽*, 설탕), 물, 바닐라 추출물*, 소금, ${VEGAN_GUMS}`,
      ["글루텐", "대두", "코코아", "알코올(미량)"], VEGAN),
    f("vegan-raspberry", "비건 라즈베리", "Vegan Raspberry", ["fruit"], "",
      "지역 농장의 라즈베리를 갈아 코코넛 베이스에 섞었습니다.",
      "새콤하고 산뜻한 맛과 선명한 색이 함께 옵니다. 초기부터 만들어 온 비건 맛 가운데 하나입니다.",
      `코코넛 밀크, 라즈베리 퓌레, 당류(설탕*, 쌀 시럽 고형분*, 설탕), 바닐라 추출물*, 구연산, 소금, ${VEGAN_GUMS}`,
      ["알코올(미량)"], VEGAN),
    f("vegan-after-eight", "비건 애프터 에이트", "Vegan After Eight", ["mint", "chocolate"], "초콜릿 코팅 페퍼민트 퐁당",
      "민트 초콜릿 베이스에 초콜릿을 입힌 민트 퐁당을 넣었습니다.",
      "연말에 즐기는 민트 초콜릿에서 가져온 맛입니다. 해바라기씨 버터로 깊이를 더하고, 직접 만든 페퍼민트 퐁당을 다크 초콜릿으로 감쌌습니다.",
      `코코넛 밀크, 당류(설탕*, 쌀 시럽 고형분*, 메이플 시럽, 설탕), 초콜릿 코팅 페퍼민트 퐁당[당류(슈거파우더, 메이플 시럽, 옥수수 시럽), 초콜릿(카카오매스, 설탕, 카카오버터, 대두 레시틴, 천연 바닐라향), 코코넛 오일, 비건 버터(물, 버터빈, 코코넛 오일, 해바라기유, 천연향료, 소금, 해바라기 레시틴, 곤약 분말, 안나토, 강황), 민트 오일], 물, 해바라기씨 버터, 코코아 파우더, 바닐라 추출물*, 소금, 민트 오일, ${VEGAN_GUMS}`,
      ["알코올(미량)", "대두", "코코아", "옥수수 시럽"], VEGAN),
    f("vegan-oat-nog-latte", "비건 오트노그 라테", "Vegan Oat Nog Latte", ["coffee", "spice", "liquor"], "",
      "향신료를 더한 비건 에그노그에 진한 커피 리플을 둘렀습니다.",
      "코코넛 밀크와 오트 밀크에 넛메그와 시나몬으로 향을 내고 달콤한 커피 시럽을 섞었습니다. 럼이 재료로 들어갑니다.",
      `코코넛 밀크, 당류(설탕*, 쌀 시럽 고형분*, 메이플 시럽, 설탕), 커피 리플[당류(옥수수 시럽, 설탕), 물, 코코넛 오일, 바닐라 추출물*, 동결건조 커피, 소금], 오트 밀크(물, 글루텐 프리 귀리, 해바라기유, 인산이칼륨, 탄산칼슘, 제삼인산칼슘, 소금, 아밀레이스), 바닐라 추출물*, 타히티안 바닐라 추출물, 넛메그*, 소금, 시나몬*, 럼, 강황, 안나토, ${VEGAN_GUMS}`,
      ["알코올", "옥수수 시럽"], VEGAN),

    f("classic-sammie", "클래식 새미", "Classic Sammie", ["vanilla", "chocolate"], "초콜릿 케이크",
      "초콜릿 케이크 사이에 타히티안 바닐라를 채운 샌드위치입니다.",
      "바닐라 아이스크림과 초콜릿 케이크라는 익숙한 조합에 얇은 퍼지 소스를 한 겹 더했습니다.",
      `케이크: 물, 설탕, 유기농 밀가루, 카놀라유, 코코아 파우더, 식초, 커피 추출물, 베이킹소다, 소금\n아이스크림: 크림, 물, 설탕, 탈지분유, 우유, 달걀노른자, 타히티안 바닐라 추출물, ${GUMS}\n퍼지: 당류(옥수수 시럽, 설탕), 물, 다크 초콜릿(카카오매스, 설탕, 카카오버터, 버번 바닐라 꼬투리), 코코아 파우더, 유기농 바닐라 추출물, 소금`,
      ["유제품", "달걀", "글루텐", "알코올(미량)", "코코아", "옥수수"], SAMMIE),
    f("vegan-grasshopper-pie-sammie", "비건 그래스호퍼 파이 새미", "Vegan Grasshopper Pie Sammie", ["mint", "chocolate", "cookie"], "초콜릿 케이크, 초콜릿 바닐라 크림 쿠키",
      "쿠키가 든 민트 아이스크림을 초콜릿 케이크로 감쌌습니다.",
      "민트와 초콜릿이 만나는 디저트 그래스호퍼 파이를 비건 샌드위치로 만들었습니다. 진한 퍼지 층이 케이크와 아이스크림을 이어 줍니다.",
      `케이크: 설탕, 카놀라유, 물, 커피 추출물, 유기농 중력분, 코코아 파우더, 유기농 바닐라 추출물, 소금, 베이킹소다, 식초\n아이스크림: 코코넛 밀크, ${COOKIE}, 당류(설탕*, 쌀 시럽 고형분*, 메이플 시럽, 설탕), 바닐라 추출물*, 스피룰리나, 소금, 민트 오일, ${VEGAN_GUMS}\n퍼지: 당류(옥수수 시럽, 설탕), 물, 다크 초콜릿(카카오매스, 설탕, 카카오버터, 대두 레시틴, 천연 바닐라향), 코코아 파우더, 바닐라 추출물*, 소금. *유기농\n토핑: ${COOKIE}`,
      ["글루텐", "코코아", "알코올(미량)", "대두", "옥수수 시럽"], { ...SAMMIE, ...VEGAN }),
    f("pumpkin-cheesecake-sammies", "펌프킨 치즈케이크 새미", "Pumpkin Cheesecake Sammies", ["spice", "caramel"], "바닐라 케이크, 치즈케이크",
      "향신료를 넣은 호박 아이스크림에 치즈케이크 조각을 섞었습니다.",
      "부드러운 바닐라 케이크 사이에 호박 아이스크림과 달콤한 캐러멜 소스를 채운 연말 샌드위치입니다.",
      `케이크: 밀가루*, 설탕, 우유, 달걀, 카놀라유, 버터, 바닐라 추출물*, 베이킹파우더, 식초, 소금\n아이스크림: 크림, 물, 당류(설탕, 흑설탕, 포도당), 호박 퓌레, 치즈케이크(크림치즈, 설탕, 달걀, 버터, 레몬즙, 유기농 바닐라 추출물, 옥수수 전분, 소금, 쌀가루), 탈지분유, 우유, 달걀노른자, 타피오카 전분, 시나몬*, 넛메그*, 소금, 생강*, ${GUMS}. *유기농\n캐러멜: 크림, 물, 설탕, 탈지분유, 우유, 달걀노른자, 유당, ${GUMS}`,
      ["유제품", "달걀", "글루텐", "알코올(미량)", "옥수수"], SAMMIE),
  ];

  // 공식 상세페이지의 상품 사진 (모두 740x740). 여기에 없는 상품은 공식 페이지에도 사진이 없습니다.
  // node scripts/fetch-photos.js 로 images/flavours/<id>.jpg 에 저장합니다.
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
  // 사용 허가를 받은 상품 id만 적습니다. 나머지 사진은 로컬 미리보기에서만 보입니다.
  const APPROVED_PHOTOS = [];
  const LOCAL = typeof location !== "undefined" && ["localhost", "127.0.0.1"].includes(location.hostname);
  for (const x of FLAVOURS) x.photoUrl = PHOTOS[x.id] ? UPLOADS + PHOTOS[x.id] : "";

  const byId = (id) => FLAVOURS.find((x) => x.id === id);
  const inCategory = (x, cat) => !cat || (cat === "vegan" ? x.vegan : x.kind === cat);
  const label = (x) => (x.vegan ? "비건 · " : "") + CATEGORIES[x.kind];
  const familyText = (x) => x.families.map((k) => FAMILIES[k]).join(", ");

  // 맛 계열이 많이 겹치는 순서로 추천하고, 비건과 종류가 같으면 조금 더 가깝게 봅니다.
  const related = (x, n) => FLAVOURS.filter((y) => y !== x).map((y) => {
    const shared = y.families.filter((k) => x.families.includes(k)).length;
    const union = new Set([...x.families, ...y.families]).size;
    return [shared / union + (x.vegan === y.vegan ? 0.2 : 0) + (x.kind === y.kind ? 0.15 : 0), y];
  }).sort((a, b) => b[0] - a[0]).slice(0, n).map(([, y]) => y);

  const esc = (s) => s.replace(/&/g, "&amp;");
  // 공개할 수 있는 사진(로컬에서는 내려받은 사진)을 표시하고, 없으면 손글씨체 상품명
  const nameTile = (x) => `<span class="name-tile" lang="en" aria-hidden="true"${x.photoUrl ? ` data-photo="${x.id}"` : ""}>${x.en}</span>`;
  const picture = (x, base, alt) => (x.photoUrl && (LOCAL || APPROVED_PHOTOS.includes(x.id))
    ? `<img src="${base}images/flavours/${x.id}.jpg" alt="${alt ? esc(x.ko) + " 상품 사진" : ""}" width="740" height="740" data-photo="${x.id}">`
    : nameTile(x));

  // 목록/추천/즐겨찾기에서 함께 쓰는 카드 (base: 루트까지의 상대 경로)
  const card = (x, base, level) => {
    const h = level || "h3";
    return `<li class="flavour-card" data-id="${x.id}">
  <a href="${base}flavours/${x.id}.html">
    <span class="thumb">${picture(x, base)}</span>
    <span class="card-meta">${label(x)}</span>
    <${h}>${esc(x.ko)}</${h}>
    <p>${x.desc}</p>
  </a>
  <button type="button" class="fav-btn" data-fav="${x.id}" aria-pressed="false" aria-label="${esc(x.ko)} 즐겨찾기"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 20.5 4.2 12.8a4.9 4.9 0 0 1 7-6.9l.8.8.8-.8a4.9 4.9 0 0 1 7 6.9z"/></svg></button>
</li>`;
  };

  const api = { LOCAL, MENU, FLAVOURS, CATEGORIES, byId, inCategory, label, familyText, related, nameTile, picture, card };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Earnest = api;
})(typeof window !== "undefined" ? window : globalThis);
