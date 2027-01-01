/* Griffinwood: The Three Crests - js/adventure/story9.js : Bellmeadow. Adds to GW.AdvStory. */
(function () {
  'use strict';
  var ST = window.GW.AdvStory, k, W;
  Object.assign(ST.ITEMS, { rollcall: { name: 'The goats, all in line', who: 'nell' }, whistler: { name: 'A very quiet marmot', who: 'jory' }, beedance: { name: 'The bees\' ringing dance', who: 'posy' } });
  ST.TRICK.meadow = {};
  Object.assign(ST.CAST, {
    hale: { area: 'meadow', sheet: 'ambrose', name: 'Ambrose Hale', role: 'Shepherd. Counts by song', at: [15, 17], face: 'down', chief: 'meadow' },
    nell: { area: 'meadow', name: 'Nell Thistledown', role: 'Apprentice shepherd', at: [18, 10], face: 'right', item: 'rollcall' },
    jory: { area: 'meadow', name: 'Jory', role: 'Marmot expert, aged nine', at: [13, 8], face: 'down', item: 'whistler' },
    posy: { area: 'meadow', name: 'Posy Brock', role: 'Keeper of the bell-flower bees', at: [14, 13], face: 'left', item: 'beedance' }
  });
  W = {
    hale: {
      first: [['hale', '...thirty-five, thirty-six, the one with the spot... Were you a goat just then? No? Then I\'ve lost count. One for the brown one...'], ['hale', 'Ambrose Hale. Forty goats. I count them every evening, by song. I haven\'t got to the end of the song since Tuesday.'],
              ['hale', 'They won\'t stand still for Nell. The marmot keeps whistling, and they all jump. And the bell-flowers have stopped ringing, so they don\'t know that it\'s time to come home.'], ['hale', 'Line them up, hush the marmot, get the flowers ringing. Then I\'ll count. Then they\'ll leave that gate alone. They only shut it because they were cross.']],
      again: [['hale', 'Nell\'s in the pasture. Jory\'s up by the burrows. Posy\'s with her bees. And I\'m... what was I? Twelve. I was on twelve.']],
      finale: [['hale', 'Hush, now. Listen to that. The flowers are ringing. Here they come. One for the brown one, two for the white...'], ['nell', 'He\'s doing it. He\'s actually doing it. Nobody breathe.'], ['hale', '...thirty-five, thirty-six, thirty-seven... and three...'], ['hale', 'Three in HATS? Down at Mossback? With a birthday cake?'],
               ['hale', 'Then that\'s FORTY! Forty! All present!'], ['jory', 'The marmot just whistled! But in a happy way!'], ['hale', 'Every bell on the mountain, {name}. I\'ve not heard that in years. Here, sit by my fire any time you like. The kettle\'s shaped like a goat.'],
               ['hale', 'The road goes on, up to the cliff. They call it the Corkscrew. It\'s where that glow comes from. But the lift\'s being mended, so there\'s no going up today.']],
      done: [['hale', 'Forty! I counted again, just for fun. Still forty!']]
    },
    nell: {
      first: [['nell', 'Oh, good, somebody with hands. I\'m Nell. I\'ve got goats of four sizes: kid, small, big, and... well. Enormous.'], ['nell', 'They\'ll stand on the sixteen stones if every line has one of each size. Every line, both ways. They\'re very firm about it.'],
              ['nell', 'And the numbers at the ends are for counting. Stand at the number and look along the line. That\'s how many goats you can see. A big goat hides every smaller one that\'s behind it.'], ['nell', 'So if the nearest goat is enormous, you\'d only see one. And if they go up like stairs, you\'d see all four!'], ['nell', 'Stand by a stone and call a goat. Keep calling, and a bigger one comes.']],
      again: [['nell', 'One of each size in every line, both ways. A number turns gold when it\'s right. And a goat\'s number goes red if there are two the same in a line.']], hint: [['nell', 'I think I\'ve got this one.']], reset: [['nell', 'Off you go, all of you! Take five!']],
      won: [['nell', 'They\'re all in line! Every one! Don\'t sneeze.'], ['nell', 'You\'re ever so good at this. Have you thought about goats? As a career?']], done: [['nell', 'The enormous one\'s called Petal. She likes you. That\'s why she\'s standing on your foot.']]
    },
    jory: {
      first: [['jory', 'Shh! It\'s in there somewhere. There are six burrows, and one marmot, and it will NOT stop whistling.'], ['jory', 'I\'ve been watching it for two whole days. I worked it out. Every time you look in a burrow, it runs to the one next door. Always next door. It never stays still, and it never skips one.'],
              ['jory', 'So you can\'t just guess. You\'ve got to run it out of places to be. I put daisies by every burrow that it COULD be in.'], ['jory', 'When you look in one and it\'s empty, it moves, and I do the daisies again. No more daisies, no more places. Then we\'ve got it!'], ['jory', 'We only want to ask it to stop. I\'ve brought it a biscuit.']],
      again: [['jory', 'Daisies mean that it could be in there. It always moves one along, every time you look. Try and make the daisies fewer and fewer.']], hint: [['jory', 'I\'d look in that one next. I\'m quite good at this.']], reset: [['jory', 'All right. Forget everything. It could be anywhere. It could be BEHIND you.']],
      won: [['jory', 'GOT IT! There it is! Look at its FACE!'], ['jory', 'It\'s looking at a cloud. It\'s pretending that it\'s never whistled in its life. Here you are, marmot. Biscuit.']], done: [['jory', 'It only whistles on Sundays now. We shook on it.']]
    },
    posy: {
      first: [['posy', 'Mind the strings, dear. Posy Brock. These are bell-flower bees. When they do their dance, every flower rings, and the goats come home. But they\'ve forgotten how it goes.'], ['posy', 'They have to fly along every string, once each. Never the same string twice.'],
              ['posy', 'And they\'re fussy. After a gold string, they want a blue one. After a blue, a gold. Gold, blue, gold, blue, the whole way round. The blue ones have knots in them, if that\'s easier to see.'], ['posy', 'Stand by a flower that\'s lit up, and call them over. They can visit a flower as many times as they like. If they get stuck, stand by the flower they\'re on, and they\'ll go back one.']],
      again: [['posy', 'Every string once. Gold, then blue, then gold. Stand by the bees\' own flower to send them back one.']], hint: [['posy', 'I rather think it went this way, dear.']], reset: [['posy', 'Back to the first flower, my loves. Deep breath.']],
      won: [['posy', 'Oh, listen. Listen to that. Like a hundred tiny teaspoons.'], ['posy', 'The goats have all looked up. Every one of them. They know what time it is now.']], done: [['posy', 'Honey, dear? It hums a bit when you spread it. That\'s quite normal.']]
    }
  };
  for (k in W) ST[k] = W[k];
  ST.CARD.meadow = { title: 'Forty', line: '{name} lined up the goats, out-thought a marmot, and taught the bees their own dance. Ambrose Hale got to the end of the song.' };
})();
