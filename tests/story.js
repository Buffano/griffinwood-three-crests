/* node tests/story.js : everyone who speaks exists, and can show their face where they speak. Ends with FAILED []. */
var fs = require('fs'), bad = [], n = 0; global.window = { GW: { AdvRules: require('../js/adventure/rules6.js') } };
(fs.readFileSync('index.html', 'utf8').match(/js\/adventure\/story\w*\.js/g) || []).forEach(function (f) { (0, eval)(fs.readFileSync(f, 'utf8')); });
var ST = window.GW.AdvStory; function area(id) { return ST.CAST[id] ? ST.CAST[id].area : ST.PEOPLE[id] ? 'village' : null; }
function walk(id, o, k) { if (!Array.isArray(o)) { if (o && typeof o === 'object') Object.keys(o).forEach(function (q) { walk(id, o[q], k + '.' + q); }); return; } if (o.length === 2 && typeof o[0] === 'string' && typeof o[1] === 'string') { n++; var a = area(o[0]); if (!a) bad.push(k + ': nobody called ' + o[0]); else if (a !== area(id) && a !== 'village' && !ST.CAST[o[0]].look) bad.push(k + ': ' + o[0] + ' has no face in ' + area(id)); return; } o.forEach(function (q) { walk(id, q, k); }); }
Object.keys(ST.CAST).concat(Object.keys(ST.PEOPLE)).forEach(function (id) { if (!ST[id]) bad.push('no words for ' + id); else walk(id, ST[id], id); });
Object.keys(ST.CAST).forEach(function (id) { if (ST.PEOPLE[id]) bad.push('two people share the id ' + id); });
Object.keys(ST.ITEMS).forEach(function (k) { if (!area(ST.ITEMS[k].who)) bad.push('item ' + k + ' belongs to nobody'); });
var seen = {}; (fs.readFileSync('index.html', 'utf8').match(/js\/adventure\/story\d*\.js/g) || []).forEach(function (f) { (fs.readFileSync(f, 'utf8').match(/^ {4}(\w+): \{ area:/gm) || []).forEach(function (q) { var id = q.trim().split(':')[0]; if (seen[id]) bad.push(id + ' is in both ' + seen[id] + ' and ' + f); seen[id] = f; }); });
console.log(n + ' lines'); console.log('FAILED ' + JSON.stringify(bad)); process.exit(bad.length ? 1 : 0);
