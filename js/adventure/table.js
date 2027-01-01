/* Griffinwood: The Three Crests - js/adventure/table.js : what happens after the last chapter. A long table in the village, a small star over the castle,
 * the time of day in the village, and somebody to keep you company once you have a few moon pennies. */
(function () {
  'use strict';
  var GW = window.GW, R = GW.AdvRules, ST = GW.AdvStory, C = ST.CAST;
  // ------------------------------------------------------------------ rules and words (tests read these without a browser)
  R.HOURS = [['Morning', 0.4], ['Evening', 0.73], ['Night', 0.86]];
  R.COMPANY = [{ id: 'moth', at: 10, label: 'Lantern moth', say: 'A lantern moth would like to come along. Look in the menu, under Company.' }, { id: 'cloud', at: 30, label: 'Small raincloud', say: 'A small raincloud has taken a liking to you. Look in the menu, under Company.' }, { id: 'star', at: 55, label: 'Spark of a star', say: 'A spark of a star would like to come along. Look in the menu, under Company.' }];
  R.companion = function (s) { var n = R.pennyCount(s); return R.COMPANY.some(function (c) { return c.id === s.co && n >= c.at; }) ? s.co : ''; };
  R.tableSet = function (s) { return !!(s.ended && s.done.star && s.hour !== 0); };       // in the morning it has all been tidied away
  var load = R.load; R.load = function (text) { var o = load(text), s; if (!o || !o.ended) return o; try { s = JSON.parse(text); } catch (e) { return o; } if (s.hour === 0 || s.hour === 1 || s.hour === 2) o.hour = s.hour; if (R.COMPANY.some(function (c) { return c.id === s.co; })) o.co = s.co; return o; };
  function guest(id, name, role, at, face, look) { C[id] = { area: 'table', name: name, role: role, at: at, face: face, look: look, far: 2.5, late: true }; }
  guest('lt-hopkirk', 'Mabel Hopkirk', 'Brought the bread', [13, 15], 'down', { style: 'sun', hat: 0xe8d090, coat: 0xa8603a, skin: 0xe8b890, hair: 0xa8a0a0, accent: 0xfff4e0, sleeve: 0xf4ecd8, pants: 0x6a4a3a, shoe: 0x3a2414 });
  guest('lt-duchess', 'The Duchess', 'Brought the weather', [14, 15], 'down', C.keeper ? C.keeper.look && { style: 'crown', hat: 0xe0bc54, coat: 0x6a3a8a, skin: 0xf0d0b8, hair: 0x2a1a2a, accent: 0xe0bc54, sleeve: 0x6a3a8a, pants: 0x4a2a5a, shoe: 0x2a1a2a } : null);
  guest('lt-tobiah', 'King Tobiah', 'In charge of the turnips', [15, 15], 'down', { style: 'crown', hat: 0xf0c84a, coat: 0xa83a4a, skin: 0xe2ac7e, hair: 0xc8b8a8, accent: 0xf0c84a, sleeve: 0xa83a4a, pants: 0x5a3a4a, shoe: 0x3a2414 });
  guest('lt-maelis', 'Queen Maelis', 'In charge of King Tobiah', [16, 15], 'down', { style: 'crown', hat: 0xf0c84a, coat: 0x3a6a9a, skin: 0xa8704a, hair: 0x2a1a14, accent: 0xf4ecd8, sleeve: 0x3a6a9a, pants: 0x2a4a6a, shoe: 0x2a1a14 });
  guest('lt-ondine', 'Ondine Weir', 'Brought everybody\'s post', [17, 15], 'down', { style: 'beret', hat: 0x2a3a6a, coat: 0x3a5a9a, skin: 0xe8c0a0, hair: 0x6a3a2a, accent: 0xe0bc54, sleeve: 0x3a5a9a, pants: 0x2a3a6a, shoe: 0x1a1a24 });
  guest('lt-jory', 'Jory', 'Brought a marmot', [13, 16], 'right', { style: 'cap', hat: 0x4a7ab8, coat: 0xd8a040, skin: 0xa87850, hair: 0x2a1a14, accent: 0xffffff, sleeve: 0xd8a040, pants: 0x5a4a3a, shoe: 0x3a2414 });
  guest('lt-hazel', 'Hazel Bramblecoat', 'Brought the pancakes', [12, 16], 'right', { style: 'knit', hat: 0xd8a040, coat: 0xa8483a, skin: 0xc89068, hair: 0x6a3a1a, accent: 0xf4ecd8, sleeve: 0xa8483a, pants: 0x4a3a2a, shoe: 0x3a2414 });
  ST['lt-hopkirk'] = { first: [['lt-hopkirk', 'The mill\'s still turning, and that\'s her first loaf. I talked to the dough all the way down the hill.'], ['lt-hopkirk', 'The newt came too. He\'s in the big fountain. He says it\'s "roomy".']], again: [['lt-hopkirk', 'Have the crusty end. I saved it. The hare wanted it, but the hare was too slow. Don\'t tell the hare.']] };
  ST['lt-duchess'] = { first: [['lt-duchess', 'I\'ve come without my rain. I asked it to stay at home and mind the city. It was very good about it.'], ['lt-duchess', 'Do you know, in three hundred years, nobody had ever asked me to supper? They thought that I\'d be busy.'], ['lt-duchess', 'I wasn\'t busy.']], again: [['lt-duchess', 'May I have the recipe for this? It\'s called "toast"? Extraordinary.']] };
  ST['lt-tobiah'] = { first: [['lt-tobiah', 'I wrote a speech. It was four pages long. Maelis read it, and now it says "Thank you".'], ['lt-tobiah', 'I think that she improved it.'], ['lt-tobiah', 'Thank you, {name}.']], again: [['lt-tobiah', 'Everybody\'s having turnips. Nobody\'s complaining. I believe I\'m good at this.']] };
  ST['lt-maelis'] = { first: [['lt-maelis', 'We needed a longer table. Then we needed a longer one than that. That\'s a nice kind of problem.'], ['lt-maelis', 'You came off a boat with one bag, and look. All of these people know your name.']], again: [['lt-maelis', 'There\'s always a chair for you here. That one. It\'s got your name on it. Tobiah spelled it himself, so do be kind.']] };
  ST['lt-ondine'] = { first: [['lt-ondine', 'I\'ve got a whole bag of post for you. They couldn\'t all come, so they all wrote.'], ['lt-ondine', 'This one\'s from the Hushling. It\'s blank. It\'s a very good blank. This one\'s from the nine rocks. It says "Sorry we missed it. Sorry."'], ['lt-ondine', 'And this one\'s from Old Oskar. "Shhh", it says. "Look up."']], again: [['lt-ondine', 'There\'s one here from you, from before. I\'ll keep hold of it. It has to be posted at the right time, or none of this happens.']] };
  ST['lt-jory'] = { first: [['lt-jory', 'The marmot\'s under the table. He\'s had nine rolls. He\'s pretending that he\'s had one.'], ['lt-jory', 'This is the best night of my whole LIFE, and I\'ve had nearly ten YEARS of it!']], again: [['lt-jory', 'Ten rolls!']] };
  ST['lt-hazel'] = { first: [['lt-hazel', 'Pancakes, all the way down off the mountain. They\'re still warm. Runa cut a rune on the basket. It means "warm". Or possibly "goat".'], ['lt-hazel', 'Orvald\'s here somewhere. He\'s so happy that he said "Hm" twice.']], again: [['lt-hazel', 'Eat, love. You\'ve been up every hill there is.']] };
  ST.TABLE = { hello: [['lt-maelis', 'There you are! Everybody, sit up. There they are.'], ['lt-tobiah', 'We saved you a place. We\'ve been saving it since the soup.'], ['lt-jory', 'HELLO! There\'s PUDDING!']],
    sit: [['lt-duchess', 'Is that your star? The small one?'], ['lt-jory', 'It WINKED! It did! It winked at us!'], ['lt-maelis', 'It knows where you live now. That\'s what a home is, I think. Somewhere you can be found.'], ['lt-tobiah', 'To {name}. Who came for one night, and mended everything.']] };
  ST.CARD.table = { title: 'The Long Table', line: '{name} had two helpings of everything. Nobody was in a hurry to go home, because most of them were there already.' };
  if (!GW.AdvArt) return;

  // ------------------------------------------------------------------ on screen
  var M = GW.AdvChapters, K = GW.AdvKit, U = GW.AdvUI, X = M.EXTRA, V = GW.AdvFavors, IDS = Object.keys(C).filter(function (k) { return C[k].area === 'table'; }), iso = K.iso, depth = K.depth, CO = {};
  function paint(S, key, rows, pal) { var cv = document.createElement('canvas'), g, tx; if (S.textures.exists(key)) return; cv.width = rows[0].length; cv.height = rows.length; g = cv.getContext('2d'); rows.forEach(function (r, y) { for (var x = 0; x < r.length; x++) if (pal[r[x]]) { g.fillStyle = pal[r[x]]; g.fillRect(x, y, 1, 1); } }); tx = S.textures.addCanvas(key, cv); tx.setFilter(1); }
  var FOOD = { candle: [['.f.', 'fyf', '.w.', '.w.', '.w.', 'ggg'], { f: '#ffb040', y: '#fff6c0', w: '#f4ecd8', g: '#c89a3a' }], pie: [['..aaaaa..', '.abcbcba.', 'abcbcbcba', 'deeeeeeed', '.ddddddd.'], { a: '#a8602a', b: '#e8b060', c: '#c8803a', d: '#8a98a8', e: '#b8c4d0' }], cake: [['....r....', '..wwwww..', '.wpwpwpw.', '.ppppppp.', '.wwwwwww.', '.pppppppp', 'ggggggggg'], { r: '#d83a4a', w: '#fff4f0', p: '#f0a0b0', g: '#c89a3a' }], bowl: [['.sssss.', 'bssossb', 'bbbbbbb', '.bbbbb.'], { s: '#e8a040', o: '#6a9a4a', b: '#4a6aa8' }], bread: [['..aaaa...', '.abababa.', 'abbbbbbba', '.aaaaaaa.'], { a: '#a8602a', b: '#e0a050' }], cakes: [['.bbbbb.', 'acccca.', '.bbbbb.', 'acccca.', '.bbbbb.', 'wwwwwww'], { a: '#c8803a', b: '#f0c070', c: '#c8803a', w: '#d8dce8' }] },
    LAID = [['bread', 0.45, 0.35], ['bowl', 0.5, 0.75], ['candle', 1, 0.45], ['pie', 1.5, 0.35], ['bowl', 1.6, 0.78], ['cake', 2.1, 0.4], ['bowl', 2.6, 0.78], ['candle', 2.9, 0.4], ['cakes', 3.35, 0.35], ['bowl', 3.6, 0.75]];
  function tableArt(S) {                                                                // four slices, so that the hero and the guests stand in front of and behind the right ones
    var W = 92, H = 74, ox = 18, oy = 26, Z = 10, L = 4, B = 0.9, cv = [], g = [], i, x, y, z;
    for (i = 0; i < L; i++) { cv[i] = document.createElement('canvas'); cv[i].width = W; cv[i].height = H; g[i] = cv[i].getContext('2d'); }
    function dot(u, X0, Y0, c) { var q = g[Math.max(0, Math.min(L - 1, Math.floor(u)))]; q.fillStyle = c; q.fillRect(X0, Y0, 1, 1); }
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      for (z = 0; z <= Z; z++) { var a = (x - ox) / 16, b = (y - oy + z) / 8, u = (a + b) / 2, v = (b - a) / 2, top = z === Z; if (u < 0 || u > L || v < 0 || v > B) continue;
        if (top) dot(u, x, y, Math.abs(v - B / 2) < 0.11 ? ((u * 6 | 0) % 2 ? '#8a5ab8' : '#7a4aa8') : u < 0.06 || v < 0.06 || u > L - 0.06 || v > B - 0.06 ? '#fffaf0' : '#eee4d4');
        else if (v > B - 0.125) dot(u, x, y, z > 3 + (Math.floor(u * 8) % 2) ? '#d4c8bc' : z > 2 + (Math.floor(u * 8) % 2) ? '#a89a98' : (u % 1 > 0.44 && u % 1 < 0.56) ? '#5a3a24' : 'rgba(20,14,40,.35)');
        else if (u > L - 0.125) dot(u, x, y, z > 3 ? '#b8aaa6' : 'rgba(20,14,40,.35)'); }
    }
    LAID.forEach(function (f) { var q = FOOD[f[0]], X0 = Math.round(ox + (f[1] - f[2] * B) * 16 - q[0][0].length / 2), Y0 = Math.round(oy + (f[1] + f[2] * B) * 8 - Z - q[0].length + 2), n = Math.floor(f[1]); q[0].forEach(function (r, j) { for (var k = 0; k < r.length; k++) if (q[1][r[k]]) { g[n].fillStyle = q[1][r[k]]; g[n].fillRect(X0 + k, Y0 + j, 1, 1); } }); });
    return cv.map(function (c, n) { var t = S.textures.addCanvas('adv-table' + n, c), p = iso(13.5, 15.55), im; t.setFilter(1); im = S.add.image(p.x - ox * 2, p.y - oy * 2, 'adv-table' + n).setOrigin(0, 0).setScale(2).setDepth(depth(14 + n, 16) + 2); return im; });
  }
  function build(S) {
    var T = S.feastTable = { on: false, ims: tableArt(S), glows: [], lamps: [] }, a = iso(12.4, 14.6), b = iso(18, 14.6), g = S.add.graphics().setDepth(depth(15, 15) - 4), i, k, x, y, q;
    LAID.forEach(function (f) { if (f[0] === 'candle' && f[1] > 2) { var p = iso(13.5 + f[1], 15.55 + f[2] * 0.9); T.glows.push(S.glow(p.x, p.y - 32, 0xffc060, 0.6)); } });
    [a, b].forEach(function (p) { g.fillStyle(0x4a3020, 1).fillRect(p.x - 3, p.y - 122, 6, 122); g.fillStyle(0x6a4a30, 1).fillRect(p.x - 3, p.y - 122, 2, 122); }); g.lineStyle(2, 0x2a1d30, 1); q = [];
    for (i = 0; i <= 24; i++) { k = i / 24; x = a.x + (b.x - a.x) * k; y = a.y - 120 + (b.y - a.y) * k + Math.sin(k * Math.PI) * 26; q.push({ x: x, y: y }); } g.strokePoints(q);
    for (i = 2; i < 24; i += 3) { k = [0xffc060, 0xff90a0, 0x90d0ff, 0xb0e890][(i / 3 | 0) % 4]; g.fillStyle(0x2a1d30, 1).fillRect(q[i].x - 6, q[i].y, 12, 14); g.fillStyle(k, 1).fillRect(q[i].x - 4, q[i].y + 2, 8, 10); g.fillStyle(0xffffff, 0.6).fillRect(q[i].x - 2, q[i].y + 4, 2, 4); T.glows.push(S.glow(q[i].x, q[i].y + 7, k, 0.45)); }
    T.ims.push(g); IDS.forEach(function (id) { var n = S.home[id] = X.person(S, id); n.sp.setVisible(false); n.sh.setVisible(false); n.off = true; }); T.ims.forEach(function (o) { o.setVisible(false); });
    S.things.push({ x: 15.5, y: 16, max: 1.75, bias: -0.6, text: function () { return T.on ? (S.S.met.supper ? 'Look up at the star' : 'Sit down to supper') : ''; }, fn: function () { sit(S); } });
  }
  function cells() { var o = IDS.map(function (k) { return C[k].at; }); [14, 15, 16, 17].forEach(function (x) { o.push([x, 16]); }); return o; }
  function lay(S) {                                                                     // put the table out, or tidy it away
    var T = S.feastTable, on = !!S.S && R.tableSet(S.S); if (!T) return; IDS.forEach(function (id) { var n = S.home[id]; n.off = !on; n.want = false; n.sp.setVisible(on); n.sh.setVisible(on); }); if (T.on === on) return; T.on = on;
    T.ims.forEach(function (o) { o.setVisible(on); }); cells().forEach(function (c) { S.shut[on ? 'add' : 'delete'](c[0] + ',' + c[1]); });
    if (on && !S.place && !S.fits(S.px, S.py, 0.27)) { S.px = 16; S.py = 17; }                          // nobody is left standing in the gravy
  }
  function star(S) {
    paint(S, 'adv-small-star', ['....a....', '....a....', '...aba...', '..abbba..', 'aabbbbbaa', '..abbba..', '...aba...', '....a....', '....a....'], { a: '#ffe08a', b: '#fffbe8' });
    S.smallStar = S.add.image(-336, -330, 'adv-small-star').setScale(2).setDepth(900160).setAlpha(0); S.smallStar.glow = S.glow(S.smallStar.x, S.smallStar.y, 0xffe8a0, 2);
  }
  function up(S, then) { var cam = S.cameras.main, st = S.smallStar; cam.stopFollow(); cam.pan(st.x - 20, st.y + 130, U.calm ? 1 : 2600, 'Sine.easeInOut', true); S.time.delayedCall(U.calm ? 200 : 3000, function () { S.spark(st.x, st.y, 0xffe8a0, 24); K.ring(1047, 1.4); S.time.delayedCall(1500, function () { cam.pan(S.hero.x, S.hero.y - 44, U.calm ? 1 : 1700, 'Sine.easeInOut', true); S.time.delayedCall(U.calm ? 100 : 1800, function () { cam.startFollow(S.hero, true, 0.12, 0.12, 0, 44); then(); }); }); }); }
  function sit(S) {
    var s = S.S; S.lock++; S.dir = 'up'; S.look('idle'); if (s.hour !== 2) { s.hour = 2; S.setTime(); } if (!s.met.supper) S.sing('ending');
    up(S, function () { if (s.met.supper) { S.lock--; U.toast('It twinkles. You twinkle back, as well as you can.'); K.store(s); return; }
      S.say(ST.TABLE.sit, function () { s.met.supper = true; K.store(s); K.sfx('fanfare'); IDS.forEach(function (id) { S.spark(S.home[id].sp.x, S.home[id].sp.y - 60, 0xffe08a, 8); }); S.time.delayedCall(900, function () { S.lock--; S.refresh(); U.ending(s, { stay: function () { S.sing(); }, fresh: S.fresh }, { title: ST.CARD.table.title, line: ST.CARD.table.line.replace('{name}', s.hero.name) }); }); }); });
  }
  function hello(S) {
    var s = S.S, p = iso(15.5, 16), cam = S.cameras.main; S.lock++; s.met.party = true; s.hour = 2; S.setTime(); S.refresh(); K.store(s);
    U.banner('When everything was done', 'The Long Table', 2600, function () { cam.stopFollow(); cam.pan(p.x, p.y - 30, U.calm ? 1 : 1900, 'Sine.easeInOut', true); S.time.delayedCall(U.calm ? 100 : 2000, function () { S.say(ST.TABLE.hello, function () { cam.pan(S.hero.x, S.hero.y - 44, U.calm ? 1 : 1100, 'Sine.easeInOut', true); S.time.delayedCall(U.calm ? 100 : 1200, function () { cam.startFollow(S.hero, true, 0.12, 0.12, 0, 44); S.lock--; U.toast('There is a place for you at the long table, beside the fountain.', 5000); }); }); }); });
  }

  // somebody to keep you company
  function company(S, now) {
    var id = R.companion(S.S), im = S.pal, tx, ty; if (S.palId !== id) { if (im) { im.glow.destroy(); im.destroy(); S.pal = im = null; } S.palId = id; }
    if (!id) return; if (!im) { im = S.pal = S.add.image(S.hero.x, S.hero.y - 90, 'adv-co-' + id + '0').setScale(2); im.glow = S.glow(im.x, im.y, CO[id], id === 'cloud' ? 0.1 : 1).setAlpha(id === 'cloud' ? 0 : 0.6); }
    tx = S.hero.x + (S.dir === 'left' ? 34 : -34) + Math.sin(now / 900) * (id === 'moth' ? 16 : 5); ty = S.hero.y - 84 + Math.sin(now / 520) * 6; if (Math.hypot(tx - im.x, ty - im.y) > 500) { im.x = tx; im.y = ty; } im.x += (tx - im.x) * 0.06; im.y += (ty - im.y) * 0.06;
    im.setTexture('adv-co-' + id + (Math.floor(now / (id === 'moth' ? 110 : 420)) & 1)).setDepth(S.hero.depth + 2); im.glow.setPosition(im.x, im.y);
    if (id === 'cloud' && now > (S.palDrop || 0)) { S.palDrop = now + 260; var d = S.add.rectangle(im.x - 12 + Math.random() * 24, im.y + 12, 2, 7, 0x9ccaf0).setDepth(im.depth); S.tweens.add({ targets: d, y: im.y + 74, alpha: 0.2, duration: 420, onComplete: function () { d.destroy(); } }); }
  }
  function pals(S) {
    CO.moth = 0xffd080; CO.cloud = 0x9ccaf0; CO.star = 0xffe8a0; var m = { a: '#8a5a3a', b: '#f0c070', c: '#fff0b0', d: '#3a2420' }, c = { a: '#5a6a8a', b: '#8a9ab8', c: '#b8c6dc', d: '#2a2a4a', e: '#f0a0b0' }, t = { a: '#e8a840', b: '#ffe08a', c: '#fffbe8', d: '#4a3020' };
    paint(S, 'adv-co-moth0', ['d.......d', '.d.....d.', 'abb.d.bba', 'abcbdbcba', '.abbdbba.', '..abdba..', '...ada...'], m); paint(S, 'adv-co-moth1', ['.d.....d.', '..d...d..', '...bdb...', '..bcdcb..', '..abdba..', '..abdba..', '...ada...'], m);
    var cl = ['.....cccc......', '...ccccccc.cc..', '..cccccccccccc.', '.ccdccccdcccccc', 'bcceccccecccccb', 'bbbbcddcbbbbbbb', '.abbbbbbbbbbba.', '..aaaaaaaaaaa..']; paint(S, 'adv-co-cloud0', cl, c); paint(S, 'adv-co-cloud1', cl.map(function (r, i) { return i === 3 ? '.cccccccccccccc' : r; }), c);
    paint(S, 'adv-co-star0', ['....a....', '...aba...', 'aaabcbaaa', '.abdcdba.', '..abcba..', '.abbabba.', '.aa...aa.'], t); paint(S, 'adv-co-star1', ['....a....', '...aba...', 'aaabcbaaa', '.abcccba.', '..abcba..', '.abbabba.', '.aa...aa.'], t);
  }

  // ------------------------------------------------------------------ plugging it in
  var out = X.outside, rp = M.refreshPlace, view = M.view, route = X.route, tick = V.tickFinds, say = V.pennySay;
  X.outside = function (S) { if (out) out(S); star(S); pals(S); build(S); };
  M.refreshPlace = function () { rp.apply(this, arguments); lay(this); };
  M.view = function () { var S = this, s = S.S, o = view.apply(S, arguments); if (o && s.done.star && !X.next(s) && !s.met.supper) { if (!S.place) o.goal = 'Supper at the long table, beside the fountain'; else if (s.done[S.place.chap]) o.goal = 'Everybody is waiting for you in the village. Use the map.'; } return o; };
  X.route = function (S) { var q, seen = {}, i, r; if (!S.place || !S.S.done.star || S.S.met.supper || X.next(S.S)) return route(S); q = [[S.place.id, null]]; seen[S.place.id] = 1; for (i = 0; i < q.length; i++) { r = M.PLACES[q[i][0]].exits; for (var j = 0; j < r.length; j++) { var e = r[j]; if (e.need && !e.need(S.S)) continue; if (e.to === 'village') return q[i][1] || e; if (!seen[e.to]) { seen[e.to] = 1; q.push([e.to, q[i][1] || e]); } } } return null; };
  V.tickFinds = function (now) {
    var S = this, s = S.S, k; tick.apply(S, arguments); company(S, now);
    if (!S.place) { k = s.done.star ? Math.max(0, Math.min(1, (S.t - 0.66) / 0.12)) : 0; S.smallStar.setAlpha(k).setScale(2 + Math.sin(now / 340) * 0.25); S.smallStar.glow.setAlpha(k * (0.6 + 0.3 * Math.sin(now / 340))); k = S.feastTable.on ? Math.max(0.15, k) : 0; S.feastTable.glows.forEach(function (g, i) { g.setAlpha(k * (0.55 + 0.1 * Math.sin(now / 170 + i * 2))); });
      if (s.ended && s.done.star && !s.met.party && !S.lock && !U.busy()) hello(S); }
  };
  V.pennySay = function () { var n = R.pennyCount(this.S), c = R.COMPANY.filter(function (q) { return q.at === n; })[0]; if (c) U.toast(n + ' moon pennies! ' + c.say, 6000); else say.apply(this, arguments); };
  M.picks = function () {                                                              // the extra choices in the menu
    var S = this, s = S.S, n; if (!s || !s.ended) return []; n = R.pennyCount(s);
    return [{ title: 'Time of day in the village', at: s.hour == null ? (s.day ? 0 : 2) : s.hour, opts: R.HOURS.map(function (h, i) { return { id: i, label: h[0] }; }), set: function (i) { s.hour = i; if (!S.place) S.setTime(); S.refresh(); K.store(s); } },
      { title: 'Company', at: R.companion(s), opts: [{ id: '', label: 'Just me' }].concat(R.COMPANY.map(function (c) { return n >= c.at ? { id: c.id, label: c.label } : { id: c.id, label: c.at + ' moon pennies', off: true }; })), set: function (i) { s.co = i; K.store(s); } }];
  };
})();
