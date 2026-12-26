/* Griffinwood: The Three Crests - js/adventure/story6.js : the Old Wood, the garden under it, and Applecross Hill. Adds to GW.AdvStory. */
(function () {
  'use strict';
  var ST = window.GW.AdvStory, k;
  Object.assign(ST.ITEMS, { hops: { name: 'Hopped without a splash', who: 'hush' }, acorns: { name: 'One last acorn', who: 'snail' }, threads: { name: 'Every lantern joined', who: 'head' }, mow: { name: 'A tidy lawn', who: 'warden' }, beds: { name: 'The flower picture', who: 'rosa' }, tiles: { name: 'Suns and moons', who: 'moth' }, baskets: { name: 'Eight picking baskets', who: 'hare' }, crow: { name: 'The last apple', who: 'crow' }, apples: { name: 'The golden apple', who: 'doz' } });
  ST.TRICK.forest = ST.TRICK.garden = ST.TRICK.orchard = {};
  Object.assign(ST.CAST, {
    sentinel: { area: 'forest', beast: 'fo-sentinel-idle', name: 'The Acorn Sentinel', role: 'On guard since autumn', at: [6, 13], face: 'down', chief: 'forest' },
    hush: { area: 'forest', beast: 'fo-hushling-idle', name: 'The Hushling', role: 'Keeper of quiet', at: [16, 10], face: 'down', item: 'hops' },
    snail: { area: 'forest', beast: 'fo-snail-idle', name: 'The Ruinback Snail', role: 'Moving house, slowly', at: [3, 19], face: 'right', item: 'acorns' },
    head: { area: 'forest', beast: 'fo-head', name: 'The Stone Head', role: 'Trying to remember', at: [19, 12], face: 'down', item: 'threads' },
    newt: { area: 'garden', beast: 'ga-newt-idle', name: 'The Fountain Newt', role: 'Looking after the fountain', at: [11, 8], face: 'down', chief: 'garden' },
    warden: { area: 'garden', beast: 'ga-warden-idle', name: 'The Moss Warden', role: 'Edges, lawns and hedges', at: [6, 9], face: 'right', item: 'mow' },
    rosa: { area: 'garden', beast: 'ga-statue', name: 'The Stone Gardener', role: 'Has not moved since the roses', at: [6, 14], face: 'right', item: 'beds' },
    moth: { area: 'garden', beast: 'ga-moth-idle', rate: 5, name: 'The Lantern Moth', role: 'Up all night', at: [15, 13], face: 'up', item: 'tiles' },
    hopkirk: { area: 'orchard', sheet: 'hopkirk', name: 'Mabel Hopkirk', role: 'Miller of Applecross Hill', at: [8, 9], face: 'down', chief: 'orchard' },
    hare: { area: 'orchard', beast: 'or-hare-idle', name: 'The Hill Hare', role: 'Faster than you', at: [12, 12], face: 'right', item: 'baskets' },
    crow: { area: 'orchard', beast: 'or-crow-idle', name: 'The Scrumping Crow', role: 'No regrets', at: [7, 15], face: 'right', item: 'crow' },
    doz: { area: 'orchard', beast: 'or-dormouse-nap-idle', rate: 1, name: 'The Dormouse', role: 'Usually asleep in the gears', at: [1, 8], face: 'right', item: 'apples' }
  });
  var W = {
    sentinel: {
      first: [['sentinel', 'Halt! Who goes... oh. You\'ve got a hat on. Hats are allowed. Carry on.'], ['sentinel', 'Acorn Sentinel. I guard the glade. It\'s just through those roots. I can\'t get in, you can\'t get in, NOBODY can get in. So it\'s going very well.'],
              ['sentinel', 'Only it wasn\'t always shut. The roots grew over the night that the big lantern went out. The whole wood\'s been half asleep ever since.'], ['sentinel', 'The Hushling, the snail and the old stone head were all there. Help them, and one of them might remember how it opens.']],
      again: [['sentinel', 'The Hushling, the snail and the stone head. Nothing to report. A leaf fell. I dealt with it.']],
      finale: [['sentinel', 'You\'ve woken them all up! Look, the fireflies are coming down to the lantern! I salute you. And you. And that beetle.'], ['head', 'Mmm. I remember now. It was never a wall. The roots were only... holding hands. So that nobody would be frightened in the dark.'], ['hush', 'Shh. Listen. They\'re letting go.'],
               ['snail', 'I say. There\'s a door at the back of the glade. I have been past this wood for nine years, and I never knew that there was a door.'], ['sentinel', 'A door means something ELSE to guard! This is the best day of my life. Off you go, {name}. I\'ll be out here, being vigilant.']],
      done: [['sentinel', 'All quiet. Not too quiet. Normal quiet. The door at the back of the glade is open, if you\'d like some more quiet.']]
    },
    hush: {
      first: [['hush', 'Shhh! You came through the leaves. Leaves are very loud. Please hop.'], ['hush', 'These are hopping stones. The number says how far you have to hop from that one. Not nearly that far. EXACTLY that far. In a straight line.'],
              ['hush', 'Start on the green stone. Finish on the gold one, at the far corner. If you get in a muddle, just step off at the edge.'], ['hush', 'Face the way you want to go, and hop. Quietly.']],
      again: [['hush', 'Shh. Green stone to gold stone. The number is how far. Face the way you want, and hop.']], hint: [['hush', 'I\'ll show you a little of the way. Softly.']], reset: [['hush', 'Shh. Just start again from the green one.']],
      won: [['hush', 'Not one splash! I nearly clapped. I didn\'t, of course.'], ['hush', 'It was so quiet, the night the lantern went out. Everybody was holding on to somebody. That\'s all I remember. Shh.']], done: [['hush', 'Shh. The trees are thinking. I believe they\'re thinking about you.']]
    },
    snail: {
      first: [['snail', 'Good afternoon. Do mind the tower. It is very old, and I am very slow.'], ['snail', 'I am moving house, and there are twelve acorns on my path. An acorn is a mountain to me. I should like them tidied. All but one. One is a nice view.'],
              ['snail', 'Hop an acorn over the one next to it, into a gap, and the one it hopped over goes into the pantry. Walk up behind it and give it a tap. It hops away from you.'], ['snail', 'Do think ahead. If they are all too far apart to hop, we shall have to begin again. I don\'t mind. I have nine years.']],
      again: [['snail', 'Hop them over each other until there is only one left. They hop away from where you stand.']], hint: [['snail', 'If I were quicker, I would hop that one. Stand on the bright spot.']], reset: [['snail', 'All twelve back again. Lovely. I had only just got used to the view.']],
      won: [['snail', 'One acorn! A perfect view. The person upstairs is waving a very small flag.'], ['snail', 'The night of the lantern? The roots came down past my window. They were not creeping. They were rather more... tucking us in.']], done: [['snail', 'I have moved nearly a foot since we met. It is all thanks to you.']]
    },
    head: {
      first: [['head', 'Mmmm.'], ['head', 'Hello. That was the whole of last week. I am trying to remember something. It is on the tip of my... I had a tongue, once.'], ['head', 'It was about these lanterns. The fireflies strung threads from one to another, and the whole wood lit up.'],
              ['head', 'Each lantern wants its own number of threads. They go straight across to the next lantern, one thread or two. They never cross. And in the end, all of the lanterns are joined together.'], ['head', 'Stand between two lanterns, and string a thread.']],
      again: [['head', 'The number is how many threads. One or two, straight across, never crossing, and all of them joined.']], hint: [['head', 'Mmm. That gap there. That rings a bell. I had ears, once.']], reset: [['head', 'All the threads are down. It happens to my thoughts, too.']],
      won: [['head', 'Oh. OH. There it is. All of them joined. That\'s what I was trying to remember. It wasn\'t a lantern at all. It was holding on.'], ['head', 'Mmm. That was my best thought in four hundred years. I shall have a little rest.']], done: [['head', 'Mmm. I have remembered my name. I shall tell you on Thursday.']]
    },
    newt: {
      first: [['newt', 'Oh! Oh, a visitor! Mind the step. There isn\'t a step. There was a step. I look after the fountain. It\'s dry.'], ['newt', 'This was the garden of the Great Hall, before the hall got sleepy and sat down in the earth. Everything in it stopped on the same night. I\'ve been waiting for a splash.'],
              ['newt', 'The Warden can\'t finish his lawn. The Stone Gardener has forgotten her flowers. And the Moth has mixed up the sun and the moon. How can water come up if it doesn\'t know what time it is?']],
      again: [['newt', 'The lawn, the flowers, and the suns and moons. I\'ll be here. On the rim. Hoping.']],
      finale: [['newt', 'The lawn\'s tidy, the flowers are out, and it\'s definitely today! Shh, listen. Down in the pipes. It\'s coming!'], ['newt', 'SPLASH! Oh, a splash! A real one! Look at it go!'], ['rosa', 'There. Now it all grows by itself. That was always the trick of it. You only have to begin.'],
               ['newt', 'Look in the water, {name}. That isn\'t our sky. It\'s a hill, with a windmill on it. And the windmill isn\'t moving.'], ['newt', 'That\'s where our water comes from! The mill on Applecross Hill pumps it. This is only what was left in the pipes. Somebody ought to go and wake the mill up.']],
      done: [['newt', 'Splash. I never get tired of it. Splash. The apple cart on the Quay goes up to the windmill, if you\'re going.']]
    },
    warden: {
      first: [['warden', 'Hrrm. Feet. Whose feet are those? Feet are how lawns get spoiled. Hrrm. Unless they\'re careful feet.'], ['warden', 'This lawn wants cutting. Walk on a tuft and it\'s cut. Every tuft, once each. Nobody treads on cut grass. It bruises.'],
              ['warden', 'Start at the marked corner, by the fountain. Work out your way before you go. If you get stuck, start again, and it\'ll all spring back up. It\'s that sort of grass.']],
      again: [['warden', 'Every tuft once, starting at the marked corner. No treading on the cut bits. Hrrm.']], hint: [['warden', 'I\'d set off like this. Hrrm. Then you\'re on your own. Ask again, and I\'ll show you a bit further.']], reset: [['warden', 'It\'s all sprung up. It does that.']],
      won: [['warden', 'Hrrm. HRRM. Every tuft. Straight edges. I\'m not crying. It\'s dew.'], ['warden', 'Three hundred years I\'ve been meaning to finish that. I kept having to walk back over it.']], done: [['warden', 'I just stand here and look at it. Hrrm. You may stand here and look at it too.']]
    },
    rosa: {
      first: [['rosa', 'You may water me if you like. Everyone does.'], ['rosa', 'I planted a picture in this bed. It was only ever for people in the hall, looking down. Now I\'m stone, and I can\'t bend to see what it was.'],
              ['rosa', 'I do remember the numbers. Beside each row, and above each column: how many flowers grow together, in order. "One, one" means one flower, then a gap, then one flower.'], ['rosa', 'Stand in the bed, and plant a flower or lift one. When all the numbers are happy, you\'ll see it.']],
      again: [['rosa', 'The numbers say how many flowers stand together in that line. A number goes gold when its line is right.']], hint: [['rosa', 'I have a feeling in my elbow about that spot.']], reset: [['rosa', 'All lifted. Back to good plain earth.']],
      won: [['rosa', 'A toadstool. It was a TOADSTOOL. I thought it would be something grand.'], ['rosa', 'No. I remember. The smallest child in the hall asked for it. It\'s just right.']], done: [['rosa', 'There\'s an egg in my hat. It hatched. Now there\'s a very small bird in my hat, and it has views on worms.']]
    },
    moth: {
      first: [['moth', 'Is it night? Is it day? I flew up to ask the sky, and I bumped into a tree. It\'s these tiles! Somebody\'s mixed them all up!'], ['moth', 'There are suns and there are moons. Every row wants three suns and three moons. So does every column.'],
              ['moth', 'And never three the same, side by side! Three suns in a row is much too hot. Three moons, and I can\'t find my socks.'], ['moth', 'The dark tiles are stuck fast, so they must be right. Step on the others and turn them over.']],
      again: [['moth', 'Three suns and three moons in every line, and never three the same side by side!']], hint: [['moth', 'That one! I\'m nearly sure! I\'m a moth, though.']], reset: [['moth', 'All blank! Now it isn\'t any time at all!']],
      won: [['moth', 'Sun, moon, sun, moon! It\'s TODAY! I knew it was going to be today!'], ['moth', 'I can go to bed now. Or get up. Whichever one it is that I do.']], done: [['moth', 'I looked at your lantern, and then I looked at the moon. The moon\'s nice, but it never says hello.']]
    }
  };
  Object.assign(W, {
    hopkirk: {
      first: [['hopkirk', 'Oh, hello, pet! Mind the flour. Mind the cat. Mind everything, really. Mabel Hopkirk. That\'s my mill, and that\'s her not turning.'], ['hopkirk', 'She\'s all set! Sails out, brake off, good breeze. But a mill wants a hill that\'s pulling together, and just look at this lot.'],
              ['hopkirk', 'The hare won\'t set out the picking baskets. The crow won\'t stop playing for apples. And the dormouse has come out of my gears in a fret over a golden apple.'], ['hopkirk', 'Sort those three out, and I\'d bet my best hat that she turns.']],
      again: [['hopkirk', 'The hare, the crow and the dormouse, pet. Then we\'ll see about these sails.']],
      finale: [['hopkirk', 'Baskets out, crow quiet, dormouse smiling. Hush a moment. Can you feel that?'], ['hopkirk', 'She\'s TURNING! Look at her go! Oh, you beautiful stubborn old thing!'], ['hare', 'Shadows! Look, the sails have got shadows! I shall race every one of them! I\'m winning already!'],
               ['doz', 'It hums. When she turns, the gears hum. That\'s the only reason that I sleep in there.'], ['hopkirk', 'Do you hear that gurgle? That\'s the water, going down under the hill to the old garden. My gran used to say, "The mill turns, the garden wakes, and the wood lights up." I thought it was a rhyme.'],
               ['hopkirk', 'It was INSTRUCTIONS. They all went to sleep on the same night, pet, because the mill stopped. One tired night, and nobody to say good morning. Well. Good morning, everybody.'], ['hopkirk', 'Apple cake by Thursday. You\'ll want a slice. Everyone wants a slice.']],
      done: [['hopkirk', 'Listen to her, turning like she\'s twenty again. I could kiss you. I won\'t. I\'m covered in flour.']]
    },
    hare: {
      first: [['hare', 'You\'re slow. That\'s all right. Most people are. I\'ve run round this hill four times since you said hello.'], ['hare', 'Mabel wants a picking basket for every one of these eight little trees. Right beside its tree, not cornerways. One tree, one basket.'],
              ['hare', 'But no basket can touch another basket. Not even at the corners! I trip over them. The numbers say how many baskets go in that row or column.'], ['hare', 'I\'d do it myself, but I\'d have to stop.']],
      again: [['hare', 'One basket beside every tree, none of them touching, not even corners. The numbers count each line. Quick, quick!']], hint: [['hare', 'I ran past there twice, and I thought, "Basket."']], reset: [['hare', 'All cleared! That took me no time at all.']],
      won: [['hare', 'Eight baskets, and a clear run in between! Watch this. Did you see it? I went round. You blinked.'], ['hare', 'All it needs now is something worth racing. The sails used to throw lovely long shadows.']], done: [['hare', 'I\'ve beaten the shadows nine hundred and four times. They\'re getting tired. I can tell.']]
    },
    crow: {
      first: [['crow', 'Caw. You have the look of somebody who enjoys losing.'], ['crow', 'Three heaps of apples. On your turn, take as many as you like, but only from ONE heap. Then it\'s my turn. Whoever takes the very last apple wins.'],
              ['crow', 'You may go first. I\'m generous. Take your apples, then knock on the stump when you\'ve finished.'], ['crow', 'I should mention that I don\'t make mistakes. Caw.']],
      again: [['crow', 'Take from one heap, as many as you like. Knock on the stump. The last apple wins. Caw.']], hint: [['crow', '...']], reset: [['crow', 'Fresh heaps. Fresh hope. Caw.']],
      won: [['crow', 'Caw?'], ['crow', 'You took the last one. Nobody takes the last one. I ALWAYS take the last one.'], ['crow', 'Leave me heaps that balance, was it? Very well. You may have the apples. It seems to be a gift. I feel strange.']], done: [['crow', 'Caw. I\'ve polished you an apple. It\'s not a loan. Tell nobody.']]
    },
    doz: {
      first: [['doz', 'Mmf? Is it spring? No? Then why am I awake? Oh. Yes. The apple.'], ['doz', 'Old Pippin grew one golden apple. I painted it red so that the crow wouldn\'t take it. And now I can\'t tell which one it is.'],
              ['doz', 'It doesn\'t weigh the same as the others. It\'s a little bit heavier. Or a little bit lighter. I was very sleepy.'], ['doz', 'Put apples on the scales, the same number on each side, and weigh them. Mabel says three goes, and then she wants her scales back.'], ['doz', 'After that, tell me which apple it is, and whether it\'s heavy or light. Zzz. No. I\'m awake.']],
      again: [['doz', 'Nine apples, and one is golden underneath. Three weighings. Then tell me which, and if it\'s heavy or light.']], hint: [['doz', '...']], reset: [['doz', 'I\'ve muddled them all up again. Sorry. It might be a different one now.']],
      won: [['doz', 'That\'s it! Look, it\'s gold under the paint! You\'re so clever. I\'m so tired.'], ['doz', 'It isn\'t for eating. You put it in the middle of the big gear, and it hums. Then everybody has nice dreams.']], done: [['doz', 'Zzz. Hm? Oh, it\'s you. Lovely. Zzz.']]
    }
  });
  for (k in W) ST[k] = W[k];
  ST.CARD.orchard = { title: 'Good morning, everybody', line: '{name} found the golden apple, beat the crow, and set the mill on Applecross Hill turning. The mill turns, the garden wakes, and the wood lights up.' };
  ST.CARD.forest = { title: 'Holding hands in the dark', line: '{name} hopped without a splash, tidied eleven acorns, and joined up every lantern in the wood. The roots have let go, and there is a door behind them.' };
  ST.CARD.garden = { title: 'A splash', line: '{name} cut a three-hundred-year-old lawn, planted a toadstool out of flowers, and put the sun and the moon back in order. The fountain is running, for now.' };
})();
