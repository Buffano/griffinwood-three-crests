/* Griffinwood: The Three Crests - js/adventure/ui.js
 * Everything on the page around the picture: title, character creator, talking, crests, touch controls, menu, ending.
 * Knows nothing about the world; js/adventure/game.js calls it and listens to it.
 */
(function () {
  'use strict';
  var GW = (window.GW = window.GW || {}), U = (GW.AdvUI = {}), R = GW.AdvRules, A = GW.AdvArt;
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function hex(c) { return '#' + ('000000' + c.toString(16)).slice(-6); }
  U.show = function (id, on) { $(id).hidden = !on; };
  U.calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  // ------------------------------------------------------------------ title
  U.title = function (save, on) {
    U.show('title', true); $('t-go').hidden = !save;
    if (save) $('t-go').textContent = 'Continue as ' + save.hero.name;
    $('t-new').className = save ? 'btn plain' : 'btn';
    $('t-go').onclick = function () { U.show('title', false); on.go(); };
    $('t-new').onclick = function () { U.show('title', false); on.fresh(); };
    $('t-bag').hidden = !!save; $('t-bag').onclick = function () { on.bag(); };
    (save ? $('t-go') : $('t-new')).focus();
  };

  // ------------------------------------------------------------------ character creator
  var LABEL = { color: 'Outfit', hat: 'Hat', hair: 'Hair', skin: 'Skin', tool: 'Tool' }, turn = 0, timer = 0;
  U.create = function (start, done) {
    var h = R.cleanHero(start || { color: 'fern', hat: 'witch', hair: 'long', skin: 'a', tool: 'staff' }), box = $('c-rows'), f = 0, cv = $('c-hero');
    if (!start) R.FEATURES.forEach(function (k) { h[k] = R.CHOICES[k][Math.floor(Math.random() * 4)].id; });
    $('c-name').value = start ? h.name : '';
    function draw() { var ch = A.hero(h), d = ['down', 'right', 'up', 'left'][turn]; A.frame(cv, ch, { anim: U.calm ? 'idle' : 'walk', dir: d, f: U.calm ? 0 : f }); }
    function rows() {
      box.textContent = '';
      R.FEATURES.forEach(function (k) {
        var row = el('div', 'crow'), set = el('div', 'opts ' + k); row.append(el('h3', '', LABEL[k]), set); set.setAttribute('role', 'radiogroup'); set.setAttribute('aria-label', LABEL[k]);
        R.CHOICES[k].forEach(function (c) {
          var b = el('button', 'opt' + (h[k] === c.id ? ' on' : '')), t = {}; b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', h[k] === c.id); b.dataset.k = k; b.dataset.id = c.id;
          if (k === 'color' || k === 'skin') { var s = el('i', 'sw'); s.style.background = hex(k === 'color' ? c.coat : c.color); b.append(s); }
          else { var p = el('canvas', 'mini'); R.FEATURES.forEach(function (x) { t[x] = h[x]; }); t[k] = c.id; p.width = 26; p.height = k === 'tool' ? 36 : 22; A.frame(p, A.hero(t), { anim: 'idle', dir: 'down', f: 0 }); b.append(p); }
          b.append(el('span', '', c.label));
          b.onclick = function () { h[k] = c.id; rows(); draw(); var n = box.querySelector('[data-k="' + k + '"][data-id="' + c.id + '"]'); if (n) n.focus({ preventScroll: true }); };
          set.append(b);
        });
        box.append(row);
      });
      $('c-how').textContent = R.pick('tool', h.tool).how;
    }
    rows(); draw(); clearInterval(timer); timer = setInterval(function () { f = (f + 1) % 6; draw(); }, 120);
    $('c-turn').onclick = function () { turn = (turn + 1) % 4; draw(); };
    $('c-rand').onclick = function () { R.FEATURES.forEach(function (k) { h[k] = R.CHOICES[k][Math.floor(Math.random() * 4)].id; }); rows(); draw(); };
    $('c-form').onsubmit = function (e) { e.preventDefault(); clearInterval(timer); h.name = $('c-name').value; if (document.activeElement) document.activeElement.blur(); U.show('creator', false); done(R.cleanHero(h)); };
    turn = 0; U.show('creator', true);
  };

  // ------------------------------------------------------------------ talking
  var talk = null;
  U.talking = function () { return !!talk; };
  /* lines: [[speaker id, text]...]; look(id) -> { name, role, ch }; choices: [[label, fn]...] shown with the last line */
  U.say = function (lines, look, done, choices) {
    talk = { lines: lines, i: -1, look: look, done: done, choices: choices || null, full: true, t: 0 };
    U.show('talk', true); document.body.classList.add('talking'); next();
  };
  function next() {
    if (++talk.i >= talk.lines.length) return end();
    var ln = talk.lines[talk.i], who = talk.look(ln[0]), body = $('k-text'), i = 0, me = talk;
    $('k-name').textContent = who.name; $('k-role').textContent = who.role; if (who.paint) who.paint($('k-face')); else if (!who.ch) $('k-face').getContext('2d').clearRect(0, 0, $('k-face').width, $('k-face').height); else A.frame($('k-face'), who.ch, { anim: 'idle', dir: 'down', f: 0 });
    $('k-choices').textContent = ''; $('k-more').hidden = true; body.textContent = ''; body.setAttribute('aria-label', ln[1]);
    var shown = el('span', '', ''), rest = el('span', 'ghost', ln[1]); body.append(shown, rest);       // the unread part keeps its space, so lines never jump
    me.full = false; clearInterval(me.t);
    me.finish = function () {
      clearInterval(me.t); shown.textContent = ln[1]; rest.textContent = ''; me.full = true;
      if (me.i === me.lines.length - 1 && me.choices) { me.choices.forEach(function (c, n) { var b = el('button', 'btn' + (n ? ' plain' : ''), c[0]); b.type = 'button'; b.onclick = function (e) { e.stopPropagation(); end(c[1]); }; $('k-choices').append(b); }); $('k-choices').firstChild.focus({ preventScroll: true }); }
      else $('k-more').hidden = false;
    };
    if (U.calm) return me.finish();
    me.t = setInterval(function () { i += 2; if (i >= ln[1].length) return me.finish(); shown.textContent = ln[1].slice(0, i); rest.textContent = ln[1].slice(i); }, 24);
  }
  function end(fn) { var d = talk; clearInterval(d.t); talk = null; U.show('talk', false); document.body.classList.remove('talking'); U.blip('click'); if (fn) fn(); if (d.done) d.done(); }
  U.advance = function () {                                                             // -> true if the press was used by the conversation
    if (!talk) return false;
    if (!talk.full) talk.finish(); else if (!(talk.choices && talk.i === talk.lines.length - 1)) { U.blip('click'); next(); }
    return true;
  };
  U.blip = function () {};

  // ------------------------------------------------------------------ crests, feathers, messages
  // view (later chapters): { icons: [{ kind, on, name }], goal }; without it the three crests are shown
  U.hud = function (s, story, view) {
    $('b-map').hidden = !s.ended;
    if (view) { U.show('hud', true); $('h-crests').textContent = ''; view.icons.forEach(function (i) { var c = el('canvas'); A.crestCanvas(c, i.kind, i.on); c.title = i.name + (i.on ? ' (done)' : ''); c.setAttribute('role', 'img'); c.setAttribute('aria-label', c.title); $('h-crests').append(c); }); $('h-goal').textContent = view.goal; var moon = s.area !== 'village'; $('h-what').textContent = moon ? 'Pennies' : 'Feathers'; $('h-feathers').textContent = moon ? R.pennyCount(s) + ' / ' + R.pennyMax() : s.feathers.length + ' / ' + R.FEATHERS; return; }
    U.show('hud', true); var n = R.crestCount(s), box = $('h-crests'); box.textContent = '';
    R.CRESTS.forEach(function (k) { var c = el('canvas'); A.crestCanvas(c, k, s.crests[k]); c.id = 'crest-' + k; c.title = story.CRESTS[k].name + (s.crests[k] ? ' (awake)' : ' (asleep)'); c.setAttribute('role', 'img'); c.setAttribute('aria-label', c.title); box.append(c); });
    $('h-goal').textContent = n === 3 ? 'Step up to the castle gate' : !s.met.knight && !n ? 'Find Ser Bram at the castle gate' : 'Wake the crests: ' + n + ' of 3';
    $('h-feathers').textContent = s.feathers.length + ' / ' + R.FEATHERS;
  };
  var toastT = 0;
  U.toast = function (text, ms) { var t = $('toast'); t.textContent = text; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, ms || 3200); };
  U.prompt = function (text) { var p = $('prompt'), b = $('b-act'); if (p.dataset.t === (text || '')) return; p.dataset.t = text || ''; p.hidden = !text; $('p-text').textContent = text || ''; b.classList.toggle('hot', !!text); };
  // how far the notch and the home bar reach into the screen: [top, right, bottom, left], measured again when the phone turns
  var inset = null; U.inset = function () { if (!inset) { var c = getComputedStyle(document.documentElement); inset = ['--st', '--sr', '--sb', '--sl'].map(function (v) { return parseFloat(c.getPropertyValue(v)) || 0; }); } return inset; };
  window.addEventListener('resize', function () { inset = null; });
  U.place = function (e, x, y) { e.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px) translate(-50%,-50%)'; };
  U.banner = function (small, big, ms, done) { var b = $('banner'); $('bn-s').textContent = small; $('bn-b').textContent = big; b.classList.add('on'); setTimeout(function () { b.classList.remove('on'); if (done) done(); }, ms || 2600); };

  // ------------------------------------------------------------------ menu and ending
  U.menu = function (on) {
    var open = $('menu').hidden; U.show('menu', open); if (!open) return;
    $('m-back').onclick = function () { U.show('menu', false); }; $('m-look').onclick = function () { U.show('menu', false); on.look(); }; $('m-bag').onclick = function () { U.show('menu', false); on.bag(); };
    var box = $('m-tools'); box.textContent = ''; box.parentNode.hidden = !on.tool; R.CHOICES.tool.forEach(function (t) { var b = el('button', 'opt' + (t.id === on.tool ? ' on' : '')), c = el('canvas', 'tic'); b.type = 'button'; b.dataset.tool = t.id; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', t.id === on.tool); c.width = 26; c.height = 36; A.frame(c, A.hero({ color: 'plum', hat: 'knit', hair: 'curly', skin: 'b', tool: t.id }), { anim: 'idle', dir: 'down', f: 0 }); b.append(c, el('span', '', t.label)); b.onclick = function () { on.tool = t.id; on.swap(t.id); [].forEach.call(box.children, function (o) { var y = o === b; o.classList.toggle('on', y); o.setAttribute('aria-checked', y); }); $('m-how').textContent = t.how; }; box.append(b); });
    $('m-how').textContent = on.tool ? R.pick('tool', on.tool).how : '';
    $('m-new').onclick = function () { var b = $('m-new'); if (b.dataset.sure) { on.fresh(); return; } b.dataset.sure = '1'; b.textContent = 'Erase this journey? Press again'; setTimeout(function () { delete b.dataset.sure; b.textContent = 'Start over'; }, 4000); };
    var mp = $('m-picks'); mp.textContent = ''; (on.picks || []).forEach(function (q) {
      var d = el('div'), row = el('div', 'picks'); row.setAttribute('role', 'radiogroup'); row.setAttribute('aria-label', q.title); d.append(el('h3', '', q.title), row); mp.append(d);
      q.opts.forEach(function (o) { var b = el('button', o.id === q.at ? 'on' : '', o.label); b.type = 'button'; b.disabled = !!o.off; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', o.id === q.at); b.onclick = function () { U.blip('click'); q.set(o.id); [].forEach.call(row.children, function (c) { var y = c === b; c.classList.toggle('on', y); c.setAttribute('aria-checked', y); }); }; row.append(b); });
    });
    var nb = $('m-notes'); nb.parentNode.hidden = !on.notes; nb.textContent = ''; if (on.notes) { on.notes.forEach(function (n) { var li = el('li', '', n.text); li.prepend(el('b', '', n.name + ': ')); nb.append(li); }); if (!on.notes.length) nb.append(el('li', '', on.done >= Object.keys(R.FAVORS).length ? 'Every favor is done. People are saying nice things about you.' : 'Nothing to do just now. Look for people with a blue mark.')); }
    ['music', 'sound'].forEach(function (k) { var v = $('v-' + k), q = window.GW.Audio; v.value = Math.round(q.volume(k) * 10); v.oninput = function () { q.volume(k, v.value / 10); if (!q.isOn() && +v.value > 0) q.setOn(true); if (k === 'sound') U.blip('click'); }; });
    $('m-back').focus();
  };
  U.ending = function (s, on, card) {
    A.frame($('e-hero'), A.hero(s.hero), { anim: 'wave', dir: 'down', f: 1 }); var m = Math.max(1, Math.round(s.seconds / 60));
    $('e-line').textContent = s.hero.name + ' woke three crests with one ' + R.pick('tool', s.hero.tool).label.toLowerCase() + ', and Griffinwood came in to supper.';
    $('e-stats').textContent = m + (m === 1 ? ' minute' : ' minutes') + ', ' + s.feathers.length + ' of ' + R.FEATHERS + ' golden feathers' + (s.ended ? ', ' + R.pennyCount(s) + ' of ' + R.pennyMax() + ' moon pennies' : '');
    $('e-title').textContent = card ? card.title : 'Welcome home'; if (card) $('e-line').textContent = card.line; $('e-next').textContent = card ? '' : R.CHAPTERS.academy.live ? 'The gate is open, and so are three more chapters.' : 'The gate is open. Chapter two is through the castle doors.';
    U.show('ending', true); $('e-stay').onclick = function () { U.show('ending', false); on.stay(); }; $('e-new').onclick = function () { U.show('ending', false); on.fresh(); }; $('e-stay').focus();
  };
  U.busy = function () { return !!talk || ['title', 'creator', 'menu', 'ending', 'map', 'bag'].some(function (i) { return !$(i).hidden; }); };

  // ------------------------------------------------------------------ input: keys, stick and button become one direction and one press
  var I = (U.input = { x: 0, y: 0, press: null }), down = {}, stick = null;
  var run = false, held = false; U.running = function () { return run || held; };
  function runs(v) { run = v; $('b-run').classList.toggle('hot', v); $('b-run').setAttribute('aria-pressed', v); }
  var KEYS = { ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r' };
  function mix() {
    if (stick) return; var x = (down.r ? 1 : 0) - (down.l ? 1 : 0), y = (down.d ? 1 : 0) - (down.u ? 1 : 0); I.x = x; I.y = y;
  }
  U.listen = function (on) {
    window.addEventListener('keydown', function (e) {
      if (e.target && e.target.tagName === 'INPUT') return; held = e.shiftKey;
      if (e.code === 'Escape' && (!$('map').hidden || !$('bag').hidden)) { U.show('map', false); U.show('bag', false); e.preventDefault(); return; } if (e.target && e.target.tagName === 'TEXTAREA') return;
      if (e.code === 'KeyM' && !e.repeat && (!U.busy() || !$('map').hidden)) { if (!$('map').hidden) U.show('map', false); else on.map(); return; }
      if (e.code === 'Escape') { if (!$('menu').hidden || !U.busy()) on.menu(); e.preventDefault(); return; }
      var k = KEYS[e.code], act = e.code === 'KeyE' || e.code === 'Space' || e.code === 'Enter';
      if (talk && act) { if (e.target && e.target.closest && e.target.closest('#k-choices')) { if (e.code === 'KeyE' && !e.repeat) e.target.click(); return; } e.preventDefault(); if (!e.repeat) U.advance(); return; }
      if (talk && k && $('k-choices').children.length) { var l = [].slice.call($('k-choices').children), n = l.indexOf(document.activeElement); l[(n + (k === 'u' || k === 'l' ? l.length - 1 : 1)) % l.length].focus(); e.preventDefault(); return; }
      if (U.busy()) return;
      if (k) { down[k] = true; mix(); e.preventDefault(); } else if (act && !(e.target && e.target.closest && e.target.closest('button'))) { e.preventDefault(); if (!e.repeat) on.act(); }
    });
    window.addEventListener('keyup', function (e) { held = e.shiftKey; var k = KEYS[e.code]; if (k) { down[k] = false; mix(); } });
    window.addEventListener('blur', function () { down = {}; held = false; mix(); });
    $('talk').addEventListener('click', function () { U.advance(); });
    $('b-act').addEventListener('pointerdown', function (e) { e.preventDefault(); if (!U.advance() && !U.busy()) on.act(); });
    $('b-run').addEventListener('click', function () { runs(!run); $('b-run').blur(); });
    $('b-map').onclick = function () { $('b-map').blur(); if (!U.busy()) on.map(); };
    $('b-menu').onclick = function () { if (!talk) on.menu(); };
    // floating stick: appears wherever the thumb lands on the picture
    var pad = $('pad'), base = $('stick'), nub = $('nub'), RAD = 46;
    pad.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' || U.busy() || stick) return; stick = { id: e.pointerId, x: e.clientX, y: e.clientY }; try { pad.setPointerCapture(e.pointerId); } catch (x) { /* fine without */ }
      base.classList.add('on'); U.place(base, e.clientX, e.clientY); nub.style.transform = 'translate(-50%,-50%)';
    });
    pad.addEventListener('pointermove', function (e) {
      if (!stick || e.pointerId !== stick.id) return; var dx = e.clientX - stick.x, dy = e.clientY - stick.y, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / RAD);
      nub.style.transform = 'translate(-50%,-50%) translate(' + dx / d * k * RAD + 'px,' + dy / d * k * RAD + 'px)'; I.x = k < 0.22 ? 0 : dx / d * k; I.y = k < 0.22 ? 0 : dy / d * k;
    });
    function up(e) { if (stick && e.pointerId === stick.id) { stick = null; base.classList.remove('on'); mix(); } }
    pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up);
    window.addEventListener('pointerdown', function (e) { document.body.classList.toggle('touch', e.pointerType !== 'mouse'); }, true);
    if (window.matchMedia && matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
  };
})();
