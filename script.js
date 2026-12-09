/* ==========================================================
   LOST ISLANDS — script.js
   ========================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. MENU MOBILE ---------- */
  const menuToggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("menu");

  function setMenu(open) {
    if (!menuToggle || !menu) return;
    menu.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  }

  if (menuToggle && menu) {
    // Abre/fecha ao clicar no botão
    menuToggle.addEventListener("click", function () {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenu(!isOpen);
    });

    // Fecha ao clicar em um link do menu
    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    // Fecha com a tecla Esc
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMenu(false);
        menuToggle.focus();
      }
    });

    // Fecha se a tela voltar para o tamanho de desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  /* ---------- 2. LINK ATIVO NO MENU ---------- */
  const navLinks = document.querySelectorAll(".nav a[href^='#']");
  const sectionsById = new Map();

  navLinks.forEach(function (link) {
    const id = link.getAttribute("href").slice(1);
    const section = document.getElementById(id);
    if (section) sectionsById.set(id, link);
  });

  if ("IntersectionObserver" in window && sectionsById.size) {
    const activeObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (l) { l.classList.remove("is-active"); });
          const link = sectionsById.get(entry.target.id);
          if (link) link.classList.add("is-active");
        });
      },
      // Considera "ativa" a seção que cruza a faixa do meio da tela
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sectionsById.forEach(function (_link, id) {
      activeObserver.observe(document.getElementById(id));
    });
  }

  /* ---------- 3. ANIMAÇÃO AO ROLAR (opcional) ---------- */
  // Só ativa se o navegador suporta e a pessoa não pediu menos movimento.
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    root.classList.add("js-ready");

    const items = document.querySelectorAll(".card, .timeline-item, .highlight, .block, .mysteries details");
    items.forEach(function (el) { el.classList.add("reveal"); });

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add("is-visible");
          observer.unobserve(el);

          // Depois da animação, remove as classes para não atrapalhar o hover dos cards
          setTimeout(function () {
            el.classList.remove("reveal", "is-visible");
          }, 600);
        });
      },
      { threshold: 0.12 }
    );

    items.forEach(function (el) { revealObserver.observe(el); });
  }
})();
