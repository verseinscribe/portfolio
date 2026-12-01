(()=> {
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const menuButton = $("#menu-toggle");
  const nav = $("#site-nav");

  if (menuButton && nav) {
    const closeMenu = () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    };
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    $$("a", nav).forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("click", event => {
      if (nav.classList.contains("is-open") && !nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
    window.addEventListener("resize", () => { if (window.innerWidth > 720) closeMenu(); });
  }

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  const readingLine = $("#reading-line");
  const updateReadingLine = () => {
    if (!readingLine) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    readingLine.style.width = (Math.min(1, Math.max(0, progress)) * 100) + "%";
  };
  window.addEventListener("scroll", updateReadingLine, { passive: true });
  updateReadingLine();

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = $$(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  const copyButton = $("#copy-email");
  if (copyButton) {
    const original = copyButton.innerHTML;
    copyButton.addEventListener("click", async () => {
      const email = copyButton.dataset.email;
      try {
        if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
        await navigator.clipboard.writeText(email);
        copyButton.innerHTML = "<span>EMAIL COPIED</span><b>✓</b>";
        copyButton.setAttribute("aria-label", "Email address copied");
        window.setTimeout(() => { copyButton.innerHTML = original; copyButton.removeAttribute("aria-label"); }, 1800);
      } catch {
        window.location.href = "mailto:" + email;
      }
    });
  }
})();