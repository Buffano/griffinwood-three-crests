/* Griffinwood: The Three Crests - js/adventure/art2.js
 * Props for the later chapters, painted in code like everything else (1 art pixel = 2 world px). GW.AdvArt.make2(scene) registers them.
 */
(function () {
  'use strict';
  var GW = window.GW, A = GW.AdvArt, k = A.kit, K = null, GOLD = 0xf0c24c, GOLDD = 0xb98a2a, WOOD = 0x9a6a42, WOODD = 0x6e4630, WOODL = 0xc08a58, IRON = 0x5a6078;
  A.BOOK = [0xd9574a, 0xe8a83c, 0x4fa06a, 0x4a82c8, 0x8a5cc0];
  function flameAt(b, x, y) { b.part(); b.rows(y, [[x, x], [x - 1, x], [x - 1, x + 1], [x - 2, x + 1], [x - 2, x + 1], [x - 1, x]], 0xff9a3a); b.px(x - 1, y + 3, 0xfff0a0); b.px(x, y + 3, 0xfff0a0); b.px(x - 1, y + 4, 0xfff0a0); b.px(x, y + 4, 0xfff0a0); }
  function candle(b, i) {                                                              // tall iron stand with three candles
    b.part(); k.diamond(b, 11, 34, 6, IRON); b.part(); b.rect(10, 16, 2, 21, IRON); b.vline(10, 17, 34, 0x8a92a8); b.part(); b.hline(15, 4, 17, IRON); b.hline(16, 6, 15, IRON);
    [[4, 9], [10, 5], [16, 9]].forEach(function (c) { b.part(); b.rect(c[0], c[1] + 1, 3, 14 - c[1], 0xf4ead0); b.vline(c[0] + 2, c[1] + 2, 13, 0xd2bfa0); if (i) flameAt(b, c[0] + 1, c[1] - 5); else b.px(c[0] + 1, c[1], 0x3a3350); });
  }
  var DISH = {
    soup: function (b) { b.part(); b.rows(7, [[4, 17], [4, 17], [5, 16], [6, 15], [8, 13]], 0xd9e2ee); b.part(); b.rows(5, [[6, 15], [5, 16]], 0xe08a3a); b.px(8, 5, 0xfff0a0); b.px(12, 6, 0x6fae4a); b.px(10, 5, 0x6fae4a); },
    bread: function (b) { b.part(); b.rows(4, [[7, 14], [5, 16], [4, 17], [4, 17], [4, 17], [5, 16]], 0xd69a50); b.pxs([[7, 5], [8, 6], [11, 5], [12, 6], [15, 6]], 0xf6d090); b.hline(9, 6, 15, 0x9a6230); },
    pie: function (b) { b.part(); b.rows(8, [[5, 16], [6, 15], [7, 14]], 0xc8ccd8); b.part(); b.rows(4, [[7, 14], [5, 16], [4, 17], [4, 17]], 0xe8b868); b.pxs([[8, 5], [10, 6], [12, 5], [14, 6], [7, 6]], 0xa8483a); b.hline(7, 4, 17, 0xb9803a); },
    cake: function (b) { b.part(); b.rows(3, [[7, 14], [6, 15], [6, 15], [6, 15], [6, 15], [6, 15], [6, 15]], 0xf6d8e0); b.hline(6, 6, 15, 0xc86a86); b.hline(9, 6, 15, 0xd8a8b8); b.pxs([[8, 3], [11, 3], [13, 3]], 0xd9483f); b.px(10, 2, 0xd9483f); },
    fish: function (b) { b.part(); b.rows(8, [[4, 17], [5, 16]], 0xd9e2ee); b.part(); b.rows(5, [[7, 13], [5, 15], [6, 14]], 0x7fb0c8); b.pxs([[16, 4], [17, 4], [16, 5], [16, 6], [17, 7]], 0x5a8aa8); b.px(7, 6, 0x2b1c30); b.pxs([[10, 5], [12, 6]], 0xb8dce8); }
  };
  function stand(b) { b.part(); k.diamond(b, 14, 14, 11, WOODD); b.part(); b.rect(11, 6, 6, 14, WOOD); b.vline(11, 8, 18, WOODL); b.vline(16, 8, 18, WOODD); b.part(); k.diamond(b, 14, 0, 12, 0xf2ead8); k.diamondLine(b, 14, 0, 12, 0xb84a52); }
  function mirror(b, s) {                                                              // round glass on a post; the gold bar shows which way it leans
    b.part(); k.diamond(b, 14, 27, 9, 0x8a849a); b.part(); b.rect(13, 18, 2, 14, GOLDD); b.part(); b.rows(2, [[10, 17], [8, 19], [7, 20], [6, 21], [6, 21], [5, 22], [5, 22], [5, 22], [5, 22], [5, 22], [6, 21], [6, 21], [7, 20], [8, 19], [10, 17]], GOLD);
    b.part(); b.rows(4, [[10, 17], [9, 18], [8, 19], [7, 20], [7, 20], [7, 20], [7, 20], [8, 19], [9, 18], [10, 17]], 0xbfe0f0); if (s) { b.rect(8, 8, 12, 2, 0xffffff); } else { b.rect(13, 4, 2, 10, 0xffffff); }
  }
  function star(b, on) { b.part(); k.diamond(b, 14, 27, 8, 0x8a849a); b.part(); b.rect(13, 18, 2, 14, 0x8a849a); b.part(); b.rows(3, [[13, 14], [13, 14], [12, 15], [12, 15], [6, 21], [7, 20], [9, 18], [9, 18], [8, 19], [8, 11]], on ? 0xfff0a0 : 0x6e78a0); b.hline(12, 16, 19, on ? 0xfff0a0 : 0x6e78a0); b.hline(13, 8, 9, on ? 0xffe070 : 0x6e78a0); b.hline(13, 18, 19, on ? 0xffe070 : 0x6e78a0); b.rect(12, 8, 4, 3, on ? 0xffffff : 0x9aa4c8); }
  function moon(b) { b.part(); k.diamond(b, 14, 27, 9, 0x8a849a); b.part(); b.rect(12, 18, 4, 14, 0xa8a2b4); b.part(); b.rect(7, 3, 14, 16, GOLDD); b.part(); b.rect(9, 5, 10, 12, 0x2a3a6a); b.part(); b.rows(6, [[12, 15], [11, 13], [10, 12], [10, 12], [10, 12], [10, 12], [11, 13], [12, 15]], 0xfff6cf); b.part(); b.rows(0, [[13, 14], [10, 17], [8, 19]], GOLD); }
  function wheel(b, n) {                                                               // spoked windlass wheel; one spoke is painted red and should end up on top
    b.part(); k.diamond(b, 15, 26, 10, 0x8a849a); b.part(); b.rect(13, 18, 4, 13, WOODD);
    b.part(); b.rows(1, [[11, 18], [8, 21], [6, 23], [5, 24], [4, 25], [4, 25], [3, 26], [3, 26], [3, 26], [3, 26], [3, 26], [3, 26], [3, 26], [3, 26], [4, 25], [4, 25], [5, 24], [6, 23], [8, 21], [11, 18]], WOOD);
    b.rows(4, [[12, 17], [10, 19], [8, 21], [7, 22], [7, 22], [6, 23], [6, 23], [6, 23], [6, 23], [7, 22], [7, 22], [8, 21], [10, 19], [12, 17]], 0x3a2c40);
    b.rect(14, 4, 2, 14, WOODL); b.rect(6, 10, 18, 2, WOODL); var P = [[13, 0, 4, 9], [18, 9, 10, 4], [13, 14, 4, 9], [2, 9, 10, 4]][n]; b.part(); b.rect(P[0], P[1], P[2], P[3], 0xe0483c); b.part(); b.rect(12, 8, 6, 6, GOLD); b.rect(14, 10, 2, 2, GOLDD);
  }
  function goose(b, f) {
    var W = 0xf6f4ee, S = 0xd4d2dc, u = f === 1 ? 1 : 0; b.part(); b.rect(9, 19, 2, 3 - u, 0xf2a03a); b.rect(14, 19, 2, 2 + u, 0xf2a03a);
    b.part(); b.rows(11, [[5, 17], [3, 19], [3, 19], [4, 19], [5, 18], [6, 17], [8, 15]], W); b.pxs([[2, 11], [1, 10], [2, 10], [3, 11]], W); b.part(); b.rows(f === 2 ? 6 : 12, [[6, 14], [5, 14], [6, 13], [8, 12]], S);
    b.part(); b.rect(17, 4, 3, 9, W); b.part(); b.rows(2, [[17, 20], [16, 21], [16, 21], [17, 20]], W); b.px(19, 3, 0x2b1c30); b.part(); b.rows(3, [[22, 24], [22, 23]], 0xf2a03a);
  }
  function nest(b, i) { b.part(); k.diamond(b, 16, 2, 14, 0xc89a4a); k.diamondLine(b, 16, 2, 14, 0xe8c878); k.diamond(b, 16, 5, 8, i ? 0xf0d890 : 0x8a6430); b.pxs([[6, 10], [9, 12], [23, 11], [26, 9], [12, 14], [19, 14]], 0x8a6430); }
  function hay(b) { b.part(); b.rows(8, [[6, 25], [4, 27], [3, 28], [3, 28], [3, 28], [3, 28], [3, 28], [3, 28], [4, 27], [6, 25], [9, 22]], 0xe0b04a); b.part(); b.rows(3, [[10, 21], [7, 24], [6, 25], [6, 25], [8, 23], [11, 20]], 0xf2cc6a); b.hline(12, 4, 27, 0xb8842e); b.pxs([[8, 10], [13, 15], [19, 10], [23, 14], [16, 5], [11, 6]], 0xb8842e); }
  function post(b, i) {                                                                // little peg with a flag on it once the garland is tied
    b.part(); k.diamond(b, 16, 14, 7, 0x6f9a48); b.part(); b.rect(14, 5, 4, 15, WOOD); b.vline(14, 6, 18, WOODL); b.part(); b.rect(13, 3, 6, 3, i ? GOLD : WOODD);
    if (i) { var c = [0, 0xf07a9a, 0xf2c04a, 0x62c6a0, 0x7f9cf0][i]; b.part(); b.rows(6, [[18, 25], [18, 24], [18, 23], [18, 21], [18, 19]], c); }
  }
  function book(b, i) {                                                                // fat volume on a reading stand, number on the cover
    var c = A.BOOK[i], n = [['010', '110', '010', '010', '111'], ['110', '001', '010', '100', '111'], ['110', '001', '010', '001', '110'], ['101', '101', '111', '001', '001'], ['111', '100', '110', '001', '110']][i];
    b.part(); k.diamond(b, 15, 27, 9, WOODD); b.part(); b.rect(13, 20, 4, 12, WOOD); b.part(); b.rect(5, 1, 20, 21, c); b.rect(5, 1, 3, 21, K.shade(c, 0.7)); b.vline(24, 2, 21, 0xf4ead0); b.hline(21, 8, 24, 0xf4ead0); b.rect(10, 3, 12, 15, K.light(c, 0.25)); b.part();
    n.forEach(function (r, y) { for (var x = 0; x < 3; x++) if (r[x] === '1') b.rect(13 + x * 2, 5 + y * 2, 2, 2, 0xfff6dc); });
  }
  var RUNE = {
    candle: function (b, c) { b.rect(13, 9, 4, 8, c); b.px(14, 6, c); b.px(15, 6, c); b.px(14, 5, c); b.px(15, 7, c); b.px(14, 7, c); b.hline(17, 11, 18, c); },
    river: function (b, c) { [6, 10, 14].forEach(function (y) { b.hline(y, 9, 11, c); b.hline(y + 1, 12, 14, c); b.hline(y, 15, 17, c); b.hline(y + 1, 18, 20, c); }); },
    shadow: function (b, c) { b.rows(5, [[14, 15], [13, 16], [14, 15], [12, 17], [12, 17], [13, 16]], c); b.hline(11, 14, 15, c); b.rows(13, [[10, 18], [9, 16], [11, 14]], c); },
    map: function (b, c) { b.hline(5, 9, 20, c); b.hline(17, 9, 20, c); b.vline(9, 5, 17, c); b.vline(20, 5, 17, c); b.line(11, 14, 14, 9, c); b.line(14, 9, 18, 12, c); b.px(17, 7, c); b.px(18, 8, c); b.px(18, 7, c); b.px(17, 8, c); },
    echo: function (b, c) { b.vline(10, 9, 13, c); b.vline(13, 7, 15, c); b.vline(16, 6, 16, c); b.vline(19, 4, 18, c); },
    key: function (b, c) { b.rows(5, [[12, 16], [11, 17], [11, 17], [12, 16]], c); b.rect(13, 6, 2, 2, 0x5a5478); b.rect(14, 9, 2, 9, c); b.hline(14, 16, 18, c); b.hline(17, 16, 18, c); }
  };
  function rune(b, i, lit) { b.part(); k.diamond(b, 15, 21, 11, 0x6e6784); b.part(); b.rows(1, [[9, 20], [7, 22], [6, 23]], 0x9a94b0); b.rect(6, 4, 18, 22, 0x8a84a0); b.vline(6, 5, 24, 0xb8b2cc); b.part(); b.rect(8, 3, 14, 17, 0x5a5478); b.part(); RUNE[GW.AdvRules.Runes.STONES[i]](b, lit ? 0xfff0a0 : 0xb8a0ff); }
  function mat(b) { b.part(); k.diamond(b, 16, 0, 15, 0x7a3a6a); k.diamondLine(b, 16, 0, 15, GOLD); b.rows(4, [[15, 16], [13, 18], [11, 20], [15, 16], [15, 16], [15, 16]], GOLD); }
  function lens(b, on) { b.part(); k.diamond(b, 16, 1, 14, on ? 0xd8b8ff : 0x4a3a7a); k.diamondLine(b, 16, 1, 14, 0xe8d8ff); b.rows(5, [[15, 16], [12, 19], [14, 17], [13, 14]], on ? 0xffffff : 0xb08af0); b.hline(8, 17, 18, on ? 0xffffff : 0xb08af0); }
  function pile(b, i) { [[0x4a82c8, 0xd9574a, 0xe8a83c], [0x4fa06a, 0x8a5cc0, 0xd9574a]][i].forEach(function (c, n) { var x = 5 + (n & 1) * 2, y = 16 - n * 6; b.part(); b.rect(x, y, 19, 6, c); b.rect(x + 2, y + 2, 17, 3, 0xf4ead0); b.hline(y + 1, x + 1, x + 16, K.light(c, 0.3)); }); }

  A.make2 = function (scene) {
    K = GW.Sprites.kit; var t = k.tex;
    t(scene, 'adv-candle', 22, 42, 2, candle); t(scene, 'adv-stand', 28, 26, 1, stand); GW.AdvRules.Supper.DISHES.forEach(function (d) { t(scene, 'adv-dish-' + d, 22, 13, 1, DISH[d]); });
    t(scene, 'adv-mirror', 28, 36, 2, mirror); t(scene, 'adv-star', 28, 36, 2, star); t(scene, 'adv-moon', 28, 36, 1, moon); t(scene, 'adv-wheel', 30, 36, 4, wheel);
    t(scene, 'adv-goose', 26, 22, 3, goose); t(scene, 'adv-nest', 32, 18, 2, nest); t(scene, 'adv-hay', 32, 20, 1, hay); t(scene, 'adv-post', 32, 21, 5, post);
    t(scene, 'adv-book', 30, 36, 5, book); t(scene, 'adv-rune', 30, 32, 12, function (b, i) { rune(b, i >> 1, i & 1); }); t(scene, 'adv-mat', 32, 16, 1, mat); t(scene, 'adv-lens', 32, 16, 2, lens); t(scene, 'adv-pile', 28, 23, 2, pile);
    t(scene, 'adv-flame', 8, 9, 2, function (b, i) { flameAt(b, 4, 1 + i); });
  };
})();
