// 서브페이지 본문 콘텐츠
const hero = ({ eyebrow, title, lead, visual, cls = "" }) => `
    <section class="page-hero ${cls}">
      <div class="wrap">
        <div class="page-hero-text">
          <p class="eyebrow" data-aos="fade-right">${eyebrow}</p>
          <h1 data-aos="fade-left" data-aos-delay="150">${title}</h1>
          <p class="lead" data-aos="fade-up" data-aos-delay="300">${lead}</p>
        </div>
        ${visual}
      </div>
    </section>`;
const heading = (eyebrow, title, extra = "") => `<div class="section-head${extra}" data-aos="fade-up">
          <p class="eyebrow">${eyebrow}</p>
          <h2>${title}</h2>
        </div>`;
const photo = (name, alt, w = 1024, h = 683) => `<img src="images/photos/${name}.webp" alt="${alt}" width="${w}" height="${h}" loading="lazy">`;

const QUIZ = [
  ["first", "지금 가장 끌리는 맛은?", ["초콜릿과 쿠키", "과일이나 민트", "차, 향신료, 캐러멜"]],
  ["texture", "입안에서는 어떤 식감이 좋나요?", ["매끈하게", "씹히는 재미", "상관없어요"]],
  ["kind", "어떻게 즐기고 싶나요?", ["아이스크림", "샌드위치", "상관없어요"]],
  ["milk", "우유가 들어가도 괜찮나요?", ["괜찮아요", "비건으로 주세요"]],
];

// 공식 정보를 옮긴 날짜와 한계를 알리는 문구
const stockNote = (MENU) => `<a href="${MENU.url}" target="_blank" rel="noopener noreferrer" title="새창">공식 Fraser St 메뉴</a>(${MENU.updated} 갱신)를 ${MENU.checked}에 확인해 정리했습니다. 메뉴는 수시로 바뀌므로 실시간 판매 여부를 보장하지 않습니다.`;

