import { initPlanetExplorer } from "./modules/planetExplorer.js";
import { initZodiacExplorer } from "./modules/zodiacExplorer.js";
import { initLanguage } from "./modules/language.js";
import { initAnimations } from "./modules/animations.js";

function initApp() {
  console.log("Tiny Orbit is initializing...");

  try {
    let locale = "uk";

    const planetExplorer = initPlanetExplorer({
      getLocale: () => locale,
    });

    const zodiacExplorer = initZodiacExplorer({
      getLocale: () => locale,
    });

    const animations = initAnimations({
      getLocale: () => locale,
    });

    const language = initLanguage({
      onLocaleChange: (nextLocale) => {
        locale = nextLocale;

        // інтерфейс при переключені мови
        planetExplorer.selectPlanet(planetExplorer.getActivePlanetId());
        zodiacExplorer.renderZodiac();
        animations.updateButton();
      },
    });

    animations.updateButton();

    console.log("Tiny Orbit initialized successfully.");
  } catch (error) {
    console.error("Tiny Orbit initialization failed:", error);
  }
}

document.addEventListener("DOMContentLoaded", initApp);