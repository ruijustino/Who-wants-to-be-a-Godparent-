# Marvin — Who Wants to Be a Godparent?

An unofficial, single-player fan game inspired by *How I Met Your Mother*, Season 8, Episode 4. Join Ted, Robin and Barney in the apartment as Marshmallow and Lilypad decide who should become Marvin’s godparent.

## Play

Open `index.html` in a modern browser, or visit the GitHub Pages site after deploying this repository. No installation, account, server or API key is required. All game assets are bundled locally.

## Features

- Twelve wheel categories and 72 original questions, including a dedicated lightning-round bank.
- Character-inspired answers and computer-controlled opponents.
- Four difficulty levels and three game lengths (8, 16 or 24 regular rounds).
- Diaper Daily Double, special abilities, five lightning questions and tie-breakers.
- Illustrated apartment, six character/player portraits and optional synthesized sound effects.
- Local saves, statistics and achievements. Browser storage availability may vary; saves do not synchronize across browsers or devices.

## How to play

1. Enter your name, select difficulty and game length, and enter the living room.
2. Spin the wheel and choose an answer before the timer expires.
3. Reveal the contestants’ answers. Answers are worth 100, 60, 30 or 0 points; the Daily Double doubles the base score.
4. Use Second Chance once during regular play. Opponents have their own special abilities.
5. Finish five lightning questions (10 seconds each, double points). The highest score wins; ties trigger additional questions.

## GitHub Pages deployment

Create a repository, upload the contents of this folder to its root, then open **Settings → Pages**. Select **Deploy from a branch**, choose `main` and `/ (root)`, and save. GitHub will display the published URL when deployment succeeds. No build workflow is necessary.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Game interface |
| `style.css` | Apartment theme and responsive layout |
| `game.js` | Game engine, wheel, portraits, dialogue and local saves |
| `questions.js` | Questions, answer voices and category data |
| `apartment.svg` | Original apartment illustration |
| `favicon.svg` | Browser tab icon |
| `.nojekyll` | Static GitHub Pages publishing |

## Release

**v2.0.0** — Public repository edition, based on v1.14. Adds release metadata, favicon, responsive refinements, safer player-name rendering and improved wheel restoration when resuming games.

## Fan project disclaimer

This is an unofficial fan-made game, not affiliated with or endorsed by the creators, cast or rights holders of *How I Met Your Mother*. Characters and show references belong to their respective rights holders. The game uses custom illustrations, original questions/dialogue and synthesized audio rather than official television clips. No license to third-party intellectual property is granted. No open-source license has been selected for the project code.
