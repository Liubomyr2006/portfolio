# Tiny Orbit — Field Guide to Our Solar System & Night Sky

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B%20Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript ES6">
  <img src="https://img.shields.io/badge/HTML5-Semantic%20%26%20Accessible-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-Modern%20Custom%20Props-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/Dependencies-Zero%20(Pure%20Vanilla)-lightgrey?style=for-the-badge" alt="Zero Dependencies">
  <img src="https://img.shields.io/badge/Localization-Ukrainian%20%7C%20English-success?style=for-the-badge" alt="Localization">
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="MIT License">
</p>

---

## Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Project Architecture](#-project-architecture)
- [Installation & Setup](#-installation--setup)
- [Core Modules Breakdown](#-core-modules-breakdown)

---

## Overview

**Tiny Orbit** is an atmospheric, interactive web application designed as an educational field guide to our Solar System and zodiac constellations.

It combines a dark space-inspired interface with elegant typography, animated planetary orbits, interactive astronomical information, and dynamically rendered SVG constellation diagrams.

Built entirely from scratch without heavy frameworks or external npm dependencies, Tiny Orbit uses **Vanilla JavaScript (ES6+ Modules)**, **HTML5**, and **CSS3**.

Its modular architecture ensures clean code separation, maintainability, and lightweight performance.

---

## Key Features


### 1.Interactive Solar System Explorer

- **Dynamic Planet Orbits:** CSS keyframe animations simulate the orbital motion of planets around the Sun.
- **Enlarged Hitboxes:** Transparent `::before` pseudo-elements extend the clickable areas of small, moving planets for easier interaction.
- **Astronomical Fact Cards:** Displays planetary information, including categories, orbital periods, distances from the Sun, moon counts, colors, and astronomical symbols.
- **Global Motion Controller:** A dedicated pause/play button (`Ⅱ / ▶`) controls all planetary orbital animations simultaneously.

### 2.Ukrainian & English Localization

- Instant language switching without page reloads.
- Dynamically updates static interface elements and astronomical content.
- Synchronizes accessibility attributes such as `aria-label` and `aria-pressed`.
- Updates planetary navigation, zodiac cards, and other interface components.

### 3.UI/UX & Accessibility

- **Cosmic Visual Design:** Deep dark backgrounds with layered radial gradients and ambient starfield effects.
- **Typography:** Elegant font pairing using Playfair Display, DM Sans, and DM Mono.
- **Responsive Layout:** Designed for different screen sizes, from 320px mobile displays to large desktop and 4K monitors.
- **Reduced Motion Support:** Respects system accessibility preferences through `prefers-reduced-motion`.
- **Semantic HTML:** Uses accessible HTML structures and ARIA attributes.

---

## Tech Stack

| Technology | Role / Usage |
|:---|:---|
| **HTML5** | Semantic structure, accessibility, and ARIA attributes. |
| **CSS3** | Flexbox, CSS Grid, custom properties, keyframe animations, and responsive styling. |
| **JavaScript (ES6+)** | Native ES Modules, DOM manipulation, event handling, and dynamic rendering. |
| **SVG** | Dynamic vector rendering of constellation diagrams. |

**Dependencies:** Zero external JavaScript dependencies. Built with native browser technologies.

---

## Project Architecture

```text
tiny-orbit/
│
├── index.html
├── styles.css
│
└── js/
    │
    ├── app.js
    │
    ├── modules/
    │   ├── animations.js
    │   ├── language.js
    │   ├── planetExplorer.js
    │   └── zodiacExplorer.js
    │
    ├── data/
    │   ├── planetFacts.js
    │   ├── planets.js
    │   ├── translations.js
    │   └── zodiacSigns.js
    │
    └── utils/
        └── dom.js
```

### Architecture Overview

The project follows a modular JavaScript architecture based on native ES Modules.

- **`app.js`** — Main application entry point responsible for initializing and connecting application modules.
- **`modules/`** — Contains the application's core functionality and interaction logic.
- **`data/`** — Stores planetary information, zodiac data, star coordinates, and localization strings.
- **`utils/`** — Provides reusable helper functions for DOM manipulation.
- **`index.html`** — Main application structure.
- **`styles.css`** — Global styling, animations, responsive layouts, and visual effects.

---

## Installation & Setup

Because Tiny Orbit uses native JavaScript ES Modules (`import` / `export`), it must be served through a local HTTP server rather than opened directly using the `file://` protocol.

### Prerequisites

- [Git](https://git-scm.com/)
- A modern web browser
- Python 3, Node.js, or VS Code with the Live Server extension (for local development)

### Step 1. Clone the Repository

```bash
git clone https://github.com/Liubomyr2006/tiny-orbit.git
```

### Step 2.Navigate to the Project Directory

```bash
cd tiny-orbit
```

### Step 3. Start a Local Development Server

Choose one of the following methods.

**Method A — VS Code Live Server (Recommended)**

1. Open the project folder in Visual Studio Code.
2. Install the Live Server extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

**Method B — Python HTTP Server**

If Python is installed, execute:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

**Method C — Node.js**

If Node.js is installed, execute:

```bash
npx serve .
```

Open the local URL displayed in your terminal.

---

## Core Modules Breakdown

### `modules/`

| Module | Responsibility |
|:---|:---|
| `animations.js` | Controls global planetary orbital animations, including pause and resume functionality. |
| `language.js` | Handles Ukrainian/English localization and updates translated interface elements. |
| `planetExplorer.js` | Manages planet selection, astronomical fact cards, planet colors, and navigation synchronization. |
| `zodiacExplorer.js` | Handles zodiac selection, constellation rendering, and astronomical information cards. |

### `data/`

| File | Responsibility |
|:---|:---|
| `planetFacts.js` | Contains bilingual planetary descriptions and astronomical statistics. |
| `planets.js` | Defines planet IDs, symbols, numbering, and colors. |
| `translations.js` | Stores Ukrainian and English interface translations. |
| `zodiacSigns.js` | Contains zodiac information, date ranges, astronomical facts, and constellation star patterns. |

### `utils/`

| File | Responsibility |
|:---|:---|
| `dom.js` | Provides reusable DOM selection helpers, including `$` and `$$`. |

### Module Interaction

- `app.js` initializes the application and connects the individual modules.
- `planetExplorer.js` updates the selected planet and its associated information.
- `zodiacExplorer.js` dynamically generates constellation diagrams using SVG.
- `language.js` updates translated content and synchronizes the active interface.
- `animations.js` manages the global orbital motion state.

---
