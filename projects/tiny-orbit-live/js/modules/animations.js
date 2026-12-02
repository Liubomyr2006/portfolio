import { interfaceText } from "../data/translations.js";
import { $ } from "../utils/dom.js";

export function initAnimations({ getLocale }) {
  const scene = $("#space-scene");
  const motionToggle = $("#motion-toggle");

  let paused = false;

  function updateButton() {
    if (!motionToggle) return;

    const icon = motionToggle.querySelector(".motion-icon");
    const label = motionToggle.querySelector("span:last-child");

    if (icon) {
      icon.textContent = paused ? "▶" : "Ⅱ";
    }

    if (label) {
      const key = paused ? "resumeOrbits" : "pauseOrbits";
      label.textContent = interfaceText[getLocale()][key];
    }

    motionToggle.setAttribute("aria-pressed", String(paused));
  }

  function toggleMotion() {
    paused = !paused;

    scene?.classList.toggle("is-paused", paused);

    updateButton();
  }

  motionToggle?.addEventListener("click", toggleMotion);

  updateButton();

  return {
    toggleMotion,
    isPaused: () => paused,
    updateButton,
  };
}
