# Griffinwood: The Three Crests

A cozy, walk-around pixel-art adventure set in Griffinwood. Make a hero, step off the boat, wake three crests and open the castle gate. No combat: every tool solves every puzzle in its own way.

Phaser 3.80.1 (a copy is in `js/lib/`), plain `<script>` files, no build step.

- `index.html`: the page. To play locally, run `python3 -m http.server` here and open http://localhost:8000
- `js/adventure/rules.js`, `story.js`: puzzles, saves and words, with no drawing code, so a sequel in another engine can reuse them
- `js/adventure/art.js`, `ui.js`, `game.js`: this game's props, page and Phaser scene
- `js/adventure/rules2.js`, `story2.js`, `art2.js`: the same three parts for the later chapters
- `js/adventure/rules3.js`, `story3.js`, `art3.js`, `chapter5.js`: the west road and the Grand Canal; `rules4.js`, `story4.js`, `art4.js`, `chapter6.js`: the Old Quarter; `rules6.js`, `story6.js`, `art6.js`, `chapter7.js` on: Cathedral Heights, the Crown, the Sunken Ward
- `js/adventure/rules7.js`, `story7.js`, `art7.js`: chapters thirteen to sixteen; `chapter13.js`: the Great Staircase, music, beasts and the four houses; `chapter14.js`: the Academy grounds; `chapter15.js`: the barracks and the dungeon; `chapter16.js`: the vault, the clockwork vault, the Gearworks and the stopped clocks
- `js/adventure/rules8.js`, `story8.js`, `art8.js`, `chapter17.js`: the road north to Mossback Rise (`js/mossback.js`, `js/interior-north.js`, copied from Griffinwood Village)
- `js/adventure/rules9.js`, `story9.js`, `art9.js`, `chapter18.js`: Bellmeadow (`js/bellmeadow.js`, `js/interior-north2.js`, copied from Griffinwood Village)
- `js/adventure/rules10.js`, `story10.js`, `art10.js`, `chapter19.js`, `chapter20.js`, `chapter21.js`: the Corkscrew, the dwarves' hold and the Star Chamber (`js/corkscrew.js`, `js/hold-art.js`, `js/gatehall.js`, `js/deeps.js`, `js/starchamber.js`, `js/interior-hold.js`, `js/interior-deeps.js`, `js/interior-star.js`, copied from Griffinwood Village)
- `js/adventure/table.js`: after the last chapter (the long table, the small star), the time of day in the village, and company for moon pennies
- `js/adventure/rooms.js`, `favors2.js`: the rooms of Velmarrow and the Owlery, and the favors asked there and further north
- `js/adventure/music.js`: a tune and background sounds for every place, as plain notes; `js/audio.js` plays them
- `js/adventure/travel.js`: the map, and saving a journey as a code or file
- `sw.js`: keeps the whole game on the device, so it plays without internet; `tools/build-site.sh` gives it the release's version and file list
- `manifest.webmanifest`, `icons/`: the Home Screen icon (the three crests) and full-screen play
- `js/westroad*.js`, `roadtrip.js`, `canal.js`, `oldquarter.js`, `heights.js`, `crown.js`, `sunken.js`, `velmarrow-art.js`: the road and city maps, copied from Griffinwood Village (the last four districts are waiting for their chapters)
- `js/adventure/favors.js`: side quests, moon pennies and the favor list
- `js/adventure/places.js`, `chapters.js`: loads a room when you first walk in; doors, people and the later puzzles
- `js/interior*.js`, `island-art.js`, `north*.js`: rooms and the Quay, also copied from Griffinwood Village
- `js/world-art.js`, `world.js`, `buildings.js`, `harbor.js`, `sprites.js`, `audio.js`: copied from Griffinwood Village; changes there do not arrive here by themselves
- `node tests/rules.js`, `node tests/chapters.js`, `node tests/favors.js`, `node tests/velmarrow.js`, `node tests/wood.js`, `node tests/school.js` (takes about a minute), `node tests/art.js`, `node tests/story.js`: check the puzzles and saves; each ends with `FAILED []`
- Pushing to `main` deploys to GitHub Pages (Settings > Pages > Source: GitHub Actions)
