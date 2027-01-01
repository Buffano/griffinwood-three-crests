/* Griffinwood: The Three Crests - js/adventure/game.js
 * The Phaser side: builds the village from the shared modules, moves the hero, shows the puzzles, tells the story.
 * Rules live in rules.js, words in story.js, page parts in ui.js, pixels in art.js.
 */
(function () {
  'use strict';
  var GW = window.GW, R = GW.AdvRules, ST = GW.AdvStory, U = GW.AdvUI, A = GW.AdvArt, KEY = 'griffinwood-adventure-v1';
  var ORG = { x: 0, y: 0 }, depth = GW.depth, G = null, k2 = R.key;
  function iso(gx, gy) { return { x: (gx - gy) * 32 + ORG.x, y: (gx + gy) * 16 + ORG.y - (ORG.up ? ORG.up(gx, gy) : 0) }; }      // the village is at 0, 0; every other place has its own corner of the world
  function safe(f) { try { return f(); } catch (e) { console.warn('[adventure]', e); return null; } }
  function sfx(n) { safe(function () { GW.Audio.sfx(n); }); }
  U.blip = sfx;
  function store(s) { try { if (s) localStorage.setItem(KEY, JSON.stringify(s)); else localStorage.removeItem(KEY); } catch (e) { /* private mode: play on without saving */ } }
  function saved() { try { return R.load(localStorage.getItem(KEY)); } catch (e) { return null; } }

  // clear bell notes for the tune, only when sound is switched on
  var AC = null, NOTES = [392, 493.9, 587.3, 740];
  function ring(f, len) {
    safe(function () {
      if (!GW.Audio.isOn()) return; var vol = GW.Audio.volume('sound'); if (!(vol > 0)) return; GW.Audio.duck((len || 1.1) * 0.8 + 0.3); AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
      [[1, 0.2], [2.01, 0.07], [3.9, 0.03]].forEach(function (p) {
        var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime; o.frequency.value = f * p[0]; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(p[1] * vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + (len || 1.1));
        o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + (len || 1.1) + 0.05);
      });
    });
  }

  GW.AdvKit = { iso: iso, depth: depth, org: function (o) { ORG = o; }, ring: ring, sfx: sfx, store: store };
  GW.AdvPlaces.load(['adventure/chapters', 'adventure/chapter5', 'adventure/chapter6', 'adventure/chapter7', 'adventure/chapter8', 'adventure/chapter9', 'adventure/chapter10', 'adventure/chapter11', 'adventure/chapter12', 'adventure/chapter13', 'adventure/chapter14', 'adventure/chapter15', 'adventure/chapter16', 'adventure/chapter17', 'adventure/chapter18', 'adventure/chapter19', 'adventure/chapter20', 'adventure/chapter21', 'adventure/rooms', 'adventure/table'], boot, function () { document.getElementById('load').textContent = 'Something did not load. Please refresh the page.'; });

  function boot() {
  // the village as it is, with the lawn by the castle wall cleared for Marjorie's stones
  function layout() {
    var L = JSON.parse(JSON.stringify(GW.World.DEFAULT_LAYOUT)); function drop(k, list) { L[k] = L[k].filter(function (p) { return !list.some(function (q) { return q[0] === p.gx && q[1] === p.gy; }); }); }
    drop('trees', [[25, 6], [29, 10], [32, 22], [33, 6], [30, 17], [10, 21], [6, 20]]); drop('bushes', [[24, 7], [27, 5], [31, 8], [26, 11]]); drop('cones', [[28, 8]]); drop('meadows', [[31, 5.5], [26.5, 7.5]]); L.stoneLanterns = [];
    L.willow = { gx: 32, gy: 23 };
    R.Garden.planters.forEach(function (p, i) { L.bushes.push({ gx: p[0], gy: p[1], k: i & 1 ? 'rose' : 'hydrangea' }); });
    return L;
  }

  var Adventure = new Phaser.Class({
    Extends: Phaser.Scene, initialize: function () { Phaser.Scene.call(this, 'adventure'); },
    create: function () {
      var S = this; G = window.__adv = S; S.t = 0.36; S.lock = 0; S.S = null; S.fx = []; S.time0 = 0;
      GW.Sprites.generate(S); A.make(S);
      var w = GW.World.build(S, layout()), b = safe(function () { return GW.Buildings.build(S, {}); }) || { blocked: [] };
      safe(function () { GW.Harbor.build(S, { getTime: function () { return S.t; }, onInfo: function () {} }); });
      S.shut = new Set(w.blocked); (b.blocked || []).forEach(function (c) { S.shut.add(c); });
      ST.LAMPS.concat(ST.BELLS).forEach(function (c) { S.shut.add(k2(c[0], c[1])); });
      S.bounds = w.bounds; S.people = {}; S.puzzles(); S.folk(); S.gate(); S.night();
      S.tall = S.children.list.filter(function (o) { return o.type === 'Image' && o.texture && !/castle|adv-|glow|light|shadow|shaft/.test(o.texture.key) && o.displayHeight > 80 && o.displayWidth < 420 && o.depth > 0 && o.depth < 800; });
      S.tall.forEach(function (o) { o.advA = o.alpha; });
      S.makeFinds(); S.outside(); S.fresh = function () { store(null); location.reload(); };
      var cam = S.cameras.main; cam.setRoundPixels(true); S.fit(); S.scale.on('resize', S.fit, S); cam.centerOn(w.center.x, w.center.y);
      S.input.on('wheel', function (p, o, dx, dy) { if (U.busy()) return; var z = [1, 1.5, 2], i = z.indexOf(S.zoom); S.zoom = z[Math.max(0, Math.min(2, (i < 0 ? 1 : i) + (dy > 0 ? -1 : 1)))]; S.zoomed = true; cam.zoomTo(S.zoom, 200); S.frame(); });
      GW.World.setDaylight(S, S.t);
      function put(q) { S.S = null; store(q); location.reload(); }
      U.listen({ act: function () { S.act(); }, map: function () { if (!S.S || !S.S.ended || S.lock) return; GW.AdvTravel.open(S, function (c) { sfx('door'); S.goTo(c === 'village' ? 'village' : GW.AdvTravel.DOOR[c]); }); }, menu: function () { U.menu({ picks: S.picks(), bag: function () { GW.AdvTravel.bag(S.S, put); }, look: function () { S.restyle(); }, fresh: S.fresh, tool: S.S && S.S.hero.tool, notes: S.S && S.S.ended ? R.notes(S.S) : null, done: S.S ? R.favorsDone(S.S) : 0, swap: function (t) { S.S.hero.tool = t; if (S.flame) S.snuff(true); S.dress(); S.refresh(); store(S.S); } }); } });
      safe(function () { GW.Audio.install({ getTime: function () { return S.t; }, container: document.getElementById('sound') }); });
      S.titlePan = true; var s = saved(); safe(function () { GW.Audio.tune('title'); });
      U.title(s, { go: function () { S.begin(s, false); }, fresh: function () { S.newHero(); }, bag: function () { GW.AdvTravel.bag(null, put); } });
      var ld = document.getElementById('load'); if (ld) { ld.classList.add('gone'); setTimeout(function () { ld.remove(); }, 600); }
    },
    fit: function () { if (!this.zoomed) this.zoom = window.innerWidth < 640 ? 1 : 1.5; this.cameras.main.setZoom(this.zoom); this.frame(); },

    // ---------------------------------------------------------------- set dressing
    puzzles: function () {
      var S = this, a, i;
      S.links = S.add.graphics().setDepth(-845);
      S.lamps = ST.LAMPS.map(function (c) { var p = iso(c[0], c[1]), im = S.add.image(p.x, p.y, 'adv-lamp', 'f0').setScale(2).setOrigin(0.5, 30 / 36).setDepth(depth(c[0], c[1]) + 3); im.cell = c; im.glow = S.glow(p.x, p.y - 42, 0xffc060, 1.7); return im; });
      Object.keys(R.Garden.lawn).forEach(function (k) { a = k.split(','); var p = iso(+a[0], +a[1]); S.add.image(p.x, p.y, 'adv-flag').setScale(2).setDepth(-862).setAlpha((+a[0] + +a[1]) & 1 ? 0.55 : 0.3); });
      S.plates = R.Garden.plates.map(function (c) { var p = iso(c[0], c[1]), im = S.add.image(p.x, p.y, 'adv-plate', 'f0').setScale(2).setDepth(-850); im.cell = c; return im; });
      S.stones = R.Garden.start.map(function () { return S.add.image(0, 0, 'adv-stone', 'f0').setScale(2).setOrigin(0.5, 19 / 28); });
      S.bells = ST.BELLS.map(function (c, n) { var p = iso(c[0], c[1]), im = S.add.image(p.x, p.y, 'adv-bell', 'f' + n * 2).setScale(2).setOrigin(0.5, 29 / 31).setDepth(depth(c[0], c[1]) + 3); im.cell = c; im.glow = S.glow(p.x, p.y - 38, A.BELL[n], 1.2); return im; });
      S.feathers = ST.FEATHERS.map(function (c, n) {
        var p = iso(c[0], c[1]), im = S.add.sprite(p.x, p.y - 14, 'adv-feather', 'f0').setScale(2).setDepth(depth(c[0], c[1]) + 3); im.cell = c; im.n = n; im.glow = S.glow(p.x, p.y - 14, 0xffd860, 0.55); im.glow.setAlpha(0.7); return im;
      });
      S.hintRing = S.add.ellipse(0, 0, 44, 22).setStrokeStyle(3, 0xfff0a0, 1).setDepth(-840).setVisible(false);
      S.aim = S.add.graphics().setDepth(-839);
      i = S.anims.create({ key: 'adv-chick', frames: [0, 1].map(function (n) { return { key: 'adv-chick', frame: 'f' + n }; }), frameRate: 6, repeat: -1 });
    },
    glow: function (x, y, c, s) { return this.add.image(x, y, 'adv-glow').setTint(c).setScale(s).setBlendMode('ADD').setDepth(900150).setAlpha(0); },
    folk: function () {
      var S = this; Object.keys(ST.PEOPLE).forEach(function (id) {
        var d = ST.PEOPLE[id], p = iso(d.at[0], d.at[1]), sh = S.add.image(p.x, p.y, 'gw-shadow').setScale(2).setDepth(-440), sp = S.add.sprite(p.x, p.y + 4, 'gw-char-' + id).setScale(2).setOrigin(0.5, 1);
        var n = S.people[id] = { id: id, d: d, gx: d.at[0], gy: d.at[1], sp: sp, sh: sh, face: d.face, wait: 0, path: [], leg: 0 };
        n.mark = S.add.image(p.x, p.y - 88, 'adv-mark').setScale(2).setDepth(900160).setVisible(false);
        if (!d.walk) S.shut.add(k2(d.at[0], d.at[1])); S.pose(n);
      });
      var c = iso(33, 26.6); S.cat = safe(function () { return GW.Sprites.makeProp(S, 'cat'); }); if (S.cat) { S.cat.setPosition(c.x, c.y).setDepth(depth(33, 27) + 3); S.cat.play('prop-cat-idle'); }
      S.shut.add('33,27');
    },
    pose: function (n) { var a = n.d.anim && !n.near ? n.id + '-' + n.d.anim : n.id + '-' + (n.moving ? 'walk' : 'idle') + '-' + n.face; if (n.anim !== a) { n.anim = a; n.sp.play(a, true); } var p = iso(n.gx, n.gy); n.sp.setPosition(p.x, p.y + 4).setDepth(depth(n.gx, n.gy) + 4); n.sh.setPosition(p.x, p.y); },
    gate: function () {
      var S = this, p = iso(20, 0), i = 0; S.gx = p.x + 9; S.gy = p.y;
      S.door = S.add.image(p.x + 9, p.y + 3, 'adv-gate').setScale(2).setOrigin(0.5, 93 / 104).setDepth(4).setAlpha(0);
      S.doorGlow = S.glow(p.x + 9, p.y - 70, 0xffc870, 5); S.doorPool = S.glow(iso(20, 2).x, iso(20, 2).y, 0xffc870, 3).setScale(4, 1.8);
      S.crests = {}; R.CRESTS.forEach(function (k) { var x = p.x - 57 + i * 66, y = p.y - 188 + i * 33 - (i === 1 ? 26 : 0); S.crests[k] = S.add.image(x, y, 'adv-crest-' + k, 'f0').setScale(2).setDepth(5); S.crests[k].glow = S.glow(x, y, A.CREST[k], 0.9); i++; });
    },
    night: function () {
      var S = this, i; S.flies = [];
      for (i = 0; i < 26; i++) { var f = S.add.image(0, 0, 'adv-dot').setScale(1.5).setTint(0xf6ff9a).setBlendMode('ADD').setDepth(900155).setAlpha(0); f.c = iso(4 + Math.random() * 32, 4 + Math.random() * 23); f.p = Math.random() * 99; S.flies.push(f); }
    },

    // ---------------------------------------------------------------- starting out
    newHero: function () { var S = this; U.create(null, function (h) { S.begin(R.fresh(h), true); }); },
    restyle: function () {
      var S = this; U.create(S.S.hero, function (h) { S.S.hero = h; S.dress(); S.refresh(); store(S.S); });
    },
    dress: function () {
      var S = this, ch = A.hero(S.S.hero); S.heroKey = ch.id; GW.Sprites.build(S, ch);
      if (!S.hero) { S.hero = S.add.sprite(0, 0, 'gw-char-' + ch.id).setScale(2).setOrigin(0.5, 1); S.heroSh = S.add.image(0, 0, 'gw-shadow').setScale(2).setDepth(-440); S.heroGlow = S.glow(0, 0, 0xffb860, 1.6); }
      S.hAnim = ''; S.look('idle');
    },
    look: function (a) { var S = this, n = S.heroKey + '-' + a + '-' + S.dir; if (S.hAnim !== n) { S.hAnim = n; S.hero.play(n, true); } },
    fits: function (a, b, r) { var S = this; if (S.place) return S.place.fits(a, b, r); return S.clear(Math.round(a - r), Math.round(b - r)) && S.clear(Math.round(a + r), Math.round(b - r)) && S.clear(Math.round(a - r), Math.round(b + r)) && S.clear(Math.round(a + r), Math.round(b + r)); },
    open: function (x, y) { return x >= 0 && y >= 0 && x < 40 && y < 30 && !this.shut.has(k2(x, y)); },
    clear: function (x, y) { if (this.place) return this.place.open(x, y); return this.open(x, y) && !this.S.stones.some(function (b) { return b[0] === x && b[1] === y; }); },
    begin: function (s, isNew) {
      var S = this, c = s.area === 'village' && s.pos || (s.ended ? [20, 2] : ST.START), away = s.area !== 'village' && S.PLACES[s.area] && R.CHAPTERS[S.PLACES[s.area].chap].live ? s.area : '', there = s.pos; S.S = s; S.titlePan = false; document.getElementById('m-sound').append(document.getElementById('sound')); if (!s.stones) s.stones = R.Garden.start.map(function (b) { return b.slice(); });
      S.px = c[0]; S.py = c[1]; if (!S.clear(Math.round(S.px), Math.round(S.py))) { S.px = ST.START[0]; S.py = ST.START[1]; }
      S.dir = 'left'; S.fx_ = -1; S.fy_ = 0; S.dress(); S.crumbs = []; S.refresh(true); S.setTime(true); S.put();
      if (s.feathers.length >= R.FEATHERS) S.hatch();
      var cam = S.cameras.main, p = iso(S.px, S.py); cam.pan(p.x, p.y - 30, U.calm ? 1 : 1100, 'Sine.easeInOut', true, function (c0, k) { if (k === 1) cam.startFollow(S.hero, true, 0.12, 0.12, 0, 44); });
      if (away) { cam.panEffect.reset(); cam.stopFollow(); S.goTo(away, null, function () { if (there && S.place && S.place.fits(there[0], there[1], 0.29) && !S.place.exits.some(function (e) { return Math.hypot(e.at[0] - there[0], e.at[1] - there[1]) < 0.8; })) { S.px = there[0]; S.py = there[1]; S.put(); } }); }
      s.area = away || 'village'; if (!away) S.sing(); if (isNew) { store(s); S.lock++; U.banner('The Three Crests', 'Griffinwood', 2300, function () { S.time.delayedCall(550, function () { S.lock--; S.say(ST.arrive, function () { S.S.met.child = true; S.refresh(); store(S.S); if (S.S.met.moved) return; U.toast(document.body.classList.contains('touch') ? 'Drag anywhere to walk. Tap the gold button to talk and use your tool.' : 'Walk with WASD or the arrow keys. Press E or Space to talk and use your tool.', 7000); }); }); }); }
    },
    setTime: function (now) {
      var S = this, t = S.S.ended ? (!S.place && S.S.hour != null ? R.HOURS[S.S.hour][1] : S.S.day ? 0.4 : 0.86) : [0.36, 0.62, 0.73, 0.79][R.crestCount(S.S)]; if (now) { S.t = t; GW.World.setDaylight(S, t); return; }
      S.tweens.add({ targets: S, t: t, duration: 5000, ease: 'Sine.easeInOut', onUpdate: function () { GW.World.setDaylight(S, S.t); } });
    },
    // make the picture agree with the state
    refresh: function (now) {
      var S = this, s = S.S, i; S.refreshPlace(); S.showFinds(); U.hud(s, ST, S.view()); if (S.place) return;
      S.lamps.forEach(function (l, n) { var on = !!s.lamps[n]; l.setFrame(on ? 'f1' : 'f0'); S.tweens.add({ targets: l.glow, alpha: on ? 0.75 : 0, duration: 250 }); });
      S.links.clear(); S.lamps.forEach(function (l, n) {
        var a = iso.apply(null, l.cell), m = S.lamps[(n + 1) % 5], b = iso.apply(null, m.cell), both = s.lamps[n] && s.lamps[(n + 1) % 5], N = 16;
        for (i = 2; i < N - 1; i++) { S.links.fillStyle(both ? 0xffe08a : 0x7a6550, both ? 0.95 : 0.6); S.links.fillRect(Math.round((a.x + (b.x - a.x) * i / N) / 2) * 2 - 2, Math.round((a.y + (b.y - a.y) * i / N) / 2) * 2 - 1, 4, 2); }
      });
      s.stones.forEach(function (b, n) { if (now) S.setStone(n); S.stones[n].setFrame(R.Garden.onPlate(b) ? 'f1' : 'f0'); });
      S.plates.forEach(function (p) { p.setFrame(s.stones.some(function (b) { return b[0] === p.cell[0] && b[1] === p.cell[1]; }) ? 'f1' : 'f0'); });
      R.CRESTS.forEach(function (c) { S.crests[c].setFrame(s.crests[c] ? 'f1' : 'f0'); S.crests[c].glow.setAlpha(s.crests[c] ? 0.7 : 0); });
      S.feathers.forEach(function (f) { var got = s.feathers.indexOf(f.n) >= 0; f.setVisible(!got); f.glow.setVisible(!got); });
      if (s.ended) { S.door.setAlpha(1); S.doorGlow.setAlpha(0.2); S.doorPool.setAlpha(0.3); }
      var n = R.crestCount(s); Object.keys(ST.PEOPLE).forEach(function (id) { var p = S.home[id], c = p.d.crest; p.want = !s.ended && (c ? !s.crests[c] && (!!s.met.knight || n > 0) : id === 'knight' && ((!s.met.knight && !n) || n === 3)); });
    },
    setStone: function (n) { var b = this.S.stones[n], p = iso(b[0], b[1]); this.stones[n].setPosition(p.x, p.y).setDepth(depth(b[0], b[1]) + 2); },
    put: function () { var S = this, p = iso(S.px, S.py), z = S.hop || 0, up = S.place && S.place.lift ? S.place.lift(S.px, S.py) : 0; S.hero.setPosition(p.x, p.y + 4 - z - up).setDepth(depth(S.px, S.py) + 4.5 + (up ? 8 : 0)); S.heroSh.setPosition(p.x, p.y - up); S.heroGlow.setPosition(p.x + 10, p.y - 38).setAlpha(S.S.hero.tool === 'staff' ? Math.max(0, S.t - 0.6) * 1.9 : 0); },

    // ---------------------------------------------------------------- talking
    who: function (id) { var d = ST.PEOPLE[id] || ST.CAST[id]; return { name: d.name, role: d.role, paint: d.paint, ch: d.look || GW.Sprites.CHARACTERS.filter(function (c) { return c.id === id; })[0] }; },
    say: function (lines, done, choices) {
      var S = this, h = S.S.hero, left = 3 - R.crestCount(S.S), v = { name: h.name, tool: R.pick('tool', h.tool).label.toLowerCase(), how: ST.HOW[h.tool], trick: S.words(), left: ['None', 'One crest', 'Two crests', 'Three crests'][left] };
      U.prompt(''); S.look('idle'); U.say(lines.map(function (l) { return [l[0], l[1].replace(/\{(\w+)\}/g, function (m, k) { return v[k] || m; })]; }), S.who, done, choices);
    },
    talk: function (id) {
      var S = this, s = S.S, T = ST[id], c, first = !s.met[id]; S.faceTo(S.people[id]); sfx('click'); if (S.favor(id)) return; if (ST.CAST[id]) return S.talkCast(id); c = ST.PEOPLE[id].crest;
      function met() { s.met[id] = true; S.refresh(); store(s); }
      if (s.ended && T.ended) return S.say(T.ended, met);
      if (c ? s.crests[c] : R.crestCount(s) === 3 && T.done) return S.say(T.done, met);
      if (id === 'lantern' && !first) return S.say(T.again, null, [['Which lamp next?', function () { S.lampHint(); }], ['I\'ll keep at it', null]]);
      if (id === 'gardener' && !first) return S.say(T.again, null, [['Give me a hint', function () { S.stoneHint(); }], ['Set them back, please', function () { S.stoneReset(); S.say(T.reset); }], ['I\'ll keep at it', null]]);
      if (id === 'bard') return S.say(first ? T.first : T.again, met, [['Play me the tune', function () { S.tuneStart(); }], ['Not just yet', null]]);
      S.say(first ? T.first : T.again, met);
    },
    faceTo: function (n) { var S = this, a = iso(S.px, S.py), b = iso(n.gx, n.gy), dx = b.x - a.x, dy = b.y - a.y; S.dir = Math.abs(dx) >= Math.abs(dy) * 1.2 ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); n.face = { left: 'right', right: 'left', up: 'down', down: 'up' }[S.dir]; n.near = true; S.pose(n); S.look('idle'); },

    // ---------------------------------------------------------------- what is in front of the hero
    seek: function () {
      var S = this, s = S.S, best = null, reach = R.pick('tool', s.hero.tool).reach, verb = R.pick('tool', s.hero.tool).verb;
      function see(x, y, max, bias, make) {                                             // nearer and straighter ahead wins
        var dx = x - S.px, dy = y - S.py, d = Math.hypot(dx, dy); if (d > max) return; var sx = dx - dy, sy = dx + dy, m = Math.hypot(sx, sy) || 1, dot = (sx * S.fx_ + sy * S.fy_) / m;
        if (d > 1.7 && dot < 0.55) return; var v = d * (1.7 - dot) + bias; if (!best || v < best.v) { best = make(); best.v = v; best.x = x; best.y = y; }
      }
      Object.keys(S.people).forEach(function (id) { var n = S.people[id]; if (n.off) return; see(n.gx, n.gy, n.d.far || 1.75, n.d.far && !s.met[id] ? -0.9 : -0.4, function () { return { kind: 'talk', id: id, text: 'Talk to ' + n.d.name }; }); });
      var far = reach > 1 ? reach + 0.6 : 1.75; (S.place ? S.place.things : S.things).forEach(function (th) { var tx = th.text(); if (tx) see(th.x, th.y, th.max || (th.reach ? far : 1.75), th.bias || 0, function () { return { kind: 'thing', th: th, text: tx, aim: !!th.tool }; }); });
      if (S.place) { if (S.place.seek) S.place.seek(see); return best; }
      if (S.cat) see(33, 27, 1.7, 0, function () { return { kind: 'cat', text: 'Pet the cat' }; });
      if (Math.hypot(S.px - 20, S.py - 1) < 1.9) see(20, 0.2, 3, -0.5, function () { return { kind: 'gate', text: s.ended ? 'Enter the castle' : R.crestCount(s) === 3 ? 'Open the gate' : 'Try the gate' }; });
      if (!s.crests.flame) S.lamps.forEach(function (l, i) { see(l.cell[0], l.cell[1], far, 0, function () { return { kind: 'lamp', i: i, text: verb }; }); });
      if (!s.crests.song) S.bells.forEach(function (l, i) { see(l.cell[0], l.cell[1], far, 0, function () { return { kind: 'bell', i: i, text: verb }; }); });
      if (!s.crests.stone) R.Garden.moves(s.hero.tool, Math.round(S.px), Math.round(S.py), s.stones, function (x, y) { return S.open(x, y); }).forEach(function (m) { var b = s.stones[m.i]; see(b[0], b[1], far, -0.2, function () { return { kind: 'stone', m: m, text: verb }; }); });
      return best;
    },
    act: function () {
      var S = this, g = S.S && !S.lock && !U.busy() ? S.seek() : null; if (!S.S || S.lock || U.busy()) return;
      if (!g) { S.swing(null); return; }
      if (g.kind === 'talk') return S.talk(g.id);
      if (g.kind === 'thing') return g.th.tool ? S.swing(g, g.th.fn) : g.th.fn();
      if (g.kind === 'cat') { S.heart(iso(33, 27).x, iso(33, 27).y - 34); ring(196, 0.5); U.toast('The cat allows it.'); return; }
      if (g.kind === 'gate') return S.tryGate();
      if (g.kind === 'bell' && S.tune && S.tune.playing) return;
      S.swing(g, function () { if (g.kind === 'lamp') S.pressLamp(g.i); if (g.kind === 'bell') S.ringBell(g.i); if (g.kind === 'stone') S.moveStone(g.m); });
    },
    // each tool has its own little flourish; `hit` runs when it lands
    swing: function (g, hit) {
      var S = this, tool = S.S.hero.tool, a = iso(S.px, S.py), f = { x: S.fx_ * 40, y: S.fy_ * 20 }, b = g ? iso(g.x, g.y) : { x: a.x + f.x, y: a.y + f.y }, y0 = a.y - 34, y1 = b.y - (g ? 26 : 30), d = Math.hypot(b.x - a.x, y1 - y0), o, i;
      if (g) { var dx = b.x - a.x, dy = b.y - a.y; S.dir = Math.abs(dx) >= Math.abs(dy) * 1.2 ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); }
      S.lock++; S.look('idle'); function land() { S.lock--; if (hit) hit(); }
      S.tweens.addCounter({ from: 0, to: 1, duration: 200, onUpdate: function (t) { S.hop = Math.sin(t.getValue() * Math.PI) * (tool === 'hammer' ? 14 : 6); S.put(); }, onComplete: function () { S.hop = 0; S.put(); } });
      if (tool === 'staff') { o = S.glow(a.x, y0 - 10, 0xffd880, 0.35).setAlpha(1); S.tweens.add({ targets: o, x: b.x, y: y1 - 10, scale: g ? 0.8 : 0.1, duration: 230, onComplete: function () { o.destroy(); land(); } }); sfx('bubble'); }
      else if (tool === 'bow') { o = S.add.image(a.x, y0, 'adv-arrow').setScale(2).setDepth(900140).setRotation(Math.atan2(y1 - y0, b.x - a.x)); S.tweens.add({ targets: o, x: g ? b.x : a.x + f.x * 3, y: g ? y1 : y0 + f.y * 3, duration: Math.max(110, d * 1.1), onComplete: function () { o.destroy(); land(); } }); sfx('click'); }
      else if (tool === 'hammer') { S.time.delayedCall(190, function () { o = S.add.ellipse(b.x, b.y, 20, 10).setStrokeStyle(3, 0xfff0c8, 1).setDepth(-430); S.tweens.add({ targets: o, scale: 3.4, alpha: 0, duration: 330, onComplete: function () { o.destroy(); } }); if (!U.calm) S.cameras.main.shake(90, 0.0025); sfx('close'); land(); }); }
      else { for (i = 0; i < 3; i++) (function (n) { S.time.delayedCall(n * 80, function () { var q = S.add.image(a.x, y0 - 8, 'adv-note').setScale(2).setTint([0xffe08a, 0xf6adc8, 0xa8d8ff][n]).setDepth(900140); ring(NOTES[(n * 2 + 1) % 4] * 1.5, 0.35); S.tweens.add({ targets: q, x: b.x, y: y1 - 14 - n * 8, alpha: g ? 1 : 0, duration: Math.max(170, d * 1.4), onComplete: function () { q.destroy(); if (n === 2) land(); } }); }); })(i); }
    },
    spark: function (x, y, c, n) { var S = this, i; for (i = 0; i < (n || 12); i++) (function () { var q = S.add.image(x, y, 'adv-dot').setScale(2).setTint(c).setDepth(900170), a = Math.random() * 6.3, d = 20 + Math.random() * 46; S.tweens.add({ targets: q, x: x + Math.cos(a) * d, y: y + Math.sin(a) * d * 0.7 - 18, alpha: 0, duration: 500 + Math.random() * 500, ease: 'Quad.easeOut', onComplete: function () { q.destroy(); } }); })(); },
    heart: function (x, y) { var t = this.add.text(x, y, '\u2665', { fontFamily: 'Georgia', fontSize: '26px', color: '#ff8fa8' }).setOrigin(0.5).setDepth(900170); this.tweens.add({ targets: t, y: y - 34, alpha: 0, duration: 1100, onComplete: function () { t.destroy(); } }); },

    // ---------------------------------------------------------------- the three puzzles
    pressLamp: function (i) {
      var S = this, s = S.S; s.lamps = R.Lamps.press(s.lamps, i); ring(s.lamps[i] ? 659 : 440, 0.7); var c = S.lamps[i]; S.spark(c.x, c.y - 42, 0xffd27a, 10); S.hintRing.setVisible(false); S.refresh(); store(s);
      if (R.Lamps.solved(s.lamps)) S.win('flame');
    },
    lampHint: function () { var S = this, l = R.Lamps.solve(S.S.lamps), c = S.lamps[l[0]]; S.say(ST.lantern.hint, function () { S.hint(c.cell[0], c.cell[1]); S.spark(c.x, c.y - 42, 0xfff0a0, 18); }); },
    hint: function (x, y) { var p = iso(x, y); this.hintRing.setPosition(p.x, p.y).setVisible(true); this.hintAt = this.time.now + 9000; },
    moveStone: function (m) {
      var S = this, s = S.S, was = [S.px, S.py], b = m.to, p = iso(b[0], b[1]); s.stones = R.Garden.apply(s.stones, m); S.hintRing.setVisible(false); S.lock++; sfx('bubble');
      var im = S.stones[m.i]; im.setDepth(Math.max(im.depth, depth(b[0], b[1]) + 2));
      S.tweens.add({ targets: im, x: p.x, y: p.y, duration: 240, ease: 'Quad.easeInOut', onComplete: function () { S.setStone(m.i); S.lock--; S.refresh(); store(s); if (R.Garden.onPlate(b)) { ring(330, 0.9); S.spark(p.x, p.y - 20, 0xffe08a, 14); } if (R.Garden.solved(s.stones)) S.win('stone'); } });
      if (m.hero) S.tweens.addCounter({ from: 0, to: 1, duration: 220, onUpdate: function (t) { var k = t.getValue(); S.px = was[0] + (m.hero[0] - was[0]) * k; S.py = was[1] + (m.hero[1] - was[1]) * k; S.hop = Math.sin(k * Math.PI) * 26; S.put(); }, onComplete: function () { S.hop = 0; S.put(); } });
    },
    stoneReset: function () {
      var S = this; S.S.stones = R.Garden.start.map(function (b) { return b.slice(); }); S.refresh(true); store(S.S); sfx('pop');
      if (!S.clear(Math.round(S.px), Math.round(S.py))) { S.px = 32; S.py = 11; S.put(); }
    },
    stoneHint: function () {
      var S = this, w = function (x, y) { return x >= 23 && x <= 34 && y >= 3 && y <= 11 && S.open(x, y); }, h = [Math.round(S.px), Math.round(S.py)]; if (!w(h[0], h[1])) h = [31, 9];
      var a = R.Garden.solve(S.S.hero.tool, h, S.S.stones, w, 6000);
      if (!a) return S.say(ST.gardener.stuck, function () { S.stoneReset(); });
      S.say(ST.gardener.hint, function () { S.hint(a[0].from[0], a[0].from[1]); var im = S.stones[a[0].i]; S.spark(im.x, im.y - 24, 0xfff0a0, 18); im.setTint(0xffe9a0); S.time.delayedCall(9000, function () { im.clearTint(); }); });
    },
    tuneStart: function () { var S = this; S.tune = { seq: R.Tune.make(), round: 0, n: 0, playing: false, slips: 0 }; S.tunePlay(); },
    tunePlay: function () {
      var S = this, t = S.tune, len = R.Tune.ROUNDS[t.round], gap = t.slips > 1 ? 800 : 560; t.playing = true; t.n = 0; U.toast('Listen and watch...', gap * len + 500);
      for (var i = 0; i < len; i++) (function (i) { S.time.delayedCall(500 + i * gap, function () { S.flash(t.seq[i], gap * 0.7); }); })(i);
      S.time.delayedCall(500 + len * gap, function () { if (S.tune !== t) return; t.playing = false; U.toast('Your turn. Ring them in the same order.', 4000); });
    },
    flash: function (i, ms) { var S = this, b = S.bells[i]; ring(NOTES[i]); b.setFrame('f' + (i * 2 + 1)); b.glow.setAlpha(1); S.tweens.killTweensOf(b); b.setAngle(0); S.tweens.add({ targets: b, angle: { from: -7, to: 7 }, yoyo: true, duration: 90, repeat: 1, onComplete: function () { b.setAngle(0); } }); S.time.delayedCall(ms || 320, function () { b.setFrame('f' + i * 2); b.glow.setAlpha(S.S && S.S.crests.song ? 0.45 : 0); }); },
    ringBell: function (i) {
      var S = this, t = S.tune, r; S.flash(i); if (!t) { U.toast('It chimes, and waits. Corin might know the tune.'); return; } if (t.playing) return;
      r = R.Tune.hear(t.seq, t.round, t.n, i); if (r === 'more') { t.n++; return; }
      t.playing = true; S.time.delayedCall(520, function () {
        if (r === 'done') { S.tune = null; S.win('song'); return; }
        if (r === 'round') { t.round++; t.slips = 0; } else t.slips++;
        U.toast('Corin: ' + ST.bard[r][0][1], 1900); S.time.delayedCall(1300, function () { if (S.tune === t) S.tunePlay(); });
      });
    },
    win: function (c) {
      var S = this, s = S.S, id = ST.CRESTS[c].who, src = c === 'flame' ? iso(20, 15) : c === 'stone' ? iso(28, 6) : iso(6, 14), cam = S.cameras.main; s.crests[c] = true; S.lock++; store(s); sfx('fanfare');
      var items = c === 'flame' ? S.lamps : c === 'stone' ? S.stones : S.bells; items.forEach(function (o, i) { S.time.delayedCall(i * 110, function () { S.spark(o.x, o.y - 34, A.CREST[c], 16); }); }); if (c === 'song') S.bells.forEach(function (b) { b.glow.setAlpha(0.45); });
      var im = S.add.image(src.x, src.y - 20, 'adv-crest-' + c, 'f1').setScale(0.5).setDepth(900180), gl = S.glow(src.x, src.y - 60, A.CREST[c], 1.6).setAlpha(0.9);
      S.tweens.add({ targets: im, y: src.y - 80, scale: 4, duration: 800, ease: 'Back.easeOut' });
      cam.stopFollow(); cam.pan(src.x, src.y - 50, 600, 'Sine.easeInOut', true); S.setTime();
      S.time.delayedCall(700, function () {
        U.banner(ST.CRESTS[c].name, 'is awake', 2200, function () { im.destroy(); gl.destroy(); cam.startFollow(S.hero, true, 0.12, 0.12, 0, 44); S.lock--; S.refresh(); S.say(ST[id].won, function () { s.met[id] = true; store(s); if (R.crestCount(s) === 3) U.toast('All three crests are awake. Go to the castle gate.', 6000); }); });
      });
    },

    // ---------------------------------------------------------------- the gate
    tryGate: function () {
      var S = this, s = S.S; if (s.ended) { sfx('door'); return S.goTo('royal'); }
      if (R.crestCount(s) < 3) { sfx('close'); return S.say(ST.gateShut, function () { s.met.knight = true; S.refresh(); store(s); }); }
      S.lock++; S.people.knight.want = false; S.dir = 'up'; S.look('idle'); var cam = S.cameras.main; cam.stopFollow(); cam.pan(S.gx, S.gy - 40, 900, 'Sine.easeInOut', true);
      S.say(ST.finale, function () {
        S.sing('ending'); R.CRESTS.forEach(function (c, i) { S.time.delayedCall(300 + i * 480, function () { var k = S.crests[c]; ring(NOTES[i + 1], 1.6); S.spark(k.x, k.y, A.CREST[c], 26); S.tweens.add({ targets: k, scale: 3, yoyo: true, duration: 180 }); k.glow.setAlpha(1).setScale(1.6); }); });
        S.time.delayedCall(1900, function () { sfx('door'); if (!U.calm) cam.shake(500, 0.002); S.tweens.add({ targets: S.door, alpha: 1, duration: 1300 }); S.tweens.add({ targets: S.doorGlow, alpha: 0.2, duration: 1500 }); S.tweens.add({ targets: S.doorPool, alpha: 0.3, duration: 1800 }); s.ended = true; store(s); S.setTime(); });
        S.time.delayedCall(3000, function () { sfx('fanfare'); U.banner('Homecoming', 'The gate is open', 3000); for (var i = 0; i < 9; i++) S.time.delayedCall(i * 420, function () { S.firework(); }); });
        S.time.delayedCall(6600, function () { S.say(ST.after, function () { S.lock--; S.refresh(); cam.startFollow(S.hero, true, 0.12, 0.12, 0, 44); U.ending(s, { stay: function () { S.sing(); if (R.CHAPTERS.academy.live) S.say(ST.openWays); }, fresh: S.fresh }); }); });
      });
    },
    firework: function () { var S = this, v = S.cameras.main.worldView, x = v.x + v.width * (0.15 + Math.random() * 0.7), y = v.y + v.height * (0.12 + Math.random() * 0.3), c = [0xffe08a, 0xff9ab0, 0xa8c8ff, 0xb6f0a0][Math.floor(Math.random() * 4)], n = 26, i; sfx('pop'); for (i = 0; i < n; i++) (function (a) { var q = S.add.image(x, y, 'adv-dot').setScale(2).setTint(c).setDepth(900170), d = 60 + (i % 2) * 26; S.tweens.add({ targets: q, x: x + Math.cos(a) * d, y: y + Math.sin(a) * d + 22, alpha: 0, duration: 1200, ease: 'Cubic.easeOut', onComplete: function () { q.destroy(); } }); })(i / n * 6.283); },
    hatch: function () { var S = this; if (S.chick) return; S.chick = S.add.sprite(0, 0, 'adv-chick', 'f0').setScale(2).setOrigin(0.5, 1); S.chick.gx = S.px; S.chick.gy = S.py; S.chick.play('adv-chick'); },

    // ---------------------------------------------------------------- every frame
    step: function (dt) {
      var S = this, run = U.running(), x = U.input.x, y = U.input.y, m = Math.min(1, Math.hypot(x, y)); if (m < 0.05) { S.look('idle'); return; }
      var L = Math.hypot(x, y), vx = x / L, vy = y / L * 0.6, q = Math.abs(vx) > 0.01 ? Math.abs(vy / vx) : 9; if (q > 0.36 && q < 0.72) vy = (vy < 0 ? -1 : 1) * Math.abs(vx) * 0.5;      // near a path's slope: follow it exactly
      S.fx_ = vx; S.fy_ = vy * 2; var n = Math.hypot(S.fx_, S.fy_); S.fx_ /= n; S.fy_ /= n;
      var sp = (run ? 262 : 158) * m * dt, dx = (vx * sp / 32 + vy * sp / 16) / 2, dy = (vy * sp / 16 - vx * sp / 32) / 2, r = 0.29, ox = S.px, oy = S.py;
      function ok(a, b) { return S.fits(a, b, r); }
      if (S.ghost) S.echoStep(dx, dy);
      if (ok(S.px + dx, S.py)) S.px += dx; if (ok(S.px, S.py + dy)) S.py += dy;
      if (Math.hypot(S.px - ox, S.py - oy) < Math.hypot(dx, dy) * 0.3) {                // caught on a corner: slide round it when the cell ahead is open
        var cx = Math.round(S.px), cy = Math.round(S.py), st = Math.hypot(dx, dy) * 0.8, c;
        if (Math.abs(dx) >= Math.abs(dy) && S.clear(cx + Math.sign(dx), cy)) { c = cy - S.py; c = Math.sign(c) * Math.min(Math.abs(c), st); if (ok(S.px, S.py + c)) S.py += c; }
        else if (Math.abs(dy) > Math.abs(dx) && S.clear(cx, cy + Math.sign(dy))) { c = cx - S.px; c = Math.sign(c) * Math.min(Math.abs(c), st); if (ok(S.px + c, S.py)) S.px += c; }
      }
      S.dir = Math.abs(vx) >= Math.abs(vy) * 1.2 ? (vx > 0 ? 'right' : 'left') : (vy > 0 ? 'down' : 'up'); S.look('walk'); S.hero.anims.timeScale = run ? 1.6 : 1;
      var last = S.crumbs[S.crumbs.length - 1]; if (!last || Math.hypot(last[0] - S.px, last[1] - S.py) > 0.12) { S.crumbs.push([S.px, S.py]); if (S.crumbs.length > 12) S.crumbs.shift(); }
      if (!S.S.met.moved) S.S.met.moved = true;
    },
    walkers: function (dt) {
      var S = this; Object.keys(S.people).forEach(function (id) {
        var n = S.people[id], d = Math.hypot(n.gx - S.px, n.gy - S.py), t, l, v; n.near = d < 2.2;
        if (n.near && !U.talking()) { var a = iso(n.gx, n.gy), b = iso(S.px, S.py), dx = b.x - a.x, dy = b.y - a.y; n.face = Math.abs(dx) >= Math.abs(dy) * 1.2 ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); } else if (!n.near && !n.d.walk) n.face = n.d.face;
        n.moving = false;
        if (n.d.walk && d > 1.5 && !U.talking()) {
          if (!n.path.length) { n.wait -= dt; if (n.wait <= 0) { n.leg = (n.leg + 1) % n.d.walk.length; n.path = S.route([Math.round(n.gx), Math.round(n.gy)], n.d.walk[n.leg]); n.wait = 3; } }
          else { t = n.path[0]; l = Math.hypot(t[0] - n.gx, t[1] - n.gy); v = 1.7 * dt; if (l <= v) { n.gx = t[0]; n.gy = t[1]; n.path.shift(); } else { n.gx += (t[0] - n.gx) / l * v; n.gy += (t[1] - n.gy) / l * v; n.face = t[0] > n.gx + 0.01 || t[1] < n.gy - 0.01 ? 'right' : 'left'; } n.moving = n.path.length > 0; }
        }
        S.pose(n); n.mark.setVisible(!!(n.want || n.ask) && !U.talking()).setTint(n.want ? 0xffffff : 0x9fd0ff).setPosition(n.sp.x, n.sp.y - 90 + Math.sin(S.now / 260) * 4);
      });
    },
    route: function (a, b) {                                                            // breadth-first over open ground
      var S = this, q = [a], from = {}, i = 0, c, k; from[k2(a[0], a[1])] = a;
      while (i < q.length) { c = q[i++]; if (c[0] === b[0] && c[1] === b[1]) { var o = []; while (c !== a) { o.unshift(c); c = from[k2(c[0], c[1])]; } return o; } [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var x = c[0] + d[0], y = c[1] + d[1]; k = k2(x, y); if (!from[k] && S.open(x, y) && !R.Garden.lawn[k]) { from[k] = c; q.push([x, y]); } }); }
      return [];
    },
    update: function (now, delta) {
      var S = this, dt = Math.min(0.05, delta / 1000), p; S.now = now; if (!S.place) safe(function () { GW.Harbor.update(now, delta); });
      var dark = Math.max(0, Math.min(1, (S.t - 0.66) / 0.12)); S.flies.forEach(function (f) { f.setPosition(f.c.x + Math.sin(now / 1900 + f.p) * 60, f.c.y - 30 + Math.sin(now / 1300 + f.p * 2) * 26).setAlpha(dark * (0.45 + 0.55 * Math.sin(now / 500 + f.p * 3))); });
      if (S.titlePan && !U.calm) { S.cameras.main.centerOn(iso(20, 14).x + Math.sin(now / 9000) * 150, iso(20, 14).y - 10 + Math.sin(now / 13000) * 70); }
      if (!S.S) return;
      if (!S.lock && !U.busy()) { S.S.seconds += dt; S.step(dt); } else if (!S.lock) S.look('idle');
      S.put(); S.walkers(dt);
      if (!S.place) S.feathers.forEach(function (f) { if (!f.visible) return; f.setFrame('f' + (Math.floor(now / 170 + f.n) % 4)); f.y = iso(f.cell[0], f.cell[1]).y - 16 + Math.sin(now / 400 + f.n) * 5; if (!S.lock && Math.hypot(f.cell[0] - S.px, f.cell[1] - S.py) < 0.8) S.collect(f); });
      if (S.chick) { var c = S.chick, t = S.crumbs[0], l = t ? Math.hypot(t[0] - c.gx, t[1] - c.gy) : 0, v = Math.min(l, 6.6 * dt); if (l > 0.15) { if (Math.abs((t[0] - c.gx) - (t[1] - c.gy)) > 0.03) c.setFlipX((t[0] - c.gx) - (t[1] - c.gy) < 0); c.gx += (t[0] - c.gx) / l * v; c.gy += (t[1] - c.gy) / l * v; } p = iso(c.gx, c.gy); c.setPosition(p.x, p.y + 4 - (l > 0.15 ? Math.abs(Math.sin(now / 90)) * 5 : 0)).setDepth(depth(c.gx, c.gy) + 4); }
      if (S.hintRing.visible) { S.hintRing.setScale(1 + Math.sin(now / 200) * 0.12); if (now > S.hintAt) S.hintRing.setVisible(false); }
      S.guide(); S.tickPlace(now, dt); S.tickFinds(now); S.reveal();
      if (now - S.time0 > 4000) { S.time0 = now; if (!S.lock) { S.S.pos = [+S.px.toFixed(2), +S.py.toFixed(2)]; store(S.S); } }
    },
    collect: function (f) {
      var S = this, s = S.S; s.feathers.push(f.n); sfx('egg'); S.spark(f.x, f.y, 0xffe08a, 16); S.refresh(); store(s); var n = s.feathers.length;
      if (n < R.FEATHERS) { U.toast(n === 1 ? 'A golden griffin feather! There are ' + R.FEATHERS + ' hidden around the village.' : 'Golden feather: ' + n + ' of ' + R.FEATHERS); return; }
      S.hatch(); S.spark(f.x, f.y, 0xffffff, 30); S.time.delayedCall(700, function () { if (!U.busy()) S.say(ST.chick); });
    },
    // outline what the button will do; gold signs at the screen's edge for people still waiting
    guide: function () {
      var S = this, g = !S.lock && !U.busy() ? S.seek() : null, a = S.aim, cam = S.cameras.main, v = cam.worldView, z = cam.zoom, box = document.getElementById('signs'), q = U.inset(), n = 0, p; a.clear(); U.prompt(g ? g.text : '');
      if (g && (g.aim || g.kind === 'lamp' || g.kind === 'bell' || g.kind === 'stone')) {
        p = iso(g.x, g.y); a.lineStyle(3, 0xffe08a, 0.75 + 0.25 * Math.sin(S.now / 160)); a.strokeEllipse(p.x, p.y, 62, 32);
        if (g.m) { var t = iso(g.m.to[0], g.m.to[1]); a.fillStyle(0xffe08a, 0.55); a.fillPoints([{ x: t.x, y: t.y - 10 }, { x: t.x + 20, y: t.y }, { x: t.x, y: t.y + 10 }, { x: t.x - 20, y: t.y }], true); }
      }
      (S.lock || U.busy() ? [] : S.goals()).forEach(function (m) {
        var x = (m.x - v.x) * z, y = (m.y - v.y) * z, W = window.innerWidth, H = window.innerHeight; if (x > 20 + q[3] && x < W - 20 - q[1] && y > 40 + q[0] && y < H - 20 - q[2]) return;
        var e = box.children[n++] || box.appendChild(document.createElement('div')); if (e.dataset.id !== m.name) { e.dataset.id = m.name; e.textContent = m.name; }
        e.hidden = false; U.place(e, Math.max(54 + q[3], Math.min(W - 54 - q[1], x)), Math.max((W < 700 ? 124 : 96) + q[0], Math.min(H - (document.body.classList.contains('touch') ? 130 : 40) - q[2], y)));
      });
      for (; n < box.children.length; n++) box.children[n].hidden = true;
    },
    // trees and roofs in front of the hero turn to glass
    reveal: function () {
      var S = this, x = S.hero.x, y = S.hero.y - 30, d = S.hero.depth; S.tall.forEach(function (o) {
        var l = o.x - o.displayWidth * o.originX, t = o.y - o.displayHeight * o.originY, hide = o.depth > d && x > l + 14 && x < l + o.displayWidth - 14 && y > t + 14 && y < t + o.displayHeight, to = o.advA * (hide ? 0.36 : 1);
        if (Math.abs(o.alpha - to) > 0.01) o.setAlpha(o.alpha + (to - o.alpha) * 0.18);
      });
    }
  });

  [GW.AdvChapters, GW.AdvFavors].forEach(function (m) { Object.keys(m).forEach(function (k) { Adventure.prototype[k] = m[k]; }); });
  new Phaser.Game({ type: Phaser.AUTO, parent: 'game', backgroundColor: '#1d1630', pixelArt: true, scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.CENTER_BOTH }, scene: [Adventure], input: { mouse: { preventDefaultWheel: true } } });
  }
})();
