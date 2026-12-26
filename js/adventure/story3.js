/* Griffinwood: The Three Crests - js/adventure/story3.js : who lives in Velmarrow, and what they say. Adds to GW.AdvStory. */
(function () {
  'use strict';
  var ST = window.GW.AdvStory, k;
  Object.assign(ST.ITEMS, { key: { name: 'The barrier key', who: 'margaret' }, gutter: { name: 'The rain finds its way', who: 'hesketh' }, cake: { name: 'One dry cake', who: 'bettony' } });
  ST.TRICK.canal = { name: 'Turn', staff: 'Tap a gutter with your staff and it turns.', bow: 'Pluck the bowstring over a gutter and it turns.', hammer: 'Knock a gutter with your hammer and it turns.', flute: 'Play a low note over a gutter and it turns.' };
  Object.assign(ST.CAST, {
    pell: { area: 'road', name: 'Wendell Pell', role: 'Road crew (all of it)', at: [22, 7], face: 'up' },
    ned: { area: 'road', name: 'Ned', role: 'The Sorry Lot', at: [4, 13], face: 'right' },
    ludo: { area: 'road', name: 'Ludo', role: 'The Sorry Lot', at: [6, 12], face: 'down' },
    margaret: { area: 'road', name: 'Small Margaret', role: 'The Sorry Lot', at: [8, 11], face: 'down', item: 'key' },
    ondine: { area: 'canal', name: 'Ondine Weir', role: 'Postmistress of Velmarrow', at: [22, 5], face: 'down', chief: 'canal' },
    hesketh: { area: 'canal', name: 'Mother Hesketh', role: 'Fried fish, the Rainmarket', at: [9, 8], face: 'down', item: 'gutter' },
    bettony: { area: 'canal', name: 'Bettony Fairweather', role: 'Baker, the Dry Slice', at: [20, 17], face: 'down', item: 'cake' },
    mantle: { area: 'canal', name: 'Lord Pluvius Mantle', role: 'A noble, with his own cloud', at: [27, 11], face: 'left' },
    drum: { area: 'canal', name: 'Crier Tobias Drum', role: 'Announces the rain', at: [8, 17], face: 'down' },
    puddle: { area: 'canal', name: 'Puddle Splash', role: 'Ship\'s lookout, on leave', at: [18, 9], face: 'left' }
  });
  var W = {
    pell: { first: [['pell', 'Wendell Pell, road crew. I am having my lunch. When I finish my lunch I shall fix that pothole. It is a long lunch.'], ['pell', 'Velmarrow? Straight on, past the bridge. Mind the bandits. They\'ll want to apologise.']], again: [['pell', 'Straight on to Velmarrow. You\'ll know you\'re there when you\'re wet.']], done: [['pell', 'You went all the way there and came back? In one lunch?']] },
    margaret: {
      first: [['margaret', 'Halt! Sorry. Halt, please. We\'re the Sorry Lot. We\'ve hidden the key to the barrier, and we feel terrible about it.'],
              ['margaret', 'It\'s under one of our three bushes. Ask each of us. We always tell it the same way: one of us is honest, and the other two are fibbing.'],
              ['margaret', 'Look under the right bush and it\'s yours. Look under a wrong one and we have to hide it again. Those are the rules. Ned wrote them.']],
      again: [['margaret', 'One honest, two fibbing. That\'s us in a nutshell.']], hint: [['margaret', 'Pick a bush and pretend it\'s there. Then count who\'d be telling the truth. If it isn\'t exactly one of us, it isn\'t that bush.']],
      won: [['margaret', 'You found it! Oh, that\'s a weight off. We were so worried nobody would.'], ['margaret', 'It opens the barrier at the end of the road. Sorry about the rain. That part isn\'t us.']], done: [['margaret', 'We\'re thinking of hiding something nicer next time. A pie. Sorry in advance.']]
    },
    ned: { first: [['ned', 'Stand and deliver! If it\'s convenient.']], again: [['ned', 'Stand and deliver! If it\'s convenient.']], done: [['ned', 'You were very good at that. We\'ve put you in the newsletter.']] },
    ludo: { first: [['ludo', 'I\'m supposed to look frightening. How is it going?']], again: [['ludo', 'I\'m supposed to look frightening. How is it going?']], done: [['ludo', 'Mind the third puddle in the city. It\'s deeper than it says.']] },
    sorry: { ask: ['{who}: "It\'s under {bush}."', '{who}: "It isn\'t under {bush}."'] },
    ondine: {
      first: [['ondine', 'Post office! Wipe your... no, never mind. You\'re {name}? I have a letter for you. I\'ve had it for years.'],
              ['ondine', 'It says "Come and find out why the water never rises." It\'s been raining here for three hundred years, and the canals have never gone up by one drop.'],
              ['ondine', 'Now here\'s the odd part. Look at the writing, {name}. It\'s yours.'],
              ['ondine', 'I can\'t hand it over until it\'s stamped twice, and my second stamp is under the flood at the Rainmarket. See Mother Hesketh. And Bettony at the Dry Slice is in a state about a cake.']],
      again: [['ondine', 'Mother Hesketh is over the Heron Bridge in the Rainmarket. Bettony is at the Dry Slice, on this side.']],
      finale: [['ondine', 'There. Stamped once. Stamped twice. It\'s yours, in every sense.'], ['ondine', 'It\'s only one line. "Watch the Grand Canal."'], ['ondine', 'Well, we can do that from here. Look. Look at the water, {name}. It\'s going the wrong way.'], ['ondine', 'It does that. Every afternoon, for a minute. We all stand very still and don\'t mention it. But somebody, somewhere, must be turning something.']],
      done: [['ondine', 'If you want to know about things going backwards, try the clockmaker in the Old Quarter. The lane is past the Rainmarket, on the far side of the square.']]
    },
    hesketh: {
      first: [['hesketh', 'Fish! Hot fish! Swimming fish, if this goes on. The market gutters have come round all wrong and the rain\'s going everywhere but out.'],
              ['hesketh', '{trick} It comes in at the spout by my stall. I need it to reach all three drains, the ones with the gold rims.'],
              ['hesketh', 'And no spills! A pipe that ends in nothing is a puddle, and I\'ve got enough puddles.']],
      again: [['hesketh', 'Three drains, no spills. How are you getting on?']], hint: [['hesketh', 'That one there. Give it a turn, and keep turning till it looks right.']], reset: [['hesketh', 'Right you are. All back how the wind left them.']],
      won: [['hesketh', 'Hark at that! That\'s the sound of rain minding its own business.'], ['hesketh', 'And look what was at the bottom. "POST OFFICE, SECOND STAMP." I\'ve been using it as a doorstop. I\'ll send it over.']], done: [['hesketh', 'Have some fish. Fried in the dry, served in the wet.']]
    },
    bettony: {
      first: [['bettony', 'You look like somebody with steady hands! Lord Mantle has ordered a cake, and it has to arrive DRY. Nobody\'s ever managed it.'],
              ['bettony', 'He\'s across the square, by the far corner. The little clouds wander about in there, and they only move when you do. One step, one step. They\'re playing.'],
              ['bettony', 'Watch the pale rings: that\'s where each cloud goes next. And stay inside the gold line. Outside it, the rain means business.']],
      again: [['bettony', 'Ready to carry a cake?']], hint: [['bettony', 'Follow the glowing stones, one at a time. If you step off them, ask me again.']],
      won: [['mantle', 'It is... dry. I have never seen the inside of a dry cake. How extraordinary. It has LAYERS.'], ['bettony', 'You did it! Dry! I\'m going to put it in the window. The news, I mean. He\'s eaten the cake.']], done: [['bettony', 'I\'ve had nine orders since. All of them say "the dry kind, please".']]
    },
    mantle: { first: [['mantle', 'Lord Pluvius Mantle. Yes, it is my OWN cloud. It rains harder on me because I am important.'], ['mantle', 'I have ordered a cake. I expect it to be soggy. They are always soggy. I have stopped hoping, and I do it beautifully.']], again: [['mantle', 'No cake yet? I shall go on standing here. Nobody stands in rain as well as I do.']], done: [['mantle', 'I have written a poem about that cake. It is mostly the word "dry".']] },
    drum: { first: [['drum', 'HEAR YE! THE WEATHER! RAIN! CONTINUING!'], ['drum', 'Same as yesterday. People like to be told. See the three lines scratched on that wall? Water used to come up to there. I don\'t announce that. Nobody asks.']], again: [['drum', 'HEAR YE! STILL RAINING! Thank you.']], done: [['drum', 'HEAR YE! The market is draining! That\'s new. I had to write it down first.']] },
    puddle: { first: [['puddle', 'I\'m looking out. Somebody has to. The canal never rises, but I check anyway.'], ['puddle', 'You can go home on the rain ferry, you know. It docks on this bank, down at the end. Much quicker than walking.']], again: [['puddle', 'Still not rising. I\'ll let you know.']], done: [['puddle', 'It went BACKWARDS. You saw it too. I\'m writing that in the log in big letters.']] }
  };
  for (k in W) ST[k] = W[k];
  ST.CARD.canal = { title: 'A letter from yourself', line: '{name} let the rain out, kept a cake dry, and watched the Grand Canal run backwards. The Old Quarter knows why.' };
})();
