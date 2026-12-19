// 서브페이지 기능: 즐겨찾기, 검색/필터/정렬, 취향 테스트, 문의 내용 복사
document.addEventListener("DOMContentLoaded", () => {
  const { LOCAL, FLAVOURS, nameTile, picture, byId, inCategory, label, familyText, card } = window.Earnest;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const base = document.body.dataset.base || "";
  const refreshAos = () => window.AOS?.refresh();

  /* 로컬 미리보기: 내려받은 상품 사진을 표시하고, 파일이 없으면 상품명으로 되돌림 */
  if (LOCAL) {
    document.addEventListener("error", (e) => {
      const id = e.target.dataset?.photo;
      if (id) e.target.outerHTML = nameTile(byId(id));
    }, true);
    $$(".name-tile[data-photo]").forEach((el) => {
      el.outerHTML = picture(byId(el.dataset.photo), base, Boolean(el.closest(".detail-art")));
    });
  }

  /* 즐겨찾기 (LocalStorage) */
  const KEY = "earnest:favourites";
  let favs = [];
  const load = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      favs = Array.isArray(saved) ? [...new Set(saved)].filter(byId) : [];
    } catch { /* 저장소를 쓸 수 없으면 현재 화면의 목록을 유지 */ }
  };
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(favs)); } catch { /* 위와 동일 */ }
  };
  const paintFavs = () => $$("[data-fav]").forEach((b) =>
    b.setAttribute("aria-pressed", String(favs.includes(b.dataset.fav))));

  const favGrid = $("#fav-grid");
  const renderFavs = () => {
    if (!favGrid) return;
    favGrid.innerHTML = favs.map((id) => card(byId(id), base, "h2")).join("");
    $("#favourites .result-count").textContent = favs.length ? `${favs.length}가지 상품을 담았습니다` : "";
    $("#fav-empty").hidden = favs.length > 0;
    $("#fav-clear").hidden = favs.length === 0;
  };
  const syncFavs = () => { renderFavs(); paintFavs(); };

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-fav]");
    if (!b) return;
    load();
    const id = b.dataset.fav;
    favs = favs.includes(id) ? favs.filter((x) => x !== id) : [...favs, id];
    save();
    syncFavs();
    // 목록에서 카드가 사라져도 키보드 초점이 남도록
    if (favGrid) ($("[data-fav]", favGrid) || $("#fav-empty a")).focus();
  });
  $("#fav-clear")?.addEventListener("click", () => {
    favs = [];
    save();
    syncFavs();
    $("#fav-empty a").focus();
  });
  const reload = () => { load(); syncFavs(); };
  window.addEventListener("storage", (e) => { if (e.key === KEY) reload(); });
  window.addEventListener("pageshow", (e) => { if (e.persisted) reload(); });
  reload();

  /* 주소의 쿼리에 상태를 남겨 새로고침과 뒤로 가기에서 복원 */
  const setParams = (values) => {
    const u = new URL(location.href);
    Object.entries(values).forEach(([k, v]) => (v ? u.searchParams.set(k, v) : u.searchParams.delete(k)));
    if (u.href !== location.href) history.replaceState(null, "", u);
  };

  /* 검색, 필터, 정렬 */
  const grid = $("#grid");
  if (grid) {
    const q = $("#q"), sort = $("#sort"), chips = $$(".chip");
    const cards = new Map($$(".flavour-card", grid).map((el) => [el.dataset.id, el]));
    const norm = (s) => s.toLowerCase().replace(/\s+/g, "");
    const text = new Map(FLAVOURS.map((x) => [x.id, norm([x.ko, x.en, x.desc, label(x), familyText(x), x.ingredients].join(" "))]));
    let cat = "";

    const apply = () => {
      const words = q.value.trim().split(/\s+/).map(norm).filter(Boolean);
      const hits = FLAVOURS.filter((x) => inCategory(x, cat) && words.every((w) => text.get(x.id).includes(w)));
      if (sort.value === "name") hits.sort((a, b) => a.ko.localeCompare(b.ko, "ko"));
      else if (sort.value === "en") hits.sort((a, b) => a.en.localeCompare(b.en, "en"));
      const shown = new Set(hits.map((x) => x.id));
      cards.forEach((el, id) => { el.hidden = !shown.has(id); });
      hits.forEach((x) => grid.append(cards.get(x.id)));
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.cat === cat)));
      $(".result-count").textContent = `${hits.length}가지 상품`;
      $("#no-result").hidden = hits.length > 0;
      setParams({ q: q.value.trim(), cat, sort: sort.value });
      refreshAos();
    };

    q.addEventListener("input", apply);
    sort.addEventListener("change", apply);
    chips.forEach((c) => c.addEventListener("click", () => { cat = c.dataset.cat; apply(); }));
    $(".finder").addEventListener("submit", (e) => { e.preventDefault(); apply(); });
    $("#reset").addEventListener("click", () => { q.value = ""; cat = ""; sort.value = ""; apply(); q.focus(); });

    const p = new URLSearchParams(location.search);
    q.value = p.get("q") || "";
    cat = chips.some((c) => c.dataset.cat === p.get("cat")) ? p.get("cat") : "";
    sort.value = p.get("sort") || "";
    if (sort.selectedIndex < 0) sort.value = "";
    apply();
  }

  /* 취향 테스트 */
  const quiz = $(".quiz");
  if (quiz) {
    const names = ["first", "texture", "kind", "milk"];
    const FIRST = [["chocolate", "cookie"], ["fruit", "mint"], ["tea", "coffee", "spice", "caramel", "vanilla"]];
    const result = $(".quiz-result");

    // 답과 맞는 조건에 점수를 주고 높은 순서로 3가지. 비건을 고르면 비건 상품만 추천합니다.
    const recommend = ([first, texture, kind, milk]) => {
      const score = (x) => 3 * x.families.filter((k) => FIRST[first].includes(k)).length / x.families.length
        + (texture === 2 || (texture === 1) === Boolean(x.bits) ? 1 : 0)
        + (kind === 2 || (kind === 1) === (x.kind === "sandwich") ? 1.5 : 0);
      return FLAVOURS.filter((x) => milk === 0 || x.vegan)
        .map((x) => [score(x), x]).sort((a, b) => b[0] - a[0]).slice(0, 3).map(([, x]) => x);
    };
    const show = (answers) => {
      $("ul", result).innerHTML = recommend(answers).map((x) => card(x, base, "h4")).join("");
      result.hidden = false;
      paintFavs();
      refreshAos();
    };

    quiz.addEventListener("submit", (e) => {
      e.preventDefault();
      const answers = names.map((n) => Number(quiz.elements[n].value));
      show(answers);
      setParams({ taste: answers.join("") });
      result.focus({ preventScroll: true });
      result.scrollIntoView({ block: "start" });
    });

    const saved = new URLSearchParams(location.search).get("taste");
    if (/^[0-2]{3}[01]$/.test(saved || "")) {
      const answers = [...saved].map(Number);
      names.forEach((n, i) => { quiz.elements[n].value = String(answers[i]); });
      show(answers);
    }
  }

  /* 협업 문의: 전송하지 않고 내용만 복사 */
  const form = $(".inquiry-form");
  if (form) {
    const { name, topic, message } = form.elements;
    const note = $(".form-note", form);
    const question = new URLSearchParams(location.search).get("question");
    if (question) message.value = question.slice(0, 1500);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        await navigator.clipboard.writeText(`[${topic.value}] ${name.value.trim()}\n\n${message.value}`);
        note.textContent = "복사했습니다. 제작자의 웹사이트나 GitHub에서 붙여 넣어 전해 주세요.";
      } catch {
        message.select();
        note.textContent = "자동 복사가 막혀 있습니다. 선택된 내용을 직접 복사해 주세요.";
      }
    });
  }
});
