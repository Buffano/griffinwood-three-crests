/* Griffinwood: The Three Crests - js/adventure/art9.js : props for Bellmeadow, painted in code. GW.AdvArt.make9(scene) registers them. */
(function () {
  'use strict';
  var A = window.GW.AdvArt, k = A.kit;
  // a burrow: 0 empty, 1 with daisies (the marmot could be in there)
  function burrow(b, i) { var x, y, d; b.part(); for (y = 0; y < 20; y++) for (x = 0; x < 34; x++) { d = Math.hypot((x - 16.5) / 15, (y - 11) / 7.5); if (d < 1) b.px(x, y, y < 7 ? 0x9a744a : d > 0.8 ? 0x6a4a2c : 0x80603a); } for (y = 7; y < 16; y++) for (x = 8; x < 26; x++) if (Math.hypot((x - 16.5) / 7.5, (y - 11.5) / 4) < 1) b.px(x, y, y < 9 ? 0x120c10 : 0x2a1a18);
    if (i) [[4, 7], [9, 3], [17, 2], [25, 4], [29, 9], [6, 15], [26, 16]].forEach(function (q) { b.px(q[0], q[1], 0xf8d850); b.pxs([[q[0] - 1, q[1]], [q[0] + 1, q[1]], [q[0], q[1] - 1], [q[0], q[1] + 1]], 0xffffff); }); }
  // a big bell-flower on a leafy foot: 0 resting, 1 lit
  function bloom(b, i) { var c = i ? 0xf8e07a : 0x9a7ae0, h = i ? 0xfff6c8 : 0xc4b0f8, d = i ? 0xd0a040 : 0x6a4ab0; b.part(); b.rows(20, [[6, 15], [4, 17], [6, 15]], 0x4a8a3a); b.pxs([[7, 20], [12, 21], [5, 21]], 0x74b454); b.part(); b.rect(10, 13, 2, 8, 0x4a8a3a); b.part(); b.rows(3, [[9, 12], [7, 14], [6, 15], [6, 15], [5, 16], [5, 16], [5, 16], [4, 17], [3, 18]], c); b.vline(8, 5, 10, h); b.vline(9, 4, 10, h); b.vline(14, 6, 11, d); b.hline(11, 4, 17, d); b.pxs([[6, 12], [10, 12], [11, 12], [15, 12]], c); }
  A.make9 = function (S) { var t = k.tex; t(S, 'adv-burrow', 34, 20, 2, burrow); t(S, 'adv-beebloom', 22, 24, 2, bloom); };
})();
