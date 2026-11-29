# 2048 (demo game)

Personal demo project by Ahmad Samir. A clean implementation of 2048 in vanilla JavaScript.

**Live demo:** https://a7med-s2mir.github.io/game-2048/

![Game](screenshots/game.svg)

## Features
- Arrow keys and touch swipe, score, best score (saved in `localStorage`), undo (20 steps), win and game-over screens
- Game logic lives in `core.js` (pure functions, no DOM) and is unit tested
- Tile pop and merge animations, responsive layout

## Run and test
Open `index.html`, or `npm test` equivalent: `node --test test/*.test.js` (Node 18+). No dependencies.
