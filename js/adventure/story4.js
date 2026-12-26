/* Griffinwood: The Three Crests - js/adventure/story4.js : the Old Quarter, and what its people say. Adds to GW.AdvStory. */
(function () {
  'use strict';
  var ST = window.GW.AdvStory, k;
  Object.assign(ST.ITEMS, { water: { name: 'Six cups exactly', who: 'mabel' }, books: { name: 'Three dry crates', who: 'crane' }, hours: { name: 'The Hour Yard', who: 'nib' } });
  ST.TRICK.oldq = { staff: 'Tap a plate with your staff and it winds.', bow: 'Hum the bowstring over a plate and it winds.', hammer: 'Give a plate a knock with your hammer and it winds.', flute: 'Play a short tick over a plate and it winds.' };
  Object.assign(ST.CAST, {
    tock: { area: 'oldq', name: 'Tockwell Pell', role: 'Clockmaker, wound the other way', at: [10, 6], face: 'down', chief: 'oldq' },
    mabel: { area: 'oldq', name: 'Mabel Gamp', role: 'Umbrellas for every weather', at: [13, 6], face: 'down', item: 'water' },
    crane: { area: 'oldq', sheet: 'quillon', name: 'Mister Crane', role: 'The Leaning Bookshop', at: [8, 16], face: 'right', item: 'books' },
    nib: { area: 'oldq', name: 'Nib', role: 'Lamplighter', at: [18, 17], face: 'right', item: 'hours' }
  });
  var W = {
    tock: {
      first: [['tock', 'Goodbye! Goodbye, and welcome. Tockwell Pell, clockmaker. I say hello last. It is how I was wound.'],
              ['tock', 'You have come about the canal running backwards. Everybody comes about that. Nobody has ever come TWICE, because I tell them the truth, and they do not like it.'],
              ['tock', 'My tower runs backwards all day. At the very minute the Grand Canal turns round, it runs FORWARDS. The clocks and the water are on the same key.'],
              ['tock', 'I could show you, but the works need three things. Mabel Gamp is measuring the water, there beside my shop. Mister Crane and Nib are in the yards, down past the lane.'], ['tock', 'Hello.']],
      again: [['tock', 'Water from Mabel, a dry book from Mister Crane, and twelve o\'clock from Nib. Then I can open the works. Hello!']],
      finale: [['tock', 'Goodbye! You have it all. Stand back, please. I am opening the works.'], ['tock', 'Look up at the tower, {name}. There. Forwards. Listen to it. And down at the canal, this same minute, the water is going the other way.'],
               ['tock', 'Now look here, inside the case. This is what winds it. Not me. I only thought it was me. A shaft, going down, and down, under the street.'], ['tock', 'And there are words on it. "KEEPER OF THE LEVEL. TURN ONCE A DAY. DO NOT BE LATE."'], ['tock', 'Somebody turns this, {name}. Every single day. From underneath.']],
      done: [['tock', 'If you want to know how high the water used to be, ask in Cathedral Heights. They have it written on a pillar. Hello!']]
    },
    mabel: {
      first: [['mabel', 'Mabel Gamp! Umbrellas for sun, for indoors, and for collecting. Those three are for collecting. That\'s why they\'re upside down.'],
              ['mabel', 'Tockwell\'s clock drinks twelve cups a day, six on each side, and it is VERY fussy. My umbrellas hold twelve, seven and five. All the water\'s in the big one.'],
              ['mabel', 'Pour one into another. It stops when one is empty or the other is full. I need six cups in the twelve, and six in the seven. I\'ve been at it since Tuesday.']],
      again: [['mabel', 'Six in the twelve, six in the seven, and none in the little one. How hard can it be? Very, it turns out.']], hint: [['mabel', 'From here, I\'d pour that one next.']], reset: [['mabel', 'All back in the big one. Don\'t worry, there\'s plenty more where that came from. Look up.']],
      won: [['mabel', 'Six and six! To the drop! I\'m going to stop holding my breath now.'], ['mabel', 'Funny thing, water. In this city it always knows exactly how much of it there ought to be.']], done: [['mabel', 'I\'ve gone back to selling the ordinary kind. They\'re sold out.']]
    },
    crane: {
      first: [['crane', 'Mind the cobbles. I did not. Three crates of books, and every one has slid off somewhere.'],
              ['crane', 'They must stand on the three straw mats, to dry. Give one a push and it will go. It will keep going. It stops when something stops it: a post, a crate, or the kerb.'],
              ['crane', 'I am a slow person. This is a fast yard. I would be grateful for the help.']],
      again: [['crane', 'A crate on each mat. Think of where it will stop, not where you would like it to.']], hint: [['crane', 'Stand there, where it is shining, and push that crate.']], reset: [['crane', 'Back where they slid to. I heard them go. It was a very literary noise.']],
      won: [['crane', 'Dry. Three crates, all dry. I may cry, which would spoil it.'], ['crane', 'Take a look at this map while it dries. Velmarrow, three hundred years old. The water is up to the windows. And over the Sunken Ward, somebody has inked a small crown with a keyhole in it.']], done: [['crane', 'I have put the old map in the window. People stop, and look at the crown, and then walk a little faster.']]
    },
    nib: {
      first: [['nib', 'Evening! Nib, lamplighter. I can\'t start my round till the Hour Yard says twelve, and it\'s got itself in a muddle.'],
              ['nib', '{trick} Each plate moves the clock on, or back. Start at the sun, wind the plates one after another, side by side, and finish at the moon.'],
              ['nib', 'The clock starts at twelve and it has to say twelve again at the end. Oh, and go over all three gold bells, or it won\'t strike. Wind the last plate again to take it back.']],
      again: [['nib', 'Sun to moon, over three bells, and twelve at the end. The lamps are waiting. Lamps are patient.']], hint: [['nib', 'I think I saw it go that way once. There, where it\'s shining.']], reset: [['nib', 'Whirr, clunk. Back to the sun with all of it.']],
      won: [['nib', 'Hark! Twelve! And it only goes and strikes it backwards. Ooc! Ooc!'], ['nib', 'Right, that\'s my round started. If you see a lamp out, it\'s because somebody said hello to me.']], done: [['nib', 'You can feel it through the plates, you know. Something turning, a long way down.']]
    }
  };
  for (k in W) ST[k] = W[k];
  ST.CARD.oldq = { title: 'The clocks and the water', line: '{name} measured the rain, saved the books, and set the Hour Yard to twelve. Somebody under the city is turning a key, once a day, and is never late.' };
})();