exports.main = ({ MENU, FLAVOURS, CATEGORIES, card, byId, picture }) => {
  const trio = (ids) => `<ul class="trio">${ids.map((id) => `<li><a href="flavours/${id}.html">${picture(byId(id), "")}<span>${byId(id).ko.replace("&", "&amp;")}</span></a></li>`).join("")}</ul>`;

  return [
    {
      file: "flavours.html",
      title: "Our Flavours",
      desc: "Earnest Ice Cream Fraser St 메뉴의 아이스크림과 샌드위치 ${FLAVOURS.length}종을 원재료로 검색하고 취향 테스트로 골라 보세요. 비공식 포트폴리오입니다.",
      body: hero({
        eyebrow: "오늘은 어떤 맛을 고를까요", title: "Our Flavours", cls: "with-photo",
        lead: "밴쿠버 Fraser St 매장의 메뉴판을 한글로 옮겼습니다. 익숙한 맛부터 연말의 맛, 비건과 샌드위치까지 원재료와 함께 살펴보세요.",
        visual: `<div class="hero-photo" data-aos="fade-left" data-aos-delay="300">${photo("cone-in-hand", "햇살 아래 손에 든 와플콘 아이스크림").replace(' loading="lazy"', "")}</div>`,
      }) + `
    <section class="band" id="list" aria-label="아이스크림 목록">
      <div class="wrap">
        <form class="finder" role="search">
          <input type="search" id="q" name="q" placeholder="맛이나 재료를 검색하세요" aria-label="아이스크림 검색" autocomplete="off">
          <div class="chips" role="group" aria-label="카테고리">
            <button type="button" class="chip" data-cat="" aria-pressed="true">전체</button>
${Object.entries(CATEGORIES).map(([k, v]) => `            <button type="button" class="chip" data-cat="${k}" aria-pressed="false">${v}</button>`).join("\n")}
          </div>
          <select id="sort" name="sort" aria-label="정렬">
            <option value="">메뉴순</option>
            <option value="name">이름순</option>
            <option value="en">영문순</option>
          </select>
        </form>
        <p class="result-count" role="status">${FLAVOURS.length}가지 상품</p>
        <ul class="flavour-grid" id="grid">
${FLAVOURS.map((x) => card(x, "", "h2")).join("\n")}
        </ul>
        <div class="empty" id="no-result" hidden>
          <p>찾으시는 맛이 아직 없습니다. 다른 재료로 검색해 보세요.</p>
          <button type="button" class="btn" id="reset">전체 보기</button>
        </div>
        <p class="example-note">${stockNote(MENU)} 상품 사진은 사용할 수 있는 것만 싣고 나머지는 이름으로 대신합니다. 이 사이트는 Earnest Ice Cream과 관계없는 비공식 포트폴리오입니다.</p>
      </div>
    </section>

    <section class="section" id="taste-test">
      <div class="wrap">
        ${heading("네 가지 질문으로 찾는 나의 한 스쿱", "Find Your Scoop")}
        <form class="quiz">
${QUIZ.map(([name, q, opts], i) => `          <fieldset>
            <legend><span aria-hidden="true">${i + 1}</span>${q}</legend>
            <div class="options">${opts.map((o, j) => `<label><input type="radio" name="${name}" value="${j}" required><span>${o}</span></label>`).join("")}</div>
          </fieldset>`).join("\n")}
          <button type="submit" class="btn">결과 보기</button>
        </form>
        <div class="quiz-result" tabindex="-1" hidden>
          <h3>이런 맛은 어떠세요?</h3>
          <ul class="flavour-grid three"></ul>
        </div>
      </div>
    </section>`,
    },
    {
      file: "community.html",
      title: "Community",
      desc: "씨앗에서 이웃의 식탁까지, 한 스쿱이 동네를 잇는 과정을 그린 커뮤니티 콘셉트 페이지입니다.",
      body: hero({
        eyebrow: "커뮤니티", title: "Community", cls: "with-photo",
        lead: "아이스크림은 녹기 전에 나눠 먹어야 합니다. 그래서 우리는 혼자보다 함께 먹는 방법을 먼저 생각합니다.",
        visual: `<div class="hero-photo" data-aos="fade-left" data-aos-delay="300">${photo("cherries-hands", "두 손 가득 담은 빨간 체리").replace(' loading="lazy"', "")}</div>`,
      }) + `
    <section class="section">
      <div class="wrap">
        ${heading("씨앗에서 이웃까지", "The Road of a Scoop")}
        <ol class="road">
          <li data-aos="fade-up"><h3>텃밭</h3><p>동네 텃밭에서 바질과 딸기를 함께 키웁니다. 물 주는 당번은 요일마다 바뀝니다.</p></li>
          <li data-aos="fade-up" data-aos-delay="100"><h3>시장</h3><p>가까운 농가의 제철 과일을 고릅니다. 모양이 고르지 않아도 맛이 좋으면 충분합니다.</p></li>
          <li data-aos="fade-up" data-aos-delay="200"><h3>주방</h3><p>이웃이 낸 아이디어로 작은 배치를 만들어 봅니다. 실패한 맛도 기록해 둡니다.</p></li>
          <li data-aos="fade-up" data-aos-delay="300"><h3>골목</h3><p>완성된 첫 스쿱은 재료를 키운 사람에게 돌아갑니다. 그리고 다시 씨앗을 심습니다.</p></li>
        </ol>
      </div>
    </section>

    <section class="band">
      <div class="wrap split">
        <div class="split-photo" data-aos="flip-left">${photo("community-garden", "온실과 화단이 있는 공동체 텃밭", 1024, 681)}</div>
        <div class="split-text" data-aos="zoom-out-left">
          <p class="eyebrow">함께 만드는 맛</p>
          <h2>Neighbour's Batch</h2>
          <strong>이웃의 추억을 한 가지 맛으로 옮기는 프로젝트를 상상했습니다.</strong>
          <p>"할머니 댁 마당의 딸기", "첫 소풍날의 오렌지"처럼 짧은 이야기를 모으고, 그중 하나를 골라 작은 배치의 아이스크림으로 만듭니다. 이름표에는 만든 사람 대신 이야기를 들려준 이웃의 문장을 적습니다.</p>
          <a href="flavours/strawberry-balsamic.html" class="btn">딸기</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        ${heading("작게, 그러나 꾸준히", "Little Things We Share")}
        <dl class="ledger">
          <div data-aos="fade-up"><dt>한 스쿱 더</dt><dd>누군가를 위해 한 스쿱 값을 미리 남겨 두는 칠판. 필요한 사람이 이름 없이 지워 갑니다.</dd></div>
          <div data-aos="fade-up"><dt>방과 후 맛 연구소</dt><dd>아이들이 과일의 단맛과 신맛을 비교하며 자기만의 레시피 카드를 만드는 시간입니다.</dd></div>
          <div data-aos="fade-up"><dt>못난이 과일의 날</dt><dd>상처 난 과일을 모아 잼과 리플로 바꾸고, 남은 씨앗과 껍질은 텃밭 퇴비로 보냅니다.</dd></div>
          <div data-aos="fade-up"><dt>천천히 먹는 자리</dt><dd>휠체어와 유아차가 먼저 앉는 낮은 테이블. 서두르지 않아도 되는 자리를 남겨 둡니다.</dd></div>
        </dl>
        <p class="example-note">이 페이지의 활동은 포트폴리오를 위한 콘셉트이며 실제로 운영되는 프로그램이 아닙니다.</p>
      </div>
    </section>`,
    },
    {
      file: "commitment.html",
      title: "Our Commitment",
      desc: "재료, 포장, 에너지, 사람. 아이스크림 한 병을 둘러싼 네 가지 약속과 병의 순환을 소개합니다.",
      body: hero({
        eyebrow: "우리의 약속", title: "Our Commitment", cls: "with-photo",
        lead: "맛있는 한 스쿱이 지구에는 조금 덜 달콤할 수 있습니다. 그 차이를 줄이는 방법을 네 가지로 정리했습니다.",
        visual: `<div class="hero-photo" data-aos="fade-left" data-aos-delay="300">${photo("market-berries", "시장 바구니에 나란히 담긴 딸기와 블루베리").replace(' loading="lazy"', "")}</div>`,
      }) + `
    <section class="section">
      <div class="wrap">
        ${heading("이러한 약속을 다음과 같이 이행합니다", "Four Promises")}
        <div class="promises">
          <article data-aos="fade-up"><h3>재료</h3><strong>제철을 기다립니다</strong><p>계절을 앞당기지 않습니다. 가까운 곳에서 제때 자란 과일을 쓰고, 없는 계절에는 다른 맛을 만듭니다.</p></article>
          <article data-aos="fade-up"><h3>포장</h3><strong>한 번 쓰고 버리지 않습니다</strong><p>돌려받아 씻어 쓰는 유리병을 기본으로 생각하고, 매장에서는 콘을 먼저 권합니다. 콘은 남는 것이 없으니까요.</p></article>
          <article data-aos="fade-up"><h3>에너지</h3><strong>차가움을 아껴 씁니다</strong><p>냉동고 문을 여는 횟수와 배송 횟수를 줄입니다. 만드는 양을 하루치에 가깝게 맞추는 것이 시작입니다.</p></article>
          <article data-aos="fade-up"><h3>사람</h3><strong>누구나 고를 맛이 있습니다</strong><p>비건 메뉴를 구석에 두지 않고 알레르기 정보를 맛 이름만큼 또렷하게 적습니다.</p></article>
        </div>
      </div>
    </section>

    <section class="band dark">
      <div class="wrap">
        ${heading("빈 병은 끝이 아니라 다음 시작", "The Jar Comes Back")}
        <ol class="loop">
          <li data-aos="zoom-in"><span>채우기</span></li>
          <li data-aos="zoom-in" data-aos-delay="100"><span>나누기</span></li>
          <li data-aos="zoom-in" data-aos-delay="200"><span>돌려받기</span></li>
          <li data-aos="zoom-in" data-aos-delay="300"><span>씻기</span></li>
          <li data-aos="zoom-in" data-aos-delay="400"><span>다시 채우기</span></li>
        </ol>
      </div>
    </section>

    <section class="section">
      <div class="wrap split">
        <div class="figure" data-aos="zoom-in"><b>19%</b><span>소비 단계에서 버려지는 음식의 비율</span></div>
        <div class="split-text" data-aos="zoom-out-left">
          <p class="eyebrow">왜 남기지 않으려 할까요</p>
          <h2>Finish the Scoop</h2>
          <p>유엔환경계획(UNEP)의 2024년 보고서에 따르면 2022년 한 해 약 10억 5천만 톤의 음식이 소매점, 식당, 가정에서 버려졌습니다. 소비자에게 도달한 음식의 약 5분의 1이며, 그중 60%가 가정에서 나왔습니다.</p>
          <p>끝까지 먹을 수 있는 만큼만 고르는 것. 가장 쉬운 실천은 작은 스쿱에서 시작됩니다.</p>
          <p class="source">출처: <a href="https://www.unep.org/en/news-and-stories/press-release/world-squanders-over-1-billion-meals-day-un-report" target="_blank" rel="noopener noreferrer">UNEP Food Waste Index Report 2024 (새창)</a></p>
        </div>
        </div>
      <div class="wrap"><p class="example-note">네 가지 약속은 포트폴리오를 위한 브랜드 콘셉트이며 실제 기업의 정책이나 성과를 나타내지 않습니다.</p></div>
    </section>`,
    },
    {
      file: "events.html",
      title: "Events",
      desc: "계절마다 열리는 가상의 아이스크림 이벤트와 자리마다 어울리는 케이터링 조합을 소개합니다.",
      body: hero({
        eyebrow: "이벤트", title: "Events", cls: "with-photo",
        lead: "특별한 날에는 아이스크림이 어울리고, 아이스크림이 있으면 평범한 날도 조금 특별해집니다.",
        visual: `<div class="hero-photo" data-aos="fade-left" data-aos-delay="300">${photo("cone-handover", "창구 너머로 건네는 아이스크림 콘").replace(' loading="lazy"', "")}</div>`,
      }) + `
    <section class="section">
      <div class="wrap">
        ${heading("계절마다 하나씩", "A Year of Scoops")}
        <ol class="seasons">
          <li data-aos="fade-up"><span class="season">봄</span><div><h3>첫 스쿱의 날</h3><p>겨우내 쉬었던 콘을 다시 꺼내는 날. 벚꽃 아래에서 분홍빛 딸기 한 스쿱으로 시작합니다.</p></div><a href="flavours/strawberry-balsamic.html">딸기</a></li>
          <li data-aos="fade-up"><span class="season">여름</span><div><h3>한밤의 골목 상영회</h3><p>해가 진 뒤 골목 벽에 영화를 비춥니다. 장면이 바뀔 때마다 어울리는 아이스크림이 한 스푼씩 나옵니다.</p></div><a href="flavours/vegan-raspberry.html">비건 라즈베리</a></li>
          <li data-aos="fade-up"><span class="season">가을</span><div><h3>수확의 테이블</h3><p>잘 익은 호박을 놓고 긴 식탁에 둘러앉습니다. 식사의 마지막은 모두가 함께 고른 한 가지 맛입니다.</p></div><a href="flavours/pumpkin-cheesecake-sammies.html">펌프킨 치즈케이크 새미</a></li>
          <li data-aos="fade-up"><span class="season">겨울</span><div><h3>눈 오는 날의 아이스크림</h3><p>첫눈이 내리면 열리는 예고 없는 이벤트. 뜨거운 초콜릿 위에 차가운 한 스쿱을 올립니다.</p></div><a href="flavours/gingerbread.html">진저브레드 쿠키</a></li>
        </ol>
      </div>
    </section>

    <section class="band">
      <div class="wrap">
        ${heading("자리마다 어울리는 세 가지 맛", "Catering Trios")}
        <div class="caterings">
          <article data-aos="flip-left"><h3>생일파티</h3><p>아이도 어른도 이름을 아는 맛으로, 색은 최대한 즐겁게.</p>${trio(["strawberry-balsamic", "cookies-cream", "classic-sammie"])}</article>
          <article data-aos="flip-left" data-aos-delay="150"><h3>웨딩</h3><p>은은한 색과 향. 사진 속에서도 조용히 예쁜 조합입니다.</p>${trio(["tahitian-vanilla", "london-fog", "vegan-raspberry"])}</article>
          <article data-aos="flip-left" data-aos-delay="300"><h3>기업 행사</h3><p>오후에 어울리는 차와 초콜릿, 그리고 짭짤한 마무리.</p>${trio(["matcha-green-tea", "chocolate", "salted-caramel"])}</article>
        </div>
        <p class="example-note">모든 이벤트와 케이터링은 가상의 콘셉트입니다. 실제 예약이나 주문은 받지 않습니다.</p>
      </div>
    </section>`,
    },
    {
      file: "about.html",
      title: "About",
      desc: "작은 한 스쿱의 힘을 믿는 브랜드 콘셉트와, 이를 웹으로 옮긴 포트폴리오 프로젝트를 소개합니다.",
      body: hero({
        eyebrow: "우리에 관해서", title: "About Us", cls: "with-photo",
        lead: "작은 한 스쿱이 사람들을 웃게 하고, 함께하는 순간을 더 특별하게 만드는 힘을 믿습니다.",
        visual: `<div class="hero-photo" data-aos="fade-left" data-aos-delay="300">${photo("cone-in-hand", "햇살 아래 손에 든 와플콘 아이스크림").replace(' loading="lazy"', "")}</div>`,
      }) + `
    <section class="section">
      <div class="wrap letter" data-aos="fade-up">
        <p class="eyebrow">브랜드 콘셉트</p>
        <h2>Earnest means sincere.</h2>
        <p>Earnest는 '진심 어린'이라는 뜻입니다. 이 사이트는 그 단어 하나에서 출발했습니다.</p>
        <p>진심은 큰 목소리보다 작은 태도에서 드러난다고 생각했습니다. 그래서 화려한 장식 대신 손으로 쓴 듯한 제목, 넉넉한 여백, 짧은 문장으로 화면을 채웠습니다. 색은 아이스크림이 가져오도록 배경은 조용히 비워 두었습니다.</p>
      </div>
    </section>

    <section class="band">
      <div class="wrap">
        ${heading("이 프로젝트에 대하여", "Behind the Counter")}
        <dl class="ledger">
          <div data-aos="fade-up"><dt>무엇을 만들었나요</dt><dd>Earnest Ice Cream을 소재로 한 비상업 포트폴리오입니다. 한 페이지였던 사이트를 검색, 즐겨찾기, 취향 테스트가 있는 여러 페이지로 확장했습니다.</dd></div>
          <div data-aos="fade-up"><dt>어떻게 만들었나요</dt><dd>HTML, CSS, JavaScript만으로 만들었습니다. 프레임워크 없이 360px 휴대폰부터 넓은 데스크톱까지 하나의 코드로 대응합니다.</dd></div>
          <div data-aos="fade-up"><dt>상품 정보는 어디서 왔나요</dt><dd>공식 Fraser St 메뉴와 상품별 페이지에서 이름, 원재료, 알레르기 정보를 확인하고 설명 문장은 직접 썼습니다. 사진은 사용할 수 있는 것만 싣습니다.</dd></div>
          <div data-aos="fade-up"><dt>무엇이 진짜인가요</dt><dd>브랜드 이름과 상품 정보는 공식 자료를 따랐지만 이벤트, 매장, 활동 내용은 모두 예시입니다. 지금 판매하는 상품은 공식 웹사이트에서 확인해 주세요.</dd></div>
        </dl>
        <div class="center"><a href="contact.html" class="btn">제작자 소개</a></div>
      </div>
    </section>`,
    },
    {
      file: "locations.html",
      title: "Locations",
      desc: "골목, 시장, 공원. 세 가지 가상의 매장 콘셉트를 동네 지도와 함께 둘러보세요.",
      body: hero({
        eyebrow: "매장 안내", title: "Locations", cls: "with-map",
        lead: "지도에 없는 동네를 하나 그렸습니다. 걷다가 들르기 좋은 자리마다 가상의 매장을 놓아 보았습니다.",
        visual: `<div class="map" data-aos="fade-left" data-aos-delay="300">
          <svg viewBox="0 0 560 400" role="group" aria-label="세 개의 가상 매장이 표시된 동네 지도">
            <rect width="560" height="400" fill="#fff"/>
            <path d="M-10 320C120 270 190 380 320 330s170-30 250-70v150H-10z" fill="#D9E6EA"/>
            <rect x="350" y="34" width="176" height="130" rx="4" fill="#DDE8D3"/>
            <g fill="#A9BE7B"><circle cx="384" cy="70" r="13"/><circle cx="414" cy="132" r="15"/><circle cx="498" cy="66" r="15"/><circle cx="490" cy="134" r="11"/></g>
            <g fill="#F2F2F2"><path d="M30 30h92v62H30zM146 30h88v62h-88zM258 30h68v62h-68zM30 118h92v74H30zM258 118h68v74h-68zM30 218h92v56q-50-4-92 12zM146 218h88v82q-40-16-88-24zM258 218h68v88q-34 10-68 2zM350 190h80v102q-40 0-80 10zM454 190h72v66q-36 18-72 30z"/></g>
            <path d="M146 118h88v74h-88z" fill="#F3E3CB"/><path d="M146 136h88M146 154h88M146 172h88" stroke="#E2AC68" stroke-width="5"/>
            <g class="pins">
              <a href="#corner" aria-label="골목점"><path d="M76 160c-22-26-26-34-26-44a26 26 0 0 1 52 0c0 10-4 18-26 44z"/><text x="76" y="125">1</text></a>
              <a href="#market" aria-label="시장점"><path d="M190 152c-22-26-26-34-26-44a26 26 0 0 1 52 0c0 10-4 18-26 44z"/><text x="190" y="117">2</text></a>
              <a href="#park" aria-label="공원점"><path d="M448 118c-22-26-26-34-26-44a26 26 0 0 1 52 0c0 10-4 18-26 44z"/><text x="448" y="83">3</text></a>
            </g>
          </svg>
        </div>`,
      }) + `
    <section class="section">
      <div class="wrap shops">
        <article id="corner" data-aos="fade-up">
          <p class="eyebrow">골목점</p><h2>1. The Corner</h2>
          <p>문을 열면 바로 카운터가 나오는 가장 작은 가게. 앉을 자리는 창가의 긴 벤치 하나뿐이라 처음 만난 사람과도 나란히 앉게 됩니다.</p>
          <a href="flavours/tahitian-vanilla.html" class="text-link">어울리는 맛, 타히티안 바닐라</a>
        </article>
        <article id="market" data-aos="fade-up" data-aos-delay="100">
          <p class="eyebrow">시장점</p><h2>2. The Market</h2>
          <p>과일 가게와 빵집 사이의 노점. 아침에 들어온 과일에 따라 칠판의 메뉴가 바뀌고, 다 팔리면 일찍 문을 닫습니다.</p>
          <a href="flavours/strawberry-balsamic.html" class="text-link">어울리는 맛, 딸기</a>
        </article>
        <article id="park" data-aos="fade-up" data-aos-delay="200">
          <p class="eyebrow">공원점</p><h2>3. The Park</h2>
          <p>나무 그늘 아래 세워 둔 작은 수레. 반려견을 위한 물그릇과 빌려 가는 돗자리가 아이스크림보다 먼저 준비되어 있습니다.</p>
          <a href="flavours/vegan-raspberry.html" class="text-link">어울리는 맛, 비건 라즈베리</a>
        </article>
      </div>
    </section>

    <section class="band">
      <div class="wrap center">
        ${heading("실제 매장을 찾고 계신가요?", "Looking for the Real One?")}
        <p class="body-text">위 매장은 포트폴리오를 위한 가상의 공간입니다. 실제 매장의 위치와 영업시간은 Earnest Ice Cream 공식 웹사이트에서 확인해 주세요.</p>
        <a href="https://earnesticecream.com/" class="btn" target="_blank" rel="noopener noreferrer" title="새창">공식 사이트</a>
      </div>
    </section>`,
    },
    {
      file: "favourites.html",
      title: "Favourites",
      desc: "하트를 눌러 모아 둔 나만의 아이스크림 목록입니다. 이 브라우저에만 저장됩니다.",
      body: hero({
        eyebrow: "즐겨찾기", title: "Favourites", cls: "compact",
        lead: "마음에 드는 맛에 하트를 눌러 두면 이곳에 모입니다. 목록은 지금 사용 중인 브라우저에만 저장됩니다.", visual: "",
      }) + `
    <section class="band" id="favourites" aria-label="즐겨찾기 목록">
      <div class="wrap">
        <p class="result-count" role="status"></p>
        <ul class="flavour-grid" id="fav-grid"></ul>
        <div class="empty" id="fav-empty">
          <p>아직 담아 둔 맛이 없습니다. 첫 번째 스쿱을 골라 보세요.</p>
          <a href="flavours.html" class="btn">맛 고르기</a>
        </div>
        <div class="center"><button type="button" class="btn" id="fav-clear" hidden>모두 비우기</button></div>
        <noscript><p class="empty">즐겨찾기를 사용하려면 JavaScript를 켜 주세요.</p></noscript>
      </div>
    </section>`,
    },
    {
      file: "contact.html",
      title: "Contact",
      desc: "이 포트폴리오를 만든 웹 퍼블리셔 겸 프론트엔드 개발자 Brian Ungjun Yeo에게 협업을 문의하세요.",
      body: hero({
        eyebrow: "제작자 소개 및 협업 문의", title: "Contact", cls: "compact",
        lead: "이곳은 브랜드 고객센터가 아닌 제작자의 페이지입니다. 프로젝트에 대한 의견이나 함께 만들고 싶은 일이 있다면 편하게 이야기해 주세요.", visual: "",
      }) + `
    <section class="section">
      <div class="wrap contact-grid">
        <div data-aos="fade-right">
          <p class="eyebrow">Web Publisher &amp; Front-End Developer</p>
          <h2>Brian Ungjun Yeo</h2>
          <dl class="profile">
            <div><dt>Website</dt><dd><a href="https://www.brianungjun.com/" target="_blank" rel="noopener noreferrer" title="새창">www.brianungjun.com</a></dd></div>
            <div><dt>GitHub</dt><dd><a href="https://github.com/briyeo007" target="_blank" rel="noopener noreferrer" title="새창">github.com/briyeo007</a></dd></div>
          </dl>
          <p class="disclaimer">Designed &amp; Developed by Brian Ungjun Yeo.<br>This is an independent, non-commercial portfolio project and is not affiliated with Earnest Ice Cream.</p>
        </div>
        <form class="inquiry-form" data-aos="fade-left">
          <label for="name">이름</label>
          <input type="text" id="name" name="name" autocomplete="name" required maxlength="60">
          <label for="topic">문의 종류</label>
          <select id="topic" name="topic">
            <option>협업 제안</option>
            <option>프로젝트 의견</option>
            <option>기타 문의</option>
          </select>
          <label for="message">내용</label>
          <textarea id="message" name="message" rows="7" required maxlength="1500"></textarea>
          <button type="submit" class="btn">내용 복사</button>
          <p class="form-note" role="status">작성한 내용을 복사한 뒤 제작자의 웹사이트나 GitHub에서 전해 주세요. 입력한 내용은 이 사이트로 전송되거나 저장되지 않습니다.</p>
        </form>
      </div>
    </section>`,
    },
    {
      file: "404.html", base: "/", noindex: true,
      title: "페이지를 찾을 수 없습니다",
      desc: "요청하신 페이지를 찾을 수 없습니다.",
      body: `
    <section class="not-found">
      <div class="wrap">
        <img src="/images/melted.svg" alt="" width="320" height="260">
        <p class="eyebrow">404 · 페이지를 찾을 수 없습니다</p>
        <h1>Oops, it melted.</h1>
        <p class="lead">찾으시는 페이지가 녹아 버렸거나 다른 곳으로 옮겨졌습니다. 새 스쿱을 골라 볼까요?</p>
        <div class="actions"><a href="/" class="btn">홈으로</a><a href="/flavours.html" class="btn">맛 고르기</a></div>
      </div>
    </section>`,
    },
  ];
};

