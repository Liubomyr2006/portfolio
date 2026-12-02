import { interfaceText } from "../data/translations.js";

export function initLanguage({ onLocaleChange = () => {} } = {}) {
  let locale = "uk";

  function setLocale(nextLocale) {
    if (!interfaceText[nextLocale]) return;

    locale = nextLocale;
    document.documentElement.lang = locale;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      const translation = interfaceText[locale][key];

      if (translation !== undefined) {
        element.innerHTML = translation;
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      const key = element.dataset.i18nAria;
      const translation = interfaceText[locale][key];

      if (translation !== undefined) {
        element.setAttribute("aria-label", translation);
      }
    });

    document.querySelectorAll("[data-locale]").forEach((button) => {
      const isActive = button.dataset.locale === locale;

      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    //кажу app.js про зміну мови
    onLocaleChange(locale);
  }

  //оброблення перемикання мови
  document.querySelectorAll("[data-locale]").forEach((button) => {
    button.addEventListener("click", () => {
      setLocale(button.dataset.locale);
    });
  });

  setLocale(locale);

  return {
    setLocale,
    getLocale: () => locale,
  };
}
