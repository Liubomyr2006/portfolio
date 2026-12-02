import { zodiacSigns, starPatterns } from "../data/zodiacSigns.js";
import { interfaceText } from "../data/translations.js";
import { $ } from "../utils/dom.js";

export function initZodiacExplorer({ getLocale }) {
  const zodiacGrid = $("#zodiac-grid");
  const constellationCard = $("#constellation-card");

  let activeZodiacIndex = 0;

  function getLanguageIndex() {
    return getLocale() === "en" ? 1 : 0;
  }

  function drawConstellation(index) {
    const pattern = starPatterns[index];
    const visual = constellationCard?.querySelector(".constellation-visual");

    if (!pattern || !visual) return;

    const points = pattern.stars
      .map(
        ([x, y]) =>
          `<circle cx="${x}" cy="${y}" r="2.5" />`
      )
      .join("");

    const lines = pattern.lines
      .map(([start, end]) => {
        const [x1, y1] = pattern.stars[start];
        const [x2, y2] = pattern.stars[end];

        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" />`;
      })
      .join("");

    visual.querySelector("svg")?.remove();

    visual.insertAdjacentHTML(
      "afterbegin",
      `<svg viewBox="0 0 100 100" aria-hidden="true">
        ${lines}
        ${points}
      </svg>`
    );
  }

  function selectZodiac(index) {
    if (index < 0 || index >= zodiacSigns.length) return;

    activeZodiacIndex = index;

    const sign = zodiacSigns[index];
    const languageIndex = getLanguageIndex();
    const translations = interfaceText[getLocale()];

    const name = sign.names[languageIndex];
    const date = sign.dates[languageIndex];
    const constellation = sign.constellations[languageIndex];
    const fact = sign.facts[languageIndex];

    zodiacGrid?.querySelectorAll("[data-zodiac]").forEach((button) => {
      const isActive = Number(button.dataset.zodiac) === index;

      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    if (!constellationCard) return;

    constellationCard.innerHTML = `
      <div class="constellation-card-top">
        <span>${translations.zodiacSign}</span>
        <span>${String(index + 1).padStart(2, "0")} / 12</span>
      </div>

      <div class="constellation-visual">
        <span>${sign.symbol}</span>
      </div>

      <p class="constellation-sign-label">
        ${translations.constellation}
      </p>

      <h3>${name}</h3>

      <div class="constellation-name-row">
        <span>${translations.constellation}</span>
        <strong>${constellation}</strong>
      </div>

      <p class="constellation-fact">${fact}</p>

      <p class="constellation-date">${date}</p>

      <p class="star-map-label">${translations.starMap}</p>
    `;

    drawConstellation(index);
  }

  function renderZodiac() {
    if (!zodiacGrid) return;

    const languageIndex = getLanguageIndex();

    zodiacGrid.innerHTML = zodiacSigns
      .map((sign, index) => {
        const isActive = index === activeZodiacIndex;

        return `
          <button
            class="zodiac-tile ${isActive ? "is-active" : ""}"
            type="button"
            data-zodiac="${index}"
            aria-pressed="${isActive}"
          >
            <span class="zodiac-symbol">${sign.symbol}</span>

            <span class="zodiac-tile-copy">
              <strong>${sign.names[languageIndex]}</strong>
              <small>${sign.dates[languageIndex]}</small>
            </span>

            <span class="zodiac-arrow" aria-hidden="true">↗</span>
          </button>
        `;
      })
      .join("");

    zodiacGrid.querySelectorAll("[data-zodiac]").forEach((button) => {
      button.addEventListener("click", () => {
        selectZodiac(Number(button.dataset.zodiac));
      });
    });

    selectZodiac(activeZodiacIndex);
  }

  renderZodiac();

  return {
    renderZodiac,
    refresh: renderZodiac,
    selectZodiac,
    getActiveZodiacIndex: () => activeZodiacIndex,
  };
}
