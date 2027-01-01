/* Griffinwood: The Three Crests - js/adventure/art.js
 * Pixel art for the adventure's own props, painted in code like the rest of the village (1 art pixel = 2 world px).
 * GW.AdvArt.make(scene) registers the textures; hero(choice) turns the creator's choices into a js/sprites.js character.
 */
(function () {
  'use strict';
  var GW = (window.GW = window.GW || {}), A = (GW.AdvArt = {}), K = null;
  A.BELL = [0xf07a8c, 0xf2c04a, 0x62c6a0, 0x7f9cf0];
  A.CREST = { lift: 0xb88a58, sorryrocks: 0xa8a8b0, toll: 0x6ad8c8, shares: 0xf0a83a, carts: 0x8ab0d8, forgeheat: 0xff8a3a, skychart: 0xa8b8ff, quilt: 0xe88aa8, skylamps: 0xffe08a, rollcall: 0xf0eee4, whistler: 0xd0a070, beedance: 0xf8d850, logpile: 0xc08a58, hatgoats: 0xf0d878, rowboat: 0x7fc8e8, flame: 0xff9a4a, stone: 0x8fd078, song: 0x9ab0ff, candle: 0xffc05a, supper: 0xf08a6a, star: 0xb8c8ff, wheel: 0xe0a860, goose: 0xf4f0e4, garland: 0xf07a9a, echo: 0xb08af0, rune: 0x7fd8e0, book: 0x8fd078, key: 0xf0c24c, gutter: 0x86d4f8, cake: 0xf6b8cc, water: 0x7cc4e8, books: 0xd98a5a, hours: 0xf2d27a, choir: 0x8fd078, bells: 0xf0c24c, roses: 0xe8707a, guard: 0xa87ad0, mosaic: 0x6fb0e0, guests: 0xf0a860, rafts: 0xc8935a, crabs: 0xf0805a, door: 0x7fc8f0, hops: 0x8ad0a8, acorns: 0xc88a4a, threads: 0xf4e07a, mow: 0x7cc05a, beds: 0xe8586a, tiles: 0xf0d070, baskets: 0xc89a5a, crow: 0x8a86b8, apples: 0xf0c040, trunks: 0xb8743a, band: 0xf0c24c, buckets: 0x8ab0c8, pots: 0xd0704a, duel: 0xa88af0, frogs: 0x6ac05a, line: 0xd8574a, helmets: 0xb8c0d0, torches: 0xffa040, mimics: 0xc88a3a, flags: 0xe04a5a, cogs: 0xd8b04a };

  A.hero = function (h) {
    var R = GW.AdvRules, c = R.pick('color', h.color), hr = R.pick('hair', h.hair);
    return { id: 'hero-' + R.FEATURES.map(function (f) { return h[f]; }).join('-'), style: 'hero', hatStyle: h.hat, hairStyle: hr.id, tool: h.tool,
             hat: h.hat === 'sun' ? 0xecd078 : c.hat, coat: c.coat, accent: c.accent, skin: R.pick('skin', h.skin).color, hair: hr.color, pants: 0x4a3f5c, shoe: 0x6e4a30 };
  };
  // paint one frame straight onto a canvas (creator preview, portraits): no Phaser needed
  A.frame = function (cv, ch, pose) {
    var g = cv.getContext('2d'); K = GW.Sprites.kit; g.clearRect(0, 0, cv.width, cv.height); K.paint(g, GW.Sprites._drawChar(ch, pose), 0, 0);
  };

  function buf(w, h, draw) { var b = new K.Buf(w, h); draw(b); return K.finish(b); }
  function tex(scene, key, w, h, frames, draw) {
    if (scene.textures.exists(key)) return;
    var c = K.canvas(w * frames, h), i;
    for (i = 0; i < frames; i++) K.paint(c.ctx, buf(w, h, function (b) { draw(b, i); }), i * w, 0);
    var t = scene.textures.addCanvas(key, c.cv); K.crisp(t);
    for (i = 0; i < frames; i++) t.add('f' + i, 0, i * w, 0, w, h);
  }
  function diamond(b, cx, y0, hw, c) {                                                 // 2:1 iso diamond, hw = half width in pixels
    var rows = hw, y, w; for (y = 0; y < rows; y++) { w = y < rows / 2 ? (y + 1) * 2 : (rows - y) * 2; b.span(y0 + y, cx - w, cx + w - 1, c); }
  }
  function diamondLine(b, cx, y0, hw, c) { for (var y = 0; y < hw; y++) { var w = y < hw / 2 ? (y + 1) * 2 : (hw - y) * 2; b.hline(y0 + y, cx - w, cx - w + 1, c); b.hline(y0 + y, cx + w - 2, cx + w - 1, c); } }
  var STONE = 0xb7b2c0, STONEL = 0xd6d2dc, STONED = 0x8a849a, STONEX = 0x645d78, GOLD = 0xf0c24c, GOLDD = 0xb98a2a;

  function lamp(b, lit) {                                                               // a squat stone brazier with a glass wisp in it
    b.part(); diamond(b, 11, 26, 9, STONED); b.part(); b.rect(4, 27, 14, 3, STONED);
    b.part(); b.rect(8, 17, 6, 12, STONE); b.px(9, 20, STONEL); b.px(9, 24, STONEL); b.vline(12, 19, 27, STONEX);
    b.part(); b.rows(14, [[4, 17], [5, 16], [7, 14]], STONE); b.hline(14, 4, 17, lit ? GOLD : STONEL);
    b.part(); b.rows(3, [[9, 12], [7, 14], [6, 15], [6, 15], [5, 16], [5, 16], [5, 16], [6, 15], [6, 15], [7, 14], [8, 13]], lit ? 0xffd27a : 0x5a5478);
    if (lit) { b.rows(6, [[10, 11], [9, 12], [8, 13], [8, 13], [8, 13], [9, 12]], 0xfff3b8); b.px(10, 9, 0xffffff); b.px(11, 9, 0xffffff); b.px(10, 5, 0xff9a4a); b.px(11, 4, 0xff9a4a); b.px(8, 8, 0xffb05a); b.px(13, 9, 0xffb05a); }
    else { b.vline(7, 6, 9, 0x8a84ac); b.px(8, 5, 0x8a84ac); b.px(11, 10, 0x3f3a5c); b.px(10, 10, 0x3f3a5c); }
    b.part(); b.rect(9, 1, 4, 2, GOLDD); b.px(10, 0, GOLD); b.px(11, 0, GOLD);
  }
  function stone(b, lit) {                                                              // carved cube, 32 x 28, sits on a 32 x 16 cell
    var y, top = 0, h = 11, cx = 16;
    b.part(); for (y = 8; y < 16; y++) b.span(top + y + h, cx - (16 - y) * 2, cx - 1, STONE); b.rows(top + 8, [], STONE);
    for (y = 0; y < h; y++) b.rect(2, 8 + y, 14, 1, STONE); for (y = 8; y < 16; y++) b.span(top + y, cx - (16 - y) * 2 + 2, cx - 1, STONE);
    b.part(); for (y = 0; y < h; y++) b.rect(16, 8 + y, 14, 1, STONED); for (y = 8; y < 16; y++) b.span(top + y + h, cx, cx + (16 - y) * 2 - 1, STONED);
    b.part(); diamond(b, cx, top, 15, STONEL); diamondLine(b, cx, top, 15, 0xece9f0);
    var c = lit ? GOLD : STONEX, d = lit ? 0xfff0a0 : 0x8a849a;                          // a feather on the top face
    b.pxs([[11, 8], [12, 8], [13, 7], [14, 7], [15, 7], [16, 6], [17, 6], [18, 6], [19, 5], [20, 5], [13, 8], [14, 8], [15, 8], [16, 7], [17, 7], [18, 7], [19, 6], [15, 6], [16, 5], [17, 5], [18, 5]], c); b.pxs([[13, 7], [15, 7], [17, 6], [19, 5]], d);
    b.pxs([[4, 13], [5, 13], [8, 18], [9, 18], [12, 14]], STONED); b.pxs([[20, 19], [21, 19], [25, 13], [27, 15]], STONEX);
    if (lit) for (y = 0; y < 14; y += 1) { b.px(2 + y, 17 + (y >> 1), GOLDD); b.px(29 - y, 17 + (y >> 1), GOLDD); }
  }
  function plate(b, on) {
    b.part(); diamond(b, 16, 1, 14, on ? 0xf0d890 : 0xa8a2b4); diamondLine(b, 16, 1, 14, on ? 0xfff3b8 : GOLDD);
    b.pxs([[13, 8], [14, 7], [15, 7], [16, 6], [17, 6], [18, 5], [15, 8], [16, 8], [17, 7]], on ? GOLDD : 0x6e6784);
  }
  function flag(b) { b.part(); diamond(b, 16, 0, 16, 0x86bb62); diamondLine(b, 16, 0, 16, 0x5f9a4a); }
  function bell(b, c, lit) {
    var P = lit ? K.light(c, 0.35) : c, G = 0x3c7f47, GL = 0x5fae5a;
    b.part(); b.rows(26, [[5, 9], [3, 10], [2, 9]], GL); b.rows(26, [[14, 18], [13, 20], [14, 21]], GL);
    b.part(); b.rect(11, 12, 2, 18, G); b.pxs([[11, 14], [11, 18], [11, 22]], GL);
    b.part(); b.rows(2, [[10, 13], [8, 15], [7, 16], [6, 17], [6, 17], [6, 17], [5, 18], [5, 18], [4, 19]], P);
    b.part(); b.rows(11, [[3, 6], [3, 5]], P); b.rows(11, [[9, 14], [10, 13]], P); b.rows(11, [[17, 20], [18, 20]], P);
    b.vline(9, 4, 9, K.light(P, 0.35)); b.vline(14, 5, 10, K.shade(P, 0.8)); b.px(10, 1, G); b.px(13, 1, G); b.hline(1, 11, 12, GL);
    b.part(); b.rect(11, 13, 2, 2, lit ? 0xffffff : GOLD);
  }
  function feather(b, f) {
    var s = [0, 1, 2, 1][f]; b.part(); b.rows(2, [[9 - s, 10], [7, 11 - s], [6, 11 - s], [5 + (s >> 1), 10 - s], [4 + (s >> 1), 9], [4, 8], [3, 6]], GOLD);
    b.line(3, 10, 9, 3, 0xfff3b8, true); b.px(2, 11, GOLDD); b.px(8, 6, GOLDD); b.px(6, 8, GOLDD);
  }
  function chick(b, f) {                                                                // griffin chick: gold fluff, stubby wings, tufted tail
    var u = f === 1 ? 1 : 0, C = 0xf2c456, D = 0xc8903a;
    b.part(); b.rows(8 + u, [[0, 2], [0, 1]], D); b.part(); b.line(2, 10 + u, 5, 11 + u, D);
    b.part(); b.rect(5, 14, 2, 3 - u, 0xd8863a); b.rect(10, 14, 2, 2 + u, 0xd8863a);
    b.part(); b.rows(8 + u, [[5, 12], [4, 13], [4, 13], [4, 13], [5, 12], [6, 11]], C);
    b.part(); b.rows(2 + u, [[8, 13], [7, 14], [7, 14], [7, 14], [7, 14], [8, 13]], 0xffe08a); b.pxs([[8, 1 + u], [10, 0 + u], [9, 1 + u]], D);
    b.px(12, 4 + u, 0x2b1c30); b.px(12, 5 + u, 0x2b1c30); b.px(11, 4 + u, 0xffffff); b.part(); b.rows(5 + u, [[15, 16], [14, 16]], 0xe8862e);
    b.part(); b.rows((f === 2 ? 6 : 9) + u, [[4, 8], [3, 8], [4, 7]], D);
  }
  function crest(b, kind, lit) {
    var c = lit ? A.CREST[kind] : 0x6e6784, hi = lit ? 0xfff6dc : 0x948eac;
    b.part(); b.rows(0, [[5, 14], [3, 16], [2, 17], [1, 18], [1, 18], [0, 19], [0, 19], [0, 19], [0, 19], [0, 19], [0, 19], [1, 18], [1, 18], [2, 17], [3, 16], [5, 14]], lit ? GOLD : 0x8a849a);
    b.part(); b.rows(2, [[6, 13], [4, 15], [3, 16], [3, 16], [2, 17], [2, 17], [2, 17], [2, 17], [3, 16], [3, 16], [4, 15], [6, 13]], lit ? 0x3a2c60 : 0x4a4460);
    if (kind === 'flame') { b.rows(3, [[10, 10], [9, 11], [8, 11], [7, 12], [7, 13], [6, 13], [6, 13], [7, 12], [8, 11]], c); b.pxs([[10, 8], [9, 9], [10, 9], [10, 10], [9, 10]], hi); }
    if (kind === 'stone') { b.rows(4, [[9, 10], [7, 12], [5, 14], [5, 14], [5, 14], [5, 14], [7, 12], [9, 10]], c); b.pxs([[9, 4], [10, 4], [8, 5], [9, 5], [10, 5], [11, 5], [6, 6], [8, 6], [10, 6]], hi); b.vline(10, 8, 11, K.shade(c, 0.7)); }
    if (kind === 'song') { b.rows(3, [[9, 13], [9, 13], [9, 9], [9, 9], [9, 9], [9, 9], [7, 9], [6, 9], [6, 8]], c); b.vline(13, 4, 9, c); b.rows(8, [[11, 13], [11, 13]], c); b.px(7, 10, hi); b.px(11, 8, hi); }
    if (kind === 'candle') { b.rect(8, 7, 4, 6, hi); b.px(8, 8, c); b.hline(12, 6, 13, c); b.rows(3, [[9, 10], [9, 10], [8, 11], [9, 10]], c); }
    if (kind === 'supper') { b.rows(5, [[9, 10], [7, 12], [6, 13], [5, 14], [5, 14]], c); b.hline(11, 4, 15, hi); b.px(7, 7, hi); b.px(8, 6, hi); }
    if (kind === 'star') { b.rows(3, [[9, 10], [9, 10], [8, 11], [4, 15], [5, 14], [7, 12], [6, 13], [6, 8]], c); b.hline(10, 11, 13, c); b.rect(9, 6, 2, 2, hi); }
    if (kind === 'wheel') { b.rows(3, [[8, 11], [6, 13], [5, 14], [5, 14], [5, 14], [5, 14], [6, 13], [8, 11]], c); b.rect(8, 5, 4, 4, 0x3a2c60); b.rect(9, 6, 2, 2, hi); b.pxs([[4, 6], [15, 6], [9, 2], [10, 11]], c); }
    if (kind === 'goose') { b.rows(8, [[6, 13], [5, 14], [6, 13], [7, 12]], c); b.rect(11, 3, 2, 6, c); b.hline(3, 11, 14, c); b.hline(4, 14, 15, 0xf2a03a); b.px(12, 4, lit ? 0x2b1c30 : 0x4a4460); }
    if (kind === 'garland') { b.line(4, 5, 9, 8, hi); b.line(10, 8, 15, 5, hi); b.rows(7, [[5, 6], [5, 6]], c); b.rows(9, [[9, 10], [9, 10]], lit ? 0xf2c04a : c); b.rows(7, [[13, 14], [13, 14]], lit ? 0x62c6a0 : c); }
    if (kind === 'echo') { b.rows(4, [[6, 7], [5, 8], [6, 7], [5, 8], [5, 8], [5, 8], [6, 7]], c); b.rows(4, [[12, 13], [11, 14], [12, 13], [11, 14], [11, 14], [11, 14], [12, 13]], hi); }
    if (kind === 'rune') { b.vline(8, 3, 12, c); b.line(8, 3, 12, 6, c); b.line(12, 6, 8, 8, c); b.line(8, 8, 12, 12, c); b.px(8, 3, hi); b.px(8, 8, hi); }
    if (kind === 'key') { b.rows(4, [[5, 8], [4, 9], [4, 5], [4, 5], [4, 9], [5, 8]], c); b.rect(8, 6, 1, 2, c); b.hline(6, 9, 15, hi); b.hline(7, 9, 15, c); b.rect(13, 8, 1, 2, c); b.rect(15, 8, 1, 2, c); }
    if (kind === 'gutter') { b.rows(3, [[9, 10], [9, 10], [8, 11], [7, 12], [7, 12], [6, 13], [6, 13], [7, 12], [8, 11]], c); b.pxs([[8, 7], [8, 8], [9, 9]], hi); }
    if (kind === 'water') { b.rows(5, [[4, 15], [4, 15], [5, 14], [6, 13], [8, 11]], c); b.hline(5, 5, 14, hi); b.vline(9, 10, 13, c); b.hline(3, 7, 7, hi); b.hline(2, 11, 11, hi); }
    if (kind === 'books') { b.rect(4, 9, 12, 3, c); b.hline(9, 5, 15, hi); b.rect(5, 5, 10, 3, c); b.hline(5, 6, 14, hi); b.hline(3, 7, 12, c); }
    if (kind === 'hours') { b.rows(3, [[8, 11], [6, 13], [5, 14], [5, 14], [5, 14], [5, 14], [6, 13], [8, 11]], c); b.vline(9, 4, 7, 0x3a2c50); b.hline(7, 9, 12, 0x3a2c50); }
    if (kind === 'hops') { b.rows(9, [[3, 7], [2, 8], [3, 7]], c); b.rows(4, [[11, 15], [10, 16], [11, 15]], c); b.pxs([[5, 7], [6, 5], [8, 3], [10, 2]], hi); }
    if (kind === 'acorns') { b.rows(3, [[7, 12], [5, 14], [5, 14]], lit ? 0x7a5030 : c); b.rows(6, [[6, 13], [6, 13], [6, 13], [7, 12], [8, 11], [9, 10]], c); b.vline(9, 1, 2, c); b.vline(8, 7, 9, hi); }
    if (kind === 'threads') { b.rect(3, 9, 3, 3, c); b.rect(14, 3, 3, 3, c); b.rect(14, 10, 3, 2, c); b.pxs([[6, 9], [7, 8], [8, 8], [9, 7], [10, 6], [11, 6], [12, 5], [13, 5]], hi); b.hline(11, 6, 13, hi); }
    if (kind === 'mow') { [3, 6, 9, 12, 15].forEach(function (x, i) { b.vline(x, i % 2 ? 4 : 6, 12, c); b.px(x + 1, i % 2 ? 4 : 6, hi); }); b.hline(12, 2, 17, c); }
    if (kind === 'beds') { b.rows(2, [[8, 11], [6, 13], [6, 13], [6, 13], [8, 11]], c); b.rect(9, 4, 2, 1, hi); b.vline(9, 7, 12, lit ? 0x5fae4a : c); b.pxs([[7, 10], [8, 10], [11, 9], [10, 9]], lit ? 0x5fae4a : c); }
    if (kind === 'tiles') { b.rows(4, [[4, 7], [3, 8], [3, 8], [3, 8], [3, 8], [4, 7]], c); b.rows(4, [[13, 16], [12, 14], [12, 13], [12, 13], [12, 14], [13, 16]], lit ? 0x9ab8f0 : c); }
    if (kind === 'baskets') { b.rows(7, [[4, 15], [4, 15], [5, 14], [5, 14], [6, 13]], c); b.pxs([[5, 5], [5, 4], [6, 3], [7, 2], [8, 2], [11, 2], [12, 2], [13, 3], [14, 4], [14, 5]], c); b.pxs([[6, 6], [9, 6], [12, 6]], lit ? 0xd9483f : c); b.hline(9, 5, 14, hi); }
    if (kind === 'crow') { b.rows(4, [[6, 9], [5, 12], [5, 14], [6, 15], [8, 14]], c); b.pxs([[3, 5], [4, 5], [4, 6]], lit ? 0xf0b040 : c); b.px(7, 5, hi); b.vline(9, 9, 11, c); b.vline(12, 9, 11, c); }
    if (kind === 'apples') { b.rows(4, [[6, 13], [5, 14], [4, 15], [4, 15], [5, 14], [5, 14], [6, 13], [7, 12]], c); b.vline(10, 1, 3, lit ? 0x7a5030 : c); b.vline(6, 6, 8, hi); }
    if (kind === 'trunks') { b.rect(3, 5, 14, 8, c); b.hline(8, 3, 16, 0x3a2a20); b.rect(9, 7, 2, 3, hi); b.vline(5, 5, 12, hi); b.vline(14, 5, 12, hi); }
    if (kind === 'band') { b.vline(8, 2, 10, c); b.vline(14, 1, 9, c); b.hline(2, 8, 14, c); b.hline(3, 8, 14, c); b.rect(5, 10, 4, 3, c); b.rect(11, 9, 4, 3, c); b.px(6, 10, hi); b.px(12, 9, hi); }
    if (kind === 'buckets') { b.rows(6, [[4, 15], [4, 15], [5, 14], [5, 14], [5, 14], [6, 13], [6, 13]], c); b.hline(6, 4, 15, hi); b.pxs([[4, 5], [5, 4], [6, 3], [7, 2], [8, 2], [11, 2], [12, 2], [13, 3], [14, 4], [15, 5]], c); }
    if (kind === 'pots') { b.rows(8, [[5, 14], [5, 14], [6, 13], [6, 13], [7, 12]], c); b.hline(8, 5, 14, hi); b.vline(9, 3, 7, lit ? 0x5fae4a : c); b.pxs([[7, 4], [8, 5], [11, 3], [10, 4], [6, 3], [12, 2]], lit ? 0x5fae4a : c); }
    if (kind === 'duel') { [0, 1, 2, 3, 4, 5, 6].forEach(function (i) { b.px(4 + i, 11 - i, c); b.px(15 - i, 11 - i, c); }); b.pxs([[3, 12], [16, 12], [2, 13], [17, 13]], 0x9a6a42); b.pxs([[9, 3], [10, 3], [9, 1], [7, 4], [12, 4]], hi); }
    if (kind === 'frogs') { b.rows(5, [[5, 14], [4, 15], [3, 16], [3, 16], [4, 15], [2, 17]], c); b.rect(5, 3, 3, 2, c); b.rect(12, 3, 3, 2, c); b.px(6, 3, hi); b.px(13, 3, hi); b.hline(8, 7, 12, 0x2a4a2a); }
    if (kind === 'line') { [3, 8, 13].forEach(function (x, i) { b.rows(3 + i, [[x, x + 3], [x, x + 3], [x, x + 3]], c); b.vline(x + 1, 6 + i, 12, c); b.vline(x + 2, 6 + i, 12, c); b.px(x + 1, 3 + i, hi); }); }
    if (kind === 'helmets') { b.rows(3, [[7, 12], [5, 14], [4, 15], [4, 15], [4, 15], [4, 15], [4, 15], [4, 7]], c); b.hline(7, 6, 15, 0x2a2438); b.pxs([[6, 5], [7, 4], [8, 4]], hi); b.vline(9, 1, 2, lit ? 0xd8574a : c); }
    if (kind === 'torches') { b.rows(1, [[9, 10], [8, 10], [8, 12], [7, 12], [7, 12], [8, 11]], c); b.pxs([[9, 5], [10, 5], [9, 4]], hi); b.rect(8, 7, 4, 6, 0x9a6a42); }
    if (kind === 'mimics') { b.rows(3, [[5, 14], [3, 16], [3, 16]], c); b.rect(3, 9, 14, 4, c); b.pxs([[4, 6], [7, 6], [10, 6], [13, 6], [16, 6], [5, 8], [8, 8], [11, 8], [14, 8]], hi); b.rect(8, 9, 3, 3, lit ? 0xe05a7a : c); }
    if (kind === 'flags') { b.vline(6, 2, 12, hi); b.rows(2, [[7, 14], [7, 12], [7, 10], [7, 12], [7, 14]], c); b.hline(12, 3, 10, c); }
    if (kind === 'lift') { b.vline(9, 1, 6, 0x6a5232); b.rows(7, [[3, 15], [4, 14], [4, 14], [5, 13], [5, 13], [6, 12]], c); b.hline(7, 3, 15, 0xe0bc54); b.px(7, 6, 0xd070b0); b.px(11, 6, 0xd070b0); }
    if (kind === 'sorryrocks') { b.rows(4, [[6, 11], [4, 13], [3, 14], [3, 14], [3, 14], [3, 14], [4, 13], [5, 12]], c); b.px(6, 7, 0x1a1a1e); b.px(11, 7, 0x1a1a1e); b.hline(10, 7, 10, 0x3a3a42); }
    if (kind === 'toll') { b.rows(3, [[6, 11], [5, 12], [4, 13], [4, 13], [4, 13], [4, 13], [4, 13], [4, 13], [5, 12]], 0x8c94a8); b.vline(8, 4, 10, c); b.line(8, 4, 11, 7, c); b.line(8, 7, 11, 10, c); }
    if (kind === 'shares') { b.rows(3, [[6, 11], [5, 12]], 0x8a6a2a); b.rect(5, 5, 8, 7, c); b.rect(7, 6, 4, 5, 0xffe08a); b.hline(12, 4, 13, 0x8a6a2a); b.px(8, 2, 0x8a6a2a); b.px(9, 2, 0x8a6a2a); }
    if (kind === 'carts') { b.rows(5, [[2, 15], [3, 14], [3, 14], [4, 13], [4, 13]], c); b.rect(4, 11, 3, 3, 0x3a3a42); b.rect(11, 11, 3, 3, 0x3a3a42); b.hline(5, 2, 15, 0xe0bc54); }
    if (kind === 'forgeheat') { b.rows(3, [[9, 10], [8, 10], [7, 11], [6, 12], [5, 12], [5, 13], [5, 13], [6, 12], [7, 11]], c); b.rows(8, [[8, 10], [8, 10], [8, 10]], 0xfff0a0); }
    if (kind === 'skychart') { b.line(3, 11, 7, 5, 0x6a78c8); b.line(7, 5, 11, 9, 0x6a78c8); b.line(11, 9, 14, 3, 0x6a78c8); [[3, 11], [7, 5], [11, 9], [14, 3]].forEach(function (q) { b.rect(q[0] - 1, q[1] - 1, 3, 3, c); b.px(q[0], q[1], 0xffffff); }); }
    if (kind === 'quilt') { b.rect(4, 3, 5, 5, c); b.rect(9, 3, 5, 5, 0xf0d878); b.rect(4, 8, 5, 5, 0x8ab8e0); b.rect(9, 8, 5, 5, 0x8ad0a8); b.px(6, 5, 0xffffff); b.px(11, 10, 0xffffff); }
    if (kind === 'skylamps') { b.rows(2, [[8, 9], [7, 10], [6, 11], [6, 11], [6, 11], [7, 10]], c); b.px(8, 4, 0xffffff); b.vline(8, 8, 12, 0xa88a3a); b.vline(9, 8, 12, 0xa88a3a); b.hline(13, 5, 12, 0x5a5c6a); }
    if (kind === 'rollcall') { b.rows(6, [[5, 12], [4, 13], [4, 13], [5, 12]], c); b.rect(13, 4, 3, 3, c); b.vline(5, 10, 12, c); b.vline(12, 10, 12, c); b.vline(13, 2, 3, c); b.vline(15, 2, 3, c); b.rect(13, 7, 2, 2, 0xe0bc54); }
    if (kind === 'whistler') { b.rows(3, [[8, 11], [7, 12], [7, 12], [8, 11], [7, 12], [6, 13], [6, 13], [6, 13], [7, 12]], c); b.px(8, 4, 0x2b1c30); b.px(11, 4, 0x2b1c30); b.rect(9, 6, 2, 1, hi); b.rect(8, 8, 4, 3, hi); }
    if (kind === 'beedance') { b.rows(6, [[6, 13], [5, 14], [5, 14], [6, 13]], c); [7, 10, 13].forEach(function (x) { b.vline(x, 6, 9, 0x2b1c30); }); b.rows(3, [[7, 8], [7, 9], [8, 9]], hi); b.rows(3, [[11, 12], [10, 12], [10, 11]], hi); }
    if (kind === 'logpile') { [[6, 9], [10, 9], [8, 5]].forEach(function (q) { b.rows(q[1], [[q[0], q[0] + 2], [q[0] - 1, q[0] + 3], [q[0] - 1, q[0] + 3], [q[0], q[0] + 2]], c); b.px(q[0] + 1, q[1] + 1, hi); }); }
    if (kind === 'hatgoats') { b.rows(5, [[7, 12], [7, 12], [6, 13], [3, 16], [4, 15]], c); b.hline(7, 7, 12, hi); }
    if (kind === 'rowboat') { b.rows(8, [[3, 16], [4, 15], [5, 14], [6, 13]], c); b.hline(8, 4, 15, hi); b.vline(9, 3, 7, c); b.rect(10, 3, 3, 2, hi); }
    if (kind === 'cogs') { b.rows(3, [[8, 11], [5, 14], [5, 14], [4, 15], [4, 15], [5, 14], [5, 14], [8, 11]], c); b.rect(8, 6, 4, 2, 0x2a2438); b.pxs([[9, 2], [10, 2], [9, 11], [10, 11], [3, 6], [3, 7], [16, 6], [16, 7], [5, 3], [14, 3], [5, 10], [14, 10]], c); b.pxs([[7, 4], [8, 4]], hi); }
    if (kind === 'choir') { b.rows(5, [[5, 7], [4, 15], [4, 15], [4, 15], [5, 14], [6, 13]], c); b.rect(12, 4, 3, 2, c); b.px(6, 5, 0x2b1c30); b.px(13, 5, 0x2b1c30); b.hline(9, 7, 12, hi); }
    if (kind === 'bells') { b.rows(3, [[9, 10], [7, 12], [6, 13], [6, 13], [6, 13], [5, 14], [4, 15]], c); b.vline(7, 5, 8, hi); b.rect(9, 11, 2, 1, hi); }
    if (kind === 'roses') { b.rows(3, [[8, 11], [6, 13], [6, 13], [7, 12], [8, 11]], c); b.pxs([[9, 5], [10, 4], [8, 4]], hi); b.vline(9, 8, 12, lit ? 0x5fae4a : c); b.pxs([[7, 10], [8, 10], [11, 9], [10, 10]], lit ? 0x5fae4a : c); }
    if (kind === 'guard') { b.rows(3, [[8, 11], [7, 12], [6, 13], [6, 13], [6, 13], [6, 13]], c); b.hline(7, 7, 12, 0x2b1c30); b.vline(9, 1, 3, hi); b.rows(9, [[5, 14], [4, 15], [4, 15]], c); }
    if (kind === 'mosaic') { b.rect(4, 3, 3, 3, c); b.rect(8, 3, 3, 3, hi); b.rect(12, 3, 3, 3, c); b.rect(4, 7, 3, 3, hi); b.rect(8, 7, 3, 3, c); b.rect(4, 11, 3, 2, c); b.rect(8, 11, 3, 2, hi); }
    if (kind === 'guests') { b.rows(3, [[8, 11], [6, 13], [4, 15], [3, 16]], c); b.hline(4, 7, 9, hi); b.vline(9, 6, 12, c); b.px(10, 12, c); }
    if (kind === 'rafts') { [4, 7, 10].forEach(function (y) { b.hline(y, 3, 16, c); b.hline(y + 1, 3, 16, hi); }); b.vline(10, 1, 4, c); b.rect(11, 1, 3, 2, hi); }
    if (kind === 'crabs') { b.rows(6, [[6, 13], [5, 14], [5, 14], [6, 13]], c); b.rect(3, 3, 2, 3, c); b.rect(15, 3, 2, 3, c); b.pxs([[4, 11], [6, 11], [13, 11], [15, 11]], c); b.px(8, 7, 0x2b1c30); b.px(11, 7, 0x2b1c30); }
    if (kind === 'door') { b.rows(2, [[7, 12], [5, 14], [4, 15], [4, 15], [4, 15], [4, 15], [4, 15], [4, 15], [4, 15], [4, 15], [4, 15]], c); b.rect(9, 5, 2, 3, 0x2b1c30); b.vline(9, 8, 9, 0x2b1c30); b.vline(10, 8, 9, 0x2b1c30); b.vline(5, 5, 11, hi); }
    if (kind === 'cake') { b.rows(6, [[5, 14], [4, 15], [4, 15], [4, 15], [4, 15], [4, 15]], c); b.hline(8, 4, 15, hi); b.rect(9, 3, 2, 2, lit ? 0xd9483f : c); b.hline(5, 6, 13, hi); }
    if (kind === 'book') { b.rows(4, [[4, 8], [4, 9], [4, 9], [4, 9], [4, 9], [4, 9], [5, 9]], c); b.rows(4, [[11, 15], [10, 15], [10, 15], [10, 15], [10, 15], [10, 15], [10, 14]], hi); }
  }
  A.kit = { tex: tex, diamond: diamond, diamondLine: diamondLine, soft: soft, buf: buf };
  A.crestCanvas = function (cv, kind, lit) { K = GW.Sprites.kit; cv.width = 22; cv.height = 18; var c = K.canvas(20, 16); K.paint(c.ctx, buf(20, 16, function (b) { crest(b, kind, lit); }), 0, 0); cv.getContext('2d').drawImage(c.cv, 1, 1); };

  function soft(scene, key, size, stops) {
    if (scene.textures.exists(key)) return; var c = K.canvas(size, size), g = c.ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    stops.forEach(function (s) { g.addColorStop(s[0], s[1]); }); c.ctx.fillStyle = g; c.ctx.fillRect(0, 0, size, size); scene.textures.addCanvas(key, c.cv);
  }
  A.make = function (scene) {
    K = GW.Sprites.kit;
    tex(scene, 'adv-lamp', 22, 36, 2, function (b, i) { lamp(b, i === 1); });
    tex(scene, 'adv-stone', 32, 28, 2, function (b, i) { stone(b, i === 1); });
    tex(scene, 'adv-plate', 32, 16, 2, function (b, i) { plate(b, i === 1); });
    tex(scene, 'adv-flag', 32, 16, 1, flag);
    tex(scene, 'adv-bell', 24, 31, 8, function (b, i) { bell(b, A.BELL[i >> 1], i & 1); });
    tex(scene, 'adv-feather', 14, 14, 4, feather);
    tex(scene, 'adv-chick', 18, 18, 3, chick);
    Object.keys(A.CREST).forEach(function (k) { tex(scene, 'adv-crest-' + k, 20, 16, 2, function (b, i) { crest(b, k, i === 1); }); });
    tex(scene, 'adv-arrow', 14, 5, 1, function (b) { b.part(); b.hline(2, 2, 11, 0xb9834b); b.px(12, 2, 0xe6eef6); b.px(13, 2, 0xe6eef6); b.px(11, 1, 0xe6eef6); b.px(11, 3, 0xe6eef6); b.pxs([[0, 1], [1, 1], [2, 1], [0, 3], [1, 3], [2, 3]], 0xd9483f); });
    tex(scene, 'adv-note', 8, 10, 1, function (b) { b.part(); b.rect(3, 1, 1, 7, 0xfff3b8); b.rect(4, 1, 3, 2, 0xfff3b8); b.rect(1, 6, 3, 3, 0xfff3b8); });
    tex(scene, 'adv-mark', 9, 15, 1, function (b) { b.part(); b.rows(1, [[3, 5], [2, 6], [2, 6], [2, 6], [2, 6], [3, 5], [3, 5], [4, 4]], GOLD); b.part(); b.rows(11, [[3, 5], [3, 5]], GOLD); b.vline(3, 2, 5, 0xfff3b8); });
    if (!scene.textures.exists('adv-dot')) { var c = K.canvas(2, 2); c.ctx.fillStyle = '#fff'; c.ctx.fillRect(0, 0, 2, 2); scene.textures.addCanvas('adv-dot', c.cv); }
    soft(scene, 'adv-glow', 128, [[0, 'rgba(255,255,255,1)'], [0.3, 'rgba(255,255,255,0.42)'], [1, 'rgba(255,255,255,0)']]);
    A.gate(scene);
  };
  // The open gate: warm light in the shape of the painted doors (the wall climbs 1 up for every 2 along), 42 x 104 art pixels
  A.GATE = { w: 42, h: 104 };
  A.gate = function (scene) {
    if (scene.textures.exists('adv-gate')) return;
    var w = A.GATE.w, h = A.GATE.h, c = K.canvas(w, h), x, y, n, top, bot, cols = ['#fff8dc', '#ffe9a8', '#ffd27a', '#f2a552', '#c8743a'];
    for (x = 0; x < w; x++) {
      n = (x + 0.5 - w / 2) / (w / 2); top = Math.round(26 * (1 - Math.sqrt(Math.max(0, 1 - n * n)))) + (x >> 1); bot = 82 + (x >> 1);
      for (y = top; y < bot; y++) {
        var d = Math.hypot(n * 1.1, (y - (x >> 1) - 50) / 46) + (((x + y) & 1) ? 0.07 : 0), i = Math.max(0, Math.min(4, Math.floor(d * 4)));
        if (x < 5 || x >= w - 5) i = -1;                                               // the two leaves, folded back against the arch
        c.ctx.fillStyle = i < 0 ? ((y % 9) === 0 ? '#e0a83c' : ((x + y) & 3) ? '#6a4026' : '#7d4e2e') : cols[i]; c.ctx.fillRect(x, y, 1, 1);
      }
    }
    K.crisp(scene.textures.addCanvas('adv-gate', c.cv));
  };
})();
