/* Griffinwood: The Three Crests - js/adventure/story.js
 * Every word people say, and where they stand. Data only (no drawing), so it can move to another engine.
 * {name} is the hero, {tool} the tool's name. Lines are arrays of [speaker, text].
 */
(function () {
  'use strict';
  var GW = (window.GW = window.GW || {});
  GW.AdvStory = {
    // id = sprite in js/sprites.js; anim = what they do while nobody is talking to them
    PEOPLE: {
      child:      { name: 'Nell', role: 'Dock lookout', at: [35, 13], face: 'right' },
      lantern:    { name: 'Piet', role: 'Lantern-keeper', at: [22, 10], face: 'down', crest: 'flame' },
      gardener:   { name: 'Marjorie', role: 'Gardener', at: [32, 10], face: 'up', crest: 'stone' },
      bard:       { name: 'Corin', role: 'Bard', at: [5, 13], face: 'down', crest: 'song' },
      knight:     { name: 'Ser Bram', role: 'Keeper of the gate', at: [18, 2], face: 'down' },
      baker:      { name: 'Odette', role: 'Baker', at: [10, 6], face: 'down' },
      fisher:     { name: 'Old Hobb', role: 'Fisher', at: [34, 28], face: 'down' },
      scholar:    { name: 'Brother Ilo', role: 'Scholar', at: [26, 19], face: 'down', anim: 'read' },
      apprentice: { name: 'Juniper', role: 'Apprentice', at: [12, 8], face: 'down', walk: [[12, 8], [28, 14], [20, 23], [12, 16]] }
    },
    LAMPS: [[20, 11], [24, 14], [23, 18], [17, 18], [16, 14]],
    BELLS: [[3, 15], [5, 16], [7, 16], [9, 15]],
    FEATHERS: [[39, 15], [35, 29], [1, 23], [1, 1], [36, 1], [20, 26], [6, 26], [31, 21], [9, 12], [34, 12]],
    HOW: { staff: 'A staff like that trades places with a stone, if you stand right beside it.', bow: 'An arrow should nudge a stone one step back, even from across the lawn.',
           hammer: 'One good knock sends a stone one step along.', flute: 'Play to a stone from a little way off and it hops one step toward you.' },
    START: [38, 14], GATE: [20, 1],
    CRESTS: { flame: { name: 'Crest of Flame', who: 'lantern', where: 'The five lamps by the fountain' },
              stone: { name: 'Crest of Stone', who: 'gardener', where: 'The garden by the castle wall' },
              song:  { name: 'Crest of Song', who: 'bard', where: 'The bellflowers by the harp' } },

    arrive: [
      ['child', 'A boat! A boat with a person in it! Welcome to Griffinwood! I\'m Nell. I do the looking-out.'],
      ['child', 'You\'re {name}? You came on the best day. Tonight is Homecoming, when the castle opens its big gate and everyone goes in for supper.'],
      ['child', 'Only it won\'t open. The three griffin crests went to sleep, and nobody here can wake them. We have all tried being loud.'],
      ['child', 'Ooh, is that your {tool}? You should show Ser Bram. He\'s at the castle gate, past the fountain, looking worried in armor.']
    ],
    child: {
      first: [['child', 'Piet has the lamps, Marjorie has the stones, Corin has the flowers that sing. You can wake them in any order!']],
      again: [['child', 'I saw a gold feather on the dock this morning. The old griffin drops them everywhere. I bet there are ten.']],
      done:  [['child', 'All three! I saw them light up from here! I did the looking-out for it!']]
    },
    knight: {
      first: [['knight', 'Halt, friend. Or don\'t, the gate is shut either way. Ser Bram, keeper of a door that will not open.'],
              ['knight', 'Three crests hold it: Flame, Stone and Song. When all three wake, the gate knows it is among friends.'],
              ['knight', 'Follow the gold marks to the people who tend them. That {tool} of yours will do nicely. There is no wrong tool in Griffinwood.']],
      again: [['knight', 'I tried knocking. I tried asking it nicely. I tried a small speech. The crests, {name}. It has to be the crests.']],
      done:  [['knight', 'Flame, Stone and Song, all awake! Go on, {name}. Step up to the gate. You should be the one to do it.']],
      ended: [['knight', 'Look at that. An open door. The finest sight a doorkeeper can see.']]
    },
    lantern: {
      first: [['lantern', 'Evening. Well, not yet. That\'s the trouble. My five wisp lamps should all be glowing by now, and they keep quarreling.'],
              ['lantern', 'They stand in a ring, see. Wake one and it nudges the neighbor on each side. A lit one goes dark, a dark one lights up.'],
              ['lantern', 'Get all five shining at once and the Crest of Flame will wake. Your {tool} should get their attention.']],
      again: [['lantern', 'How are my lamps behaving?']],
      hint:  [['lantern', 'Hm. If it were me, I\'d wake that one next. The one that\'s glimmering.']],
      won:   [['lantern', 'All five, and not one of them sulking! Look at that glow. The Crest of Flame is awake, {name}.']],
      done:  [['lantern', 'I might sit down tonight. I have not sat down on a Homecoming in nineteen years.']]
    },
    gardener: {
      first: [['gardener', 'Mind the hydrangeas, love. You\'ve found my muddle. Three garden stones, three flat plates, and nothing where it belongs.'],
              ['gardener', 'Put a stone on every plate and the Crest of Stone will wake. My back says it won\'t be me who does it.'],
              ['gardener', 'Try your {tool} on them. {how} And if you get in a tangle, I can set them back.']],
      again: [['gardener', 'How are you getting on with my stones?']],
      hint:  [['gardener', 'Stand where the lawn is sparkling, and use your {tool} on the stone that\'s glowing.']],
      stuck: [['gardener', 'Oh, that one\'s properly wedged. No shame in it. Let me set them back and you can start fresh.']],
      reset: [['gardener', 'There. Back where they were. They like the exercise.']],
      won:   [['gardener', 'Every stone in its bed! Feel that? The ground\'s humming. That\'s the Crest of Stone, {name}.']],
      done:  [['gardener', 'I shall plant something round each one so nobody is tempted to move them. Thyme, perhaps. You gave me plenty.']]
    },
    bard: {
      first: [['bard', 'Shh. Hear that? No, you don\'t, and that\'s the tragedy. My bellflowers used to sing the old Homecoming tune.'],
              ['bard', 'The harp still remembers it. I\'ll play a little, the flowers will light up, then you ring them back in the same order.'],
              ['bard', 'Three rounds, each a bit longer. Watch the colors if your ears are tired.']],
      again: [['bard', 'Shall we try the tune?']],
      wrong: [['bard', 'So close! I\'ll play that bit once more.']],
      round: [['bard', 'Yes! They remember! A little longer now.']],
      won:   [['bard', 'That\'s it, that\'s the whole tune! Oh, I\'m not crying, I\'m a bard. The Crest of Song is awake, {name}.']],
      done:  [['bard', 'I\'m writing you a verse. What rhymes with {name}? Don\'t tell me. I like to suffer for it.']]
    },
    baker: {
      first: [['baker', 'Supper for the whole village, and it\'s all on the far side of that gate! Forty honey buns, {name}. Forty. Cooling without me.']],
      again: [['baker', 'I put one bun aside in case of heroes. It was delicious. I\'ll bake you another.']],
      done:  [['baker', 'Do I smell the gate opening? No, that\'s cinnamon. But soon!']],
      ended: [['baker', 'The buns are saved! Have two. Have three, you\'ve been walking all day.']]
    },
    fisher: {
      first: [['fisher', 'Quiet spot, this. The griffin statue over yonder sheds gold feathers, folk say. I\'ve fished up a boot, a kettle and one feather.']],
      again: [['fisher', 'Try the edges of things. Ends of piers, castle corners, behind trees. That\'s where feathers and good fish go.']],
      ended: [['fisher', 'Gate\'s open, is it? I\'ll come along when this one bites. Been nearly biting since spring.']]
    },
    scholar: {
      first: [['scholar', 'It says here the crests were made by three friends who could never agree on anything except supper. I find that encouraging.']],
      again: [['scholar', 'Lamps in a ring have a charming property: the order you wake them never matters. Only which ones.']],
      ended: [['scholar', 'Page two hundred: "And beyond the gate lies" ... and then there\'s jam on it. You\'ll have to go and look.']]
    },
    apprentice: {
      first: [['apprentice', 'I\'m practicing walking in circles. It\'s for a spell. Probably.']],
      again: [['apprentice', 'I tried to magic the gate open. It\'s still shut, but now it smells of toast.']],
      ended: [['apprentice', 'It worked! I mean, you worked! I helped by not helping.']]
    },
    gateShut: [['knight', 'Still fast asleep. {left} to go, {name}. The gold marks will show you the way.']],
    chick: [['child', 'Ten feathers! All ten! And look, something tiny has followed them. {name}, I think you have a griffin chick now.']],
    finale: [
      ['knight', 'Good evening, gate. This is {name}, who came by boat this morning and has already mended the lamps, the garden and the tune.'],
      ['knight', '...']
    ],
    after: [['knight', 'Nineteen years I have stood here, and it never once opened that fast. Welcome home, {name}.']]
  };
})();
