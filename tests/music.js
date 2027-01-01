// every tune adds up, sits on its chords, stays in range, and every place has one
'use strict';
const assert = require('assert'), fs = require('fs'), path = require('path'); global.window = global;
require('../js/audio.js'); const M = require('../js/adventure/music.js'), A = global.GW.Audio, R = require('../js/adventure/rules10.js');
Object.keys(A.TUNES).forEach(k => {
  const c = A.TUNES[k]; assert.deepStrictEqual(c.errors, [], k); assert(c.loopSeconds > 40 && c.loopSeconds < 130, k + ' lasts ' + c.loopSeconds);
  const chords = c.events.filter(e => e.chord), lead = c.events.filter(e => (e.voice === 'lead' || e.voice === 'flute') && e.layer === 'day'); let off = 0, strong = 0;
  lead.forEach(e => { const h = chords.filter(x => x.beat <= e.beat).pop(); assert(e.midi >= 62 && e.midi <= 89, k + ' goes to ' + e.midi); if (e.beat === h.beat) { strong++; if (!h.chord.some(m => (m - e.midi) % 12 === 0)) off++; } });
  assert(off / strong < 0.2, k + ': ' + off + ' of ' + strong + ' bars start off the chord'); for (let i = 1; i < lead.length; i++) assert(Math.abs(lead[i].midi - lead[i - 1].midi) <= 15, k + ' leaps');
});
Object.values(M.TUNES).forEach(t => t.lead.concat(t.arp).forEach(v => assert(['flute', 'harp', 'musicbox', 'lute', 'bell', 'strings', 'fiddle', 'accordion', 'horn', 'clarinet'].includes(v), v)));
Object.keys(R.CHAPTERS).forEach(c => assert(M.CHAPTERS[c], 'no tune for ' + c));
Object.entries(M.CHAPTERS).concat(Object.entries(M.AREAS)).forEach(([k, a]) => { assert(A.TUNES[a[0]], k + ' tune'); assert(a[1] === null || A.ROOMS[a[1]], k + ' sound ' + a[1]); });
const src = fs.readdirSync(path.join(__dirname, '../js/adventure')).filter(f => /^chapter|^rooms/.test(f)).map(f => fs.readFileSync(path.join(__dirname, '../js/adventure', f), 'utf8')).join('\n');
Object.keys(M.AREAS).filter(a => a !== 'village').forEach(a => assert(new RegExp("(^|[ '.])" + a + "('|: | = )", 'm').test(src), 'no such place: ' + a));
console.log('music ok:', Object.keys(A.TUNES).length, 'tunes');
