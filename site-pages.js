document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".mobile-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");
  const closeMenuButton = document.querySelector(".close-menu");

  function getMenuFocusables() {
    return [...mobileMenu.querySelectorAll('a[href], button:not([disabled])')]
      .filter((element) => element.getClientRects().length > 0);
  }

  function setMenuOpen(isOpen) {
    mobileMenu.classList.toggle("open", isOpen);
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    document.body.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      setTimeout(() => {
        if (mobileMenu.classList.contains("open")) closeMenuButton.focus();
      }, 0);
    } else {
      menuToggle.focus();
    }
  }

  menuToggle.addEventListener("click", () => {
    setMenuOpen(!mobileMenu.classList.contains("open"));
  });
  closeMenuButton.addEventListener("click", () => {
    setMenuOpen(false);
    menuToggle.focus();
  });
  mobileMenu.addEventListener("click", (event) => {
    if (event.target === mobileMenu) setMenuOpen(false);
  });
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileMenu.classList.contains("open")) {
      setMenuOpen(false);
      return;
    }

    if (event.key === "Tab" && mobileMenu.classList.contains("open")) {
      const focusables = getMenuFocusables();
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;

      if (!mobileMenu.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
  window.addEventListener("scroll", () => {
    header.classList.toggle("is-scrolled", window.scrollY > 20);
  }, { passive: true });
  header.classList.toggle("is-scrolled", window.scrollY > 20);
});
