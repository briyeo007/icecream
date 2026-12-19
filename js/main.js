// main.js (모바일 + 768만)
document.addEventListener("DOMContentLoaded", () => {
  const btn  = document.querySelector("button.menu-toggle");
  const menu = document.querySelector("header .menu-container");
  const nav  = menu?.querySelector("nav");

  // 스크롤 애니메이션 (모션 줄이기 설정 시 끔)
  window.AOS?.init({ disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches });

  if (btn && menu && nav) {
    // Esc 키로 메뉴 닫기
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("active")) {
        btn.click();
        btn.focus();
      }
    });

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const isActive = menu.classList.toggle("active");
      btn.setAttribute("aria-expanded", isActive);

      if (isActive) {
        // 👉 오른쪽에서 부드럽게 열림
        nav.animate(
          [{ transform: "translateX(100%)" }, { transform: "translateX(0)" }],
          { duration: 400, easing: "cubic-bezier(0.25, 1, 0.5, 1)", fill: "forwards" }
        );
      } else {
        // 👈 오른쪽으로 부드럽게 닫힘
        nav.animate(
          [{ transform: "translateX(0)" }, { transform: "translateX(100%)" }],
          { duration: 400, easing: "cubic-bezier(0.25, 1, 0.5, 1)", fill: "forwards" }
        );
        document.body.style.overflow = "";
      }
    });

    // ✅ 메뉴 안 링크 클릭 시 닫힘
    nav.addEventListener("click", (e) => {
      const link = e.target.closest("a");
      // 데스크톱 메뉴(항상 열림)에서는 닫힘 애니메이션을 실행하지 않음
      if (link && menu.classList.contains("active")) {
        menu.classList.remove("active");
        btn.setAttribute("aria-expanded", "false");
        nav.animate(
          [{ transform: "translateX(0)" }, { transform: "translateX(100%)" }],
          { duration: 400, easing: "cubic-bezier(0.25, 1, 0.5, 1)", fill: "forwards" }
        );
        document.body.style.overflow = "";
      }
    });
  }

  // ✅ 아래는 스와이퍼 (메인 페이지에서만 사용)
  if (!window.Swiper) return;

  new Swiper("#commitment .swiper", {
    slidesPerView: "auto",
    centeredSlides: true,
    loop: false,
    spaceBetween: 16,
    pagination: { el: "#commitment .swiper-pagination", clickable: true },
    navigation: {
      addIcons: false,
      nextEl: "#commitment .swiper-button-next",
      prevEl: "#commitment .swiper-button-prev",
    },
  });

new Swiper("#picks .picks-swiper", {
  slidesPerView: 1,
  loop: false,
  spaceBetween: 16,
  centeredSlides: false,

  // ✅ 한 화면에 다 보여도 점 강제 유지
  watchOverflow: false,
  allowTouchMove: true,

  navigation: {
    addIcons: false,
    nextEl: "#picks .swiper-button-next",
    prevEl: "#picks .swiper-button-prev",
  },
  pagination: {
    el: "#picks .swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    768: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 17,
    },
    1600: {
      slidesPerView: 3,
      spaceBetween: 80,
    }
  },
});



  new Swiper(".instagram-swiper", {
    slidesPerView: 1,
    loop: false,
    spaceBetween: 16,
    centeredSlides: false,
     watchOverflow: false,
  allowTouchMove: true,

    navigation: {
      addIcons: false,
      nextEl: "#instagram .swiper-button-next",
      prevEl: "#instagram .swiper-button-prev",
    },
  breakpoints: {
    768: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: { 
      slidesPerView: 3, 
      spaceBetween: 24 
    },
    1600: {
      slidesPerView: 4,
      spaceBetween: 1
    }
  },
});
});
