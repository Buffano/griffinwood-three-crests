/* Griffinwood: The Three Crests - js/adventure/music.js
 * One tune for each part of the world, all original, written as plain notes and played by the instruments in js/audio.js.
 * A tune: { title, bpm, beats (in a bar), form: 'AABA', A: { melody: [bars], chords: [one a bar] }, B, lead: [who plays the melody, in turn], arp, pulse, pad, bass, hit }
 *   melody bar: 'note beats, note beats' ('r' is a rest)     arp: voice      pulse: [[beat, which chord note]]      hit: [[beat, kind, how loud]]
 *   gain evens out the loudness; cap keeps lamplit places from getting the sleepy night version (0 = always the full band)
 * AREAS says which tune and which background sounds belong to a place; a place that isn't named there gets its chapter's.
 */
(function () {
  'use strict';
  var root = typeof window !== 'undefined' ? window : globalThis, GW = root.GW = root.GW || {}, T = {}, M = {};
  var ROLL4 = [[0, 0], [0.5, 1], [1, 2], [1.5, 3], [2, 4], [2.5, 3], [3, 2], [3.5, 1]], WALTZ = [[0, 0], [1, 3], [2, 4]], HUSH4 = [[0, 0], [1, 2], [2, 3], [3, 4]], OOM4 = [[0.5, 3], [1.5, 4], [2.5, 3], [3.5, 4]], JIG = [[0, 0], [2, 3], [3, 1], [5, 4]];

  T.castle = { gain: 1.3, cap: 0.3, title: 'A Place at the Table', bpm: 104, beats: 3, form: 'AABA', lead: ['strings', 'lute', 'clarinet'], arp: 'lute', pulse: WALTZ, pad: 'strings', bass: [[0, 0, 3]],
    A: { chords: ['D', 'A7', 'Bm', 'G', 'D', 'G', 'A7', 'D'], melody: ['A4 1, D5 1, F#5 1', 'E5 1.5, F#5 .5, G5 1', 'F#5 1, D5 1, B4 1', 'D5 2, B4 1', 'A4 1, D5 1, A5 1', 'G5 1, F#5 .5, E5 .5, D5 1', 'E5 1, C#5 1, A4 1', 'D5 2, r 1'] },
    B: { chords: ['G', 'D', 'Em', 'A', 'Bm', 'G', 'A7', 'D'], melody: ['B5 1.5, A5 .5, G5 1', 'A5 1, F#5 1, D5 1', 'G5 1.5, F#5 .5, E5 1', 'E5 1, C#5 2', 'D5 1, F#5 1, B5 1', 'B5 .5, A5 .5, G5 1, B4 1', 'A4 .5, B4 .5, C#5 1, E5 1', 'D5 3'] } };

  T.quay = { gain: 1.18, cap: 0.7, title: 'Rope and Kettle', bpm: 186, beats: 6, form: 'AABB', lead: ['accordion', 'flute', 'fiddle'], arp: 'lute', pulse: JIG, pad: 'accordion', bass: [[0, 0, 3], [3, 1, 3]],
    A: { chords: ['G', 'G', 'C', 'G', 'G', 'Em', 'D7', 'G'], melody: ['D5 2, B4 1, G4 2, B4 1', 'D5 1, E5 1, D5 1, B4 3', 'C5 2, E5 1, G5 2, E5 1', 'D5 3, B4 3', 'D5 2, B4 1, G4 2, B4 1', 'E5 1, F#5 1, E5 1, B4 3', 'A4 1, B4 1, C5 1, D5 2, F#4 1', 'G4 5, r 1'] },
    B: { chords: ['C', 'G', 'Am', 'D', 'Em', 'C', 'D7', 'G'], melody: ['G5 2, E5 1, C5 2, E5 1', 'D5 1, E5 1, D5 1, B4 3', 'C5 2, B4 1, A4 2, C5 1', 'D5 5, r 1', 'E5 2, G5 1, B5 2, G5 1', 'E5 2, D5 1, C5 3', 'A4 1, B4 1, C5 1, D5 2, F#5 1', 'G5 5, r 1'] } };

  T.academy = { gain: 1.2, title: 'Chalk and Candles', bpm: 94, beats: 4, form: 'AABA', lead: ['clarinet', 'musicbox', 'flute'], arp: 'musicbox', pulse: HUSH4, pad: 'strings', bass: [[0, 0, 2], [2, 1, 2]],
    A: { chords: ['Em', 'C', 'Am', 'B7', 'Em', 'C', 'D', 'G'], melody: ['E5 1, G5 .5, F#5 .5, E5 1, B4 1', 'C5 1.5, E5 .5, G5 2', 'A5 1, G5 .5, E5 .5, C5 1, A4 1', 'B4 1, D#5 1, F#5 2', 'E5 1, G5 .5, F#5 .5, E5 1, B5 1', 'G5 1.5, E5 .5, C5 2', 'D5 1, F#5 1, A5 1, F#5 1', 'G5 3, r 1'] },
    B: { chords: ['G', 'D', 'Em', 'Bm', 'C', 'G', 'Am', 'B7'], melody: ['D5 1, G5 1, B5 1.5, A5 .5', 'A5 1, F#5 1, D5 2', 'E5 1, G5 1, B5 1, G5 1', 'F#5 3, r 1', 'E5 1, G5 1, C6 1.5, B5 .5', 'B5 1, G5 1, D5 2', 'C5 1, E5 1, A5 1, C5 1', 'B4 1, D#5 1, F#5 1, r 1'] } };

  T.grounds = { gain: 1.28, title: 'A Fine Day for It', bpm: 112, beats: 4, form: 'AABA', lead: ['flute', 'clarinet', 'lute'], arp: 'lute', pulse: OOM4, pad: 'pad', bass: [[0, 0, 1], [2, 1, 1]],
    A: { chords: ['C', 'G', 'Am', 'F', 'C', 'F', 'G7', 'C'], melody: ['G4 .5, C5 .5, E5 1, G5 1, E5 1', 'D5 1, B4 .5, D5 .5, G5 2', 'E5 1, C5 .5, E5 .5, A5 1, E5 1', 'F5 1, C5 1, A4 2', 'G4 .5, C5 .5, E5 1, G5 1, C6 1', 'A5 1, F5 .5, A5 .5, C6 2', 'B5 1, G5 1, F5 1, D5 1', 'C5 3, r 1'] },
    B: { chords: ['F', 'C', 'Dm', 'Am', 'F', 'C', 'G', 'G7'], melody: ['A5 1.5, G5 .5, F5 1, C5 1', 'E5 1, G5 1, C5 2', 'F5 1.5, E5 .5, D5 1, A4 1', 'C5 3, r 1', 'A4 .5, C5 .5, F5 1, A5 1, F5 1', 'G5 1, E5 1, C5 2', 'B4 1, D5 1, G5 1, B5 1', 'G5 1, F5 1, D5 1, r 1'] } };

  T.rain = { gain: 1.35, title: 'City of Rain', bpm: 126, beats: 3, form: 'AB', lead: ['accordion', 'musicbox', 'fiddle'], arp: 'lute', pulse: WALTZ, pad: 'pad', bass: [[0, 0, 2.5]],
    A: { chords: ['Am', 'Am', 'Dm', 'Am', 'F', 'C', 'E7', 'Am', 'Am', 'Am', 'Dm', 'G', 'C', 'F', 'E7', 'Am'], melody: ['E5 2, C5 1', 'A4 1, C5 1, E5 1', 'F5 2, D5 1', 'E5 3', 'A5 2, F5 1', 'G5 1, E5 1, C5 1', 'D5 1, B4 1, G#4 1', 'A4 2, r 1', 'E5 2, C5 1', 'A4 1, C5 1, E5 1', 'F5 1, A5 1, D5 1', 'B4 1, D5 1, G5 1', 'E5 1.5, D5 .5, C5 1', 'A4 1, C5 1, F5 1', 'E5 1, G#4 1, B4 1', 'A4 3'] },
    B: { chords: ['F', 'C', 'Dm', 'Am', 'F', 'C', 'E', 'E7', 'F', 'G', 'Em', 'Am', 'Dm', 'Am', 'E7', 'Am'], melody: ['C5 1, F5 1, A5 1', 'G5 2, E5 1', 'D5 1, F5 1, A5 1', 'E5 3', 'C5 1, F5 1, C6 1', 'G5 1, E5 1, C5 1', 'B4 1, E5 1, G#5 1', 'B5 2, r 1', 'A5 2, C6 1', 'B5 2, G5 1', 'G5 1, E5 1, B4 1', 'C5 2, E5 1', 'F5 1, D5 1, A4 1', 'C5 1, E5 1, A5 1', 'G#5 1, E5 1, D5 1', 'A4 2, r 1'] } };

  T.choir = { gain: 1.12, title: 'Over the Rooftops', bpm: 78, beats: 4, form: 'AB', lead: ['strings', 'horn', 'flute'], arp: 'bell', pulse: [[0, 2], [2, 4]], pad: 'strings', bass: [[0, 0, 4]],
    A: { chords: ['F', 'Bb', 'C', 'F', 'Dm', 'Gm', 'C7', 'F'], melody: ['F5 2, A5 1, G5 1', 'F5 1, D5 1, Bb4 2', 'C5 1, E5 1, G5 2', 'A5 3, r 1', 'A5 1.5, G5 .5, F5 1, D5 1', 'G5 1, D5 1, Bb4 2', 'C5 1, E5 1, Bb5 1, G5 1', 'F5 4'] },
    B: { chords: ['Bb', 'F', 'Gm', 'Dm', 'Bb', 'F', 'C', 'C7'], melody: ['D5 1, F5 1, Bb5 2', 'A5 1, F5 1, C5 2', 'D5 1, G5 1, Bb5 1, A5 1', 'F5 3, r 1', 'Bb5 1.5, A5 .5, F5 2', 'C5 1, F5 1, A5 2', 'G5 1, E5 1, C5 2', 'E5 1, G5 1, C5 1, r 1'] } };

  T.below = { gain: 1.22, cap: 0.35, title: 'Lamplight Below', bpm: 68, beats: 4, form: 'AB', lead: ['clarinet', 'musicbox', 'strings'], arp: 'harp', pulse: [[0, 0], [1.5, 2], [3, 3]], pad: 'pad', bass: [[0, 0, 4]],
    A: { chords: ['Dm', 'Bb', 'Gm', 'A7', 'Dm', 'F', 'A7', 'Dm'], melody: ['D5 2, F5 1, E5 1', 'D5 1, Bb4 3', 'G4 1, Bb4 1, D5 2', 'C#5 3, r 1', 'A5 2, F5 1, D5 1', 'C5 1, F5 3', 'E5 1, C#5 1, A4 2', 'D5 3, r 1'] },
    B: { chords: ['F', 'C', 'Gm', 'Dm', 'Bb', 'F', 'A', 'A7'], melody: ['A5 2, C5 1, F5 1', 'E5 1, G5 3', 'Bb5 1, G5 1, D5 2', 'F5 3, r 1', 'D5 1, F5 1, Bb4 2', 'A4 1, C5 1, F5 2', 'E5 2, C#5 2', 'A4 1, C#5 1, E5 1, r 1'] } };

  T.clockwork = { gain: 1.35, cap: 0.3, title: 'The Big Spring', bpm: 116, beats: 4, form: 'AABA', lead: ['musicbox', 'clarinet', 'lute'], arp: 'lute', pulse: OOM4, pad: 'pad', bass: [[0, 0, 1], [2, 1, 1]], hit: [[0, 'tick', 0.7], [1, 'tock', 0.6], [2, 'tick', 0.7], [3, 'tock', 0.6]],
    A: { chords: ['Gm', 'D7', 'Gm', 'Cm', 'Gm', 'Eb', 'D7', 'Gm'], melody: ['G5 .5, D5 .5, Bb4 .5, D5 .5, G5 1, A5 1', 'F#5 .5, D5 .5, A4 .5, D5 .5, F#5 2', 'G5 .5, D5 .5, Bb4 .5, D5 .5, Bb5 1, A5 1', 'G5 1, Eb5 1, C5 2', 'D5 .5, G5 .5, Bb5 .5, G5 .5, D5 1, Bb4 1', 'G5 1, Eb5 1, Bb4 2', 'C5 1, A4 1, F#4 1, A4 1', 'G4 3, r 1'] },
    B: { chords: ['Eb', 'Bb', 'Cm', 'Gm', 'Eb', 'Bb', 'D', 'D7'], melody: ['Bb5 1, G5 1, Eb5 2', 'F5 1, D5 1, Bb4 2', 'Eb5 .5, G5 .5, C6 1, G5 1, Eb5 1', 'D5 3, r 1', 'G5 .5, Bb5 .5, G5 1, Eb5 1, G5 1', 'F5 1, Bb5 1, D5 2', 'F#5 1, A5 1, D5 1, F#5 1', 'A5 1, F#5 1, C5 1, r 1'] } };

  T.wood = { gain: 1.03, title: 'The Quiet Wood', bpm: 82, beats: 3, form: 'AABA', lead: ['flute', 'clarinet', 'musicbox'], arp: 'harp', pulse: [[0, 0], [0.5, 1], [1, 2], [1.5, 3], [2, 4], [2.5, 3]], pad: 'pad', bass: [[0, 0, 3]],
    A: { chords: ['G', 'D', 'Em', 'C', 'G', 'Em', 'Am', 'D'], melody: ['B4 1, D5 1, G5 1', 'F#5 2, A4 1', 'B4 1, E5 1, G5 1', 'E5 3', 'D5 1, G5 1, B5 1', 'G5 1.5, F#5 .5, E5 1', 'C5 1, E5 1, A4 1', 'D5 2, r 1'] },
    B: { chords: ['C', 'G', 'Am', 'Em', 'C', 'G', 'D7', 'G'], melody: ['E5 1, G5 1, C6 1', 'B5 2, G5 1', 'A5 1, E5 1, C5 1', 'B4 3', 'C5 1, E5 1, G5 1', 'D5 1, B4 1, G4 1', 'A4 1, C5 1, F#5 1', 'G5 2, r 1'] } };

  T.orchard = { gain: 1.15, title: 'Applecross Reel', bpm: 108, beats: 4, form: 'AABB', lead: ['fiddle', 'flute', 'accordion'], arp: 'lute', pulse: OOM4, pad: 'pad', bass: [[0, 0, 1.5], [2, 1, 1.5]],
    A: { chords: ['D', 'G', 'D', 'A', 'D', 'G', 'A', 'D'], melody: ['F#5 .5, E5 .5, D5 1, A4 1, D5 1', 'G5 1, B4 1, D5 2', 'F#5 1, A5 1, F#5 1, D5 1', 'E5 3, r 1', 'F#5 .5, E5 .5, D5 1, A4 1, D5 1', 'B4 1, D5 1, G5 2', 'A5 1, G5 .5, E5 .5, C#5 1, E5 1', 'D5 3, r 1'] },
    B: { chords: ['Bm', 'G', 'D', 'A', 'Bm', 'G', 'A7', 'D'], melody: ['B5 1.5, A5 .5, F#5 1, D5 1', 'G5 1, B5 1, D5 2', 'A5 1, F#5 1, D5 2', 'C#5 1, E5 1, A5 2', 'B5 1, F#5 1, D5 1, F#5 1', 'G5 1, D5 1, B4 2', 'C#5 1, E5 1, G5 1, E5 1', 'D5 3, r 1'] } };

  T.mountain = { gain: 1.1, title: 'Up and Up', bpm: 86, beats: 4, form: 'AABA', lead: ['horn', 'fiddle', 'flute'], arp: 'harp', pulse: ROLL4, pad: 'strings', bass: [[0, 0, 4]],
    A: { chords: ['C', 'Bb', 'F', 'C', 'Am', 'F', 'G', 'C'], melody: ['C5 1.5, G4 .5, C5 1, E5 1', 'D5 1, F5 1, Bb4 2', 'A4 1, C5 1, F5 1, A5 1', 'G5 3, r 1', 'A5 1.5, G5 .5, E5 1, C5 1', 'F5 1, A5 1, C5 2', 'B4 1, D5 1, G5 1, D5 1', 'C5 3, r 1'] },
    B: { chords: ['F', 'C', 'G', 'Am', 'F', 'C', 'Bb', 'G'], melody: ['A5 1, C6 1, A5 1, F5 1', 'G5 1, E5 1, C5 2', 'D5 1, G5 1, B5 2', 'C6 1, A5 1, E5 2', 'F5 1, A5 1, C6 1, A5 1', 'G5 2, E5 2', 'F5 1, D5 1, Bb4 2', 'B4 1, D5 1, G5 1, r 1'] } };

  T.hold = { gain: 1.32, cap: 0.3, title: 'Hammer and Hearth', bpm: 92, beats: 4, form: 'AABA', lead: ['horn', 'strings', 'clarinet'], arp: 'lute', pulse: [[0, 0], [1, 2], [2, 1], [3, 2]], pad: 'strings', bass: [[0, 0, 2], [2, 1, 2]], hit: [[0, 'drum', 1], [2, 'drum', 0.7], [3, 'anvil', 0.6]],
    A: { chords: ['Dm', 'Dm', 'C', 'Dm', 'F', 'C', 'A7', 'Dm'], melody: ['D5 1, D5 .5, E5 .5, F5 1, D5 1', 'A4 1, D5 1, A4 2', 'C5 1, C5 .5, D5 .5, E5 1, G5 1', 'F5 2, D5 2', 'A5 1, F5 1, C5 1, F5 1', 'G5 1, E5 1, C5 2', 'A4 1, C#5 1, E5 1, G5 1', 'F5 1, D5 2, r 1'] },
    B: { chords: ['Bb', 'F', 'Gm', 'Dm', 'Bb', 'F', 'A', 'A7'], melody: ['D5 1, F5 1, Bb5 2', 'A5 1, F5 1, C5 2', 'D5 1, G5 1, Bb5 1, G5 1', 'A5 3, r 1', 'Bb5 1, F5 1, D5 1, F5 1', 'A5 1, C5 1, F5 2', 'E5 1, A5 1, C#5 2', 'E5 1, G5 1, A4 1, r 1'] } };

  T.star = { gain: 1.15, cap: 0.4, title: 'Lullaby for a Star', bpm: 74, beats: 3, form: 'AABA', lead: ['musicbox', 'strings', 'flute'], arp: 'harp', pulse: WALTZ, pad: 'strings', bass: [[0, 0, 3]],
    A: { chords: ['G', 'Bm', 'C', 'G', 'Em', 'C', 'D7', 'G'], melody: ['D5 2, B4 1', 'F#5 2, D5 1', 'E5 1, G5 1, E5 1', 'D5 3', 'B5 2, G5 1', 'E5 1, G5 1, C5 1', 'A4 1, C5 1, F#5 1', 'G5 2, r 1'] },
    B: { chords: ['C', 'D', 'Bm', 'Em', 'Am', 'G', 'D', 'D7'], melody: ['C6 2, G5 1', 'A5 2, F#5 1', 'B5 1, F#5 1, D5 1', 'E5 3', 'C5 1, E5 1, A5 1', 'B5 2, G5 1', 'F#5 1, A5 1, D5 1', 'C5 1, A4 1, r 1'] } };

  // the village's own tune (js/audio.js), in two other dresses: a music box at the start, everybody together at the end
  T.title = { cap: 0.3, title: 'Griffinwood Green, on a music box', of: 'village', bpm: 76, beats: 4, form: 'A', lead: ['musicbox', 'flute', 'strings'], arp: 'harp', pulse: HUSH4, pad: 'strings', bass: [[0, 0, 4]] };
  T.ending = { gain: 1.35, cap: 0, title: 'Griffinwood Green, everybody', of: 'village', up: 2, bpm: 84, beats: 4, form: 'A', lead: ['strings', 'horn', 'fiddle'], second: 'musicbox', arp: 'harp', pulse: ROLL4, pad: 'strings', bass: [[0, 0, 2], [2, 1, 2]], hit: [[0, 'bell', 0.5]] };

  M.TUNES = T;
  M.CHAPTERS = { castle: ['castle', 'hearth'], quay: ['quay', 'north'], academy: ['academy', 'school'], canal: ['rain', 'city'], oldq: ['rain', 'city'], heights: ['choir', 'roofs'], crown: ['choir', 'roofs'], sunken: ['below', 'pirate-cave'], forest: ['wood', 'forest'], garden: ['wood', 'forest'], orchard: ['orchard', null],
    stairs: ['academy', 'staircase'], grounds: ['grounds', null], watch: ['below', 'hearth'], vault: ['clockwork', 'clockwork'], north: ['mountain', 'mountain'], meadow: ['orchard', 'meadow'], cliff: ['mountain', 'mountain'], hold: ['hold', 'forge'], star: ['star', 'starry'] };
  M.AREAS = { village: ['village', null], kitchen: ['castle', 'kitchen'], tower: ['castle', 'mountain'], music: ['academy', 'school'], beasts: ['academy', 'forest'], glass: ['grounds', 'hearth-soft'], maze: ['wood', null], lake: ['grounds', 'north'], boats: ['grounds', 'boatwright'], dungeon: ['below', 'dungeon'], vault: ['below', 'stopped-clocks'], gears: ['clockwork', 'gearworks'], clocks: ['below', 'stopped-clocks'],
    lodge: ['mountain', 'hearth'], pancakes: ['mountain', 'kitchen'], fishhut: ['mountain', 'boatwright'], bothy: ['orchard', 'hearth'], shelter: ['mountain', 'hearth'], winch: ['mountain', 'gearworks'], gatehall: ['hold', 'hearth'], guesthouse: ['hold', 'hearth'], gatelodge: ['hold', 'hearth'], lanterns: ['hold', 'hearth'], minekitchen: ['hold', 'kitchen'], post: ['rain', 'hearth'], guild: ['rain', 'hearth'], cake: ['rain', 'kitchen'], clocks2: ['clockwork', 'clockwork'], umbrellas: ['rain', 'hearth-soft'], books: ['rain', 'school'], booksup: ['rain', 'school'], nave: ['choir', 'staircase'], archives: ['choir', 'school'], throne: ['castle', 'staircase'], gallery: ['castle', 'staircase'], study: ['castle', 'hearth'], balcony: ['castle', 'roofs'], mechanism: ['clockwork', 'clockwork'], sunbells: ['below', 'hulk-cellar'], ferryhouse: ['below', 'boatwright'], owlery: ['castle', 'forest'], highhall: ['star', 'hearth'], watchroom: ['star', 'hearth'] };
  M.of = function (area, chap) { return M.AREAS[area] || M.CHAPTERS[chap] || M.AREAS.village; };
  M.go = function (area, chap) { var a = M.of(area, chap), q = GW.Audio; if (!q || !q.tune) return; q.tune(a[0]); q.setRoomAmbience(a[1]); };
  GW.AdvMusic = M; if (GW.Audio && GW.Audio.addTunes) GW.Audio.addTunes(T);
  if (typeof module !== 'undefined' && module.exports) module.exports = M;
})();
