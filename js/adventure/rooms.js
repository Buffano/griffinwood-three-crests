/* Griffinwood: The Three Crests - js/adventure/rooms.js : the rooms behind the doors of Velmarrow, and the Owlery. The words are in favors2.js. */
(function () {
  'use strict';
  var GW = window.GW, R = GW.AdvRules, ST = GW.AdvStory, M = GW.AdvChapters, K = GW.AdvKit, U = GW.AdvUI, SET = M.SET, X = M.EXTRA, P = M.PLACES;
  function files(n) { var a = ['interior'], i; for (i = 1; i <= n; i++) a.push('interior-velmarrow' + (i > 1 ? i : '')); return a; }
  function done(c) { return function (s) { return !!s.done[c]; }; }
  /* room(id, chapter, picture, files, name, [town, mat there, where you come out], { mat, at, shut, t, need, no, label }) */
  function room(id, chap, key, js, name, out, o) {
    o = o || {}; P[id] = { chap: chap, room: key, js: js, t: o.t || 0.42, name: name, at: o.at || [1, 3], face: 'right', shut: o.shut || [], exits: [{ at: o.mat || [0, 2], to: out[0], arrive: out[2], label: o.out || 'Outside' }] };
    if (out[1]) P[out[0]].exits.push({ at: out[1], to: id, arrive: P[id].at, label: o.label || name, need: o.need, no: o.no });
  }
  room('post', 'canal', 'velmarrow-post', files(1), 'The Post Office', ['canal', [23, 5], [23, 6]], { mat: [0, 3], at: [0, 2] });
  room('guild', 'canal', 'velmarrow-guild', files(1), 'The Gondoliers\' Guild', ['canal', [24, 11], [24, 12]]);
  room('cake', 'canal', 'velmarrow-cake', files(1), 'The Dry Slice', ['canal', [19, 17], [18, 16]], { mat: [0, 3], at: [0, 2] });
  room('clocks2', 'oldq', 'velmarrow-clocks', files(2), 'Pell and Pell, Clocks', ['oldq', [13, 8], [13, 7]]);
  room('umbrellas', 'oldq', 'velmarrow-umbrellas', files(2), 'Gamp\'s Umbrellas', ['oldq', [23, 8], [23, 9]]);
  room('books', 'oldq', 'velmarrow-books', files(2), 'The Leaning Bookshop', ['oldq', [3, 12], [3, 13]], { at: [1, 2] });
  room('booksup', 'oldq', 'velmarrow-books-up', files(2), 'The Reading Loft', ['books', [6, 1], [5, 2]], { at: [1, 2], out: 'Down', label: 'Up the ladder' });
  room('nave', 'heights', 'velmarrow-nave', files(3), 'The Cathedral', ['heights', null, [11, 5]], { at: [1, 1] });
  room('belltower', 'heights', 'velmarrow-belltower', files(3), 'The Bell Tower', ['heights', [19, 4.4], [19, 5]], { at: [1, 2] });
  room('archives', 'heights', 'velmarrow-archives', files(3), 'The Archives', ['heights', [21, 11], [21, 12]], { at: [0, 1] });
  var PAL = { need: done('crown'), no: 'A footman says: "Her Grace isn\'t receiving indoors yet. Do help her on the steps first."' };
  room('throne', 'crown', 'crown-throne', files(4), 'The Throne Room', ['crown', [12.7, 6.35], [13, 7]], { mat: [0, 3], at: [1, 3], need: PAL.need, no: PAL.no });
  room('gallery', 'crown', 'crown-gallery', files(4), 'The Portrait Gallery', ['crown', [10, 6.4], [10, 7]], { mat: [0, 1], at: [1, 1], need: PAL.need, no: PAL.no });
  room('study', 'crown', 'crown-study', files(4), 'The Private Study', ['crown', [15.8, 6.35], [16, 7]], { at: [1, 2], need: PAL.need, no: PAL.no });
  room('balcony', 'crown', 'crown-balcony', files(4), 'The Balcony Room', ['throne', [10, 0], [10, 1]], { at: [1, 1], out: 'The Throne Room' });
  P.throne.exits.push({ at: [0, 6], to: 'gallery', arrive: [1, 3], label: 'The Portrait Gallery' }); P.gallery.exits.push({ at: [0, 3], to: 'throne', arrive: [1, 6], label: 'The Throne Room' });
  room('mechanism', 'sunken', 'sunken-mechanism', files(5), 'The Mechanism Hall', ['sunken', [15, 1.4], [15, 2]], { at: [1, 2], shut: [[0, 5], [8, 5], [0, 6], [1, 6], [2, 6], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6]], label: 'The round door', need: done('sunken'), no: 'The round door hums, and stays shut. It would like the whole story first.' });
  room('sunbells', 'sunken', 'sunken-bells', files(5), 'The Bell Room', ['mechanism', [8, 0], [7, 0]], { at: [1, 2], out: 'The Mechanism Hall' });
  room('ferryhouse', 'sunken', 'sunken-ferryhouse', files(5), 'The Ferry House', ['sunken', [27.5, 20.35], [27, 21]], { at: [1, 2] });
  room('owlery', 'castle', 'owlery', ['interior', 'interior-owlery'], 'The Owlery', ['tower', [5, 0], [5, 2]], { mat: [0, 5], at: [1, 5], out: 'Down the ladder', label: 'Up to the Owlery' });

  var SNUG = ['post', 'cake', 'nave', 'study', 'guild', 'belltower'];                    // narrow rooms, where the hero breathes in a little
  // things to look at
  Object.keys(ST.LOOKS).forEach(function (id) {
    var q = id === 'clocks' ? 'clocks2' : id; SET[q] = function (pl) {
      var S = this, g = pl.ground; pl.things = pl.things || []; if (SNUG.indexOf(q) >= 0) pl.ground = function (x, y, r) { return g(x, y, r * 0.6); }; ST.LOOKS[id].forEach(function (l) { var n = 0; pl.things.push({ x: l[0], y: l[1], max: 1.5, bias: 0.5, text: function () { return l[2]; }, fn: function () { var t = l[3 + Math.min(n, l.length - 4)]; n++; K.sfx('page'); U.toast(t, 3200 + t.length * 45); } }); });
    };
  });

  // the cathedral doors open straight off the only path along the top of the hill, so they are knocked on, not walked into
  var hill = SET.heights; SET.heights = function (pl) { var S = this; if (hill) hill.call(S, pl); pl.things = pl.things || []; pl.things.push({ x: 11, y: 4, max: 1.3, text: function () { return 'Go into the Cathedral'; }, fn: function () { K.sfx('door'); S.goTo('nave', P.nave.at); } }); };

  // small pictures for the things people have lost
  var ART = {
    sheet: [['.......aaaaaa', '..aaaaaabbbba', '.abbbbbbbbbba', '.abccbcbccbba', '.abbbbbbbbba.', '.abcbccbcbba.', '.abbbbbbbbba.', '.abcccbcbbaa.', '.abbbbbbaaa..', '.aaaaaaa.....'], { a: '#5a4a3a', b: '#f4ecd4', c: '#3a3a6a' }],
    book: [['.aaaaaaaaaa.', 'abbbbbbbbbca', 'abbddddbbbca', 'abbbbbbbbbca', 'abbddbbbbbca', 'abbbbbbbbbca', 'abbbbbbbbbca', 'aeeeeeeeeeea', '.aaaaaaaaaa.'], { a: '#1a2038', b: '#3a68b8', c: '#2a4a88', d: '#f0d060', e: '#f4ecd4' }],
    lid: [['.....aa.....', '....abba....', '.....aa.....', '..aaaaaaaa..', '.abccbbbbba.', 'abccbbbbbbda', 'abbbbbbbbdda', '.aaaaaaaaaa.'], { a: '#4a2418', b: '#c87840', c: '#f0b070', d: '#9a5428' }],
    owlet: [['.a......a.', 'aba....aba', 'abbaaaabba', 'abccbbccba', 'abcdbbdcba', 'abbbeebbba', 'acfcfcfcba', 'abcfcfcfba', '.abcfcfba.', '..agaaha..', '..gg.hh...'], { a: '#3a2a20', b: '#a87a4a', c: '#f0e0c0', d: '#1a1a20', e: '#e8a030', f: '#c89a68', g: '#d04a5a', h: '#e8a030' }],
    cartwheel: [['...aaaaaa...', '..abbccbba..', '.ab.a..a.ba.', 'ab..a..a..ba', 'ab.aaaaaa.ba', 'acaaabcaaaca', 'acaaabcaaaca', 'ab.aaaaaa.ba', 'ab..a..a..ba', '.ab.a..a.ba.', '..abbccbba..', '...aaaaaa...'], { a: '#2a2a34', b: '#6a6a78', c: '#a8a8b8' }]
  };
  var V = GW.AdvFavors, old = V.makeFinds; V.makeFinds = function () {
    var S = this; Object.keys(ART).forEach(function (k) {
      var q = ART[k], w = q[0][0].length, h = q[0].length, cv = document.createElement('canvas'), g, tx; if (S.textures.exists('adv-' + k)) return; cv.width = w; cv.height = h; g = cv.getContext('2d');
      q[0].forEach(function (r, y) { for (var x = 0; x < w; x++) if (q[1][r[x]]) { g.fillStyle = q[1][r[x]]; g.fillRect(x, y, 1, 1); } }); tx = S.textures.addCanvas('adv-' + k, cv); tx.setFilter(1); tx.add('f0', 0, 0, 0, w, h);
    }); return old.apply(this, arguments);
  };
})();
