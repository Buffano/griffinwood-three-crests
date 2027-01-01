/* Griffinwood: The Three Crests - js/adventure/story10.js : the Corkscrew, the hold and the falling star. Adds to GW.AdvStory. */
(function () {
  'use strict';
  var ST = window.GW.AdvStory, k, W;
  Object.assign(ST.ITEMS, { lift: { name: 'A lift that balances', who: 'gussie' }, sorryrocks: { name: 'Nine very sorry rocks', who: 'rocky' }, toll: { name: 'The toll stones', who: 'runa' },
    shares: { name: 'Fair shares of lanterns', who: 'bodil' }, carts: { name: 'The carts, in order', who: 'rolf' }, forgeheat: { name: 'The forge, just so', who: 'ingrid' },
    skychart: { name: 'The oldest sky chart', who: 'sigrun' }, quilt: { name: 'A quilt for a star', who: 'tamsa' }, skylamps: { name: 'The lamps of the sky door', who: 'maven' } });
  ST.TRICK.cliff = {}; ST.TRICK.hold = {}; ST.TRICK.star = {};
  Object.assign(ST.CAST, {
    brannoc: { area: 'cliff', beast: 'adv-dw-brannoc', rate: 1, name: 'Brannoc Flintbeard', role: 'Doorwarden of the hold', at: [15, 17], face: 'down', chief: 'cliff' },
    gussie: { area: 'cliff', name: 'Gussie Pell', role: 'Winch-keeper', at: [12, 2], face: 'down', item: 'lift' },
    rocky: { area: 'cliff', beast: 'adv-rocky', rate: 1, name: 'A Very Sorry Rock', role: 'It slipped', at: [8, 13], face: 'left', item: 'sorryrocks' },
    runa: { area: 'cliff', beast: 'adv-dw-runa', rate: 1, name: 'Runa', role: 'Apprentice rune-cutter', at: [10, 9], face: 'right', item: 'toll' },
    dorrit: { area: 'gatehall', beast: 'adv-dw-dorrit', rate: 1, name: 'Dorrit Ironmantle', role: 'Gatekeeper, left side', at: [4, 15], face: 'left', chief: 'hold' },
    bodil: { area: 'gatehall', beast: 'adv-dw-bodil', rate: 1, name: 'Bodil Potsworth', role: 'Innkeeper of the hold', at: [11, 6], face: 'left', item: 'shares' },
    ingrid_h: { area: 'gatehall', beast: 'adv-dw-ingrid', rate: 1, name: 'Ingrid Coalbright', role: 'Forge-master', at: [5, 14], face: 'left', guest: 'hold' },
    hamm: { area: 'gatelodge', room: 'h-hamm', name: 'Hamm Stonebuckle', role: 'Gatekeeper, right side', at: [3, 3], face: 'down', late: true },
    rolf: { area: 'deeps', beast: 'adv-dw-pell', rate: 1, name: 'Rolf Ironwheel', role: 'Master of the cart yard', at: [16, 9], face: 'left', item: 'carts' },
    ingrid: { area: 'deeps', beast: 'adv-dw-ingrid', rate: 1, name: 'Ingrid Coalbright', role: 'Forge-master', at: [9, 5], face: 'left', item: 'forgeheat' },
    oskar: { area: 'summit', beast: 'adv-dw-oskar', rate: 1, name: 'Old Oskar', role: 'On watch', at: [4, 11], face: 'right', chief: 'star' },
    ingrid_s: { area: 'summit', beast: 'adv-dw-ingrid', rate: 1, name: 'Ingrid Coalbright', role: 'Forge-master', at: [4, 13], face: 'right', guest: 'star' },
    brannoc_s: { area: 'summit', beast: 'adv-dw-brannoc', rate: 1, name: 'Brannoc Flintbeard', role: 'Doorwarden of the hold', at: [5, 14], face: 'right', guest: 'star' },
    sigrun: { area: 'summit', beast: 'adv-dw-sigrun', rate: 1, name: 'Sigrun Skyhammer', role: 'Keeper of the sky chart', at: [14, 13], face: 'right', item: 'skychart' },
    tamsa: { area: 'summit', beast: 'adv-dw-tamsa', rate: 1, name: 'Tamsa', role: 'Cook. Also hums', at: [14, 4], face: 'right', item: 'quilt' },
    maven: { area: 'summit', beast: 'adv-dw-maven', rate: 1, name: 'Maven Brightwick', role: 'Lantern-maker', at: [6, 8], face: 'right', item: 'skylamps' }
  });
  W = {
    brannoc: {
      first: [['brannoc', 'Hold\'s shut.'], ['brannoc', '...You\'re still here. Hm. Most folk have gone by now.'], ['brannoc', 'You came all the way up from Griffinwood to ask about a glow? What glow? There isn\'t a glow. I\'ve been told to say that.'],
              ['brannoc', 'Look. The lift\'s out of balance. There are nine rocks all over the road, and they won\'t stop apologising. And my apprentice has dropped the toll stones. I can\'t let anybody in like this. It\'s embarrassing.'], ['brannoc', 'Put those three right, and we\'ll see about the door. I\'m not promising. I\'m just saying "hm."']],
      again: [['brannoc', 'Gussie\'s at the lift. The rocks are by the road. Runa\'s cutting runes. Hm.']],
      finale: [['brannoc', 'Lift\'s level. Road\'s clear. Toll\'s paid. Hm.'], ['gussie', 'He\'s smiling! Under the beard! I can tell, it\'s gone wider!'], ['brannoc', 'I am not.'], ['rocky', 'Sorry. He is, though. Sorry.'],
               ['brannoc', 'Right, then. In two hundred years, I\'ve let in four walkers. You\'re the fifth. Ride the lift up to the winch house, {name}, and go in by the little door.'], ['brannoc', 'And if anybody in there tells you that there isn\'t a glow... you might just look at their faces while they say it.']],
      done: [['brannoc', 'You again. Hm. (He holds the door for you. He pretends that the wind did it.)']]
    },
    gussie: {
      first: [['gussie', 'Hello down here! Gussie Pell, I run the winch. Mind your head. Mind everything, really.'], ['gussie', 'The lift\'s full of turnips for the hold. Sixty-one stone of them. It won\'t budge unless both sides weigh the same. The basket\'s on one side, and the rope\'s on the other.'],
              ['gussie', 'I\'ve got five iron weights: one, three, nine, twenty-seven and eighty-one. You can hang a weight on the rope, or you can put it in the basket WITH the turnips, or you can leave it on the grass.'], ['gussie', 'People always forget that you can put them in with the turnips. Give a weight a shove, and it goes to the next place.']],
      again: [['gussie', 'Both sides the same. The basket\'s got sixty-one of turnips in it already. And weights can go on either side!']], hint: [['gussie', 'I\'d move that one. My elbow\'s telling me.']], reset: [['gussie', 'Everything back on the grass! The turnips can stay. They\'re comfy.']],
      won: [['gussie', 'Listen to that! Not a creak! That\'s the sound of a happy turnip.'], ['gussie', 'I\'ll take you up myself, as soon as his lordship with the beard says so.']], done: [['gussie', 'Going up? Hold on to your hat. I\'ve got a drawer full of hats that people didn\'t hold on to.']]
    },
    rocky: {
      first: [['rocky', 'Oh! Sorry. Sorry. Did we startle you? Sorry.'], ['rocky', 'We slipped. All nine of us. We landed in the wrong order, and now we can\'t roll home. You have to go up a cliff in the right order, or it all comes down again. Sorry.'],
              ['rocky', 'We\'d like to be one, two, three along the top, then four, five, six, then seven, eight, nine. There are little numbers on the ground. Sorry about the handwriting.'], ['rocky', 'If you stand in a gap where four of us meet, and say "excuse me", those four will shuffle round one place. It\'s the only polite way.']],
      again: [['rocky', 'Stand where four of us meet, and say "excuse me". We go round like the hands of a clock. Sorry, it\'s a habit.']], hint: [['rocky', 'Sorry. Could you possibly try that gap? Sorry.']], reset: [['rocky', 'We\'ll all fall down again. Sorry. We\'re rather good at that part.']],
      won: [['rocky', 'We\'re in order! We\'re IN ORDER! Oh, thank you. Sorry. Thank you!'], ['rocky', 'We\'ll roll home after tea. We\'ll be ever so quiet. You won\'t hear a thing. ...You might hear a thing. Sorry.']], done: [['rocky', 'Lovely day. Sorry.']]
    },
    runa: {
      first: [['runa', 'Don\'t tell Brannoc that I dropped them. He knows. But don\'t tell him that I know that he knows.'], ['runa', 'These are the toll stones, one to eight. They have to sit on the door runes just right, and then the door knows that you\'re friendly.'],
              ['runa', 'The rule is that neighbours don\'t get along. So three can\'t touch two, and it can\'t touch four. Five can\'t touch four or six. And so on. Not side by side, and not at the corners either.'], ['runa', 'The lines show who\'s touching who. A red line means that they\'re arguing. There\'s a trick to the two in the middle, but I\'ve forgotten it.']],
      again: [['runa', 'Numbers that come next to each other when you count mustn\'t touch. Red lines mean trouble. Think about the middle two first!']], hint: [['runa', 'That one goes... over there! I think. I\'m nearly sure.']], reset: [['runa', 'One to eight, in a line, like a good apprentice.']],
      won: [['runa', 'They\'re humming! They only hum when they\'re right! Did you hear that, Brannoc? THEY DID IT!'], ['runa', 'Of course. One and eight go in the middle. They\'ve each only got one neighbour to fall out with. I knew that.']], done: [['runa', 'I\'m cutting your name into a stone. It\'s only a small stone. It\'s a big honour, though.']]
    },
    dorrit: {
      first: [['dorrit', 'HALT! Who goes... oh. You\'re the one who did the rocks. Come in, come in, wipe your feet.'], ['dorrit', 'Welcome to the hold. I\'m Dorrit Ironmantle, and I keep the left side of the gate. Hamm keeps the right side. We have been arguing for forty years. It\'s going very well.'],
              ['dorrit', 'Is it warm in here? It isn\'t warm. Nobody\'s keeping anything warm. There is no glow. Would you like some stew?'], ['dorrit', 'If you want to make yourself useful, Bodil needs her lanterns shared out. Then the stair to the Forge Deeps will be lit, and Rolf and Ingrid can use a hand down there.']],
      again: [['dorrit', 'Bodil\'s in the market, by the lanterns. The stair to the Deeps is at the far end of the red carpet. Rolf has the carts, and Ingrid has the forge. I have the left side.']],
      finale: [['dorrit', 'Lanterns shared, carts in order, and the forge just so. You\'ve done more in a day than Hamm has in forty years.'], ['ingrid_h', 'It had to be sixty-seven. Not sixty-six. It gets cold at sixty-six.'], ['dorrit', 'INGRID. WHAT gets cold?'], ['ingrid_h', '...Nothing. My feet. The soup.'],
               ['dorrit', 'Oh, for goodness\' sake. They\'ve earned it. {name}, there IS a glow. It came down on the mountain a year ago. It\'s very small, it\'s very tired, and every dwarf in this hold has been sneaking upstairs with a blanket and pretending not to.'], ['ingrid_h', 'I take it coal. At night. In a bucket. If you tell anyone, I\'ll deny it.'],
               ['dorrit', 'Go up by the Old Flue. It\'s at the back of the Deeps. The sign says "DISUSED". The sign is a fib. And {name}? Go quietly. It\'s asleep.']],
      done: [['dorrit', 'Forty-one years, now. We had a cake. We argued about the cake.']]
    },
    ingrid_h: { first: [['ingrid_h', 'I only came up for... air. Talk to Dorrit. Dorrit does the talking.']], done: [['ingrid_h', 'Don\'t look at the bucket.']] },
    ingrid_s: { first: [['ingrid_s', 'I\'m not here. I\'m at the forge. Go and talk to Oskar.']], done: [['ingrid_s', 'I brought a bucket of coal up, out of habit. I didn\'t know where to put it. So I\'ve kept the nest warm. Just in case.']] },
    brannoc_s: { first: [['brannoc_s', 'Hm. Door\'s minding itself. I wanted to see it off.']], done: [['brannoc_s', 'It snored, you know. Very small snores. ...Hm.']] },
    hamm: { first: [['hamm', 'You\'ve met Dorrit, then. Did she tell you that she keeps the left side? I keep the right side. It\'s the better side. It\'s got a bench.'], ['hamm', 'See that chalk line down the table? That\'s the border. Her mug\'s been over it twice this week. I let it go. I\'m a big person.']],
            again: [['hamm', 'If Dorrit asks, I said that the right side\'s lovely.']], done: [['hamm', 'Between you and me, I\'d not swap her for anybody. Don\'t you dare tell her.']] },
    bodil: {
      first: [['bodil', 'You look like you can count. Bodil Potsworth. I keep the Guest House, and I have got nine lanterns, three shelves, and two gatekeepers who both say that the other one got more.'], ['bodil', 'So it\'s got to be fair. Three lanterns on every shelf, and every shelf must weigh exactly twenty-four.'],
              ['bodil', 'And each shelf needs one amber, one blue and one rose. Or I\'ll never hear the end of it. Dorrit counted the blues last time. OUT LOUD.'], ['bodil', 'The number on a lantern is what it weighs. Pick one up, and swap it with another.']],
      again: [['bodil', 'Twenty-four on every shelf. One amber, one blue, one rose. It doesn\'t matter which shelf is which.']], hint: [['bodil', 'Try that one over there, pet.']], reset: [['bodil', 'All back how they were. I\'ll put the kettle on.']],
      won: [['bodil', 'Twenty-four, twenty-four and twenty-four! Not a crumb in it!'], ['bodil', 'I\'ll light the great stair. Mind the seventh step. And the eighth. It\'s best just to mind all of them.']], done: [['bodil', 'There\'s always a bed for you at the Guest House. It\'s a bit short. So are we.']]
    },
    rolf: {
      first: [['rolf', 'Mind the rails! Rolf Ironwheel. I\'ve got five carts in the wrong order, and it\'s giving me a rash.'], ['rolf', 'They want to be one, two, three, four, five along the long track, with number one right at the back, by the wall.'],
              ['rolf', 'You can only move the cart at the open end. Hitch it up, and push it on to another track. The long track holds five. The middle one holds three. The short one holds two.'], ['rolf', 'It\'s like packing a cupboard. You\'ve always got to take out the thing that you just put in.']],
      again: [['rolf', 'One at the back, by the wall, and five at the open end, all on the long track. You can only ever move the end cart.']], hint: [['rolf', 'I\'d hitch that one next.']], reset: [['rolf', 'Right, back how they were! My rash is coming back as well.']],
      won: [['rolf', 'One, two, three, four, five! Oh, that\'s beautiful. I might cry. Dwarves don\'t cry. It\'s the soot.']], done: [['rolf', 'I\'ve painted your name on cart number three. That\'s the one with the good wheel.']]
    },
    ingrid: {
      first: [['ingrid', 'If you\'ve come about the heat, I don\'t know anything about the heat.'], ['ingrid', 'Ingrid Coalbright. That\'s my forge. It\'s on twelve. I need it on sixty-seven. Exactly sixty-seven. Don\'t ask me why.'],
              ['ingrid', 'The bellows double it. A shovel of coal adds seven. A bucket of water takes off five. You can do any of them as often as you like.'], ['ingrid', 'Not over a hundred, or the eyebrows go. I\'ve only just grown them back.']],
      again: [['ingrid', 'Sixty-seven. Bellows double it, coal adds seven, and water takes off five. Work it out backwards, if you get lost. I do.']], hint: [['ingrid', 'Try that. And don\'t stand so close.']], reset: [['ingrid', 'Back to twelve. I\'ll open a window. We haven\'t got a window.']],
      won: [['ingrid', 'Sixty-seven. That\'s perfect. That\'s just right for... for horseshoes.'], ['ingrid', 'You didn\'t see the bucket of warm coals. There is no bucket. What bucket?']], done: [['ingrid', 'It was cold up there. Somebody had to do something. ...I miss it, a bit. Don\'t tell anyone.']]
    },
    oskar: {
      first: [['oskar', 'Shhh.'], ['oskar', '...There. See it? In the nest. That\'s your glow.'], ['oskar', 'It\'s a star. A little one. It got tired on the way home, and it lay down for a nap. That was a year ago. They\'re good sleepers.'],
              ['oskar', 'We\'ve taken turns. Every night, somebody sits with it. Nobody asked us to. You don\'t need asking.'], ['oskar', 'But it\'s rested now. It\'s been humming. It wants to go home, and none of us knows the way to do it. Not since my great-great-grandmother\'s day.'],
              ['oskar', 'It\'ll need the sky chart, so it knows where to go. It\'ll need a blanket, because it\'s cold up there. And it\'ll need the lamps lit, to open the sky door. Would you help us, {name}? You\'ve got the look of somebody who sees things through.']],
      again: [['oskar', 'Sigrun has the chart. Tamsa has the quilt. Maven has the lamps. And I\'ve got the chair. Shhh.']],
      finale: [['oskar', '...'], ['oskar', 'Well. There it goes. Right into that gap. I\'ve been looking at that gap my whole life.'], ['tamsa', 'It took the quilt. Did you see? It took the quilt with it.'], ['ingrid_s', 'I\'m not crying. It\'s the soot. There\'s a lot of soot up here.'],
               ['brannoc_s', 'Hm. (He takes off his helmet. Nobody has ever seen him do that.)'], ['maven', 'Look at your lantern, {name}. It\'s got a little bit of gold in it, that wasn\'t there before. I think that was a thank-you.'],
               ['oskar', 'You came on a boat, didn\'t you? With nothing but a hat. And you lit the lamps, and you woke the crests, and you walked all the way up to the top of the world, and you were kind to everybody on the way.'], ['oskar', 'If you ever get lost, just look up. It\'ll be the small one, near the top. The one that twinkles as if it knows you.']],
      done: [['oskar', 'I still come up here. It\'s a good chair. And you can see it from the window, on a clear night. It waves. I\'m nearly sure that it waves.']]
    },
    sigrun: {
      first: [['sigrun', 'Quietly, please. Sigrun Skyhammer. I keep the sky chart. It\'s the oldest thing in the mountain, except for Oskar.'], ['sigrun', 'The moths have been at it, and the threads are gone. There are six pairs of stars. Each star has to be joined to the other one of the same colour.'],
              ['sigrun', 'The threads can\'t cross, and they can\'t share a square. And there can\'t be any empty squares left over. The sky doesn\'t have empty squares.'], ['sigrun', 'Stand on a star, pick up its thread, and just walk. The thread follows you. Walk back along it, and it winds itself up again.']],
      again: [['sigrun', 'Join every star to its twin. No crossing, and no empty squares. You can let go of a thread and start it again whenever you like.']], hint: [['sigrun', 'I remember this part. It went like so.']], reset: [['sigrun', 'Every thread wound in. A clear sky. Lovely.']],
      won: [['sigrun', 'Oh. Oh, look. There\'s the gap. Right in the middle of them all. "AWAY, SLEEPING. IT WILL COME BACK. KEEP IT WARM."'], ['sigrun', 'So it does have a place. Somebody\'s been keeping it, all this time.']], done: [['sigrun', 'I rubbed out "AWAY". I wrote "HOME". My hand was shaking a bit.']]
    },
    tamsa: {
      first: [['tamsa', 'Hello, love. I\'m Tamsa. I do the stew. It has a very small bowl of it every night. The star does. It likes carrots.'], ['tamsa', 'It can\'t go all that way without a blanket. So we\'ve all given a bit of cloth. Everybody has. Even Brannoc. I think that\'s his hanky.'],
              ['tamsa', 'I\'ve chalked numbers on the floor. Each number wants its own patch, and the number says how many squares the patch covers. Patches are always square or oblong. One number in each, and no gaps.'], ['tamsa', 'Put a pin in one corner, walk to the opposite corner, and sew it down. If it\'s wrong, just unpick it. I always do.']],
      again: [['tamsa', 'One number in every patch, and the patch covers that many squares. Pin one corner, then sew to the opposite one. Start with the big ones, love.']], hint: [['tamsa', 'I\'ll do this one with you, love.']], reset: [['tamsa', 'We\'ll unpick the lot and have a biscuit.']],
      won: [['tamsa', 'Look at that. There\'s a bit of everybody in it.'], ['tamsa', '(She hums something, very quietly, as she folds it. It\'s old, and it goes up at the end.)']], done: [['tamsa', 'I still make the small bowl. I know. I know. But you never know who might drop in.']]
    },
    maven: {
      first: [['maven', 'Come and see. Maven Brightwick. I make lanterns. But I didn\'t make these eight. Nobody knows who did. They\'re for the sky door.'], ['maven', 'Seven of them must be lit, and one must stay dark. That\'s the one that the star goes out by. Or so my grandmother said.'],
              ['maven', 'This is how you light one. Take a spark from a dark lamp, carry it along one of its two gold lines, and light the lamp at the other end. That one has to be dark as well.'], ['maven', 'A lamp that\'s lit can\'t give you a spark, and it can\'t take one. So you can strand yourself very easily. If you do, just blow one out. Everybody gets stuck on the sixth.']],
      again: [['maven', 'Dark lamp, along a gold line, to another dark lamp. Seven lit, and one dark. Try to finish each one where the last one began.']], hint: [['maven', 'Take your spark from that one, I think. Then follow the line that I\'m pointing at.']], reset: [['maven', 'All dark again. I rather like it, like this. You can see it breathing.']],
      won: [['maven', 'Seven! And listen. That\'s the winch. It\'s moving by itself!'], ['maven', 'Older than all of us, those lamps. And they remembered.']], done: [['maven', 'Your lantern came from here, you know. A very long time ago. I knew it the moment that I saw it.']]
    }
  };
  for (k in W) ST[k] = W[k];
  ST.CARD.cliff = { title: 'The fifth walker', line: '{name} balanced the turnips, forgave nine rocks, and paid the toll. The great door is open, for the fifth time in two hundred years.' };
  ST.CARD.hold = { title: 'There is a glow', line: '{name} shared the lanterns fairly, put the carts in order, and got the forge just right. And now everybody has admitted it. There is something asleep at the top of the mountain.' };
  ST.CARD.star = { title: 'The one that knows you', line: 'A small star went home tonight, wrapped in a quilt. {name} showed it the way. It is the one near the top, that twinkles.' };
})();
