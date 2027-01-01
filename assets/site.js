(() => {
  "use strict";

  const STORAGE_KEY = "koine-theme";
  const VALID = ["system", "light", "dark"];
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function readChoice() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return VALID.includes(value) ? value : "system";
    } catch (_) {
      return "system";
    }
  }

  function applyTheme(choice) {
    const dark = choice === "dark" || (choice === "system" && darkQuery.matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }

  let choice = readChoice();
  applyTheme(choice);
  darkQuery.addEventListener("change", () => {
    if (choice === "system") applyTheme(choice);
  });

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");
    const menu = document.querySelector(".theme-menu");
    const buttons = Array.from(document.querySelectorAll(".theme-menu [data-theme-choice]"));

    function updateMenu() {
      for (const button of buttons) {
        button.setAttribute("aria-checked", String(button.dataset.themeChoice === choice));
      }
    }

    function closeMenu() {
      if (!menu || !toggle) return;
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    }

    if (toggle && menu) {
      toggle.addEventListener("click", (event) => {
        event.stopPropagation();
        const opening = menu.hidden;
        menu.hidden = !opening;
        toggle.setAttribute("aria-expanded", String(opening));
        if (opening) updateMenu();
      });

      for (const button of buttons) {
        button.addEventListener("click", () => {
          choice = button.dataset.themeChoice;
          try {
            localStorage.setItem(STORAGE_KEY, choice);
          } catch (_) {
            // Keep the choice for this page view.
          }
          applyTheme(choice);
          updateMenu();
          closeMenu();
          toggle.focus();
        });
      }

      document.addEventListener("click", (event) => {
        if (!menu.hidden && !menu.contains(event.target) && event.target !== toggle) closeMenu();
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !menu.hidden) {
          closeMenu();
          toggle.focus();
        }
      });
    }

    updateMenu();

    const languageLinks = Array.from(document.querySelectorAll(".languages a[lang]"));
    if (languageLinks.length) {
      const carryHash = () => {
        let id = "";
        try {
          id = decodeURIComponent(location.hash.slice(1));
        } catch (_) {
          id = "";
        }
        const hash = id && document.getElementById(id) ? location.hash : "";
        for (const link of languageLinks) {
          link.setAttribute("href", link.getAttribute("href").split("#")[0] + hash);
        }
      };
      carryHash();
      window.addEventListener("hashchange", carryHash);
    }
  });
})();
