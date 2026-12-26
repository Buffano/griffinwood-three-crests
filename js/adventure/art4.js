/* Griffinwood: The Three Crests - js/adventure/art4.js : props for the Old Quarter, painted in code. GW.AdvArt.make4(scene) registers them. */
(function () {
  'use strict';
  var A = window.GW.AdvArt, k = A.kit, COL = [[0x3a6a9a, 0x5a90c4], [0x8a3a5a, 0xc05c80], [0x3a7a52, 0x5cab74]];
  function brolly(b, i) {                                                               // an upside-down umbrella on a little stand; frames: colour * 5 + how full
    var c = COL[i / 5 | 0], f = i % 5; b.part(); b.rect(14, 18, 2, 8, 0x6e4630); b.rect(9, 25, 12, 2, 0x5a6078);
    b.part(); b.rows(8, [[1, 28], [1, 28], [2, 27], [3, 26], [4, 25], [6, 23], [8, 21], [10, 19], [12, 17]], c[0]); b.rows(9, [[3, 8], [4, 8], [5, 9], [7, 10]], c[1]); [8, 14, 20].forEach(function (x) { b.vline(x, 9, 13, c[1]); });
    b.part(); b.rows(5, [[6, 23], [3, 26], [2, 27], [4, 25]], 0x2c2640); if (f) { var w = [0, 5, 3, 1, 0][f]; b.rows(5, [[6 + w, 23 - w], [3 + w, 26 - w], [2 + w, 27 - w], [4 + w, 25 - w]], 0x7cc4e8); b.hline(6, 8 + w, 15, 0xd8f4ff); }
    b.part(); b.vline(14, 0, 6, 0x9a6a42); b.vline(15, 0, 6, 0x6e4630); b.hline(0, 14, 17, 0x9a6a42);
  }
  function crate(b) {
    b.part(); for (var i = 0; i < 13; i++) { b.vline(1 + i, 10 + (i >> 1), 23 + (i >> 1), 0x9a6a42); b.vline(26 - i, 10 + (i >> 1), 23 + (i >> 1), 0x7a4e32); }
    k.diamond(b, 14, 3, 12, 0xc08a58); [14, 19].forEach(function (y) { for (var j = 0; j < 13; j++) { b.px(1 + j, y + (j >> 1), 0x6e4630); b.px(26 - j, y + (j >> 1), 0x5a3824); } });
    [[7, 0xd9574a], [10, 0x4a82c8], [13, 0xe8c060], [16, 0x4fa06a], [19, 0x8a5cc0]].forEach(function (s) { b.part(); b.rect(s[0], 4 + (s[0] % 2), 3, 6, s[1]); b.hline(5 + (s[0] % 2), s[0], s[0] + 2, 0xf4ead0); });
  }
  function straw(b, on) { b.part(); k.diamond(b, 16, 1, 14, on ? 0xf2d27a : 0xc8a050); k.diamondLine(b, 16, 1, 14, 0x8a6a2a); [4, 7, 10, 13].forEach(function (y) { b.hline(y, 9, 23, on ? 0xfff0b0 : 0xe0bc6c); }); }
  function bollard(b) { b.part(); k.diamond(b, 9, 21, 7, 0x4a4660); b.part(); b.rect(5, 6, 9, 19, 0x7a7890); b.vline(6, 7, 24, 0xa8a6bc); b.vline(12, 7, 24, 0x5a5872); b.part(); b.rows(2, [[7, 11], [5, 13], [4, 14], [4, 14]], 0x9896ac); b.hline(12, 5, 13, 0xf0c24c); }
  function plate(b, i) {                                                                // kinds: plain, bell, sun, moon; then wound or not
    var on = i & 1, m = i >> 1, c = m === 1 ? (on ? 0xffe08a : 0xb98a2a) : on ? 0x7cc4e8 : 0x565070; b.part(); k.diamond(b, 16, 0, 15, c); k.diamondLine(b, 16, 0, 15, m ? 0xf0c24c : 0x342e44); k.diamondLine(b, 16, 2, 11, on ? 0xffffff : 0x7a7496);
    if (m === 2) { b.rows(1, [[15, 17], [14, 18], [15, 17]], 0xffd24a); b.pxs([[16, 0], [12, 2], [20, 2]], 0xffd24a); } if (m === 3) { b.rows(1, [[15, 17], [14, 15], [15, 17]], 0xe8ecff); }
  }
  function dial(b) { b.part(); k.diamond(b, 20, 62, 8, 0x4a4660); b.part(); b.rect(18, 36, 5, 31, 0x5a6078); b.vline(19, 37, 65, 0x8a92a8); b.part(); for (var y = 0; y < 38; y++) { var w = Math.round(Math.sqrt(Math.max(0, 19 * 19 - (y - 18.5) * (y - 18.5)))); if (w) b.hline(y, 20 - w, 20 + w, 0xb98a2a); var v = Math.round(Math.sqrt(Math.max(0, 256 - (y - 18.5) * (y - 18.5)))); if (v) b.hline(y, 20 - v, 20 + v, 0xf8ecc8); } for (var h = 0; h < 12; h++) { var a = h * Math.PI / 6; b.rect(Math.round(20 + Math.sin(a) * 13), Math.round(18.5 - Math.cos(a) * 13), h % 3 ? 1 : 2, h % 3 ? 1 : 2, 0x3a2c50); } }
  A.make4 = function (S) { var t = k.tex; t(S, 'adv-brolly', 30, 28, 15, brolly); t(S, 'adv-crate', 28, 31, 1, crate); t(S, 'adv-straw', 32, 16, 2, straw); t(S, 'adv-bollard', 19, 29, 1, bollard); t(S, 'adv-hourplate', 32, 16, 8, plate); t(S, 'adv-dial', 41, 71, 1, dial); };
})();
