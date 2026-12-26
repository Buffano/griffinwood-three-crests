# Griffinwood: The Three Crests

A cozy, walk-around pixel-art adventure set in Griffinwood. Make a hero, step off the boat, wake three crests and open the castle gate. No combat: every tool solves every puzzle in its own way.

Phaser 3.80.1 (loaded from cdnjs), plain `<script>` files, no build step.

- `index.html`: the page. To play locally, run `python3 -m http.server` here and open http://localhost:8000
- `js/adventure/rules.js`, `story.js`: puzzles, saves and words, with no drawing code, so a sequel in another engine can reuse them
- `js/adventure/art.js`, `ui.js`, `game.js`: this game's props, page and Phaser scene
- `js/world-art.js`, `world.js`, `buildings.js`, `harbor.js`, `sprites.js`, `audio.js`: copied from Griffinwood Village; changes there do not arrive here by themselves
- `node tests/rules.js`: checks the puzzles and saves; ends with `FAILED []`
- Pushing to `main` deploys to GitHub Pages (Settings > Pages > Source: GitHub Actions)
