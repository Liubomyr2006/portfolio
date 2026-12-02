import { planets, planetIds } from "../data/planets.js";
import { planetFacts } from "../data/planetFacts.js";
import { $ } from "../utils/dom.js";

export function initPlanetExplorer({ getLocale }) {
  const name = $("#planet-name");
  const category = $("#planet-category");
  const number = $("#planet-number");
  const description = $("#planet-description");
  const distance = $("#planet-distance");
  const year = $("#planet-year");
  const moons = $("#planet-moons");
  const order = $("#planet-order");
  const symbol = $("#planet-symbol");

  let activeIndex = 0;

  //назви на кнопках табів правильні до мови яка вибрана
  function updateNavLabels() {
    document.querySelectorAll(".planet-tab").forEach((button) => {
      const id = button.dataset.planet;
      const label = button.querySelector("span");
      const facts = planetFacts[getLocale()]?.[id];

      if (label && facts) {
        label.textContent = facts.name;
      }
    });
  }

  function selectPlanet(id) {
    const index = planetIds.indexOf(id);

    if (index === -1) return;

    activeIndex = index;

    const planet = planets[index];
    const facts = planetFacts[getLocale()]?.[id];

    if (!facts) return;

    name.textContent = facts.name;
    category.textContent = facts.category;
    number.textContent = planet.number;
    description.textContent = facts.description;
    distance.textContent = facts.distance;
    year.textContent = facts.year;
    moons.textContent = facts.moons;
    order.textContent = facts.order;
    symbol.textContent = planet.symbol;

    symbol.classList.toggle("sun-symbol", id === "sun");
    symbol.style.setProperty("--planet-color", planet.color);

    //Переклад табів
    updateNavLabels();

    document.querySelectorAll("[data-planet]").forEach((button) => {
      const isActive = button.dataset.planet === id;

      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  function nextPlanet() {
    const nextIndex = (activeIndex + 1) % planets.length;
    selectPlanet(planetIds[nextIndex]);
  }

  function previousPlanet() {
    const previousIndex =
      (activeIndex - 1 + planets.length) % planets.length;

    selectPlanet(previousIndex < 0 ? planetIds[planets.length - 1] : planetIds[previousIndex]);
  }

  document.querySelectorAll("[data-planet]").forEach((button) => {
    button.addEventListener("click", () => {
      selectPlanet(button.dataset.planet);
    });
  });

  $("#next-planet")?.addEventListener("click", nextPlanet);
  $("#previous-planet")?.addEventListener("click", previousPlanet);

  selectPlanet(planetIds[0]);

  return {
    selectPlanet,
    nextPlanet,
    previousPlanet,
    getActivePlanetId: () => planetIds[activeIndex],
  };
}