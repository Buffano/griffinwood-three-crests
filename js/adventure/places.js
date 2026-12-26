/* Griffinwood: The Three Crests - js/adventure/places.js
 * Turns the village's painted rooms and the Quay into places the hero can walk around in. Loaded the first time a chapter opens.
 *   GW.AdvPlaces.load(names, done)            fetch extra scripts once, in order
 *   GW.AdvPlaces.room(scene, key, x, y, t)    place room `key` in the world at (x, y), lit for time t -> { org, nx, ny, solids, art, def, floor(gx, gy, r) }
 * Rooms were made for the village's own click-around scene. Their build() is run once against a stand-in scene that only takes notes,
 * and the notes are then set down here as still pictures. One floor unit is one village cell, so the hero fits without scaling.
 */
(function () {
  'use strict';
  var GW = window.GW, P = (GW.AdvPlaces = {}), got = {}, me = document.currentScript, tag = me && me.src.indexOf('?') > 0 ? me.src.slice(me.src.indexOf('?')) : '';
  P.load = function (names, done, fail) {
    var i = 0; (function next() {
      if (i >= names.length) return done(); var n = names[i++]; if (got[n]) return next();
      var s = document.createElement('script'); s.src = 'js/' + n + '.js' + tag; s.onload = function () { got[n] = true; next(); }; s.onerror = function () { s.remove(); if (fail) fail(n); }; document.body.append(s);
    })();
  };
  // a stand-in for a Phaser object: remembers where it was put, shrugs at everything else
  function note(o) {
    var px = new Proxy(o, { get: function (t, k) {
      if (k in t) return t[k]; if (typeof k === 'symbol' || k === 'then') return undefined;
      return function (a, b) {
        if (k === 'setPosition') { t.x = a; t.y = b === undefined ? a : b; } else if (k === 'setOrigin') { t.ox = a; t.oy = b === undefined ? a : b; } else if (k === 'setScale') { t.sx = a; t.sy = b === undefined ? a : b; }
        else if (k === 'setDisplaySize') { t.dw = a; t.dh = b; } else if (k === 'setTexture') { t.key = a; t.frame = b; } else if (k === 'getBounds') return { x: 0, y: 0, width: 0, height: 0 };
        else { var m = /^set(Depth|Alpha|Visible|Frame|FlipX|Angle|Rotation|BlendMode|Tint)$/.exec(k); if (m) t[m[1].charAt(0).toLowerCase() + m[1].slice(1)] = a; }
        return px;
      };
    }, set: function (t, k, v) { t[k] = v; return true; } }); return px;
  }
  function depthOf(d) { return d >= 5000 ? 900000 + (d - 5000) / 10 : d >= 3900 ? 5000 + d : d >= 100 ? d - 110 : d - 900; }   // room layers -> village layers
  P.room = function (scene, key, x, y, t) {
    var I = GW.Interior, L = I._lib, def = L.S && P._defs[key], T0 = 'gwi-' + key + '-', notes = [];
    L.setGeom(def.geom); L.S.opts = { getTime: function () { return t; } };
    var art = def.paint(), ov = def.overlays ? def.overlays(art) : null, G = L.G(), dark = L.nightOf(t);
    ['bg', 'glow', 'magic'].forEach(function (k) { L.crisp(scene, T0 + k, art[k].c); });
    ['day', 'dusk', 'night', 'shaft'].forEach(function (k) { if (ov) L.crisp(scene, T0 + k, ov[k]); });
    function add(kind) { return function (px, py, k, f) { var o = note({ kind: kind, x: px, y: py, key: k, frame: f, ox: 0.5, oy: 0.5, sx: 1, sy: 1, depth: 0, alpha: 1, visible: true, dw: 0, dh: 0, flipX: false, angle: 0, blendMode: 0 }); notes.push(o); return o; }; }
    var made = { image: add('image'), sprite: add('image') }, off = function () { return note({}); };
    var fake = { textures: scene.textures, anims: scene.anims, room: [], dyn: [], boxes: null, bubbles: [], people: [], art: art, def: def, T0: T0, A: function (o) { return o; }, add: new Proxy(made, { get: function (q, k) { return q[k] || off; } }),
      frames: function (tx, n, w, h, y0) { for (var i = 0; i < n; i++) if (!tx.has('f' + i)) tx.add('f' + i, 0, i * w, y0 || 0, w, h); return tx; }, depthAt: function (a, b) { return 100 + (a + b) * 10; }, puff: function () {},
      events: { on: function () {}, once: function () {}, off: function () {} }, time: { now: 0, delayedCall: function () {}, addEvent: function () {} }, tweens: { add: function () {}, addCounter: function () {} }, input: { on: function () {} }, cameras: scene.cameras, sound: {}, scale: scene.scale, game: scene.game };
    var amb = GW.Audio && GW.Audio.setRoomAmbience; if (amb) GW.Audio.setRoomAmbience = function () {};
    def._ov = ov; try { if (def.build) def.build(fake, art); } catch (e) { console.warn('[places] ' + key, e); } finally { if (amb) GW.Audio.setRoomAmbience = amb; }
    var out = [], org = { x: x + G.OX * 2, y: y + (G.OY + 8) * 2 };
    function put(k, d, alpha, addMode) { if (!(alpha > 0.01) || !scene.textures.exists(T0 + k)) return null; var im = scene.add.image(x, y, T0 + k).setOrigin(0, 0).setScale(2).setDepth(d).setAlpha(alpha); if (addMode) im.setBlendMode('ADD'); out.push(im); return im; }
    put('bg', -900, 1); var nk = dark.k, dk = dark.dusk || 0; put('day', -899, Math.max(0, 1 - nk - dk)); put('dusk', -898.9, Math.min(1, dk)); put('night', -898.8, nk);
    ['day', 'dusk', 'night'].forEach(function (k, i) { if (!([1 - nk - dk, Math.min(1, dk), nk][i] > 0.01) && scene.textures.exists(T0 + k)) scene.textures.remove(T0 + k); });      // the light of the other hours is never needed here
    put('shaft', 900010, Math.max(0, 1 - nk - dk), true); put('glow', 900020, 0.25 + 0.6 * nk, true); put('magic', 900021, 0.5, true);
    // furniture tall enough to hide somebody is cut out of the picture and stood up, so people pass behind it
    var own = fake.boxes || [];
    (art.solids || []).forEach(function (r, i) {
      var H = r[4] || 0, q = L.P; if (H < 10 || own.some(function (b) { return r[0] < b.x1 && r[2] > b.x0 && r[1] < b.y1 && r[3] > b.y0; }) || (r[0] < 0.6 && r[1] < 0.6)) return;
      var a = r[0] - 0.04, b = r[1] - 0.04, c = r[2] + 0.04, d = r[3] + 0.04, h = H + 3, pts = [q(a, d, 0), q(c, d, 0), q(c, b, 0), q(c, b, h), q(a, b, h), q(a, d, h)], xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
      var bx = Math.floor(Math.min.apply(0, xs)) - 1, by = Math.floor(Math.min.apply(0, ys)) - 1, w = Math.ceil(Math.max.apply(0, xs)) + 2 - bx, hh = Math.ceil(Math.max.apply(0, ys)) + 2 - by, m = L.mk(w, hh), g = m.g;
      g.save(); g.beginPath(); pts.forEach(function (p, n) { g[n ? 'lineTo' : 'moveTo'](p[0] - bx, p[1] - by); }); g.closePath(); g.clip(); g.drawImage(art.bg.c, -bx, -by);
      if (ov) [['day', 1 - nk - dk], ['dusk', dk], ['night', nk]].forEach(function (z) { if (z[1] > 0.01) { g.globalAlpha = Math.min(1, z[1]); g.drawImage(ov[z[0]], -bx, -by); } }); g.restore();
      L.crisp(scene, T0 + 'cut' + i, m.c); out.push(scene.add.image(x + bx * 2, y + by * 2, T0 + 'cut' + i).setOrigin(0, 0).setScale(2).setDepth(depthOf(100 + (r[2] + r[3]) * 10)));
    });
    notes.forEach(function (o) {
      if (o.kind !== 'image' || !o.visible || !(o.alpha > 0.02) || !scene.textures.exists(o.key)) return;
      var im = scene.add.image(x + o.x * 2, y + o.y * 2, o.key, o.frame).setOrigin(o.ox, o.oy).setDepth(depthOf(o.depth)).setAlpha(o.alpha).setScale(o.sx * 2, o.sy * 2); if (o.dw) im.setDisplaySize(o.dw * 2, o.dh * 2); if (o.flipX) im.setFlipX(true); if (o.angle) im.setAngle(o.angle); if (o.blendMode) im.setBlendMode(o.blendMode); out.push(im);
    });
    var nx = def.geom.nx, ny = def.geom.ny, sol = (art.solids || []).concat(own.map(function (b) { return [b.x0, b.y0, b.x1, b.y1, 20]; }));
    return { key: key, org: org, nx: nx, ny: ny, solids: sol, art: art, def: def, items: out, x: x, y: y, w: G.RW * 2, h: G.RH * 2, box: { x: x - 30, y: y - 40, w: G.RW * 2 + 60, h: G.RH * 2 + 110 },
      floor: function (gx, gy, r) { var a = gx + 0.5, b = gy + 0.5; if (a - r < 0.12 || b - r < 0.12 || a + r > nx || b + r > ny) return false; return !sol.some(function (s) { return a + r > s[0] && a - r < s[2] && b + r > s[1] && b - r < s[3]; }); } };
  };
  // keep the room definitions as they register
  P._defs = {};
  P.hook = function () { var f = GW.Interior.addRoom; if (f._adv) return; GW.Interior.addRoom = function (d) { P._defs[d.key] = d; return f(d); }; GW.Interior.addRoom._adv = 1; };
})();
