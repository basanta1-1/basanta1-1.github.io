"use strict";

// Japanese / English switch. The choice is remembered in this browser.
(function () {
  const root = document.documentElement;
  const buttons = document.querySelectorAll("[data-set-lang]");

  function setLanguage(lang) {
    root.dataset.lang = lang;
    root.lang = lang;
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.setLang === lang));
    });
    try {
      localStorage.setItem("lang", lang);
    } catch (error) {
      // Storage can be unavailable (private mode); the switch still works.
    }
  }

  let saved = null;
  try {
    saved = localStorage.getItem("lang");
  } catch (error) {
    saved = null;
  }

  if (saved === "ja" || saved === "en") {
    setLanguage(saved);
  } else if (!navigator.language.toLowerCase().startsWith("ja")) {
    // Visitors whose browser isn't set to Japanese see English first.
    setLanguage("en");
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.setLang));
  });
})();
