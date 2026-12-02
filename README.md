# Calligraphy Centrifuge (G0906)

A 2D parchment-and-ink physics puzzle game built with HTML5 Canvas, CSS, and JavaScript.

## Concept

Inside an ancient scroll parchment studio, operate mechanical calligraphy centrifuge machines to separate mixed mineral ores into their matching outer collector rings using rotational physics, living ink trails, and dual-battery power management.

## Features

- **Rotational Centrifuge Physics**: Spin the central rotor clockwise or anticlockwise; centrifugal force drives ores outward along brass extraction tracks based on each mineral's weight and speed threshold, launching them with radial and tangential momentum.
- **5 Mineral Ore Types**:
  - **Jade (翠)** — Light, launches early, curves noticeably with spin.
  - **Amber (琥)** — Medium-Light, balanced separation arc.
  - **Cinnabar (朱)** — Medium, steady rotational release.
  - **Cobalt (青)** — Heavy, demands high RPM or a High-Speed Dash.
  - **Obsidian (墨)** — X-Heavy, requires strategic High-Speed Dashes.
- **Animated Ink-Stroke Visuals**: Dynamic calligraphy ink trails respond to rotor speed and dash surges.
- **Dual-Battery System**:
  - **Battery 1 (Drive)**: Powers normal clockwise/anticlockwise rotation.
  - **Battery 2 (Surge)**: Fuels High-Speed Dashes (`Space`).
  - Both batteries recharge slowly while the machine is idle, with low-battery warnings.
- **Cycling Ink Spills & Moving Brass Blockers**: Periodically pulsing blotting hazards and patrolling mid-ring shields across 5 progressively challenging levels.
- **5 Handcrafted Levels & Progression**:
  1. *The First Spin* (Easy)
  2. *Ink and Alignment* (Easy–Medium)
  3. *The Double Centrifuge* (Medium — Twin Split-Lane Nozzles)
  4. *The Rotating Storm* (Medium–Hard — Orbiting Collectors & Moving Blockers)
  5. *The Grand Calligraphy Machine* (Hard — Combined Mechanics & Final Obsidian Sequence)
- **Full Game States & Persistence**: Main Menu, Level Selection, Gameplay, Paused, Level Completed (1–3 Stars), Game Over, and Final Victory, with `localStorage` progress saving.

## Controls

| Input | Action |
| --- | --- |
| `A` / `←` | Spin Anticlockwise |
| `D` / `→` | Spin Clockwise |
| `Space` | High-Speed Dash / Boost |
| `Q` | Cycle Primed Ore / Switch Active Nozzle Lane |
| `Mouse` | Click machine paddles, click cauldron ores to prime, or click left/right of hub to spin |
| `R` | Restart Current Level |
| `ESC` | Pause / Resume |

## Running Locally

Start any static local HTTP server in the project directory:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in a modern desktop browser.
