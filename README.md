<h1 align="center">DAWN Sunrays Tracker</h1>

<p align="center">
  A zero-dependency static web app that visualizes <b>Sunrays</b>, the community points of the
  <a href="https://dawninternet.com">DAWN</a> decentralized internet network, with rank tiers, weekly winners, and a full leaderboard.
  <br/><b>Adopted by the official DAWN project as the community's sunray checker.</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-source--available-blue.svg" alt="Source available license" />
  <img src="https://img.shields.io/badge/stack-vanilla%20HTML%2FCSS%2FJS-e34f26" alt="Vanilla HTML/CSS/JS" />
  <img src="https://img.shields.io/badge/dependencies-zero-2ea44f" alt="Zero dependencies" />
</p>

## What it does

- **Leaderboard** renders the full Sunrays standings from `data/all_sunrays.json`.
- **Weekly winners** highlights each week's top earners from `data/weekly_winners.json`.
- **Rank tiers** place every member in a named tier with its own artwork, from **Newcomer** up through **Trailblazer**, **Beacon**, **Solar Sentinel**, **Luminary**, **Architect**, **Dawn Ascendant**, and **Keeper of the Flame**.

Everything is client-side: no framework, no build step, no server. Update the two JSON files and the site re-renders itself.

## Quickstart

```bash
git clone https://github.com/bunnyyxtan/Dawn-Sunrays-Checker.git
cd Dawn-Sunrays-Checker
# open index.html directly, or serve the folder:
npx serve .
```

## Project structure

```text
index.html                 App shell and layout
assets/css/style.css       Styling
assets/js/app.js           Data loading + rendering
assets/img/                Logo, favicons, and tier artwork
data/all_sunrays.json      Full leaderboard snapshot
data/weekly_winners.json   Weekly winners snapshot
```

## Updating the data

1. Replace `data/all_sunrays.json` with the latest snapshot.
2. Replace `data/weekly_winners.json` with the current week's winners.
3. Commit. The site needs nothing else.

## License

Source available. Read and audit freely. Using, copying, modifying, or hosting the code requires written permission. See [LICENSE](LICENSE).
