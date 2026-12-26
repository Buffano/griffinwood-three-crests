/* Griffinwood: The Three Crests - js/adventure/art5.js : props for chapters seven to nine, painted in code. GW.AdvArt.make5(scene) registers them. */
(function () {
  'use strict';
  var A = window.GW.AdvArt, k = A.kit;
  function frog(b, i) {                                                                 // six sizes, two frames each: quiet, singing
    var n = i >> 1, sing = i & 1, w = 11 - n, h = 9 - (n >> 1), base = 23, c = [0x3f7a3a, 0x4a8a42, 0x5a9a48, 0x6fae4a, 0x86c058, 0xa4d468][n], y, t = base - h;
    b.part(); for (y = 0; y < h; y++) { var r = Math.round(w * Math.sqrt(1 - Math.pow((y - h * 0.6) / (h * 0.9), 2))); b.hline(t + y, 12 - r, 11 + r, c); } b.hline(base - 1, 12 - w + 1, 10 + w, 0x2f5a2c);
    b.part(); b.rect(12 - Math.round(w * 0.7), t - 3, 4, 5, c); b.rect(8 + Math.round(w * 0.7), t - 3, 4, 5, c); b.rect(13 - Math.round(w * 0.7), t - 2, 2, 2, 0xffffff); b.rect(9 + Math.round(w * 0.7), t - 2, 2, 2, 0xffffff); b.px(14 - Math.round(w * 0.7), t - 1, 0x1a1a20); b.px(9 + Math.round(w * 0.7), t - 1, 0x1a1a20);
    if (sing) { b.rect(9, t + 3, 6, 3, 0x7a2a3a); b.hline(t + 5, 10, 13, 0xe8808a); } else b.hline(t + 4, 8, 15, 0x2f5a2c); b.rows(base - 3, [[9, 14], [10, 13]], 0xe8f0c0); b.part(); b.rect(9, base - 1, 6, 2, 0xf4f0e8);
  }
  function bell(b, i) {                                                                 // five sizes, down or up
    var n = i >> 1, up = i & 1, r = 5 + n, y, top = up ? 10 : 14; b.part(); b.rect(3, 6, 2, 40, 0x6e4630); b.rect(25, 6, 2, 40, 0x6e4630); b.vline(3, 7, 45, 0x9a6a42); b.vline(25, 7, 45, 0x9a6a42); b.part(); b.rect(1, 5, 28, 3, 0x8a5c3c); b.hline(5, 2, 28, 0xb07a4c);
    b.part(); for (y = 0; y < r + 5; y++) { var q = up ? r + 4 - y : y, w = q < 2 ? 2 : q > r + 2 ? r : Math.round(2 + (r - 3) * Math.min(1, q / (r * 0.7))); b.hline(top + y, 15 - w, 14 + w, up ? 0xf0c24c : 0xa8812e); b.px(16 - w, top + y, up ? 0xffe9a0 : 0xd0a848); } b.rect(14, up ? top - 2 : top + r + 5, 2, 2, 0x3a3350);
    b.part(); b.vline(27, 9, 38, 0xe8dcc0); b.rect(26, 36, 3, 5, 0xd9483f);
  }
  function rose(b, sad) { b.part(); b.rows(17, [[5, 14], [5, 14], [6, 13], [6, 13], [7, 12]], 0xb0643c); b.hline(17, 5, 14, 0xd08850); b.part(); b.vline(9, 9, 16, 0x4a7a34); b.vline(10, 9, 16, 0x5c9440); b.pxs([[7, 13], [8, 13], [12, 12], [11, 12], [6, 12], [13, 11]], 0x6fae4a); var y = sad ? 8 : 2, x = sad ? 3 : 0, c = sad ? 0x8a5a6a : 0xe0485a; b.part(); b.rows(y, [[8 - x, 11 - x], [6 - x, 13 - x], [6 - x, 13 - x], [6 - x, 13 - x], [7 - x, 12 - x], [8 - x, 11 - x]], c); b.pxs([[8 - x, y + 2], [9 - x, y + 1], [10 - x, y + 1], [11 - x, y + 2], [10 - x, y + 3], [9 - x, y + 3]], sad ? 0xb0808c : 0xff98a4); }
  function slab(b, i) {                                                                 // one ninth of a crown, cut from a picture 96 by 48
    var n = i, cx = n % 3, cy = n / 3 | 0, y, x; k.diamond(b, 16, 0, 15, 0x4a5a8a);
    for (y = 0; y < 16; y++) for (x = 0; x < 32; x++) { if (Math.abs(x - 15.5) / 16 + Math.abs(y - 7.5) / 8 > 0.96) continue; var gx = cx + ((x - 15.5) / 32 + (y - 7.5) / 16) + 0.5, gy = cy + ((y - 7.5) / 16 - (x - 15.5) / 32) + 0.5, u = gx - 1.5, v = gy - 1.5, sx = u - v, sy = u + v, c = 0x4a5a8a;
      if (Math.abs(Math.hypot(sx, sy) - 1.75) < 0.12) c = 0xc8d4f4; if (sy > -0.2 && sy < 0.95 && Math.abs(sx) < 1.15) c = 0xe8b83c; if (sy <= -0.2 && sy > -1.15 && Math.abs(((sx + 1.15) % 0.77 + 0.77) % 0.77 - 0.385) < 0.36 * (1.15 + sy) + 0.03 && Math.abs(sx) < 1.15) c = 0xf4d060; if (sy > 0.7 && sy < 0.95 && Math.abs(sx) < 1.15) c = 0xb8862a;
      if (Math.hypot(sx, sy - 0.15) < 0.24 || (sy > 0.2 && sy < 0.62 && Math.abs(sx) < 0.13)) c = 0x3a8ae0; b.px(x, y, c); }
    k.diamondLine(b, 16, 0, 15, 0x20284a);
  }
  function stone(b, i) { var c = [0xd9483f, 0xf0c24c, 0x5cb85a, 0x4a90e0, 0xa86ad0][i]; b.part(); k.diamond(b, 11, 18, 9, 0x5a5872); b.part(); b.rect(4, 10, 14, 12, 0x7a7890); b.vline(5, 11, 21, 0xa8a6bc); b.part(); b.rows(1, [[8, 13], [6, 15], [5, 16], [5, 16], [5, 16], [5, 16], [6, 15], [8, 13]], c); b.pxs([[8, 3], [9, 2], [8, 4], [9, 3]], 0xffffff); }
  function crab(b, i) { b.part(); b.rows(6, [[6, 15], [4, 17], [4, 17], [4, 17], [6, 15]], 0xe06a48); b.hline(7, 7, 13, 0xf89a70); b.part(); b.rect(1, 1 + i, 4, 4, 0xe06a48); b.rect(17, 2 - i, 4, 4, 0xe06a48); b.px(3, 1 + i, 0x2b1c30); b.px(18, 2 - i, 0x2b1c30); b.rect(8, 3, 2, 3, 0xffffff); b.rect(12, 3, 2, 3, 0xffffff); b.px(9, 4, 0x1a1a20); b.px(12, 4, 0x1a1a20); b.pxs([[4, 11], [6, 12], [15, 12], [17, 11]], 0xb84a30); }
  function flag(b) { b.part(); b.vline(4, 1, 17, 0x6e4630); b.rows(1, [[5, 13], [5, 12], [5, 10], [5, 12], [5, 13]], 0xd9483f); b.hline(1, 5, 12, 0xf08878); }
  function box(b) { b.part(); k.diamond(b, 14, 14, 9, 0x6e4630); b.part(); b.rect(4, 12, 20, 9, 0x9a6a42); b.hline(12, 4, 23, 0xc08a58); [7, 13, 19].forEach(function (x) { b.part(); b.vline(x, 1, 11, 0x6e4630); b.rect(x + 1, 1, 5, 4, 0xd9483f); }); }
  function sand(b) { b.part(); k.diamond(b, 16, 2, 14, 0xc8ae7c); b.rows(1, [[13, 18], [9, 22], [6, 25], [4, 27]], 0xdcc494); b.pxs([[10, 6], [15, 4], [20, 7], [13, 9], [18, 11], [23, 8], [8, 8]], 0xa88e5c); k.diamondLine(b, 16, 2, 14, 0x8a744a); }
  function rack(b, on) { b.part(); b.rect(9, 18, 8, 12, 0x5a6078); b.vline(10, 19, 29, 0x8a92a8); if (on) { b.part(); b.vline(13, 2, 18, 0x9a6a42); b.rows(3, [[12, 14], [8, 18], [5, 21], [3, 23], [2, 24]], 0x7a4aa8); b.hline(4, 9, 13, 0xb088d8); b.pxs([[2, 8], [8, 8], [13, 8], [18, 8], [24, 8]], 0x7a4aa8); } }
  A.make5 = function (S) { var t = k.tex; t(S, 'adv-frog', 24, 26, 12, frog); t(S, 'adv-bigbell', 30, 48, 10, bell); t(S, 'adv-rose', 20, 23, 2, rose); t(S, 'adv-slab', 32, 16, 8, slab); t(S, 'adv-lightstone', 22, 30, 5, stone); t(S, 'adv-crab', 22, 14, 2, crab); t(S, 'adv-pennant', 15, 19, 1, flag); t(S, 'adv-flagbox', 28, 26, 1, box); t(S, 'adv-sand', 32, 18, 1, sand); t(S, 'adv-rack', 27, 31, 2, rack); };
})();
