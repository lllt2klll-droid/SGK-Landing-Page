(() => {
  "use strict";

  const config = window.SITE_CONFIG || {};

  const setText = (selector, value) => {
    if (!value) return;
    document.querySelectorAll(selector).forEach((element) => {
      element.textContent = value;
    });
  };

  setText("[data-site-version]", config.version);
  setText("[data-site-release-date]", config.releaseDate);
  setText("[data-site-file-size]", config.fileSize);
  setText("[data-site-sha256]", config.sha256);

  document.querySelectorAll('[data-link="app"]').forEach((link) => {
    if (!config.appUrl) return;
    try {
      const url = new URL(config.appUrl, window.location.href);
      const hash = link.getAttribute("data-link-hash");
      if (hash) url.hash = hash;
      link.href = url.href;
    } catch {
      link.href = config.appUrl;
    }
  });

  document.querySelectorAll('[data-link="release"]').forEach((link) => {
    if (config.releaseUrl) link.href = config.releaseUrl;
  });

  // Nút tải chính ưu tiên bản Setup (cài đặt, có shortcut Desktop + icon).
  document.querySelectorAll('[data-link="portable"]').forEach((link) => {
    const url = config.setupUrl || config.portableUrl;
    if (url) link.href = url;
  });

  const changelog = document.querySelector("[data-changelog]");
  if (changelog && Array.isArray(config.changelog) && config.changelog.length) {
    changelog.replaceChildren(
      ...config.changelog.map((entry) => {
        const item = document.createElement("li");
        item.textContent = entry;
        return item;
      }),
    );
  }

  const menuToggle = document.querySelector(".site-menu-toggle");
  const navigation = document.getElementById("site-nav");

  const setMenuOpen = (open) => {
    if (!menuToggle || !navigation) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
    navigation.classList.toggle("is-open", open);
  };

  menuToggle?.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  navigation?.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuOpen(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) setMenuOpen(false);
  });

  const revealTargets = [...document.querySelectorAll("[data-reveal]")];
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    revealTargets.forEach((target) => target.classList.add("site-reveal", "is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          target.classList.add("is-visible");
          currentObserver.unobserve(target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );

    revealTargets.forEach((target) => {
      target.classList.add("site-reveal");
      observer.observe(target);
    });
  }
})();
