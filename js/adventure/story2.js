/* Griffinwood: The Three Crests - js/adventure/story2.js
 * The words of the three later chapters. Data only, same shape as story.js: {name} is the hero, {tool} the tool, {trick} how that tool does this chapter's trick.
 * CAST: where people stand. `item` is the puzzle they look after, `chief` the chapter they open and close.
 */
(function () {
  'use strict';
  var ST = window.GW.AdvStory, k;
  ST.ITEMS = {
    candle: { name: 'Light in the hall', who: 'barnaby' }, supper: { name: 'Supper in order', who: 'hettie' }, star: { name: 'Moonlight in the tower', who: 'orsolya' },
    wheel: { name: 'The bridge is down', who: 'dunstan' }, goose: { name: 'Three settled geese', who: 'hattie' }, garland: { name: 'The garland is up', who: 'ottilie' },
    echo: { name: 'A well-behaved echo', who: 'idris' }, rune: { name: 'Riddles answered', who: 'quillon' }, book: { name: 'A tidy shelf', who: 'wenna' }
  };
  ST.TRICK = {
    castle: { name: 'Kindle', staff: 'Your staff can carry a flame in its lantern.', bow: 'Your bow can carry a flame on an arrow, and light a candle from a few steps off.', hammer: 'Your hammer can carry a flame on its head. Nobody is sure how.', flute: 'Your flute can hum a flame along, and light a candle from a few steps off.' },
    quay: { name: 'Gust', staff: 'One sweep of the staff makes a breeze, and off a goose goes.', bow: 'A ribbon arrow whistles past, and off a goose goes.', hammer: 'Thump the ground beside a goose, and off it goes.', flute: 'Geese love a flute. Play, and one comes running toward you.' },
    academy: { name: 'Echo', staff: 'Raise the staff in the looking-glass ring and your echo steps out.', bow: 'Pluck the bowstring in the looking-glass ring and your echo steps out.', hammer: 'Tap the looking-glass ring and your echo steps out.', flute: 'Play one note in the looking-glass ring and your echo steps out.' }
  };
  ST.CAST = {
    maelis:  { area: 'royal', name: 'Queen Maelis', role: 'Queen of Griffinwood', at: [2, 1], face: 'down', chief: 'castle' },
    tobiah:  { area: 'royal', name: 'King Tobiah', role: 'King of Griffinwood', at: [4, 1], face: 'down' },
    barnaby: { area: 'royal', name: 'Barnaby Crane', role: 'Royal Steward', at: [8, 1], face: 'down', item: 'candle' },
    hettie:  { area: 'kitchen', name: 'Mistress Hettie', role: 'Royal Cook', at: [5, 2], face: 'down', item: 'supper' },
    'pim-alder': { area: 'kitchen', name: 'Pim', role: 'Scullery boy', at: [9, 4], face: 'left' },
    orsolya: { area: 'tower', name: 'Lady Orsolya', role: 'Stargazer', at: [1, 4], face: 'right', item: 'star' },
    dunstan: { area: 'village', name: 'Dunstan', role: 'Drawbridge keeper', at: [12, 2], face: 'down', item: 'wheel', look: { style: 'knit', hat: 0x3a4a6a, coat: 0x6a4a7a, skin: 0xe4b68e, hair: 0xa9a9b6, accent: 0xf2b83c, pants: 0x3a3a4a, shoe: 0x3a2a24 } },
    maudie:  { area: 'quay', name: 'Maudie Marl', role: 'Net-mender', at: [13, 5], face: 'down', chief: 'quay', look: { style: 'sun', hat: 0x8a6a4a, coat: 0x6a7a9a, skin: 0xe8b890, hair: 0xd8d4d0, accent: 0xd9483f, glove: 0xc8a070, shoe: 0x5a4030 } },
    hattie:  { area: 'quay', name: 'Hattie Brake', role: 'The farmer\'s daughter', at: [21, 17], face: 'left', item: 'goose', look: { style: 'cap', hat: 0x3aa69c, coat: 0xd9483f, skin: 0xe2ac7e, hair: 0xb4581e, accent: 0xecd078, pants: 0x3f6cc0, shoe: 0x6b4126 } },
    ottilie: { area: 'quay', name: 'Ottilie', role: 'Head of decorations', at: [14, 13], face: 'right', item: 'garland', look: { style: 'cap', hat: 0xd9483f, coat: 0xecd078, skin: 0xe2ac7e, hair: 0x5a3a24, accent: 0x3aa69c, pants: 0x3f6cc0, shoe: 0x8a5a38 } },
    corwin:  { area: 'quay', name: 'Corwin Tupper', role: 'Fisherman', at: [4, 7], face: 'left', look: { style: 'souwester', hat: 0x2f6f78, coat: 0xc8643c, skin: 0xcb8e62, hair: 0x5a3a24, accent: 0xf2c232, sleeve: 0xece0c4, pants: 0x3f4b60, shoe: 0x2a3a30 } },
    orla:    { area: 'hall', name: 'Orla Fenwick', role: 'Headmistress', at: [2, 3], face: 'down', chief: 'academy' },
    wenna:   { area: 'library', name: 'Archivist Wenna', role: 'Keeper of the library', at: [5, 1], face: 'down', item: 'book' },
    idris:   { area: 'charms', room: 'cls-ch-t', name: 'Professor Idris', role: 'Charms', at: [2, 2], face: 'down', item: 'echo' },
    nia:     { area: 'charms', room: 'cls-ch-3', name: 'Nia', role: 'Charms student', at: [8, 1], face: 'down' },
    quillon: { area: 'runes', room: 'cls-ru-t', name: 'Professor Quillon', role: 'Runes and riddles', at: [2, 3], face: 'down', item: 'rune' },
    odo:     { area: 'runes', room: 'cls-ru-2', name: 'Odo', role: 'Runes student', at: [8, 1], face: 'down' }
  };
  ST.openWays = [['knight', 'Three ways are open to you now, {name}. Supper is through the gate behind me. Dunstan could use a hand at the side gate. And the Academy doors are on the west wall.']];
  var W = {
    // ------------------------------------------------------------ chapter two: inside the castle
    maelis: {
      first: [['maelis', 'You must be {name}. Welcome! You opened my gate, and I had a speech ready, and now I can\'t read it because the hall is dark.'],
              ['maelis', 'The great wind that put the crests to sleep blew through here too. No candles, no moonlight in the tower, and Hettie\'s kitchen is in a state.'],
              ['maelis', 'Barnaby is by the hearth, the kitchen is through the door behind me, and the tower stair is at the far corner. Would you? I am very hungry and very grateful.']],
      again: [['maelis', 'Candles, kitchen, tower. Any order you like. I shall practice my speech in the dark.']],
      finale: [['maelis', 'Light in the hall, moonlight in the tower, and is that soup? Everybody, sit! Sit anywhere! Tobiah, not there.'],
               ['tobiah', 'I was going to say a few words.'], ['maelis', 'You were going to eat a bread roll.'],
               ['maelis', 'To {name}, who came by boat this morning and has been useful ever since. Happy Homecoming.']],
      done: [['maelis', 'There is a place at this table with your name on it, {name}. I mean that. Barnaby made a little card.']]
    },
    tobiah: { first: [['tobiah', 'I offered to help. I was given the job of standing here. I believe I am doing it well.']], again: [['tobiah', 'If you see a bread roll, you did not see me look at it.']], done: [['tobiah', 'Best Homecoming in years. I had the fish last. Nobody has asked me why.']] },
    barnaby: {
      first: [['barnaby', 'Five candle stands and not a spark between them. The hearth is still going, thank goodness.'],
              ['barnaby', '{trick} Take one from the hearth and carry it to a stand. It lasts about eight steps, so once a stand is lit, use it to go further.'],
              ['barnaby', 'And mind the draughts, where the floor shimmers. One puff and you\'ll be walking back.']],
      again: [['barnaby', 'How is the candle-lighting?']],
      hint: [['barnaby', 'I would take a flame from the one that\'s sparkling, and carry it to the one with the ring.']],
      won: [['barnaby', 'All five! I can see the silver. I can see it needs polishing. Oh, this is wonderful.']],
      done: [['barnaby', 'I have counted the candles twice, for pleasure.']]
    },
    hettie: {
      first: [['hettie', 'Mind the floor, it\'s mostly flour! The wind mixed up my serving order, and supper can\'t go out in a muddle.'],
              ['hettie', 'Five dishes, five stands, first course at this end by the barrels. Now, what I remember is this.'],
              ['hettie', 'The pie goes right in the middle. The fish must not sit beside the pie; they\'ve quarreled.'],
              ['hettie', 'The bread goes right next to the soup. And the soup goes out before the bread, and before the fish.']],
      again: [['hettie', 'Pie in the middle. Fish not beside the pie. Bread right next to the soup. Soup before the bread, and before the fish.']],
      hint: [['hettie', 'Let me see...']],
      right: ['the pie is right', 'the fish is keeping its distance', 'the bread and soup are neighbors', 'the soup goes out early enough'],
      wrong: ['the pie wants the middle', 'the fish is too near the pie', 'the bread belongs beside the soup', 'the soup should go sooner'],
      won: [['hettie', 'That\'s it! That\'s the order! Pim, plates! Not those plates! {name}, you are a marvel and you may lick a spoon.']],
      done: [['hettie', 'Out they go, and in the right order for once. Don\'t tell the fish it went last.']]
    },
    'pim-alder': { first: [['pim-alder', 'I\'ve washed that pot four times. It isn\'t dirty. I just like how it echoes.']], again: [['pim-alder', 'Hettie says a good supper is mostly about what goes next to what.']], done: [['pim-alder', 'I carried the cake! All the way! It leaned, but it didn\'t fall!']] },
    orsolya: {
      first: [['orsolya', 'Hush, the moon\'s awake. This lantern catches moonlight and sends it round the room, or it did, until the wind turned all my mirrors.'],
              ['orsolya', 'Tap a mirror with your {tool} and it leans the other way. The light must touch all three star glasses in one go.'],
              ['orsolya', 'Then the Queen gets her moonlight, and I get to say I helped.']],
      again: [['orsolya', 'How is my moonbeam?']], hint: [['orsolya', 'If I were a moonbeam, I\'d want that mirror the other way round.']],
      won: [['orsolya', 'All three stars! It\'s running right down the stairs into the hall. Oh, {name}, look at it.']],
      done: [['orsolya', 'On a clear night you can see your boat from here. I waved at it. I hope you don\'t mind.']]
    },
    // ------------------------------------------------------------ chapter three: the drawbridge and the Quay
    dunstan: {
      first: [['dunstan', 'Dunstan. I keep the drawbridge. Just now it\'s keeping me. The windlass slipped in the wind and the bridge is stuck up.'],
              ['dunstan', 'Three wheels, each with one red spoke, and all three red spokes must point straight up. The trouble is, they\'re geared together.'],
              ['dunstan', 'Turn the left one and the middle comes with it. Same for the right one. Turn the middle and they all go. Give them a nudge with that {tool}.']],
      again: [['dunstan', 'How are the wheels turning?']], hint: [['dunstan', 'My hands say that one next. My hands are usually right.']],
      won: [['dunstan', 'Clank, clank, clank! Hear that? Best sound in the world. She\'s coming down. Off you go through the side gate, {name}.']],
      done: [['dunstan', 'The bridge will stay down as long as you like. Say hello to the Quay for me. I live there, but still.']]
    },
    maudie: {
      first: [['maudie', 'Somebody\'s come over the bridge! We\'ve been cut off all night with the fair only hours away. Maudie Marl. I mend nets and mind everybody\'s business.'],
              ['maudie', 'Two things to put right. Hattie\'s geese are out on the green, past the farm. And little Ottilie can\'t get her garland up, just this side of them.'],
              ['maudie', 'See to those and we\'ll have ourselves a Boat Fair.']],
      again: [['maudie', 'Geese on the green, garland on the posts. Follow the lane down past the cabbages.']],
      finale: [['maudie', 'Bridge down, geese sat, garland up. I\'ve seen this fair forty times and I don\'t think it ever looked so well.'],
               ['ottilie', 'I did the garland! {name} walked it, but I did the pointing!'], ['maudie', 'Ring the bell, somebody! The Boat Fair is open!']],
      done: [['maudie', 'You\'ve salt on your boots now, {name}. That makes you one of ours.']]
    },
    corwin: { first: [['corwin', 'Caught a boot this morning. Good boot. If I catch the other one I\'m set for winter.']], again: [['corwin', 'Geese run straight till something stops them. So do I, come to think of it.']], done: [['corwin', 'Fair day! I\'ve scrubbed the boat. Both the bits you can see.']] },
    hattie: {
      first: [['hattie', 'Oh good, a grown-up! Or somebody, anyway. Three of our geese got out and they won\'t sit down.'],
              ['hattie', '{trick} It goes in a straight line and doesn\'t stop until something\'s in the way. Hay will do. So will another goose.'],
              ['hattie', 'If one runs into a nest, it sits. They can\'t help it. Three geese, three nests!']],
      again: [['hattie', 'Are they sitting yet?']], hint: [['hattie', 'Stand where it\'s sparkling, and try the goose with the ring!']],
      stuck: [['hattie', 'Uh-oh, that\'s a goose jam. I\'ll put them back where they started. I\'ve got corn.']], reset: [['hattie', 'There! Back where they were. They think it\'s a game.']],
      won: [['hattie', 'They\'re all sitting! All three! Dad said it couldn\'t be done before Tuesday!']],
      done: [['hattie', 'That one\'s Gertrude, that one\'s Biscuit, and that one bites.']]
    },
    ottilie: {
      first: [['ottilie', 'I\'m in charge of decorations. I\'m seven. The garland has to go round every single post, and it\'s all one string!'],
              ['ottilie', 'Start at the post with the gold cap and walk. Every post you walk over gets tied. You can\'t use one twice, or it knots.'],
              ['ottilie', 'If you go wrong, just walk back along the string and it comes undone.']],
      again: [['ottilie', 'Is it on all the posts yet?']], hint: [['ottilie', 'That post next! The sparkly one! If it\'s the wrong way back there, wind it in a bit first.']], reset: [['ottilie', 'I rolled it all up again. I\'m very good at rolling.']],
      won: [['ottilie', 'Every post! One string! It\'s the best garland there has ever been and I was in charge of it!']],
      done: [['ottilie', 'When I\'m eight I\'m going to be in charge of the bridge.']]
    },
    // ------------------------------------------------------------ chapter four: the Academy
    orla: {
      first: [['orla', 'Ah, our new student. Orla Fenwick, headmistress. No, you didn\'t apply. The Academy noticed you mending things and applied to you.'],
              ['orla', 'Your first day has three lessons: Charms, Runes, and an errand in the library. The doors are marked along this hall.'],
              ['orla', 'Take them in any order. Everyone gets lost on the first day. It\'s on the timetable.']],
      again: [['orla', 'Charms, Runes, library. If a staircase offers you a shortcut, be polite and decline.']],
      finale: [['orla', 'Students, a moment. {name} taught an echo some manners, answered five riddles and put a shelf in order, all before tea.'],
               ['orla', 'It took me until my second year to manage the shelf. Stand up straight. There.'],
               ['orla', 'This scarf is yours, and so is a desk, a peg and a slightly haunted locker. Welcome to Griffinwood Academy.']],
      done: [['orla', 'Your locker has asked after you. I told it you were out having adventures.']]
    },
    idris: {
      first: [['idris', 'Come in, mind the teacups, they\'re floating. Today: echoes. {trick}'],
              ['idris', 'Your echo does everything you do, but in a looking-glass. You go left, it goes right. Up and down are the same for both.'],
              ['idris', 'Stand on one star while your echo stands on the other, both at once. If you fall out of step, let a stack of books hold one of you still.']],
      again: [['idris', 'And how is your echo behaving?']], hint: [['idris', 'Watch the floor. I\'ll light the next few steps for you.']], reset: [['idris', 'Back to the ring, both of you.']],
      won: [['idris', 'In step at last! Beautifully done. You may keep the echo, but it must do its own homework.']],
      done: [['idris', 'Your echo waved at me this morning. You were not there. Do look into that.']]
    },
    nia: { first: [['nia', 'My echo and I got stuck behind the books for a whole lesson. Turns out getting stuck is how you fix it.']], again: [['nia', 'If only one of you is against the books, the other one can catch up.']], done: [['nia', 'You did it on your first day? Mine still walks into doors.']] },
    quillon: {
      first: [['quillon', 'Sit, stand, hover, as you prefer. Six stones, five riddles. I ask, you tap the answer with your {tool}.'],
              ['quillon', 'One stone answers nothing at all. It is only here for the company.']],
      ask: { candle: [['quillon', 'I am tall when I am young and short when I am old, and I cry the whole time I shine. What am I?']],
             map: [['quillon', 'I have forests with no trees, lakes with no water, and roads nobody has ever walked. What am I?']],
             shadow: [['quillon', 'I copy you all day and never make a sound. Blow out the light and I am gone. What am I?']],
             river: [['quillon', 'I have a mouth and never eat, a bed and never sleep, and I am always leaving. What am I?']],
             echo: [['quillon', 'I have no voice until you use yours, and I always get the last word. What am I?']] },
      right: [['quillon', 'Correct. Next.']], wrong: [['quillon', 'A lovely answer to some other riddle. Try again.']],
      hint: { candle: [['quillon', 'You carried its flame about if you have been to supper at the castle. Wax. I have said too much.']], map: [['quillon', 'You would unfold me if you were lost.']], shadow: [['quillon', 'Look down at your feet on a sunny day.']], river: [['quillon', 'Boats are very fond of me.']], echo: [['quillon', 'Shout into a well and see who answers.']] },
      won: [['quillon', 'Five of five. The sixth stone is a key, by the way. It opens nothing. That is the joke. I have waited years to tell somebody.']],
      done: [['quillon', 'What has hands but cannot clap? A clock. That one is free.']]
    },
    odo: { first: [['odo', 'He asks the same five every year. I still get the river wrong. I always say soup.']], again: [['odo', 'Take your time. The stones don\'t mind. One of them is asleep.']], done: [['odo', 'So it was a river! That does make more sense than soup.']] },
    wenna: {
      first: [['wenna', 'Softly, please. These five volumes have gone up in the wrong order and they are being stubborn about it.'],
              ['wenna', 'They only move together. Tap a book, and every book from the far end down to that one turns round and swaps ends.'],
              ['wenna', 'I need them one to five, with volume one at the far end, under the window.']],
      again: [['wenna', 'How is my shelf?']], hint: [['wenna', 'Tap that one. Trust the process. It gets worse before it gets better, like most books.']],
      won: [['wenna', 'One, two, three, four, five. Oh, that is satisfying. Come and stand here and just look at it with me.']],
      done: [['wenna', 'You may borrow anything you like. Bring it back in the same number of pieces.']]
    }
  };
  for (k in W) ST[k] = W[k];
  // what the villagers say once the gate is open
  ST.child.ended = [['child', 'You opened it! And now there\'s the castle AND the side gate AND the Academy to go in! I would start with the one that has supper.']];
  ST.knight.ended = [['knight', 'An open door. The finest sight a doorkeeper can see. Supper is straight through, the side gate is along the wall, and the Academy is on the west side.']];
  ST.CARD = {
    castle: { title: 'Supper is served', line: '{name} lit the hall, set the table straight and brought the moonlight in.' },
    quay: { title: 'The Boat Fair is open', line: '{name} lowered the bridge, sat three geese down and tied one very long garland.' },
    academy: { title: 'A desk of your own', line: '{name} came for one day and was given a scarf, a peg and a slightly haunted locker.' },
    all: { title: 'Home', line: 'The crests are awake, supper was hot, the bridge is down and the Academy has your name on a locker. {name} came by boat, and stayed.' }
  };
})();
