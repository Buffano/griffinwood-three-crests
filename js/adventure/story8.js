/* Griffinwood: The Three Crests - js/adventure/story8.js : the road north. Adds to GW.AdvStory. */
(function () {
  'use strict';
  var ST = window.GW.AdvStory, k, W;
  Object.assign(ST.ITEMS, { logpile: { name: 'A proper log pile', who: 'orvald' }, hatgoats: { name: 'Hazel\'s straw hat', who: 'tumble' }, rowboat: { name: 'Everyone to the island', who: 'ferris' } });
  ST.TRICK.north = {};
  Object.assign(ST.CAST, {
    hazel: { area: 'mossback', name: 'Hazel Bramblecoat', role: 'Keeper of the Lodge', at: [6, 14], face: 'down', chief: 'north' },
    orvald: { area: 'mossback', name: 'Orvald Bramblecoat', role: 'Woodcutter. Says "Hm."', at: [9, 15], face: 'left', item: 'logpile' },
    tumble: { area: 'mossback', name: 'Tumble', role: 'Bear cub. Collects star rocks', at: [18, 17], face: 'right', item: 'hatgoats' },
    ferris: { area: 'mossback', name: 'Ferris Pike', role: 'Fisher. No fish yet', at: [14, 9], face: 'right', item: 'rowboat' }
  });
  W = {
    hazel: {
      first: [['hazel', 'Come in, come in, you\'re skin and bone! Hazel Bramblecoat. I keep the Lodge. There are pancakes. There are always pancakes.'], ['hazel', 'It\'s the Mossback\'s birthday today. That\'s the big mossy boulder in the lake. It blinks, if you\'re polite. We always have a picnic on the island.'],
              ['hazel', 'But I can\'t light the big stove until Orvald\'s happy with his log pile. A goat has run off with my straw hat. And nobody can work out how to get across in the boat.'], ['hazel', 'If you can sort those three out, there\'s a stack with your name on it. I do mean that. I write on them, in syrup.']],
      again: [['hazel', 'Orvald\'s logs are down the hill. Tumble\'s over the bridge, by the goats\' stones. Ferris is on the jetty. And eat something!']],
      finale: [['hazel', 'The stove\'s lit, my hat\'s back, and everybody\'s across! Oh, I could squeeze you. I\'m going to squeeze you.'], ['tumble', 'It\'s looking! It\'s looking at the cake!'], ['orvald', 'Hm.'], ['hazel', 'He says it\'s the best birthday that it\'s had in four hundred years. He was a bit emotional.'],
               ['ferris', 'It\'s smiling. I\'ve been fishing here for thirty years, and I never knew that a boulder could smile.'], ['hazel', 'See that glow, up on the far peak? It wasn\'t there last year. The road goes on that way, to Bellmeadow, but the goats have shut the gate.'], ['hazel', 'They\'ll open it again when they feel like it. Until then, {name}, there\'s a bed by the hearth. And pancakes.']],
      done: [['hazel', 'You\'re back! You\'re thinner! Sit down.']]
    },
    orvald: {
      first: [['orvald', 'Hm.'], ['orvald', 'Logs.'], ['orvald', '(It is quite a long speech, for Orvald. He draws it in the pine needles instead.)'], ['orvald', '(Ten logs, numbered one to ten. Four go along the bottom, then three, then two, then one on top. Every log must be the difference between the two logs that it sits on.)'],
              ['orvald', '(So a nine and a two hold up a seven. You take the little number from the big one. And log seven is frozen in place, so it stays.)'], ['orvald', 'Hm?']],
      again: [['orvald', '(He taps the drawing. Every log is the difference between the two that it sits on.) Hm.']], hint: [['orvald', 'Hm!']], reset: [['orvald', '(He puts them all back, very slowly, very carefully.)']],
      won: [['orvald', '...'], ['orvald', 'GOOD.'], ['orvald', '(Birds fly up out of the trees. Nobody has heard him say that since the wedding.)']], done: [['orvald', 'Hm. (It is a happy one.)']]
    },
    tumble: {
      first: [['tumble', 'I\'m Tumble! I\'ve got a rock. It fell off a STAR. You can hold it, but only for a bit.'], ['tumble', 'That goat\'s got Mum\'s hat on. He won\'t give it back until he\'s jumped on every single stone. He\'s been trying since Wednesday.'],
              ['tumble', 'Goats hop funny. It\'s two stones along and one across. Or one along and two across. And he won\'t land on the same stone twice. He says it\'s cheating.'], ['tumble', 'Stand on a stone that\'s lit up, and call him! If he gets stuck, stand on the stone he\'s on, and he\'ll go back one.']],
      again: [['tumble', 'All twenty stones! Two along and one across. If he\'s stuck, stand next to him, and he\'ll go back a hop.']], hint: [['tumble', 'That one! My star rock told me.']], reset: [['tumble', 'He\'s gone back to the corner. He\'s pretending that he meant to.']],
      won: [['tumble', 'He did it! He did ALL of them! He\'s doing a dance!'], ['tumble', 'He\'s given you the hat. It\'s only a bit chewed. Mum says chewed is a style.']], done: [['tumble', 'This is for you. It\'s a star rock. It looks like a pebble so that nobody steals it.']]
    },
    ferris: {
      first: [['ferris', 'Ferris Pike. Fish caught this year: none. I\'m not worried. It\'s only been a year.'], ['ferris', 'We\'ve got three cubs with pancakes, and three goats without. They\'ve all got to get to the island. The boat takes two, and somebody has to row it back.'],
              ['ferris', 'Here\'s the trouble. If there are ever more goats than cubs on a shore, the goats eat the pancakes. And then there are tears. Mostly mine.'], ['ferris', 'If there aren\'t any cubs there at all, the goats are good as gold. Everybody can row. Even the goats. Especially the goats.'], ['ferris', 'Stand on the end of the jetty, and tell the boat who\'s next.']],
      again: [['ferris', 'Two at most in the boat, and somebody has to bring it back. Never more goats than cubs on either shore, unless there are no cubs there.']], hint: [['ferris', 'If it were me...']], reset: [['ferris', 'Everybody back to this side. No, you can\'t keep the oar.']],
      won: [['ferris', 'All six across, and six pancakes still on six... no, three plates. I never was good at counting. It\'s probably why there are no fish.'], ['ferris', 'Look, there. In the water. The boulder\'s opened one eye.']], done: [['ferris', 'I caught something! It was a boot. It had a fish in it. So that\'s two things.']]
    }
  };
  for (k in W) ST[k] = W[k];
  ST.CARD.north = { title: 'A stack with your name on it', line: '{name} stacked the logs, won back a chewed hat, and rowed a whole birthday party over the lake. The Mossback blinked. Twice.' };
})();
