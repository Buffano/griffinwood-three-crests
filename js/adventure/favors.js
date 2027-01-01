/* Griffinwood: The Three Crests - js/adventure/favors.js
 * Side quests and moon pennies. The first half (saves and words) has no drawing code; the second half is mixed into the scene.
 * A favor: who asks, the steps in order ({ talk: person } or { find: [place, x, y], art }), and what they say. s.fav[id] is the step
 * reached: 1 is the first step, steps + 1 means "go back to who asked", 99 is finished. Later chapters add to FAVORS and PENNIES.
 */
(function () {
  'use strict';
  var GW = window.GW, R = GW.AdvRules, ST = GW.AdvStory, DONE = 99;
  R.PENNIES = [['royal', 3, 6], ['kitchen', 4, 6], ['tower', 7, 0], ['quay', 28, 12], ['quay', 2, 19], ['quay', 28, 20], ['hall', 2, 2], ['library', 7, 0], ['charms', 9, 3], ['runes', 9, 8], ['road', 14, 10], ['canal', 26, 20], ['canal', 2, 13], ['oldq', 28, 19], ['oldq', 3, 19], ['heights', 2, 5], ['heights', 26, 11], ['crown', 2, 5], ['crown', 22, 20], ['sunken', 18, 2], ['sunken', 29, 21], ['forest', 12, 3], ['forest', 4, 19], ['garden', 17, 13], ['garden', 12, 5], ['orchard', 20, 2], ['orchard', 1, 17], ['stairs', 8, 7], ['court', 11, 7], ['maze', 0, 0], ['lake', 12, 8], ['barracks', 11, 0], ['dungeon', 13, 8], ['vault', 3, 4], ['gears', 9, 1], ['mossback', 26, 16], ['meadow', 22, 3], ['bothy', 1, 3], ['cliff', 24, 12], ['shelter', 3, 2], ['winch', 4, 1], ['gatehall', 22, 7], ['guesthouse', 2, 4], ['deeps', 23, 5], ['minekitchen', 1, 5], ['depot', 2, 4], ['summit', 19, 7], ['observatory', 5, 1], ['highhall', 8, 4]];
  R.FAVORS = {
    specs: { who: 'tobiah', name: 'The King\'s spectacles', steps: [{ find: ['library', 8, 6], art: 'specs', got: 'The King\'s spectacles! They were marking page nine.' }],
      ask: [['tobiah', '{name}, a quiet word. I have lost my reading spectacles. I have been nodding at letters for a week.'], ['tobiah', 'I had them at the Academy library, by the shelves. Please don\'t tell Maelis. She has seen me nodding.']],
      wait: [['tobiah', 'No sign of my spectacles? The Academy library, I think. In a corner. I was hiding from a meeting.']],
      end: [['tobiah', 'My spectacles! Oh. Oh dear. I have agreed to be in charge of the turnips.'], ['tobiah', 'Here, a moon penny. My grandmother gave it to me for keeping a secret, so it\'s only fair.']], notes: ['Look for the King\'s spectacles in the Academy library.', 'Take the spectacles back to King Tobiah.'] },
    bun: { who: 'pim-alder', name: 'A bun for Corwin', steps: [{ talk: 'corwin', say: [['corwin', 'From Pim? For me? Well now. Still warm on the one side.'], ['corwin', 'He used to come and help me with the nets. Tell him there\'s a seat in the boat whenever that pot lets him go.']] }],
      ask: [['pim-alder', 'Can you carry something? It\'s a bun. It\'s for Corwin, who fishes at the Quay. I saved it.'], ['pim-alder', 'I can\'t go, I\'m on pots. He\'ll know what it means. It means hello.']],
      wait: [['pim-alder', 'Did you find Corwin? He\'s at the Quay, by the water. He\'s the one looking at the water.']],
      end: [['pim-alder', 'A seat in the boat? He said that? In the real boat?'], ['pim-alder', 'This was in the bottom of my pot. It\'s a moon penny. I want you to have it.']], notes: ['Take Pim\'s bun to Corwin at the Quay.', 'Tell Pim what Corwin said.'] },
    float: { who: 'corwin', name: 'Corwin\'s lucky float', steps: [{ find: ['village', 37, 27], art: 'float', got: 'A little red float with a face painted on it. This must be Corwin\'s.' }],
      ask: [['corwin', 'You\'ve sharp eyes. I\'ve lost my lucky float. Red, so big, painted a face on him. Called Gerald.'], ['corwin', 'The water goes round to the village harbour, so that\'s where he\'ll be. Near the old fisherman\'s pier, I\'d say.']],
      wait: [['corwin', 'Gerald\'s in the village somewhere. Near the pier, down in the far corner. He never liked open water.']],
      end: [['corwin', 'Gerald! Look at you. Not a scratch.'], ['corwin', 'Caught this the day he went missing. Moon penny. I\'d rather have Gerald.']], notes: ['Look for a red float near the pier in the village.', 'Take Gerald the float back to Corwin at the Quay.'] },
    letter: { who: 'nia', name: 'Nia\'s letter home', steps: [{ talk: 'baker', say: [['baker', 'A letter from my Nia! She says she\'s eating properly. She has underlined "properly", so she isn\'t.'], ['baker', 'Take her this honey biscuit, would you? Say it\'s from the oven, not from me. She\'ll know.']] }],
      ask: [['nia', 'Are you going past the village? Could you give this letter to the baker? She\'s my mum.'], ['nia', 'It says I\'m not homesick. I wrote it four times to get it to sound right.']],
      wait: [['nia', 'Did you see my mum? She\'s the baker in the village. You can find her by the smell.']],
      end: [['nia', 'A honey biscuit. From the oven. That\'s what she says when she misses me.'], ['nia', 'I\'m a bit less not homesick now. Here, I found this moon penny in the scarf cupboard.']], notes: ['Take Nia\'s letter to the baker in the village.', 'Take the honey biscuit to Nia in Charms.'] },
    soup: { who: 'odo', name: 'The right soup', steps: [{ talk: 'hettie', say: [['hettie', 'He says the answer is soup? To every riddle? Well, I like him already.'], ['hettie', 'Here\'s a flask of the leek and barley. Tell him it isn\'t the answer to the river one. It is the answer to most other things.']] }],
      ask: [['odo', 'I said soup again. In front of everyone. But I still think there must be a riddle where it\'s right.'], ['odo', 'Would you ask the royal cook? If anybody knows a soup that\'s an answer, it\'s Mistress Hettie.']],
      wait: [['odo', 'Did you ask Mistress Hettie about the soup? She\'s in the castle kitchen. I\'d go, but I\'d only say soup.']],
      end: [['odo', 'What is warm, comes in a flask, and was sent by someone kind? It\'s soup! The answer is SOUP!'], ['odo', 'I\'ve waited three years for that. Have my moon penny. I was going to spend it on soup.']], notes: ['Ask Mistress Hettie about soup, in the castle kitchen.', 'Take the flask of soup to Odo in Runes.'] }
  };
  R.pennyMax = function () { return R.PENNIES.length + Object.keys(R.FAVORS).length; };
  R.favorsDone = function (s) { return Object.keys(R.FAVORS).filter(function (k) { return s.fav[k] === DONE; }).length; };
  R.pennyCount = function (s) { return s.pen.length + R.favorsDone(s); };
  R.stepOf = function (s, k) { var n = s.fav[k] || 0; return n > 0 && n <= R.FAVORS[k].steps.length ? R.FAVORS[k].steps[n - 1] : null; };
  R.notes = function (s) { return Object.keys(R.FAVORS).filter(function (k) { return s.fav[k] && s.fav[k] !== DONE; }).map(function (k) { return { name: R.FAVORS[k].name, text: R.FAVORS[k].notes[s.fav[k] - 1] }; }); };
  // what talking to somebody does for a favor: { k, lines, to } moves it on to step `to`; without `to` it is only a reminder
  R.favorTalk = function (s, id) {
    var keys = Object.keys(R.FAVORS), i, k, F, n, st, d = ST.CAST[id]; if (!s.ended) return null;
    for (i = 0; i < keys.length; i++) { k = keys[i]; st = R.stepOf(s, k); if (st && st.talk === id && (s.met[id] || !(d && (d.item || d.chief)))) return { k: k, lines: st.say, to: s.fav[k] + 1 }; }
    for (i = 0; i < keys.length; i++) { k = keys[i]; F = R.FAVORS[k]; n = s.fav[k] || 0; if (F.who !== id || n === DONE) continue; if (!n && d && (d.item && !(s.got && s.got[d.item]) || d.chief && !(s.done && s.done[d.chief]))) continue; if (!n) { if (s.met[id]) return { k: k, lines: F.ask, to: 1 }; } else return n > F.steps.length ? { k: k, lines: F.end, to: DONE } : { k: k, lines: F.wait }; }
    return null;
  };
  var fresh = R.fresh, load = R.load;
  R.fresh = function (h) { var s = fresh(h); s.pen = []; s.fav = {}; return s; };
  R.load = function (text) {
    var o = load(text), s; if (!o) return null; o.pen = []; o.fav = {}; try { s = JSON.parse(text); } catch (e) { return o; } if (!o.ended) return o;
    if (Array.isArray(s.pen)) o.pen = s.pen.filter(function (n, i, a) { return n % 1 === 0 && n >= 0 && n < R.PENNIES.length && a.indexOf(n) === i; });
    if (s.fav && typeof s.fav === 'object') Object.keys(R.FAVORS).forEach(function (k) { var n = s.fav[k]; if (n === DONE || (n % 1 === 0 && n > 0 && n <= R.FAVORS[k].steps.length + 1)) o.fav[k] = n; }); return o;
  };
  if (!GW.AdvArt) return;                                                              // the rule tests stop here

  // ------------------------------------------------------------------ on screen
  var A = GW.AdvArt, M = (GW.AdvFavors = {}), K;
  M.makeFinds = function () {
    var S = this, tex = A.kit.tex; K = GW.AdvKit; S.finds = [];
    tex(S, 'adv-penny', 12, 12, 4, function (b, i) { var r = [[2, 9], [4, 7], [5, 6], [4, 7]][i]; b.part(); b.rows(1, [[Math.max(r[0], 4), Math.min(r[1], 7)], [Math.max(r[0], 3), Math.min(r[1], 8)], r, r, r, r, r, r, [Math.max(r[0], 3), Math.min(r[1], 8)], [Math.max(r[0], 4), Math.min(r[1], 7)]], 0xd4dcf0); if (i === 0) b.rows(3, [[5, 7], [4, 5], [4, 5], [4, 5], [5, 7]], 0x7f8cc0); });
    tex(S, 'adv-specs', 16, 10, 1, function (b) { b.part(); b.rows(2, [[1, 6], [1, 6], [1, 6], [1, 6]], 0xb98a2a); b.part(); b.rows(2, [[9, 14], [9, 14], [9, 14], [9, 14]], 0xb98a2a); b.rect(2, 3, 4, 2, 0xcfe8f6); b.rect(10, 3, 4, 2, 0xcfe8f6); b.hline(3, 6, 9, 0xb98a2a); });
    tex(S, 'adv-float', 12, 16, 1, function (b) { b.part(); b.rect(5, 0, 2, 5, 0x8a5a38); b.part(); b.rows(4, [[4, 7], [3, 8], [2, 9], [2, 9], [2, 9]], 0xd9483f); b.rows(9, [[2, 9], [2, 9], [3, 8], [4, 7]], 0xf4ead0); b.px(4, 7, 0x2b1c30); b.px(7, 7, 0x2b1c30); b.px(5, 9, 0x2b1c30); b.px(6, 9, 0x2b1c30); });
  };
  M.showFinds = function () {                                                          // only what is still to be found in this place
    var S = this, s = S.S, here = S.place ? S.place.id : 'village', want = []; if (s.ended) {
      R.PENNIES.forEach(function (p, n) { if (p[0] === here && s.pen.indexOf(n) < 0) want.push({ key: 'p' + n + here, n: n, art: 'penny', at: [p[1], p[2]] }); });
      Object.keys(R.FAVORS).forEach(function (k) { var st = R.stepOf(s, k); if (st && st.find && st.find[0] === here) want.push({ key: k + here, k: k, art: st.art, got: st.got, at: [st.find[1], st.find[2]] }); }); }
    S.finds = S.finds.filter(function (f) { if (want.some(function (w) { return w.key === f.key; })) return true; f.im.destroy(); f.glow.destroy(); return false; });
    want.forEach(function (w) { if (S.finds.some(function (f) { return f.key === w.key; })) return; var p = K.iso(w.at[0], w.at[1]); w.im = S.add.image(p.x, p.y - 16, 'adv-' + w.art, 'f0').setScale(2).setDepth(K.depth(w.at[0], w.at[1]) + 3); w.glow = S.glow(p.x, p.y - 14, w.k ? 0xffe08a : 0xb8c8ff, 0.7).setAlpha(0.6); S.finds.push(w); });
    Object.keys(S.people).forEach(function (id) { var n = S.people[id], f = !n.off && !n.want && R.favorTalk(s, id); n.ask = !!f && !!f.to; });
  };
  M.tickFinds = function (now) {
    var S = this; S.finds.slice().forEach(function (f) { f.im.y = K.iso(f.at[0], f.at[1]).y - 16 + Math.sin(now / 400 + f.at[0]) * 4; if (!f.k) f.im.setFrame('f' + (Math.floor(now / 180 + f.n) & 3)); if (!S.lock && !U().busy() && Math.hypot(f.at[0] - S.px, f.at[1] - S.py) < 0.75) S.pickUp(f); });
    if (R.pennyCount(S.S) >= R.pennyMax() && !S.lock && S.moonAt !== Math.round(S.px) + ',' + Math.round(S.py)) { S.moonAt = Math.round(S.px) + ',' + Math.round(S.py); S.spark(S.hero.x, S.hero.y - 8, 0xb8c8ff, 4); }
  };
  function U() { return GW.AdvUI; }
  M.pickUp = function (f) { var S = this, s = S.S; K.sfx('egg'); S.spark(f.im.x, f.im.y, f.k ? 0xffe08a : 0xb8c8ff, 16); if (f.k) { s.fav[f.k]++; U().toast(f.got, 4500); } else { s.pen.push(f.n); S.pennySay(); } S.refresh(); K.store(s); };
  M.pennySay = function () { var n = R.pennyCount(this.S), m = R.pennyMax(); U().toast(n >= m ? 'All ' + m + ' moon pennies! Moonlight follows your steps now.' : n === 1 ? 'A silver moon penny! There are ' + m + ': some are hidden, and some are thank-yous.' : 'Moon penny: ' + n + ' of ' + m, 4500); };
  M.favor = function (id) {                                                            // true when the talk was about a favor
    var S = this, s = S.S, f = R.favorTalk(s, id); if (!f) return false;
    S.say(f.lines, function () { if (!f.to) return; s.fav[f.k] = f.to; s.met[id] = true; if (f.to === DONE) { K.ring(784, 0.8); S.spark(S.people[id].sp.x, S.people[id].sp.y - 40, 0xb8c8ff, 20); S.pennySay(); } else U().toast((f.to === 1 ? 'New favor: ' : '') + R.FAVORS[f.k].notes[f.to - 1], 5000); S.refresh(); K.store(s); }); return true;
  };
})();
