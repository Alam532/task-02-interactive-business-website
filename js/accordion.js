(() => {
  document.querySelectorAll("[data-accordion]").forEach((accordion) => {
    const triggers = Array.from(accordion.querySelectorAll(".accordion-trigger"));
    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const currentlyOpen = trigger.getAttribute("aria-expanded") === "true";
        triggers.forEach((item) => {
          const panel = document.getElementById(item.getAttribute("aria-controls"));
          const shouldOpen = item === trigger && !currentlyOpen;
          item.setAttribute("aria-expanded", String(shouldOpen));
          if (!panel) return;
          panel.hidden = false;
          panel.style.height = shouldOpen ? "0px" : `${panel.scrollHeight}px`;
          panel.style.transition = "height 220ms ease";
          if (shouldOpen) {
            requestAnimationFrame(() => { panel.style.height = `${panel.scrollHeight}px`; });
            panel.addEventListener("transitionend", () => {
              if (item.getAttribute("aria-expanded") === "true") panel.style.height = "auto";
            }, { once: true });
          } else {
            requestAnimationFrame(() => { panel.style.height = "0px"; });
            panel.addEventListener("transitionend", () => {
              if (item.getAttribute("aria-expanded") === "false") {
                panel.hidden = true;
                panel.style.removeProperty("height");
                panel.style.removeProperty("transition");
              }
            }, { once: true });
          }
        });
      });
    });
  });
})();