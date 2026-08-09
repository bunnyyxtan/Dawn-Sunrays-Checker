<h1 align="center">DAWN Sunrays Tracker</h1>

<p align="center">
  A zero-dependency static web app that visualizes <b>Sunrays</b> &mdash; the community points of the
  <a href="https://dawninternet.com">DAWN</a> decentralized internet network &mdash; with rank tiers, weekly winners, and a full leaderboard.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT license" />
  <img src="https://img.shields.io/badge/stack-vanilla%20HTML%2FCSS%2FJS-e34f26" alt="Vanilla HTML/CSS/JS" />
  <img src="https://img.shields.io/badge/dependencies-zero-2ea44f" alt="Zero dependencies" />
</p>

## What it does

- **Leaderboard** &mdash; renders the full Sunrays standings from `all_sunrays.json`.
- **Weekly winners** &mdash; highlights each week's top earners from `weekly_winners.json`.
- **Rank tiers** &mdash; every member is placed in a named tier with its own artwork, from **Newcomer** up through **Trailblazer**, **Beacon**, **Solar Sentinel**, **Luminary**, **Architect**, **Dawn Ascendant**, and **Keeper of the Flame**.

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
index.html            App shell and layout
assets/css/style.css  All styling
assets/js/app.js      Data loading + rendering logic
all_sunrays.json      Full leaderboard snapshot
weekly_winners.json   Weekly winners snapshot
*.jpg                 Tier artwork (Newcomer -> Keeper of the Flame)
```

## Updating the data

1. Replace `all_sunrays.json` with the latest snapshot.
2. Replace `weekly_winners.json` with the current week's winners.
3. Commit &mdash; the site needs nothing else.

## License

[MIT](LICENSE)
