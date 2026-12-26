/* Griffinwood: The Three Crests - js/adventure/art3.js : props for Velmarrow, painted in code. GW.AdvArt.make3(scene) registers them. */
(function () {
  'use strict';
  var A = window.GW.AdvArt, k = A.kit, MID = [[24, 4], [24, 12], [8, 12], [8, 4]];
  function pipe(b, m, wet) {
    var d; b.part(); k.diamond(b, 16, 0, 15, 0x484060); k.diamondLine(b, 16, 0, 15, 0x342e44);
    for (d = 0; d < 4; d++) if (m >> d & 1) { var e = MID[d]; [-2, -1, 0, 1, 2].forEach(function (o) { b.line(16, 8 + o, e[0], e[1] + o, Math.abs(o) === 2 ? 0xe8b070 : wet ? 0x86d4f8 : 0x8a5c3c); }); }
    if (m) { b.rect(14, 6, 5, 5, 0xe8b070); b.rect(15, 7, 3, 3, wet ? 0xd8f4ff : 0x8a5c3c); for (d = 0; d < 4; d++) if (m >> d & 1) b.line(16, 8, MID[d][0], MID[d][1], wet ? 0x86d4f8 : 0x8a5c3c); }
  }
  function drain(b, on) { b.part(); k.diamond(b, 16, 1, 13, 0x2c2640); k.diamondLine(b, 16, 1, 13, 0xf0c24c); [5, 8, 11].forEach(function (y) { b.hline(y, 10 + Math.abs(8 - y), 22 - Math.abs(8 - y), on ? 0x86d4f8 : 0x8a849a); }); }
  function cloud(b, f) {
    b.part(); b.rows(2, [[10, 17], [8, 20], [6, 23], [3, 25], [2, 26], [1, 27], [1, 27], [2, 26], [4, 24]], 0xaab2d0); b.rows(3, [[11, 16], [9, 15], [7, 13], [4, 9]], 0xe4e8f6); b.hline(9, 3, 25, 0x7f88b0); b.hline(10, 5, 23, 0x7f88b0);
    for (var i = 0; i < 7; i++) { var x = 4 + i * 3 + (i & 1), y = 12 + (i * 7 + f * 5) % 18; b.vline(x, y, y + 3, 0x9ccdf2); b.vline(x + 1, Math.min(34, y + 9), Math.min(36, y + 11), 0x9ccdf2); }
  }
  function gorse(b) { b.part(); b.rows(3, [[9, 16], [6, 20], [4, 22], [3, 23], [2, 24], [1, 25], [1, 25], [1, 25], [2, 24], [3, 23], [5, 21]], 0x4f7a34); b.rows(4, [[10, 14], [7, 12], [5, 10], [4, 7]], 0x7aa648); b.pxs([[8, 6], [13, 5], [18, 7], [6, 9], [11, 9], [16, 10], [21, 9], [9, 12], [14, 12], [19, 12]], 0xf2c832); b.pxs([[9, 6], [14, 5], [19, 7], [12, 9], [17, 10], [10, 12]], 0xfff0a0); }
  A.make3 = function (S) { var t = k.tex; t(S, 'adv-gut', 32, 16, 32, function (b, i) { pipe(b, i >> 1, i & 1); }); t(S, 'adv-drain', 32, 16, 2, function (b, i) { drain(b, i); }); t(S, 'adv-cloud', 29, 38, 3, cloud); t(S, 'adv-gorse', 27, 15, 1, gorse); };
})();
