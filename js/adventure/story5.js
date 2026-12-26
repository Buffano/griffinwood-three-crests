/* Griffinwood: The Three Crests - js/adventure/story5.js : Cathedral Heights, the Crown and the Sunken Ward. Adds to GW.AdvStory. */
(function () {
  'use strict';
  var ST = window.GW.AdvStory, k;
  Object.assign(ST.ITEMS, { choir: { name: 'The choir, low to high', who: 'viola' }, bells: { name: 'Five bells up', who: 'toll' }, roses: { name: 'Six content roses', who: 'ambrose' }, guard: { name: 'The changing of the guard', who: 'stern' }, mosaic: { name: 'The keyhole mosaic', who: 'jun' }, guests: { name: 'Four dry guests', who: 'rook' }, rafts: { name: 'The ferry is free', who: 'drizzle' }, crabs: { name: 'Not one crab woken', who: 'hob' }, door: { name: 'The sea door', who: 'mari' } });
  ST.TRICK.heights = { staff: 'Tap the rope with your staff and it swings to your hand.', bow: 'Hook the rope with your bow and pull.', hammer: 'Loop the rope on your hammer and pull.', flute: 'Tuck your flute away and pull with both hands.' };
  Object.assign(ST.CAST, {
    folio: { area: 'heights', name: 'Folio Ashgrove', role: 'Archivist', at: [20, 11], face: 'down', chief: 'heights' },
    viola: { area: 'heights', name: 'Viola Peal', role: 'Choirmistress, the Damp Choir', at: [14, 9], face: 'left', item: 'choir' },
    toll: { area: 'heights', name: 'Bartholomew Toll', role: 'The bell-keeper', at: [18, 5], face: 'down', item: 'bells' },
    ambrose: { area: 'heights', sheet: 'sing1', name: 'Ambrose', role: 'Tenor, and roses', at: [6, 16], face: 'right', item: 'roses' },
    duchess: { area: 'crown', name: 'The Duchess', role: 'Keeper of a good deal', at: [12, 6], face: 'down', chief: 'crown' },
    stern: { area: 'crown', name: 'Captain Sternwater', role: 'The Palace Guard', at: [12, 12], face: 'down', item: 'guard' },
    jun: { area: 'crown', name: 'Juniper Mossbottom', role: 'Head gardener', at: [6, 17], face: 'right', item: 'mosaic' },
    rook: { area: 'crown', sheet: 'g2', name: 'Guardswoman Rook', role: 'Minding the umbrella', at: [16, 11], face: 'left', item: 'guests' },
    drizzle: { area: 'sunken', sheet: 'wenna', name: 'Captain Wenna Drizzle', role: 'Skipper of the rain ferry', at: [20, 11], face: 'right', item: 'rafts' },
    hob: { area: 'sunken', name: 'Old Hob Lowtide', role: 'Lock-keeper', at: [5, 18], face: 'right', item: 'crabs' },
    mari: { area: 'sunken', name: 'Marigold Fathom', role: 'Diver, polisher of lights', at: [12, 3], face: 'right', item: 'door' },
    keeper: { area: 'sunken', name: 'The Duchess', role: 'Keeper of the Level', at: [14, 11], face: 'down', chief: 'sunken', look: { id: 'keeper', style: 'crown', hat: 0xe0bc54, coat: 0x6a3a8a, skin: 0xf0d0b8, hair: 0x2a1a2a, accent: 0xe0bc54, sleeve: 0x6a3a8a, pants: 0x4a2a5a, shoe: 0x2a1a2a } }
  });
  ST.CAST.ondine.look = { id: 'ondine', style: 'beret', hat: 0x2a3a6a, coat: 0x3a5a9a, skin: 0xe8c0a0, hair: 0x6a3a2a, accent: 0xc89a34, sleeve: 0x3a5a9a, pants: 0x2a2a3a, shoe: 0x1a1a24 };   // speaks at the end, a long way from the canal
  var W = {
    // ------------------------------------------------ Cathedral Heights
    folio: {
      first: [['folio', 'Ah. Ink, umbrellas, and a small amount of clock. You have come up from the Old Quarter. Folio Ashgrove, archivist. I know everything by its smell.'],
              ['folio', 'You want to know about the water. It is all in the ledger. The ledger is under three locks, and each lock belongs to somebody who has lost patience with it.'],
              ['folio', 'Viola Peal, by the stairs. Bartholomew Toll, up by the tower. And Ambrose, with the roses, on the square below. Help them, and they will each remember where they put their key.']],
      again: [['folio', 'The choir, the bells and the roses. Then the ledger. It smells of three hundred years.']],
      finale: [['folio', 'Three keys. Click. Click. Clunk. There.'], ['folio', 'This pillar is where the water once came to. Above the pews, {name}. "THE YEAR THE RAIN AGREED."'], ['folio', 'And here is every Duchess since. Each one is called "Keeper of the Level". Each one signs in the same place, in the same words.'], ['folio', '"Key: kept." Three hundred years of it. "Key: kept. Key: kept. Key: kept." And then, last week, look. "Key: kept. Very tired."']],
      done: [['folio', 'If a Duchess is very tired, somebody ought to go and ask her how she is. The road over the rooftops goes to the palace.']]
    },
    viola: {
      first: [['viola', 'From the top, everyone! No, the OTHER top. Oh, hello. Viola Peal, the Damp Choir. My front row will not stand in order.'],
              ['viola', 'Six frogs, lowest voice on the left, highest on the right. One to six. But they\'re a choir. They only move together.'],
              ['viola', 'Speak to any frog, and everybody from the left end up to that one turns round as one. So the last shall be first. Can you sort them out?']],
      again: [['viola', 'Low to high, left to right. They turn round from the left end, up to whoever you speak to.']], hint: [['viola', 'I\'d have a word with that one.']], reset: [['viola', 'Back to how they shuffled in. Honestly.']],
      won: [['viola', 'La, la, la, la, la, LA! In order! We may actually finish a song this year.'], ['viola', 'Now where will we be? At the end, I suppose. Lovely. Here\'s Folio\'s key. It was in my hymn book, marking the place where we stop.']], done: [['viola', 'We\'ve started learning the second half. It\'s mostly the word "drip".']]
    },
    toll: {
      first: [['toll', 'EH? The bells? They\'re practising! Five of them, small to big, and I want them all UP, ready to ring in the hour.'],
              ['toll', '{trick} The little one, on the left, always goes. The rest are particular.'],
              ['toll', 'A bell will only move, up OR down, when the one just before it is up and everything before THAT is down. I didn\'t make the rule. The rule made me.']],
      again: [['toll', 'All five up! A bell moves only if the one before it is up, and all the ones before that are down. Except the little one. Does what it likes.']], hint: [['toll', 'EH? That one next, I should think.']], reset: [['toll', 'Down they come! That\'s how I found them this morning.']],
      won: [['toll', 'All five! Hark at that! BONG! That\'s the first time they\'ve been right since the year the rain agreed!'], ['toll', 'You know, when I ring the low one, something under the canal rings back. I\'ve never told anyone. EH? Oh, the key. It\'s in my hat.']], done: [['toll', 'Four notes, from under the water, at midnight. Regular as anything. Somebody down there keeps good time.']]
    },
    ambrose: {
      first: [['ambrose', 'La la... oh, hello! Ambrose. Tenor. Also roses. The choir\'s for my voice and the roses are for my nerves.'],
              ['ambrose', 'Six pots, and this bed is six by six. They\'re terribly proud. If one rose can see another, along a row, down a column, or corner to corner, they both sulk.'],
              ['ambrose', 'So: six roses, and not one in sight of any other. And nothing goes in a puddle. I\'ve been moving them about since the spring.']],
      again: [['ambrose', 'Stand on a bed and put a rose down, or pick one up again. Nobody in sight of anybody.']], hint: [['ambrose', 'I have a feeling about that spot.']], reset: [['ambrose', 'All six back in the barrow. They\'re muttering.']],
      won: [['ambrose', 'Look at them! Every one thinks it\'s the only rose in Velmarrow. Bliss.'], ['ambrose', 'Folio\'s key? Oh! It\'s been in the third pot the whole time. I thought that one was sulking about something.']], done: [['ambrose', 'I sing to them now. One at a time, so nobody feels left out.']]
    },
    // ------------------------------------------------ the Crown
    duchess: {
      first: [['duchess', 'Oh. A visitor. How damp of you. I am the Duchess. I am not tired. Whoever said that I was tired?'],
              ['duchess', 'I would invite you in, but nothing in this palace is as it should be. The guard has not changed since breakfast. My mosaic is in pieces. My guests are on the wrong side of the moat.'],
              ['duchess', 'Do see to it. I would do it myself, only I have... something I must turn. Attend to! I said attend to.']],
      again: [['duchess', 'The guard, the mosaic and my guests. I shall stand here and be perfectly awake.']],
      finale: [['duchess', 'You have done all three. Nobody has ever done all three.'], ['duchess', 'You saw the mosaic, then. The crown with a keyhole for a stone. People think that it is a pattern.'], ['duchess', 'It is not a pattern, {name}. Look closely. The blue stone comes out. It is a key.'],
               ['duchess', 'Every Duchess for three hundred years has worn the same crown, because there is only one key, and it must be turned every single day. I have never had a day off. I have never even been late.'], ['duchess', 'Come to the Sunken Ward, down the low road. I shall show you what it opens. I think that I should like somebody to know.']],
      done: [['duchess', 'The Sunken Ward, by the sea wall. I shall be there. I am always there.']]
    },
    stern: {
      first: [['stern', 'Captain Sternwater, Palace Guard. Very proper. The guard is supposed to be changing, and it is NOT changing. They\'re nose to nose and too polite to say so.'],
              ['stern', 'Three in purple, three in gold, and one empty flagstone. Purple goes to the right-hand end, gold goes to the left. Tell a guard to march, and they will.'],
              ['stern', 'They step forward one, or around ONE guard of the other colour, into the empty place. Nobody steps back. Guards do not step back.']],
      again: [['stern', 'Purple to the right, gold to the left. Forward only.']], hint: [['stern', 'If I were being improper, I\'d say that one.']], reset: [['stern', 'As you WERE! Back to the start, all of you.']],
      won: [['stern', 'The guard... has CHANGED! Did you see that? Not one bumped helmet!'], ['stern', 'I may have something in my eye. It\'s rain. It\'s definitely rain.']], done: [['stern', 'Three times a day, now. We stamp a great deal. It keeps the feet warm.']]
    },
    jun: {
      first: [['jun', 'Juniper Mossbottom, gardens. Never water a garden in Velmarrow, that\'s the first rule. The second rule is really, never.'],
              ['jun', 'This is the old mosaic, the one from before the palace. Eight slabs and a gap. The frost shuffled it. Tread on a slab next to the gap and it slides across.'],
              ['jun', 'One, two, three along the top, reading from the back corner, and the gap goes at the front. I\'ve never seen what it\'s a picture of.']],
      again: [['jun', 'One to eight in rows, and the gap at the front corner. Slabs slide if they\'re next to the gap.']], hint: [['jun', 'The topiary says that one. I don\'t argue with the topiary.']], reset: [['jun', 'Back how the frost left it.']],
      won: [['jun', 'It\'s a crown. It\'s the DUCHESS\'S crown. And that\'s not a stone on the front of it, is it? That\'s a keyhole.'], ['jun', 'Who puts a keyhole on a crown? Or... is it the other way round? Is it the shape of a key?']], done: [['jun', 'I look at that mosaic every morning now. I\'ve stopped treading on it.']]
    },
    rook: {
      first: [['rook', 'Guardswoman Rook. One umbrella, four guests, and a very wet bridge. It\'ll be really coming down in seventeen minutes.'],
              ['rook', 'The umbrella covers two, and somebody has to bring it back for the others. Two together go at the pace of the slower one.'],
              ['rook', 'Puddle takes a minute to cross. Gully takes two. Corporal Stilt takes five, on account of the knees. And the Chamberlain takes ten. He\'s carrying a cake.'], ['rook', 'Choose who goes, then send the umbrella. All four over in seventeen minutes, please.']],
      again: [['rook', 'Puddle one, Gully two, the Corporal five, the Chamberlain ten. Seventeen minutes. Pick one or two, then use the umbrella.']], hint: [['rook', 'I\'d send...']], reset: [['rook', 'Everybody back this side. Shake yourselves off first.']],
      won: [['rook', 'Seventeen minutes on the dot, and the cake\'s dry! That\'s the second dry cake in this city\'s history.'], ['rook', 'The slow ones together. I\'d never have thought of it. I\'d have been too polite.']], done: [['rook', 'Nothing to report. Except the cake. The cake was very good.']]
    },
    // ------------------------------------------------ the Sunken Ward
    keeper: {
      first: [['keeper', 'You came. This is the oldest part of the city. Half of it is under the water, and that is as far as the water is ever allowed to go.'],
              ['keeper', 'Behind the sea wall there is a round door, and behind the door there is a machine. Every day, I turn the key once. If I did not, the water would remember how high it used to be.'],
              ['keeper', 'Only today I cannot get to it. The ferry is stuck, so nobody can leave if I fail. The crabs have the lock-keeper\'s way. And the door has changed its lights, and will not tell me the order.'], ['keeper', 'I have until the bells ring. Please, {name}.']],
      again: [['keeper', 'The ferry, the crabs and the door. I am not worried. This is simply how my hands are.']],
      finale: [['keeper', 'The door is open. Listen. That is the machine. That is every clock in the Old Quarter and every bell under the canal. And now... the key. Once around. There.'], ['keeper', 'And the Grand Canal runs backwards for a minute, while it settles. You have seen it. That was only ever me.'],
               ['keeper', 'Three hundred years ago, the first Duchess made a bargain with the rain. It might fall here as much as it liked, for ever, so long as somebody never once forgot to turn the key. So we have never forgotten. And we never told anyone, in case they worried.'],
               ['ondine', 'Well, I\'m worried NOW. I came down with the post. Your Grace, you daft thing. There are four thousand people in this city, and every one of us has got hands.'], ['hob', 'I\'ll do Tuesdays.'], ['mari', 'I\'ll do Wednesdays! I\'m down here anyway!'], ['drizzle', 'Thursdays. If I\'m late, I\'ll row.'],
               ['keeper', 'You would... all... Nobody has ever asked for Tuesdays. I do not know what one does with a Tuesday.'], ['ondine', 'You have it OFF, love. Now, {name}. There\'s one thing left. The canal\'s still running backwards, and you\'ve got a pencil.'],
               ['ondine', 'Whatever you post while it\'s going backwards, it turns up years ago. So write yourself a line. You know the one. "Watch the Grand Canal."']],
      done: [['keeper', 'It is Tuesday. I had a boiled egg, and I looked out of a window. It was glorious.']]
    },
    drizzle: {
      first: [['drizzle', 'Captain Wenna Drizzle, the rain ferry. Unflappable, they call me. I am very nearly flapping. Look at this jam!'],
              ['drizzle', 'Mine\'s the one with the gold flag. She has to get out on the far side, straight ahead. Everybody else has parked like it\'s market day.'],
              ['drizzle', 'Hop on a raft and stand at one end. Punt, and it goes that way, but only along its own length. It\'s shallow, so you can wade between them.']],
      again: [['drizzle', 'Stand at the end you want it to go towards, and punt. Get the gold flag to the far side.']], hint: [['drizzle', 'That one, that way. Stand there, and punt.']], reset: [['drizzle', 'All back where they were parked. I\'ve got names for some of them, and I\'m not saying what.']],
      won: [['drizzle', 'She\'s out! Look at her go! Well, look at her drift. Same thing, with a flag on.'], ['drizzle', 'Griffinwood and back, any time you like. The rain comes as far as the edge of the sky, and then it waves.']], done: [['drizzle', 'Sea-sick, never. Rain-sick, only on Tuesdays. And now I hear Tuesdays are taken.']]
    },
    hob: {
      first: [['hob', 'Old Hob Lowtide, lock-keeper. Forty years I\'ve checked the gauges, and forty years they\'ve said the same thing. Lovely, that.'],
              ['hob', 'My way across the sandbank\'s full of crabs. They bury themselves and go to sleep. Don\'t wake \'em. They have opinions.'],
              ['hob', 'Brush the sand off a patch and you\'ll see a number. That\'s how many crabs are asleep in the patches touching it, corners and all. Work out where they are, and find a way right across to the far side.'], ['hob', 'There\'s a box of flags there, if you\'d like to mark where you think they are. If you wake one, they all shuffle the sand back. But they don\'t move. Too lazy.']],
      again: [['hob', 'The number says how many crabs are touching that patch, corners and all. Get across to the far side.']], hint: [['hob', 'That one\'s safe. You can work it out from the numbers next to it. Have a look.']], reset: [['hob', 'Shuffled the lot back over. Same crabs, same places.']],
      won: [['hob', 'All the way across, and not one opinion! There\'s the lock wheel, look. Haven\'t touched it in forty years. Didn\'t like to say.'], ['hob', 'It never rises, and it never falls. Somebody\'s been keeping it level, under that wall. I only ever checked that they still were.']], done: [['hob', 'Tuesdays, I turn the key. Forty years of looking at a gauge, and now I get to be the reason for it.']]
    },
    mari: {
      first: [['mari', 'Marigold Fathom, diver! I polish the lights under the water. And those four, in front of the door. And they\'ve gone and changed the order!'],
              ['mari', 'Five colours, four lights. Touch a light to change it, then ask the door. It rings bright for every light that\'s right and in the right place.'],
              ['mari', 'And it rings pale for a colour that\'s right but in the wrong place. It writes your guesses up on the wall. It\'s a very fair door. The same colour can come twice, mind, if it feels like it.']],
      again: [['mari', 'Bright ring: right colour, right place. Pale ring: right colour, wrong place. It\'s all up there on the wall.']], hint: [['mari', 'From what\'s on the wall, this one would fit...']], reset: [['mari', 'All washed off. A clean wall!']],
      won: [['mari', 'It\'s OPENING! Oh, listen to that! Four notes! I\'ve heard that under the water every night of my life!'], ['mari', 'I always thought it was the statue. He does wink, you know. Don\'t tell him I told you.']], done: [['mari', 'I waved to the statue on the way past. He waved back. Statues don\'t do that. Don\'t tell him.']]
    }
  };
  for (k in W) ST[k] = W[k];
  ST.CARD.heights = { title: 'Key: kept', line: '{name} put a choir in order, rang five bells up, and made six roses happy. And in the ledger, somebody has written "very tired".' };
  ST.CARD.crown = { title: 'The keyhole crown', line: '{name} changed the guard, mended the mosaic, and brought four guests over dry. The blue stone in the crown is a key.' };
  ST.CARD.sunken = { title: 'The mystery of Velmarrow', line: 'The water never rises because, for three hundred years, somebody never forgot. Now a whole city takes turns, and the Duchess has Tuesdays off. {name} posted one short letter, and the canal carried it back to where the story began.' };
})();
