// every chapter is on the map, pins are far enough apart for a thumb, and a journey survives being packed and unpacked
'use strict';
global.window = global; const assert = require('assert'), V = require('../js/adventure/travel.js'), R = require('../js/adventure/rules10.js');
Object.keys(R.CHAPTERS).forEach(c => { assert(V.PINS[c] && V.DOOR[c], c); assert(V.ROADS.some(r => r[1] === c), 'no road to ' + c); });
const P = Object.entries(V.PINS); P.forEach(([a, p], i) => { assert(p[0] > 12 && p[0] < V.W - 12 && p[1] > 12 && p[1] < V.H - 12, a); P.slice(i + 1).forEach(([b, q]) => assert(Math.hypot(p[0] - q[0], p[1] - q[1]) >= 25, a + ' is too close to ' + b)); });
const s = R.fresh({ name: 'Zoë ★', color: 'plum', hat: 'witch', hair: 'long', skin: 'b', tool: 'flute' }); s.ended = true; s.done.canal = true; s.met['in-canal'] = true; s.seconds = 99; const clean = R.load(JSON.stringify(s)), code = V.pack(clean);
assert.deepStrictEqual(V.unpack(code, R.load), clean); assert.deepStrictEqual(V.unpack(' here: ' + code.slice(0, 40) + '\n ' + code.slice(40) + ' bye', R.load), clean);
assert.strictEqual(V.unpack('', R.load), 'empty'); assert.strictEqual(V.unpack('hello', R.load), 'other'); assert.strictEqual(V.unpack(code.slice(0, -9), R.load), 'damaged'); assert.strictEqual(V.unpack(code.slice(0, 60) + 'A' + code.slice(61), R.load) === 'damaged' || code[60] === 'A', true);
assert(V.been(clean, 'canal') && !V.been(clean, 'star') && V.been(clean, 'village')); console.log('travel ok: code is', code.length, 'letters');
