# Learner's Lane — an open-world driving-school game

A browser game that teaches the basics of driving — accelerate, steer, **stop at
a red light**, and **park** — then lets you roam big open maps for fun. Choose
from eight vehicles, three worlds, and two play modes.

Built with plain HTML5 Canvas and vanilla JavaScript — **no libraries, no build
step**. It grew out of an earlier p5.js project (a mouse-controlled traffic
light with animated motorcycles), kept in
[`original-project/`](original-project/) for reference.

---

## Play it

**Open locally:** download the repo and double-click `index.html`. Runs in any
modern browser, desktop or mobile. No server needed.

**Host it free on GitHub Pages:**
1. Push this folder to a GitHub repository.
2. **Settings → Pages → Source:** `main` branch, `/ (root)` folder → **Save**.
3. Your game goes live at `https://<your-username>.github.io/<your-repo-name>/`.

`index.html` is at the repo root, so GitHub Pages serves it automatically.

---

## Vehicles

Eight rides, each with its own speed, acceleration, and handling:

**Cars** — Hatchback (beginner-friendly), Sedan (smooth), SUV (heavy, good on
grass), Sports Car (fast and twitchy).
**Bikes** — Scooter (easy), Sport Bike (very fast), Cruiser (stable), Dirt Bike
(best off-road grip).

## Maps

- **Greenfield City** — a grid of streets with buildings, parked cars, and lights.
- **Country Roads** — winding lanes through farmland, barns, fields, and ponds.
- **Riverside Suburbs** — houses, a park, and a river you cross on a bridge.

Each map is a large open world with a **minimap** to help you navigate.

## Modes

- **Lessons** — a guided five-step course ending in a parking test.
- **Free Drive** — roam the whole map and collect the ⭐ stars.

---

## Controls

| Key | Action |
| --- | --- |
| `↑` / `W` | Accelerate |
| `↓` / `S` | Brake, then reverse |
| `←` `→` / `A` `D` | Steer |
| `Space` | Handbrake |
| `R` | Retry the current lesson |
| `Esc` or **☰ Menu** | Pause / change map or vehicle |

---

## Project structure

The code is split by responsibility, so each file does one job:

```
learners-lane/
├── index.html            # the page — loads the CSS and scripts
├── css/
│   └── style.css         # all styling (menus, HUD, layout)
├── js/
│   ├── core.js           # canvas setup, viewport sizing, seeded RNG
│   ├── vehicles.js       # the catalogue of cars & bikes and their stats
│   ├── maps.js           # road/geometry helpers + the three world builders
│   ├── state.js          # live game state + keyboard input
│   ├── game.js           # engine loop, physics, lessons, game flow
│   ├── render.js         # everything drawn to the canvas + menu previews
│   └── ui.js             # menus, screen switching, and boot
├── README.md
├── LICENSE               # MIT
└── original-project/     # the p5.js project this game grew from
    ├── index.html
    ├── sketch.js
    └── style.css
```

The scripts are loaded in dependency order in `index.html`:
`core → vehicles → maps → state → game → render → ui`. They share a single
global scope (classic scripts, no bundler), which is why no `import`/`export`
is needed and the game still runs by simply double-clicking `index.html`.

### Where to change things

- **Tune a vehicle or add a new one** → `js/vehicles.js` (just edit the numbers).
- **Edit a map or add a new one** → `js/maps.js` (add a `build...()` function and
  list it in `MAP_DEFS`).
- **Change how things look on screen** → `js/render.js`.
- **Change the lessons or driving feel** → `js/game.js`.
- **Restyle the menus/HUD** → `css/style.css`.

---

## Ideas for next versions

- More lessons (roundabout, parallel parking, indicating before a turn).
- Moving traffic to avoid; a lap timer and star ratings.
- More maps and unlockable vehicles.
- A 3D / multiplayer rebuild in **Roblox Studio** once the design is proven.

---

## Credits & attribution

- **Original concept and p5.js project — James.** The animated traffic light,
  the hand-drawn motorcycles, and the day/night cycle in
  [`original-project/`](original-project/) are the seed this game grew from.
- **Open-world driving game (this repo)** — expanded from that concept.

### Third-party tools & assets

- **[p5.js](https://p5js.org/)** — used by the original project only;
  © the Processing Foundation, GNU LGPL 2.1. *The main game uses no libraries.*
- **[Fredoka](https://fonts.google.com/specimen/Fredoka)** and
  **[Nunito](https://fonts.google.com/specimen/Nunito)** — Google Fonts, SIL
  Open Font License 1.1.
- No other third-party art, sound, or code is bundled.

---

## License

Released under the **MIT License** — see [`LICENSE`](LICENSE). Free to use,
modify, and share; just keep the copyright and license notice.
