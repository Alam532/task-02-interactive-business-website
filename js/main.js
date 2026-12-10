(() => {
  const root = document.documentElement;
  const storedTheme = localStorage.getItem("asterline-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = storedTheme || (prefersDark ? "dark" : "light");

  function applyTheme(theme) {
    root.dataset.theme = theme;
    document.querySelectorAll(".theme-toggle").forEach((button) => {
      const dark = theme === "dark";
      button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
      const icon = button.querySelector(".theme-icon");
      if (icon) icon.textContent = dark ? "☀" : "☾";
    });
  }

  applyTheme(initialTheme);
  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      localStorage.setItem("asterline-theme", nextTheme);
      applyTheme(nextTheme);
    });
  });

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");
  function closeMenu() {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
    navigation.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }
  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
      navigation.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    });
    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) closeMenu();
    });
  }

  const topButton = document.querySelector(".back-to-top");
  if (topButton) {
    const updateTopButton = () => topButton.classList.toggle("is-visible", window.scrollY > 420);
    window.addEventListener("scroll", updateTopButton, { passive: true });
    updateTopButton();
    topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  const typewriter = document.querySelector(".typewriter");
  if (typewriter) {
    const phrases = (typewriter.dataset.words || "").split(",").filter(Boolean);
    let phraseIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    const type = () => {
      const phrase = phrases[phraseIndex] || "";
      characterIndex += deleting ? -1 : 1;
      typewriter.textContent = phrase.slice(0, characterIndex);
      let delay = deleting ? 38 : 75;
      if (!deleting && characterIndex === phrase.length) {
        deleting = true;
        delay = 1450;
      } else if (deleting && characterIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 300;
      }
      window.setTimeout(type, delay);
    };
    if (phrases.length) window.setTimeout(type, 450);
  }

  const counters = document.querySelectorAll(".counter");
  if (counters.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const counter = entry.target;
        const target = Number(counter.dataset.target);
        const start = performance.now();
        const duration = 1400;
        const animate = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          counter.textContent = String(Math.round(target * eased));
          if (progress < 1) window.requestAnimationFrame(animate);
        };
        window.requestAnimationFrame(animate);
        currentObserver.unobserve(counter);
      });
    }, { threshold: 0.45 });
    counters.forEach((counter) => observer.observe(counter));
  } else {
    counters.forEach((counter) => { counter.textContent = counter.dataset.target || "0"; });
  }

  const projectDetails = {
    lumen: { title: "Lumen Coffee Co.", category: "BRANDING · WEB", description: "A warmer, more distinctive identity and a welcoming digital storefront helped Lumen turn its everyday coffee ritual into an experience customers love." },
    northstar: { title: "Northstar Finance", category: "UI/UX · WEB", description: "We transformed a complex financial journey into a clear, calm product experience that helps people feel confident about their next step." },
    fieldwork: { title: "Fieldwork Collective", category: "BRANDING", description: "A grounded identity and flexible toolkit gave this community of growers a fresh way to tell its story and connect with more people." },
    morrow: { title: "Morrow Health", category: "UI/UX", description: "A gentle, human-centered wellness experience designed to make daily check-ins feel approachable, personal, and easy to keep up." },
    form: { title: "Form Studio", category: "WEB", description: "A considered digital home for an independent interiors studio, pairing expressive art direction with a simple path from inspiration to inquiry." },
    goodday: { title: "Goodday Market", category: "BRANDING · UI/UX", description: "A cheerful identity and intuitive shopping experience helped a neighborhood market bring its community-first service online." }
  };
  const projectModal = document.querySelector(".project-modal");
  if (projectModal) {
    const closeButton = projectModal.querySelector(".modal-close");
    document.querySelectorAll(".project-open").forEach((button) => {
      button.addEventListener("click", () => {
        const details = projectDetails[button.dataset.project];
        const sourceArt = button.querySelector(".project-art");
        const modalArt = projectModal.querySelector(".modal-art");
        modalArt.replaceChildren(sourceArt.cloneNode(true));
        projectModal.querySelector(".modal-category").textContent = details.category;
        projectModal.querySelector("#modal-title").textContent = details.title;
        projectModal.querySelector(".modal-description").textContent = details.description;
        projectModal.showModal();
      });
    });
    closeButton.addEventListener("click", () => projectModal.close());
    projectModal.addEventListener("click", (event) => {
      if (event.target === projectModal) projectModal.close();
    });
  }

  const filterButtons = document.querySelectorAll(".filter-button");
  const projectCards = document.querySelectorAll(".portfolio-card");
  if (filterButtons.length && projectCards.length) {
    const emptyMessage = document.querySelector(".filter-empty");
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        button.parentElement.querySelectorAll(".filter-button").forEach((item) => {
          const selected = item === button;
          item.classList.toggle("active", selected);
          item.setAttribute("aria-pressed", String(selected));
        });
        let visibleCount = 0;
        projectCards.forEach((card) => {
          const categories = card.dataset.category.split(" ");
          const visible = filter === "all" || categories.includes(filter);
          card.hidden = !visible;
          if (visible) visibleCount += 1;
        });
        if (emptyMessage) emptyMessage.hidden = visibleCount > 0;
      });
    });
  }
})();