/* Griffinwood: The Three Crests - js/adventure/art8.js : props for the road north, painted in code. GW.AdvArt.make8(scene) registers them. */
(function () {
  'use strict';
  var A = window.GW.AdvArt, k = A.kit;
  function log(b, i) { var c = i ? 0x8ab0c8 : 0x8a5a36, e = i ? 0xd8ecf8 : 0xd8a868, x, y, d; b.part(); for (y = 0; y < 18; y++) for (x = 0; x < 28; x++) { d = Math.hypot(x - 10, (y - 10) * 1.05); if (d < 8 && y - 10 < 7) b.px(x, y, d > 6.6 ? c : d > 4.6 && d < 5.4 ? (i ? 0xa8cce0 : 0xb07c46) : e); else if (x >= 10 && x < 26 - Math.abs(y - 8) * 0.4 && Math.abs(y - 8.5) < 6.4 && d >= 8) b.px(x, y, y < 5 ? (i ? 0xb8d8ea : 0xa87448) : y > 11 ? (i ? 0x6a8ca4 : 0x5e3a22) : c); } if (i) b.pxs([[16, 3], [20, 4], [22, 3], [14, 2]], 0xffffff); }
  function stone(b, i) { k.diamond(b, 13, 1, 11, i ? 0xb8b06a : 0x7a7e78); k.diamond(b, 13, 0, 11, i ? 0xf0e49a : 0xa4aaa0); b.pxs([[8, 5], [17, 6], [12, 8]], i ? 0xc8b860 : 0x868c84); if (!i) b.pxs([[10, 4], [11, 4], [15, 7], [16, 7]], 0x6a9a4a); }
  A.make8 = function (S) { var t = k.tex; t(S, 'adv-log', 28, 18, 2, log); t(S, 'adv-goatstone', 27, 13, 2, stone); };
})();