exports.detail = ({ MENU, FLAVOURS, CATEGORIES, label, familyText, related, picture, card, esc, isLocalPhoto }, x, i) => {
  const b = "../", cat = x.vegan ? "vegan" : x.kind, n = FLAVOURS.length, prev = FLAVOURS[(i + n - 1) % n], next = FLAVOURS[(i + 1) % n];
  return {
    file: `flavours/${x.id}.html`, base: b, current: "flavours.html",
    title: `${x.ko} ${x.en}`,
    desc: `${x.desc} 원재료와 알레르기 정보를 확인해 보세요. (비공식 포트폴리오)`,
    body: `
    <article class="detail">
      <div class="wrap">
        <nav class="crumbs" aria-label="현재 위치"><a href="${b}flavours.html">Our Flavours</a><span aria-hidden="true">/</span><a href="${b}flavours.html?cat=${cat}">${CATEGORIES[cat]}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(x.ko)}</span></nav>
        <div class="detail-grid">
          <div class="detail-art" data-aos="zoom-in">${picture(x, b, true)}${x.photo && !isLocalPhoto(x) ? "" : `<p>${x.photo ? "상품 사진 출처: " : "상품 사진은 "}<a href="${x.source}" target="_blank" rel="noopener noreferrer" title="새창">공식 페이지</a>${x.photo ? "" : "에서 확인해 주세요."}</p>`}</div>
          <div class="detail-info">
            <p class="eyebrow">${label(x)}</p>
            <h1><span lang="en">${esc(x.en)}</span><small>${esc(x.ko)}</small></h1>
            <strong>${x.desc}</strong>
            <p>${x.story}</p>
            <dl class="taste">
${[["종류", CATEGORIES[x.kind]], ["비건", x.vegan ? "예" : "아니요"], ["맛 계열", familyText(x)], ["씹히는 재료", x.bits || "표기 없음"]].map(([k, v]) => `              <div><dt>${k}</dt><dd>${v}</dd></div>`).join("\n")}
            </dl>
            <dl class="facts">
              <div><dt>원재료</dt><dd>${x.ingredients.replace(/\*/g, "&#8288;*&#8288;").replace(/\n/g, "<br>")}</dd></div>
              <div><dt>알레르기</dt><dd>${x.allergens.join(", ")}</dd></div>
              <div><dt>출처</dt><dd><a href="${x.source}" target="_blank" rel="noopener noreferrer" title="새창">Earnest Ice Cream 공식 상품 페이지</a></dd></div>
            </dl>
            <div class="actions"><button type="button" class="btn fav-text" data-fav="${x.id}" aria-pressed="false">즐겨찾기</button><a href="${b}flavours.html" class="btn">목록 보기</a></div>
            <p class="example-note">${stockNote(MENU)} 원재료와 알레르기는 공식 표기를 번역한 것이며, 모든 제품은 견과류와 글루텐을 다루는 같은 주방에서 만듭니다. 알레르기가 있다면 구매 전에 반드시 매장이나 공식 페이지에서 확인하세요.</p>
          </div>
        </div>
      </div>
    </article>

    <section class="band">
      <div class="wrap">
        ${heading("비슷한 취향이라면", "You May Also Like")}
        <ul class="flavour-grid three">
${related(x, 3).map((y) => card(y, b)).join("\n")}
        </ul>
        <nav class="pager" aria-label="다른 맛 보기"><a href="${b}flavours/${prev.id}.html" rel="prev"><span>이전 맛</span>${esc(prev.ko)}</a><a href="${b}flavours/${next.id}.html" rel="next"><span>다음 맛</span>${esc(next.ko)}</a></nav>
      </div>
    </section>`,
  };
};
