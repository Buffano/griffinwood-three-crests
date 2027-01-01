/* Griffinwood: The Three Crests - js/adventure/chapters.js
 * The chapters beyond the gate: places, doors, people and nine puzzles. These methods are mixed into the scene in game.js.
 * A place is { id, chap, org, people, things, exits, open(x, y), fits(x, y, r), box, t }. A thing is something the hero can use:
 * { x, y, max, bias, text() -> words or '' when it has nothing to offer, tool: true if the hero swings the tool at it, fn }.
 */
(function () {
  'use strict';
  var GW = window.GW, R = GW.AdvRules, ST = GW.AdvStory, U = GW.AdvUI, A = GW.AdvArt, P = GW.AdvPlaces, K = GW.AdvKit, M = (GW.AdvChapters = {}), iso = K.iso, depth = K.depth, ring = K.ring, sfx = K.sfx, k2 = R.key;
  var NOTE = [392, 440, 493.9, 587.3, 659.3, 740, 784];
  ['castle', 'quay', 'academy'].forEach(function (c) { R.CHAPTERS[c].live = true; });

  var PLACES = {
    royal:   { chap: 'castle', room: 'royal', js: ['interior', 'interior-royal'], t: 0.86, name: 'The Royal Hall', at: [1, 4], face: 'right', shut: [[0, 6], [12, 0]], exits: [{ at: [0, 4], to: 'village', arrive: [20, 2], label: 'Outside' }, { at: [0, 1], to: 'kitchen', arrive: [9, 1], label: 'Kitchen' }, { at: [12, 6], to: 'tower', arrive: [1, 6], label: 'Tower' }] },
    kitchen: { chap: 'castle', room: 'kitchen', js: ['interior', 'interior-kitchen'], t: 0.8, name: 'The Royal Kitchen', at: [9, 1], face: 'down', shut: [[0, 5], [0, 6], [1, 6], [8, 5], [8, 2], [8, 3], [9, 3], [1, 1], [2, 1]], exits: [{ at: [9, 0], to: 'royal', arrive: [0, 2], label: 'Hall' }] },
    tower:   { chap: 'castle', room: 'royal-tower', js: ['interior', 'interior-royal', 'interior-tower'], t: 0.95, name: 'The Tower Lookout', at: [1, 6], face: 'right', shut: [[3, 0], [3, 1], [0, 3], [1, 3]], exits: [{ at: [0, 6], to: 'royal', arrive: [11, 6], label: 'Down' }] },
    quay:    { chap: 'quay', js: ['island-art', 'wood-art', 'forest', 'orchard-art', 'north-art', 'north-art2', 'northvillage'], t: 0.36, name: 'Griffinwood Quay', at: [12, 2], face: 'left', exits: [{ at: [12, 1], to: 'village', arrive: [16, 2], label: 'Courtyard' }, { at: [28, 21], to: 'forest', arrive: [4, 17], label: 'The Old Wood', need: function (s) { return !!s.done.quay; }, no: 'The woodland trail. Best to finish what you started on the Quay first.' }, { at: [21, 21], to: 'orchard', arrive: [10, 17], label: 'Applecross Hill', need: function (s) { return !!s.done.quay; }, no: 'The apple cart. Best to finish what you started on the Quay first.' }] },
    hall:    { chap: 'academy', room: 'hall', js: ['interior', 'interior-hall'], t: 0.42, name: 'The Wizard Hall', at: [1, 6], face: 'right', shut: [], exits: [{ at: [0, 6], to: 'village', arrive: [2, 14], label: 'Outside' }, { at: [0, 2], to: 'library', arrive: [1, 5], label: 'Library' }, { at: [3, 4], to: 'charms', arrive: [1, 7], label: 'Charms' }, { at: [11, 6], to: 'runes', arrive: [1, 7], label: 'Runes' }, { at: [0, 5], to: 'stairs', arrive: [1, 6], label: 'Stairs', secret: true, need: function (s) { return !!s.done.academy; }, no: 'Big doors, tight shut. A note says: "Stairs being difficult. See Professor first."' }] },
    library: { chap: 'academy', room: 'library', js: ['interior', 'interior-library'], t: 0.42, name: 'The Library', at: [1, 5], face: 'right', shut: [[1, 1], [2, 1], [1, 4], [2, 6], [4, 2]], exits: [{ at: [0, 5], to: 'hall', arrive: [1, 2], label: 'Hall' }] },
    charms:  { chap: 'academy', room: 'class-charms', js: ['interior', 'interior-classrooms'], t: 0.42, name: 'Charms', at: [1, 7], face: 'right', shut: [], exits: [{ at: [0, 7], to: 'hall', arrive: [3, 5], label: 'Hall' }] },
    runes:   { chap: 'academy', room: 'class-runes', js: ['interior', 'interior-classrooms2'], t: 0.42, name: 'Runes and Riddles', at: [1, 7], face: 'right', shut: [], exits: [{ at: [0, 7], to: 'hall', arrive: [10, 6], label: 'Hall' }] }
  };
  var NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty', 'twenty-one'], X = { hint: {}, reset: {}, finale: {}, before: {}, arrives: {}, icon: { castle: 'supper', quay: 'goose', academy: 'book', canal: 'gutter' }, lead: { canal: 'The West Gate is open. Velmarrow is that way.' }, doors: { canal: [1, 19, 'West Gate'] } };      // X: what later chapter files plug in
  var ACTS = [['castle', 'quay', 'academy'], ['canal', 'oldq', 'heights', 'crown', 'sunken'], ['forest', 'garden', 'orchard'], ['stairs', 'grounds', 'watch', 'vault']];
  var FIRST = { castle: 'royal', quay: 'quay', academy: 'hall', canal: 'canal' };
  M.PLACES = PLACES; M.EXTRA = X; X.first = FIRST; X.ACTS = ACTS;
  function live(c) { return R.CHAPTERS[c] && R.CHAPTERS[c].live; }
  X.next = function (s) { if (!ACTS[0].every(function (c) { return s.done[c]; })) return null; var o = Array.prototype.concat.apply([], ACTS.slice(1)).filter(function (c) { return live(c) && !s.done[c]; }); return o[0] || null; };      // the chapter to play next, once the first four are done
  X.route = function (S) {                                                              // from here to the next chapter: which mat to step on
    var c = X.next(S.S), q, seen = {}, i; if (!c || !S.place) return null; q = [[S.place.id, null]]; seen[S.place.id] = 1;
    for (i = 0; i < q.length; i++) { if (q[i][0] === FIRST[c]) return q[i][1]; PLACES[q[i][0]].exits.forEach(function (e) { if (e.to !== 'village' && !seen[e.to] && (!e.need || e.need(S.S))) { seen[e.to] = 1; q.push([e.to, q[i][1] || e]); } }); }
    return PLACES[S.place.id].exits.filter(function (e) { return e.to === 'village'; })[0] || null;
  };

  // ------------------------------------------------------------------ coming and going
  function person(S, id, pl) {
    var d = ST.CAST[id], p = iso(d.at[0], d.at[1]), key = 'gw-char-' + id, look;
    if (pl && pl.sheet && pl.sheet(d.sheet || id)) {
      key = pl.sheet(d.sheet || id); ['down', 'up', 'left', 'right'].forEach(function (f) { if (!S.anims.exists(id + '-idle-' + f)) S.anims.create({ key: id + '-idle-' + f, frames: [0, 1, 0, 2].map(function (n) { return { key: key, frame: 'idle-' + f + '-' + n }; }), frameRate: 2, repeat: -1 }); });
      d.paint = function (cv) { var g = cv.getContext('2d'), fr = S.textures.getFrame(key, 'idle-down-0'); g.clearRect(0, 0, cv.width, cv.height); g.drawImage(fr.source.image, fr.cutX, fr.cutY, 26, 36, 0, 0, 26, 36); };
    } else if (d.beast) {                                                               // a creature or a thing from a village map: one or more whole pictures
      var ks = [], bi, cut = null; for (bi = 0; S.textures.exists(d.beast + bi); bi++) ks.push(d.beast + bi); if (!ks.length) { ks = [d.beast]; bi = S.textures.get(d.beast); if (bi.has((d.cut || 'f') + 0)) { cut = (d.cut || 'f') + 0; ks = (d.seq || [0, 1]).map(function (n) { return [d.beast, (d.cut || 'f') + n]; }); } } key = cut ? d.beast : ks[0]; ['down', 'up', 'left', 'right'].forEach(function (f) { if (!S.anims.exists(id + '-idle-' + f)) S.anims.create({ key: id + '-idle-' + f, frames: ks.map(function (q) { return cut ? { key: q[0], frame: q[1] } : { key: q }; }), frameRate: d.rate || 2, repeat: -1 }); });
      d.paint = function (cv) { var g = cv.getContext('2d'), fr = S.textures.getFrame(key, cut || undefined), im = fr.source.image, z = Math.min(1, 26 / fr.cutWidth, 34 / fr.cutHeight), w = Math.round(fr.cutWidth * z), h = Math.round(fr.cutHeight * z); g.imageSmoothingEnabled = z < 1; g.clearRect(0, 0, cv.width, cv.height); g.drawImage(im, fr.cutX, fr.cutY, fr.cutWidth, fr.cutHeight, Math.round(13 - w / 2), Math.round(18 - h / 2), w, h); };
    } else if (d.look) { d.look.id = id; GW.Sprites.build(S, d.look); }
    else {
      Object.keys(P._defs).forEach(function (r) { (P._defs[r].people || []).forEach(function (q) { if (q.look.key === (d.room || id)) look = q.look; }); }); key = 'gwi-p-' + look.key; var L = GW.Interior._lib, sh = L.paintPerson(look), tx = L.crisp(S, key, sh.c);
      Object.keys(sh.frames).forEach(function (f) { var o = sh.frames[f]; o.list.forEach(function (fr) { if (!tx.has(fr.n)) tx.add(fr.n, 0, fr.x, fr.y, 26, 36); }); if (f.indexOf('idle') === 0 && !S.anims.exists(id + '-' + f)) S.anims.create({ key: id + '-' + f, frames: o.seq.map(function (i) { return { key: key, frame: o.list[i].n }; }), frameRate: o.fps, repeat: -1 }); });
      d.paint = function (cv) { var g = cv.getContext('2d'), fr = sh.frames['idle-down'].list[0]; g.clearRect(0, 0, cv.width, cv.height); g.drawImage(sh.c, fr.x, fr.y, 26, 36, 0, 0, 26, 36); };
    }
    var n = { id: id, d: d, gx: d.at[0], gy: d.at[1], face: d.face, wait: 0, path: [], leg: 0, sh: S.add.image(p.x, p.y, 'gw-shadow').setScale(2).setDepth(-440), sp: S.add.sprite(p.x, p.y + 4, key, cut || undefined).setScale(2).setOrigin(0.5, 1) };
    n.mark = S.add.image(p.x, p.y - 88, 'adv-mark').setScale(2).setDepth(900160).setVisible(false); S.pose(n); return n;
  }
  X.person = person;
  function label(S, x, y, text) { return S.add.text(x, y, text, { fontFamily: 'Georgia, serif', fontSize: '15px', fontStyle: 'bold', color: '#fff3c8', stroke: '#2a1d49', strokeThickness: 5 }).setOrigin(0.5).setResolution(2).setDepth(900130); }
  function prop(S, x, y, key, f, oy, lift) { var p = iso(x, y); return S.add.image(p.x, p.y, key, f).setScale(2).setOrigin(0.5, oy).setDepth(depth(x, y) + (lift || 3)); }
  function flat(S, x, y, key, f) { var p = iso(x, y); return S.add.image(p.x, p.y, key, f).setScale(2).setDepth(-850); }

  M.makePlace = function (id) {
    var S = this, d = PLACES[id], i = Object.keys(PLACES).indexOf(id), pl = { id: id, def: d, chap: d.chap, things: [], block: new Set(), people: {}, exits: [], t: d.t };
    if (d.room) {
      var rm = (pl.room = P.room(S, d.room, (i < 10 ? 60000 : 150000) + i * 3000, 0, d.t)); pl.org = rm.org; pl.box = rm.box; if (d.extra) d.extra(S); (d.shut || []).forEach(function (c) { pl.block.add(k2(c[0], c[1])); });
      pl.ground = function (x, y, r) { return rm.floor(x, y, r); }; pl.fires = rm.items.filter(function (o) { return /fire|cauldron|gwi-flame/.test(o.texture.key); });
    } else if (d.map) { X.map(S, pl); } else {
      var N = GW.North, F = N.layout.farm; F.fields = F.fields.filter(function (f) { return f.id !== 'f2' && f.id !== 'f3'; }); F.scarecrow = [13, 15.6]; pl.north = N;
      N.install(S, { getTime: function () { return pl.t; }, onInfo: function () {} }); N._state().zones.length = 0;
      var b = N.world.blocked; pl.org = N.world.offset; pl.box = { x: pl.org.x - 700, y: -300, w: 1700, h: 1330 }; pl.ground = function (x, y, r) { return [[-r, -r], [r, -r], [-r, r], [r, r]].every(function (q) { return pl.cell(Math.round(x + q[0]), Math.round(y + q[1])); }); };
      pl.cell = function (x, y) { return x >= 13 && x <= 21 && y >= 12 && y <= 21 || !b.has(k2(x, y)); };
      pl.tall = N._state().objs.filter(function (o) { return o.type === 'Image' && o.displayHeight > 80 && o.displayWidth < 420 && o.depth > 0 && o.depth < 800; }); pl.tall.forEach(function (o) { o.advA = o.alpha; });
    }
    K.org(pl.org); pl.open = function (x, y) { return !pl.block.has(k2(x, y)) && pl.ground(x, y, 0.29); };
    pl.fits = function (x, y, r) { return pl.ground(x, y, r) && !pl.block.has(k2(Math.round(x - r), Math.round(y - r))) && !pl.block.has(k2(Math.round(x + r), Math.round(y - r))) && !pl.block.has(k2(Math.round(x - r), Math.round(y + r))) && !pl.block.has(k2(Math.round(x + r), Math.round(y + r))); };
    Object.keys(ST.CAST).forEach(function (c) { if (ST.CAST[c].area === id) { pl.people[c] = person(S, c, pl); pl.block.add(k2(ST.CAST[c].at[0], ST.CAST[c].at[1])); } });
    d.exits.forEach(function (e) { var p = iso(e.at[0], e.at[1]); var im = flat(S, e.at[0], e.at[1], 'adv-mat').setDepth(-700), tx = label(S, p.x, p.y - 26, e.label); if (e.need) pl.gates = (pl.gates || []).concat(function () { var y = e.need(S.S); im.setAlpha(y ? 1 : e.secret ? 0 : 0.45); tx.setAlpha(y ? 1 : e.secret ? 0 : 0.6); }); pl.exits.push(e); });
    if (SET[id]) SET[id].call(S, pl); return pl;
  };
  M.goTo = function (id, at, done) {
    var S = this, d = PLACES[id], cam = S.cameras.main, isIn = id !== 'village' && !S.places[id]; S.lock++; S.look('idle'); U.prompt(''); cam.fadeOut(220, 29, 22, 48);
    function swap() {
      var pl = null; if (id !== 'village') { try { pl = S.places[id] = S.places[id] || S.makePlace(id); } catch (e) { console.warn('[adventure]', e); K.org(S.place ? S.place.org : { x: 0, y: 0 }); return fail(); } }
      S.leavePlace(); S.place = pl; K.org(pl ? pl.org : { x: 0, y: 0 }); S.people = pl ? pl.people : S.home; S.tall = pl ? pl.tall || [] : S.homeTall; S.S.area = id; at = at || (d ? d.at : [20, 2]); S.px = at[0]; S.py = at[1]; S.S.pos = at.slice(); S.dir = d ? d.face : 'down'; S.crumbs = [];
      if (S.chick) { S.chick.gx = S.px; S.chick.gy = S.py; } if (d && d.chap !== 'castle') S.S.day = true; else if (d) S.S.day = false;
      if (pl && pl.north) { pl.north._state().moving = false; pl.north.enter({ via: 'gate', fade: false }); GW.World.setDaylight(S, pl.t); S.t = pl.t; } else S.setTime(true);
      if (X.arrive) X.arrive(S, id); S.sing(); S.refresh(true); S.put(); S.frame(); cam.startFollow(S.hero, true, 0.12, 0.12, 0, 44); cam.centerOn(S.hero.x, S.hero.y - 44); K.store(S.S); cam.fadeIn(300, 29, 22, 48); S.exitOK = false;
      var c = d && d.chap, open = function () { S.lock--; if (done) done(); };
      if (c && !S.S.met['in-' + c]) { S.S.met['in-' + c] = true; K.store(S.S); U.banner('Chapter ' + NUM[R.CHAPTERS[c].n], R.CHAPTERS[c].name, 2300, open); } else { if (d) U.toast(d.name, 1600); open(); }
    }
    function fail() { S.lock--; cam.fadeIn(200, 29, 22, 48); U.toast('That door is stuck just now. Check your connection and try again.', 5000); }
    S.time.delayedCall(240, function () { if (!isIn) return swap(); if (d.room) P.load(['interior'], function () { P.hook(); P.load(d.js, swap, fail); }, fail); else P.load(d.js, swap, fail); });
  };
  M.sing = function (name) { var S = this, d = PLACES[S.S.area]; try { if (name) GW.Audio.tune(name); else GW.AdvMusic.go(S.S.area, d && d.chap); } catch (e) { /* never let the music stop the game */ } };
  M.leavePlace = function () {
    var S = this, pl = S.place; if (X.leave) X.leave(S); if (S.flame) S.snuff(true); if (S.carry) { S.S.pz.supper[S.S.pz.supper.indexOf(null)] = S.carry.dish; S.carry.im.destroy(); S.carry = null; } if (S.ghost) S.echoOff();
    if (pl && pl.north) { pl.north._state().moving = false; pl.north.leave({ fade: false }); }
  };
  M.frame = function () {                                                              // keep the camera inside the place; centre it when the place is smaller than the window
    var S = this, cam = S.cameras.main, b = S.place ? S.place.box : S.bounds, w = window.innerWidth / S.zoom, h = window.innerHeight / S.zoom, W = Math.max(b.w, w), H = Math.max(b.h, h); cam.setBounds(b.x - (W - b.w) / 2, b.y - (H - b.h) / 2, W, H);
  };
  M.exits = function () {                                                              // step on a mat to go through
    var S = this, pl = S.place, on = null; if (!pl || S.lock) return; pl.exits.forEach(function (e) { if (Math.hypot(e.at[0] - S.px, e.at[1] - S.py) < 0.55) on = e; });
    if (!on) { S.exitOK = true; return; } if (S.exitOK && on.need && !on.need(S.S)) { S.exitOK = false; return on.secret ? null : U.toast(on.no, 4500); } if (S.exitOK) { sfx('door'); S.goTo(on.to, on.arrive); }
  };

  // ------------------------------------------------------------------ the village side: three doors and the windlass
  M.outside = function () {
    var S = this, d; S.places = {}; S.place = null; S.home = S.people; S.homeTall = S.tall; A.make2(S); A.make3(S); A.make4(S); A.make5(S); A.make6(S); A.make7(S); A.make8(S); A.make9(S); A.make10(S);
    d = person(S, 'dunstan'); S.home.dunstan = d; S.shut.add('12,2');
    S.wheels = [[13, 2], [14, 2], [15, 2]].map(function (c) { S.shut.add(k2(c[0], c[1])); return prop(S, c[0], c[1], 'adv-wheel', 'f0', 31 / 36); });
    S.things = S.wheels.map(function (w, i) { return { x: 13 + i, y: 2, tool: true, text: function () { return R.CHAPTERS.quay.live && S.S.ended && !S.S.got.wheel ? 'Turn the wheel' : ''; }, fn: function () { S.turnWheel(i); } }; });
    S.things.push({ x: 16, y: 0.3, max: 1.9, bias: -0.3, text: function () { return S.S.ended ? 'Go through the side gate' : ''; }, fn: function () { if (!R.CHAPTERS.quay.live) return U.toast('The drawbridge is up. Dunstan is working on it, so come back soon.'); if (!S.S.got.wheel) { sfx('close'); return U.toast('The drawbridge is stuck up. Dunstan is just along the wall, looking at the wheels.', 4200); } sfx('door'); S.goTo('quay'); } });
    if (X.outside) X.outside(S);
    S.things.push({ x: 0.2, y: 14, max: 2, bias: -0.3, text: function () { return S.S.ended ? 'Enter the Academy' : ''; }, fn: function () { if (!R.CHAPTERS.academy.live) return U.toast('A note on the door: "Term starts soon."'); sfx('door'); S.goTo('hall'); } });
  };
  M.goals = function () {                                                              // who or what the gold signs point to
    var S = this, s = S.S, o = []; Object.keys(S.people).forEach(function (id) { var n = S.people[id]; if (n.want) o.push({ x: n.sp.x, y: n.sp.y - 40, name: n.d.name }); });
    function door(x, y, name) { var p = iso(x, y); o.push({ x: p.x, y: p.y - 30, name: name }); }
    if (!S.place && s.ended) { if (!s.done.castle) door(20, 1, 'Castle'); if (R.CHAPTERS.quay.live && s.got.wheel && !s.done.quay) door(16, 1, 'Side gate'); if (R.CHAPTERS.academy.live && !s.done.academy) door(1, 14, 'Academy'); var nx = X.next(s), w = nx && X.doors[nx]; if (w) door(w[0], w[1], w[2]); }
    if (S.place && !o.length && !s.done[S.place.chap]) { var c = S.place.chap, n = R.chapterCount(s, c); var want = Object.keys(ST.CAST).map(function (k) { return ST.CAST[k]; }).filter(function (d) { return d.item && R.chapterOf(d.item) === c && !s.got[d.item] || d.chief === c && n === 3; }).map(function (d) { return d.area; }), via = {}, q = [[S.place.id, null]], seen = {}, i;
      seen[S.place.id] = 1; for (i = 0; i < q.length; i++) { if (i && want.indexOf(q[i][0]) >= 0) via[q[i][1].at] = q[i][1]; PLACES[q[i][0]].exits.forEach(function (e) { if (e.to !== 'village' && !seen[e.to] && PLACES[e.to].chap === c && (!e.need || e.need(s))) { seen[e.to] = 1; q.push([e.to, q[i][1] || e]); } }); } Object.keys(via).forEach(function (k) { door(via[k].at[0], via[k].at[1], via[k].label); }); }
    if (S.place && !o.length && s.done[S.place.chap]) { var r = X.route(S); if (r) door(r.at[0], r.at[1], r.label); }
    return o;
  };
  M.view = function () {
    var S = this, s = S.S, c = S.place && S.place.chap, n, goal, nx = X.next(s), act = ACTS.filter(function (a) { return a.some(function (k) { return live(k) && !s.done[k]; }); })[0] || ACTS.filter(function (a) { return a.some(live); }).pop(); if (!s.ended) return null;
    if (!c) return { icons: act.filter(live).map(function (k) { return { kind: X.icon[k], on: !!s.done[k], name: R.CHAPTERS[k].name }; }), goal: s.done.castle && s.done.quay && s.done.academy ? (nx ? X.lead[nx] : 'Every door is open to you. Wander as you like.') : R.CHAPTERS.academy.live ? 'New doors: castle, side gate, Academy' : 'The castle doors are open' };
    n = R.chapterCount(s, c); var chief = Object.keys(ST.CAST).filter(function (k) { return ST.CAST[k].chief === c; })[0], nm = ST.CAST[chief].name;
    goal = s.done[c] ? nx && nx !== c ? X.lead[nx] : ST.CARD[c].title + '. Wander as you like.' : n === 3 ? 'Tell ' + nm : !s.met[chief] && !ST.CAST[chief].late ? 'Speak with ' + nm : R.CHAPTERS[c].name + ': ' + n + ' of 3';
    return { icons: R.CHAPTERS[c].items.map(function (i) { return { kind: i, on: !!s.got[i], name: ST.ITEMS[i].name }; }), goal: goal };
  };
  M.refreshPlace = function () {
    var S = this, s = S.S, pl = S.place; Object.keys(S.people).forEach(function (id) { var d = ST.CAST[id], n = S.people[id]; if (!d) return; var c = d.item ? R.chapterOf(d.item) : d.chief; if (!pl) { var on = s.ended && R.CHAPTERS.quay.live; n.sp.setVisible(on); n.sh.setVisible(on); n.off = !on; } if (pl && d.guest) { var here = R.chapterCount(s, d.guest) === 3, cell = k2(d.at[0], d.at[1]); n.sp.setVisible(here); n.sh.setVisible(here); n.off = !here; pl.block[here ? 'add' : 'delete'](cell); } n.want = !n.off && !!c && !s.done[c] && (d.item ? !s.got[d.item] : !s.met[id] || R.chapterCount(s, c) === 3); });
    if (!pl) S.wheels.forEach(function (w, i) { w.setFrame('f' + (s.got.wheel ? 0 : s.pz.wheels[i])); }); else { if (pl.refresh) pl.refresh(); (pl.gates || []).forEach(function (f) { f(); }); }
  };

  // ------------------------------------------------------------------ talking
  M.talkCast = function (id) {
    var S = this, s = S.S, d = ST.CAST[id], T = ST[id], it = d.item, c = d.chief || (it && R.chapterOf(it)) || (S.place && S.place.chap); function met() { s.met[id] = true; S.refresh(); K.store(s); }
    if (d.chief && !s.done[c] && R.chapterCount(s, c) === 3) return S.finish(c, T); if (S.place && S.place.talk && S.place.talk(id)) return;
    if (it ? s.got[it] : s.done[c]) return S.say(T.done, met);
    if (!s.met[id]) return S.say(T.first, function () { met(); if (it === 'rune') S.ask(); });
    if (!it) return S.say(T.again, met);
    if (it === 'rune') return S.say(T.ask[R.Runes.ASK[s.pz.runes]], null, [['Give me a hint', function () { S.say(T.hint[R.Runes.ASK[s.pz.runes]]); }], ['I\'ll look at the stones', null]]);
    var ch = [['Give me a hint', function () { S.hintFor(it); }]]; if (T.reset) ch.push(['Start it over, please', function () { S.resetFor(it); S.say(T.reset); }]); ch.push(['I\'ll keep at it', null]); S.say(T.again, null, ch);
  };
  M.words = function () { var S = this, c = S.place ? S.place.chap : 'quay'; return (ST.TRICK[c] || {})[S.S.hero.tool] || ''; };
  M.mark = function (im, x, y) { var S = this; if (x != null) S.hint(x, y); if (im) { S.spark(im.x, im.y - 34, 0xfff0a0, 18); im.setTint(0xffe9a0); S.time.delayedCall(7000, function () { if (im.active) im.clearTint(); }); } };
  M.hintFor = function (it) {
    var S = this, z = S.S.pz, pl = S.place, T = ST[ST.ITEMS[it].who], a, go = function (f, l) { S.say(l || T.hint, f); }, here = [Math.round(S.px), Math.round(S.py)];
    if (X.hint[it]) return X.hint[it](S);
    if (it === 'candle') { a = R.Candles.next(z.candles, function (x, y) { return pl.open(x, y); }, R.reach(S.S)); if (a) go(function () { var c = R.Candles.STANDS[a.to], i = R.has(R.Candles.STANDS, a.from[0], a.from[1]), p = iso(a.from[0], a.from[1]); S.mark(i >= 0 ? pl.candles[i] : null, c[0], c[1]); if (i < 0) S.spark(p.x, p.y - 10, 0xffb060, 24); pl.way = { cells: a.path, until: S.now + 9000 }; }); }
    if (it === 'supper') { var r = R.Supper.check(z.supper), bad = r.indexOf(false); go(null, [['hettie', z.supper.indexOf(null) >= 0 ? 'Put that dish down first, love, and I\'ll have a look.' : 'Well, ' + (r.filter(Boolean).length ? r.map(function (v, i) { return v ? T.right[i] : ''; }).filter(Boolean).slice(0, 2).join(', and ') + '. But ' : 'it\'s a start. ') + T.wrong[bad] + '.']]); }
    if (it === 'star') { a = R.Beam.solve(z.beam); go(function () { S.mark(pl.mirrors[a[0]], R.Beam.MIRRORS[a[0]][0], R.Beam.MIRRORS[a[0]][1]); }); }
    if (it === 'wheel') { a = R.Wheels.solve(z.wheels); go(function () { S.mark(S.wheels[a[0]], 13 + a[0], 2); }); }
    if (it === 'goose') { a = R.Geese.solve(S.S.hero.tool, pl.green(here[0], here[1]) ? here : [20, 18], z.geese, pl.green, 2500); if (!a || !a.length) return S.say(T.stuck, function () { S.resetFor('goose'); }); go(function () { S.mark(pl.geese[a[0].i], a[0].from[0], a[0].from[1]); }); }
    if (it === 'garland') { var l = z.garland, f = R.Garland.finish(l), full; go(function () { var n; if (f) n = f[l.length]; else { full = R.Garland.finish([]); for (n = 0; n < l.length && l[n][0] === full[n][0] && l[n][1] === full[n][1]; n++); n = full[n]; } S.mark(pl.posts[R.has(R.Garland.posts, n[0], n[1])], n[0], n[1]); }); }
    if (it === 'echo') { if (!S.ghost) return go(function () { S.mark(null, R.Echo.hero[0], R.Echo.hero[1]); }, [['idris', 'First, step into the looking-glass ring and use your {tool}.']]); go(function () { S.echoHint(); }); }
    if (it === 'book') { a = R.Shelf.solve(z.shelf); go(function () { S.mark(pl.books[a[0]], 7, 1 + a[0]); }); }
  };
  M.resetFor = function (it) {
    var S = this, z = S.S.pz, f = R.start2(); sfx('pop'); if (it === 'goose') { z.geese = f.geese; if (!S.place.open(Math.round(S.px), Math.round(S.py)) || R.has(z.geese, Math.round(S.px), Math.round(S.py)) >= 0) { S.px = 20; S.py = 18; } } if (it === 'garland') z.garland = []; if (it === 'echo') S.echoOff(); if (X.reset[it]) X.reset[it](S); K.store(S.S); S.refresh(true);
  };
  M.winItem = function (it, x, y, after) {
    var S = this, s = S.S, cam = S.cameras.main; s.got[it] = true; S.lock++; K.store(s); sfx('fanfare'); S.hintRing.setVisible(false); S.spark(x, y - 40, A.CREST[it], 30); S.refresh();
    var im = S.add.image(x, y - 20, 'adv-crest-' + it, 'f1').setScale(0.5).setDepth(900180), gl = S.glow(x, y - 70, A.CREST[it], 1.6).setAlpha(0.9); S.tweens.add({ targets: im, y: y - 90, scale: 4, duration: 800, ease: 'Back.easeOut' }); cam.stopFollow(); cam.pan(x, y - 50, 600, 'Sine.easeInOut', true);
    S.time.delayedCall(700, function () { U.banner('Well done', ST.ITEMS[it].name, 2100, function () { im.destroy(); gl.destroy(); cam.startFollow(S.hero, true, 0.12, 0.12, 0, 44); S.lock--; S.say(ST[ST.ITEMS[it].who].won, function () { s.met[ST.ITEMS[it].who] = true; S.refresh(); K.store(s); if (after) after(); else if (R.chapterCount(s, R.chapterOf(it)) === 3) U.toast(S.view().goal + '.', 5000); }); }); });
  };
  M.finish = function (c, T) {
    var S = this, s = S.S, cam = S.cameras.main; if (c === 'star') S.sing('ending'); if (X.before[c] && !S.sawEnd) { S.sawEnd = true; return X.before[c](S, S.place, function () { S.finish(c, T); }); } S.sawEnd = false; if (X.finale[c]) X.finale[c](S, S.place); S.say(T.finale, function () {
      S.lock++; s.done[c] = true; K.store(s); sfx('fanfare'); S.refresh(); if (S.place.feast) S.tweens.add({ targets: S.place.feast, alpha: 1, duration: 900 });
      for (var i = 0; i < (S.place.north ? 9 : 5); i++) S.time.delayedCall(300 + i * 380, function () { S.firework(); });
      U.banner('Chapter ' + NUM[R.CHAPTERS[c].n] + ' complete', R.CHAPTERS[c].name, 3200, function () { S.lock--; var all = ACTS[0].indexOf(c) >= 0 && s.done.castle && s.done.quay && s.done.academy, card = ST.CARD[c]; function show(k, next) { U.ending(s, { stay: next || function () { S.sing(); }, fresh: S.fresh }, { title: k.title, line: k.line.replace('{name}', s.hero.name) }); } show(card, all ? function () { show(ST.CARD.all); } : null); void cam; });
    });
  };

  // ------------------------------------------------------------------ the puzzles, place by place
  var SET = (M.SET = {});
  SET.royal = function (pl) {
    var S = this, C = R.Candles, z = S.S.pz, rm = pl.room; pl.feast = rm.items.filter(function (o) { return o.texture.key === 'gwi-royal-feast'; })[0];
    if (!pl.feast && S.textures.exists('gwi-royal-feast')) pl.feast = S.add.image(rm.x, rm.y, 'gwi-royal-feast').setOrigin(0, 0).setScale(2).setDepth(52.4); if (pl.feast) pl.feast.setAlpha(S.S.done.castle ? 1 : 0);
    pl.dark = S.add.rectangle(rm.x - 600, rm.y - 600, rm.w + 1200, rm.h + 1200, 0x101a4a, 1).setOrigin(0).setDepth(900005).setAlpha(0);
    pl.candles = C.STANDS.map(function (c) { pl.block.add(k2(c[0], c[1])); var im = prop(S, c[0], c[1], 'adv-candle', 'f0', 38 / 42); im.glow = S.glow(im.x, im.y - 56, 0xffc060, 1.8); return im; });
    pl.puffs = C.DRAUGHTS.map(function (c) { var p = iso(c[0], c[1]); return [0, 1, 2].map(function (n) { return S.add.ellipse(p.x, p.y - 6 - n * 7, 34 - n * 8, 8 - n).setStrokeStyle(2, 0xbfe0ff, 1).setDepth(depth(c[0], c[1]) + 1); }); });
    pl.things = C.STANDS.map(function (c, i) { return { x: c[0], y: c[1], max: R.reach(S.S) > 1 ? 3 : 1.75, tool: true, reach: true, text: function () { return S.S.got.candle ? '' : z.candles[i] ? 'Take a flame' : S.flame ? 'Light the candles' : 'Look at the candles'; }, fn: function () {
      if (z.candles[i]) return S.kindle(); if (!S.flame) return U.toast('No flame yet. Take one from the hearth, or from a stand that is lit.', 3600); z.candles[i] = 1; ring(NOTE[z.candles.filter(Boolean).length], 0.9); S.spark(pl.candles[i].x, pl.candles[i].y - 60, 0xffd27a, 16); S.kindle(true); S.refresh(); K.store(S.S); if (z.candles.every(Boolean)) { S.snuff(true); S.winItem('candle', iso(6, 5).x, iso(6, 5).y); } } }; });
    pl.things.push({ x: 10, y: 0.4, max: 1.9, tool: true, text: function () { return S.S.got.candle ? '' : 'Take a flame'; }, fn: function () { S.kindle(); } });
    pl.refresh = function () { var n = z.candles.filter(Boolean).length; pl.candles.forEach(function (c, i) { c.setFrame(z.candles[i] ? 'f1' : 'f0'); S.tweens.add({ targets: c.glow, alpha: z.candles[i] ? 0.6 : 0, duration: 300 }); }); S.tweens.add({ targets: pl.dark, alpha: S.S.done.castle ? 0.04 : 0.42 - n * 0.055 - (S.S.got.star ? 0.07 : 0), duration: 700 }); };
    pl.tick = function (now) {
      pl.puffs.forEach(function (g, i) { g.forEach(function (o, n) { o.setVisible(!S.S.got.candle).setAlpha(0.35 + 0.3 * Math.sin(now / 300 + i + n)).x = iso(C.DRAUGHTS[i][0], C.DRAUGHTS[i][1]).x + Math.sin(now / 260 + n * 1.3 + i) * 9; }); });
      var f = S.flame; if (!f) return; var c = [Math.round(S.px), Math.round(S.py)]; f.im.setPosition(S.hero.x + 18, S.hero.y - 62).setFrame('f' + (Math.floor(now / 110) & 1)).setScale(1.6 + f.left * 0.17); f.glow.setPosition(S.hero.x + 18, S.hero.y - 58).setScale(0.5 + f.left * 0.13);
      if (c[0] !== f.at[0] || c[1] !== f.at[1]) { f.at = c; f.left--; if (R.has(C.DRAUGHTS, c[0], c[1]) >= 0) { S.snuff(); U.toast('A draught! The flame is out.'); } else if (f.left <= 0) { S.snuff(); U.toast('The flame burned down. A lit stand will give you a new one.', 3600); } }
    };
  };
  M.kindle = function (quiet) { var S = this; if (!S.flame) S.flame = { im: S.add.image(0, 0, 'adv-flame', 'f0').setOrigin(0.5, 1).setDepth(900135), glow: S.glow(0, 0, 0xffb050, 1).setAlpha(0.8) }; S.flame.left = R.Candles.STEPS; S.flame.at = [Math.round(S.px), Math.round(S.py)]; if (!quiet) { sfx('bubble'); ring(587, 0.4); } };
  M.snuff = function (quiet) { var S = this, f = S.flame; if (!f) return; S.flame = null; f.im.destroy(); f.glow.destroy(); if (!quiet) { sfx('pop'); S.spark(S.hero.x + 18, S.hero.y - 60, 0xb8c0d8, 8); } };

  SET.kitchen = function (pl) {
    var S = this, z = S.S.pz, X = function (i) { return 2 + i; }, Y = 5, NAME = { soup: 'the soup', bread: 'the bread', pie: 'the pie', cake: 'the honey cake', fish: 'the fish' };
    pl.stands = z.supper.map(function (d, i) { pl.block.add(k2(X(i), Y)); var im = prop(S, X(i), Y, 'adv-stand', 'f0', 17 / 26), p = iso(X(i), Y); im.dish = S.add.image(p.x, p.y - 30, 'adv-dish-soup').setScale(2).setOrigin(0.5, 11 / 13).setDepth(im.depth + 0.5); label(S, p.x, p.y + 20, String(i + 1)).setDepth(im.depth + 0.6); return im; });
    pl.things = pl.stands.map(function (o, i) { return { x: X(i), y: Y, bias: -0.1, text: function () { if (S.S.got.supper) return ''; var d = z.supper[i]; return S.carry ? (d ? 'Swap for ' + NAME[d] : 'Set down ' + NAME[S.carry.dish]) : 'Pick up ' + NAME[d]; }, fn: function () {
      var d = z.supper[i], c = S.carry; if (c) { z.supper[i] = c.dish; c.im.destroy(); S.carry = null; } else z.supper[i] = null; if (d) S.carry = { dish: d, im: S.add.image(0, 0, 'adv-dish-' + d).setScale(2).setDepth(900135) }; sfx(d ? 'click' : 'pop'); S.refresh();
      if (S.carry) return; K.store(S.S); var r = R.Supper.check(z.supper), n = r.filter(Boolean).length; if (n === 4) return S.winItem('supper', iso(4, 5).x, iso(4, 5).y); U.toast(n ? n + ' of Hettie\'s 4 notes are right.' : 'None of Hettie\'s notes are right yet.', 2600); } }; });
    pl.refresh = function () { pl.stands.forEach(function (o, i) { var d = z.supper[i]; o.dish.setVisible(!!d); if (d) o.dish.setTexture('adv-dish-' + d); }); };
    pl.tick = function () { if (S.carry) S.carry.im.setPosition(S.hero.x, S.hero.y - 84 + Math.sin(S.now / 250) * 2); };
  };

  SET.tower = function (pl) {
    var S = this, B = R.Beam, z = S.S.pz, src = prop(S, B.SRC[0], B.SRC[1], 'adv-moon', 'f0', 31 / 36); pl.block.add(k2(B.SRC[0], B.SRC[1])); S.glow(src.x, src.y - 50, 0xc8d8ff, 1.3).setAlpha(0.7);
    pl.mirrors = B.MIRRORS.map(function (c) { pl.block.add(k2(c[0], c[1])); return prop(S, c[0], c[1], 'adv-mirror', 'f0', 31 / 36); }); pl.stars = B.STARS.map(function (c) { pl.block.add(k2(c[0], c[1])); var im = prop(S, c[0], c[1], 'adv-star', 'f0', 31 / 36); im.glow = S.glow(im.x, im.y - 46, 0xfff0a0, 1.2); return im; });
    pl.beam = S.add.graphics().setDepth(900100).setBlendMode('ADD');
    pl.things = B.MIRRORS.map(function (c, i) { return { x: c[0], y: c[1], tool: true, reach: true, text: function () { return S.S.got.star ? '' : 'Turn the mirror'; }, fn: function () { z.beam[i] = 1 - z.beam[i]; ring(NOTE[i], 0.5); S.hintRing.setVisible(false); S.refresh(); K.store(S.S); if (B.solved(z.beam)) S.winItem('star', iso(4, 3).x, iso(4, 3).y); } }; });
    pl.refresh = function () {
      var t = B.trace(z.beam), g = pl.beam; pl.mirrors.forEach(function (m, i) { m.setFrame('f' + z.beam[i]); }); pl.stars.forEach(function (m, i) { var on = t.hit.indexOf(i) >= 0; m.setFrame(on ? 'f1' : 'f0'); m.glow.setAlpha(on ? 0.8 : 0); }); g.clear();
      [[12, 0x6a88ff, 0.12], [6, 0xa8c0ff, 0.28], [2, 0xffffff, 0.9]].forEach(function (w) { g.lineStyle(w[0], w[1], w[2]); g.beginPath(); t.path.forEach(function (c, i) { var p = iso(c[0], c[1]); g[i ? 'lineTo' : 'moveTo'](p.x, p.y - 48); }); g.strokePath(); });
    }; pl.tick = function (now) { pl.beam.setAlpha(0.85 + 0.15 * Math.sin(now / 400)); };
  };
  M.turnWheel = function (i) {
    var S = this, z = S.S.pz; z.wheels = R.Wheels.press(z.wheels, i); ring(NOTE[i * 2], 0.6); S.hintRing.setVisible(false); R.Wheels.TURN[i].forEach(function (v, n) { if (v) { var w = S.wheels[n]; S.tweens.add({ targets: w, scaleX: { from: 1.6, to: 2 }, duration: 160 }); } }); S.refresh(); K.store(S.S);
    if (R.Wheels.solved(z.wheels)) S.winItem('wheel', iso(14, 2).x, iso(14, 2).y, function () { U.toast('The drawbridge is down. Go through the side gate.', 5000); });
  };

  SET.quay = function (pl) {
    var S = this, z = S.S.pz, O = R.Geese, G = R.Garland; pl.green = function (x, y) { return x >= 13 && x <= 21 && y >= 16 && y <= 21 && !pl.block.has(k2(x, y)); };
    O.hay.forEach(function (c) { pl.block.add(k2(c[0], c[1])); prop(S, c[0], c[1], 'adv-hay', 'f0', 14 / 20); }); pl.nests = O.nests.map(function (c) { return flat(S, c[0], c[1], 'adv-nest', 'f0'); });
    var e = S.add.graphics().setDepth(-849), x, y, p; for (y = O.y0; y < O.y0 + O.H; y++) for (x = O.x0; x < O.x0 + O.W; x++) { p = iso(x, y); e.fillStyle(0x2f6b2f, (x + y) & 1 ? 0.13 : 0.03); e.fillPoints([{ x: p.x, y: p.y - 16 }, { x: p.x + 32, y: p.y }, { x: p.x, y: p.y + 16 }, { x: p.x - 32, y: p.y }], true); }
    var q = [[O.x0 - 0.5, O.y0 - 0.5], [O.x0 + O.W - 0.5, O.y0 - 0.5], [O.x0 + O.W - 0.5, O.y0 + O.H - 0.5], [O.x0 - 0.5, O.y0 + O.H - 0.5]].map(function (c) { return iso(c[0], c[1]); }); e.lineStyle(3, 0xe8d8a0, 0.8); e.strokePoints(q, true);
    pl.geese = z.geese.map(function (c) { var im = prop(S, c[0], c[1], 'adv-goose', 'f0', 20 / 22, 2.5); im.sh = S.add.image(im.x, im.y, 'gw-shadow').setScale(2).setDepth(-440); return im; });
    var ground = pl.open, fit = pl.fits; pl.clearOfGeese = function (a, b) { return R.has(z.geese, a, b) < 0; };       // a goose is as solid as anything
    pl.open = function (a, b) { return ground(a, b) && pl.clearOfGeese(a, b); };
    pl.fits = function (a, b, r) { return fit(a, b, r) && [[-r, -r], [r, -r], [-r, r], [r, r]].every(function (v) { return pl.clearOfGeese(Math.round(a + v[0]), Math.round(b + v[1])); }); };
    pl.rope = S.add.graphics().setDepth(-846); pl.posts = G.posts.map(function (c) { var im = prop(S, c[0], c[1], 'adv-post', 'f0', 18 / 21, 1); im.cell = c; return im; }); p = iso(G.start[0], G.start[1]); pl.first = S.add.image(p.x, p.y - 44, 'adv-mark').setScale(2).setTint(0xfff0a0).setDepth(900130);
    pl.seek = function (see) { if (S.S.got.goose) return; var far = R.pick('tool', S.S.hero.tool).reach > 1 ? 5.6 : 1.75; O.moves(S.S.hero.tool, Math.round(S.px), Math.round(S.py), z.geese, pl.green).forEach(function (m) { var g = z.geese[m.i]; see(g[0], g[1], far, -0.1 - 0.7 * Math.max(0, Math.hypot(g[0] - S.px, g[1] - S.py) - 1), function () { return { kind: 'thing', m: m, aim: true, text: S.S.hero.tool === 'flute' ? 'Call the goose' : 'Shoo the goose', th: { tool: true, fn: function () { S.shoo(m); } } }; }); }); };
    pl.refresh = function () {
      z.geese.forEach(function (c, i) { var g = pl.geese[i], a = iso(c[0], c[1]); if (g.busy) return; g.setPosition(a.x, a.y).setDepth(depth(c[0], c[1]) + 2.5); g.sh.setPosition(a.x, a.y); }); pl.nests.forEach(function (n, i) { n.setFrame(R.has(z.geese, O.nests[i][0], O.nests[i][1]) >= 0 ? 'f1' : 'f0'); });
      var l = z.garland, done = S.S.got.garland, g = pl.rope; g.clear(); pl.posts.forEach(function (o) { var i = R.has(l, o.cell[0], o.cell[1]); o.setFrame(i >= 0 ? 'f' + (1 + i % 4) : 'f0'); }); pl.first.setVisible(!l.length && !done);
      for (var i = 1; i < l.length; i++) { var a = iso(l[i - 1][0], l[i - 1][1]), b = iso(l[i][0], l[i][1]); for (var n = 0; n < 9; n++) { var t = n / 9, sag = Math.sin(t * Math.PI) * 10; g.fillStyle([0xf07a9a, 0xf2c04a, 0x62c6a0, 0x7f9cf0][(i + n) % 4], 1); g.fillRect(Math.round((a.x + (b.x - a.x) * t) / 2) * 2 - 2, Math.round((a.y + (b.y - a.y) * t + sag - 6) / 2) * 2, 4, 5); } }
    };
    pl.tick = function (now) {
      pl.geese.forEach(function (g, i) { if (!g.busy) { var home = O.home(z.geese[i]); g.setFrame(Math.floor(now / 700 + i * 1.7) % 5 === 0 && !home ? 'f1' : 'f0'); g.y = iso(z.geese[i][0], z.geese[i][1]).y + (home ? 4 : 0); } }); pl.first.y = iso(G.start[0], G.start[1]).y - 44 + Math.sin(now / 260) * 4;
      if (S.S.got.garland || S.lock) return; var c = [Math.round(S.px), Math.round(S.py)], was = z.garland, l = G.step(was, c[0], c[1]); if (l === was) return;
      if (l.length > was.length) ring(NOTE[l.length % 7], 0.35); else sfx('pop'); z.garland = l; S.hintRing.setVisible(false); S.refresh(); K.store(S.S); if (G.solved(l)) S.winItem('garland', iso(17, 13.5).x, iso(17, 13.5).y);
    };
  };
  M.shoo = function (m) {
    var S = this, z = S.S.pz, O = R.Geese, g = S.place.geese[m.i], was = z.geese[m.i], b = m.to, p = iso(b[0], b[1]), n = Math.abs(b[0] - was[0]) + Math.abs(b[1] - was[1]); z.geese = O.apply(z.geese, m); g.busy = true; S.lock++; S.hintRing.setVisible(false); sfx('honk'); g.setFlipX(p.x < g.x);
    S.tweens.add({ targets: g, x: p.x, y: p.y, duration: 130 * n + 80, ease: 'Sine.easeOut', onUpdate: function (t) { g.setFrame(Math.floor(S.now / 70) & 1 ? 'f2' : 'f1'); g.sh.setPosition(g.x, g.y); var k = t.progress; g.setDepth(depth(was[0] + (b[0] - was[0]) * k, was[1] + (b[1] - was[1]) * k) + 2.5); }, onComplete: function () {
      g.busy = false; S.lock--; S.refresh(); K.store(S.S); if (O.home(b)) { ring(494, 0.8); S.heart(p.x, p.y - 40); } if (O.solved(z.geese)) S.winItem('goose', iso(17, 19).x, iso(17, 19).y); } });
  };
  SET.charms = function (pl) {
    var S = this, E = R.Echo; pl.lenses = E.stars.map(function (c) { return flat(S, c[0], c[1], 'adv-lens', 'f0'); }); pl.ring = flat(S, E.hero[0], E.hero[1], 'adv-plate', 'f1').setTint(0xc8a8ff); pl.ringGlow = S.glow(pl.ring.x, pl.ring.y, 0xb08af0, 0.7).setAlpha(0.5);
    E.blocks.forEach(function (c, i) { pl.block.add(k2(c[0], c[1])); prop(S, c[0], c[1], 'adv-pile', 'f' + (i & 1), 19 / 23); });
    pl.things = [{ x: E.hero[0], y: E.hero[1], max: 1.1, bias: -0.3, text: function () { return S.S.got.echo ? '' : S.ghost ? 'Send your echo back' : 'Wake your echo'; }, fn: function () { if (S.ghost) S.echoOff(); else S.echoOn(); } }];
    pl.refresh = function () { pl.ringGlow.setVisible(!S.S.got.echo); if (S.S.got.echo) pl.lenses.forEach(function (l) { l.setFrame('f1'); }); };
    pl.tick = function () {
      var g = S.ghost; if (!g) return; var p = iso(g.x, g.y); g.sp.setPosition(p.x, p.y + 4).setDepth(depth(g.x, g.y) + 4.4).setAlpha(0.6 + 0.12 * Math.sin(S.now / 260)); g.glow.setPosition(p.x, p.y - 34);
      var h = S.hero.anims.currentAnim, a = h ? h.key.replace(/-(left|right)$/, function (m) { return m === '-left' ? '-right' : '-left'; }) : ''; if (a && g.anim !== a) { g.anim = a; g.sp.play(a, true); }
      var at = E.stars.map(function (c) { return [Math.hypot(c[0] - S.px, c[1] - S.py) < 0.6, Math.hypot(c[0] - g.x, c[1] - g.y) < 0.6]; }); pl.lenses.forEach(function (l, i) { l.setFrame(at[i][0] || at[i][1] ? 'f1' : 'f0'); });
      if (!S.lock && !S.S.got.echo && (at[0][0] && at[1][1] || at[1][0] && at[0][1])) { S.spark(p.x, p.y - 30, 0xc8a8ff, 20); S.echoOff(true); S.winItem('echo', S.hero.x, S.hero.y); }
    };
  };
  M.echoOn = function () { var S = this, E = R.Echo, p = iso(E.echo[0], E.echo[1]); S.px = E.hero[0]; S.py = E.hero[1]; S.ghost = { x: E.echo[0], y: E.echo[1], sp: S.add.sprite(p.x, p.y, 'gw-char-' + S.heroKey).setScale(2).setOrigin(0.5, 1).setTint(0xb8a0ff), glow: S.glow(p.x, p.y, 0xb08af0, 1).setAlpha(0.5), anim: '' }; ring(587, 0.8); S.time.delayedCall(160, function () { ring(880, 0.8); }); S.spark(p.x, p.y - 30, 0xc8a8ff, 20); };
  M.echoOff = function (quiet) { var S = this, g = S.ghost; if (!g) return; S.ghost = null; g.sp.destroy(); g.glow.destroy(); if (S.place) S.place.way = null; if (!quiet) sfx('pop'); };
  // the looking-glass swaps left and right on the screen, which on the floor swaps the two directions
  M.echoStep = function (dx, dy) { var g = this.ghost, E = R.Echo, r = 0.29; function ok(a, b) { return E.open(Math.round(a - r), Math.round(b - r)) && E.open(Math.round(a + r), Math.round(b - r)) && E.open(Math.round(a - r), Math.round(b + r)) && E.open(Math.round(a + r), Math.round(b + r)); } if (ok(g.x + dy, g.y)) g.x += dy; if (ok(g.x, g.y + dx)) g.y += dx; };
  M.echoHint = function () { var S = this, g = S.ghost, h = [Math.round(S.px), Math.round(S.py)], a = R.Echo.solve(h, [Math.round(g.x), Math.round(g.y)]); if (!a || !a.length) return U.toast('Idris: Start again from the ring, and watch the floor.', 4000); var c = [h], e = [Math.round(g.x), Math.round(g.y)]; a.slice(0, 5).forEach(function (d) { var m = R.Echo.move(h, e, d); h = m[0]; e = m[1]; c.push(h); }); S.place.way = { cells: c, until: S.now + 12000 }; };

  SET.runes = function (pl) {
    var S = this, z = S.S.pz, N = R.Runes, AT = [[4, 5], [6, 5], [8, 5], [4, 7], [6, 7], [8, 7]], NAME = { candle: 'the candle', river: 'the river', shadow: 'the shadow', map: 'the map', echo: 'the echo', key: 'the key' };
    pl.stones = N.STONES.map(function (n, i) { pl.block.add(k2(AT[i][0], AT[i][1])); var im = prop(S, AT[i][0], AT[i][1], 'adv-rune', 'f' + i * 2, 27 / 32); im.glow = S.glow(im.x, im.y - 34, 0xb8a0ff, 0.9); return im; });
    pl.things = N.STONES.map(function (n, i) { return { x: AT[i][0], y: AT[i][1], tool: true, reach: true, text: function () { return S.S.got.rune || !S.S.met.quillon ? '' : 'Answer: ' + NAME[n]; }, fn: function () {
      var want = N.ASK[z.runes]; if (n !== want) { sfx('close'); return S.say(ST.quillon.wrong); } z.runes++; ring(NOTE[z.runes + 1], 1); S.spark(pl.stones[i].x, pl.stones[i].y - 34, 0xfff0a0, 18); if (z.runes >= N.ASK.length) { z.runes = N.ASK.length - 1; S.refresh(); pl.stones[i].setFrame('f' + (i * 2 + 1)); return S.winItem('rune', iso(6, 6).x, iso(6, 6).y); } S.refresh(); K.store(S.S); S.say(ST.quillon.right, function () { S.ask(); }); } }; });
    pl.refresh = function () { pl.stones.forEach(function (o, i) { var at = N.ASK.indexOf(N.STONES[i]), on = at >= 0 && (S.S.got.rune || at < z.runes); o.setFrame('f' + (i * 2 + (on ? 1 : 0))); o.glow.setAlpha(on ? 0.6 : 0.18); }); };
  };
  M.ask = function () { var S = this; S.say(ST.quillon.ask[R.Runes.ASK[S.S.pz.runes]]); };
  SET.library = function (pl) {
    var S = this, z = S.S.pz; pl.books = z.shelf.map(function (v, i) { pl.block.add(k2(7, 1 + i)); var im = prop(S, 7, 1 + i, 'adv-book', 'f' + (v - 1), 31 / 36); im.y0 = im.y; return im; });
    pl.things = pl.books.map(function (o, i) { return { x: 7, y: 1 + i, tool: true, reach: true, text: function () { return S.S.got.book ? '' : i ? 'Turn round these ' + (i + 1) + ' books' : ''; }, fn: function () {
      z.shelf = R.Shelf.press(z.shelf, i); S.lock++; S.hintRing.setVisible(false); sfx('bubble'); pl.books.slice(0, i + 1).forEach(function (b, n) { S.tweens.add({ targets: b, y: b.y0 - 26, duration: 170, delay: n * 40, yoyo: true, onYoyo: function () { b.setFrame('f' + (z.shelf[n] - 1)); ring(NOTE[z.shelf[n]], 0.4); } }); });
      S.time.delayedCall(420 + i * 40, function () { S.lock--; S.refresh(); K.store(S.S); if (R.Shelf.solved(z.shelf)) S.winItem('book', iso(7, 3).x, iso(7, 3).y); }); } }; });
    pl.refresh = function () { pl.books.forEach(function (b, i) { b.setFrame('f' + (z.shelf[i] - 1)); }); };
    pl.tick = function () { var g = !S.lock && !U.busy() ? S.seek() : null, n = g && g.kind === 'thing' && g.x === 7 ? g.y : 0; pl.books.forEach(function (b, i) { if (!S.lock) b.y = b.y0 - (i < n && n > 1 ? 5 + Math.sin(S.now / 160 + i) * 2 : 0); }); };
  };

  M.tickPlace = function (now, dt) {
    var S = this, pl = S.place; if (!pl) return; if (pl.north) pl.north.update(now, dt * 1000); (pl.fires || []).forEach(function (o, i) { var f = 'f' + ((Math.floor(now / 120) + i) % 3); if (o.texture.has(f)) o.setFrame(f); });
    if (pl.tick) pl.tick(now, dt); if (pl.way) { S.drawWay(pl.way); if (now > pl.way.until) pl.way = null; } S.exits();
  };
  M.drawWay = function (w) { var S = this, a = S.aim; w.cells.forEach(function (c, i) { var p = iso(c[0], c[1]); a.fillStyle(0xfff0a0, 0.25 + 0.3 * (0.5 + 0.5 * Math.sin(S.now / 200 - i))); a.fillPoints([{ x: p.x, y: p.y - 9 }, { x: p.x + 18, y: p.y }, { x: p.x, y: p.y + 9 }, { x: p.x - 18, y: p.y }], true); }); };
})();
