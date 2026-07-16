/* =========================================================
   YOUR NAME — Marketer Portfolio
   스크롤 인터랙션. 의존성 없음.
   ========================================================= */
(function () {
  "use strict";

  var root = document.documentElement;

  // CSS의 초기 숨김 규칙은 이 클래스 아래에서만 동작합니다.
  // 이 스크립트가 실행되지 않으면 콘텐츠는 숨겨지지 않고 그대로 보입니다.
  root.classList.add("js-enabled");

  // IntersectionObserver 미지원 브라우저에서는 전부 즉시 노출
  if (!("IntersectionObserver" in window)) {
    root.classList.remove("js-enabled");
    return;
  }

  /* ---------- 히어로 순차 등장 ---------- */
  var hero = document.querySelector(".hero");
  if (hero) {
    // 첫 페인트 이후에 붙여야 transition이 실제로 재생됩니다.
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        hero.classList.add("is-in");
      });
    });
  }

  /* ---------- 스크롤 진입 페이드업 (요소당 1회) ---------- */
  var revealObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target); // 재실행 방지
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  document.querySelectorAll(".reveal").forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ---------- 네비게이션 배경 전환 ---------- */
  var nav = document.getElementById("nav");
  var sentinel = document.getElementById("top");
  if (nav && sentinel) {
    // 스크롤 이벤트 대신 히어로 상단을 관찰해 리플로우를 피합니다.
    new IntersectionObserver(
      function (entries) {
        nav.classList.toggle("is-stuck", !entries[0].isIntersecting);
      },
      { rootMargin: "-80px 0px 0px 0px" }
    ).observe(sentinel);
  }

  /* ---------- 푸터 연도 ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
