/* Griffinwood: The Three Crests - js/adventure/story7.js : the rest of the Academy, its grounds, the Watch and the vault. Adds to GW.AdvStory. */
(function () {
  'use strict';
  var ST = window.GW.AdvStory, k;
  Object.assign(ST.ITEMS, { trunks: { name: 'The hall is clear', who: 'larkwater' }, band: { name: 'Everyone in the right chair', who: 'lyra' }, buckets: { name: 'Supper, fairly shared', who: 'ysolde' }, pots: { name: 'The singing pots', who: 'holly' }, duel: { name: 'Seven careful duellists', who: 'thump' }, frogs: { name: 'After you. No, after you', who: 'nessa' }, line: { name: 'Eyes front', who: 'gruff' }, helmets: { name: 'Big ones at the bottom', who: 'tamsy' }, torches: { name: 'Not a dark corner left', who: 'fluff' }, mimics: { name: 'The honest chest', who: 'chesty' }, flags: { name: 'Mind that flagstone', who: 'oldhob' }, cogs: { name: 'All turning together', who: 'tickwick' } });
  ST.TRICK.stairs = ST.TRICK.grounds = ST.TRICK.watch = ST.TRICK.vault = {};
  Object.assign(ST.CAST, {
    tilda: { area: 'stairs', room: 'cy-wren', name: 'Tilda Ashdown', role: 'Prefect, and quite tired', at: [0, 5], face: 'right', chief: 'stairs' },
    larkwater: { area: 'stairs', room: 'cy-pip', name: 'Pip Larkwater', role: 'First day. Seven trunks', at: [0, 1], face: 'right', item: 'trunks' },
    lyra: { area: 'music', room: 'cls-mu-t', name: 'Maestra Lyra Bellweather', role: 'Conducts everything', at: [2, 5], face: 'down', item: 'band' },
    ysolde: { area: 'beasts', room: 'cls-be-t', name: 'Warden Ysolde Fennimore', role: 'Beast-keeping', at: [5, 7], face: 'right', item: 'buckets' },
    rowanash: { area: 'ember', room: 'stu2', name: 'Rowan Ash', role: 'Ember Hart', at: [3, 6], face: 'left' },
    mirafenn: { area: 'tidewing', room: 'stu4', name: 'Mira Fenn', role: 'Tidewing', at: [3, 6], face: 'left' },
    tibbs: { area: 'thornfox', room: 'dorm-thornfox0', name: 'Tibbs Underhay', role: 'Thornfox', at: [3, 6], face: 'left' },
    adaquill: { area: 'starmoth', room: 'dorm-starmoth0', name: 'Ada Quill', role: 'Starmoth', at: [3, 6], face: 'left' },
    alder: { area: 'court', room: 'hm-alder', name: 'Alder Pruett', role: 'Groundskeeper', at: [6, 7], face: 'left', chief: 'grounds' },
    calla: { area: 'court', room: 'cy-calla', name: 'Calla Briar', role: 'Revising, supposedly', at: [2, 7], face: 'down' },
    holly: { area: 'glass', room: 'gh-holly', name: 'Mistress Hollyhock Fenn', role: 'Head Gardener', at: [3, 5], face: 'down', item: 'pots' },
    thump: { area: 'practice', room: 'pg-thump', name: 'Coach Barnaby Thump', role: 'Duelling and defence', at: [10, 3], face: 'left', item: 'duel' },
    nessa: { area: 'lake', room: 'sl-nessa', name: 'Nessa Reedwell', role: 'Lifeguard', at: [3, 8], face: 'right', item: 'frogs' },
    osric: { area: 'boats', room: 'bh-osric', name: 'Osric Plank', role: 'Boatwright', at: [4, 5], face: 'down' },
    hugo: { area: 'maze', room: 'hm-hugo', name: 'Hugo Bramble', role: 'First-year. Lost since lunch', at: [3, 0], face: 'down' },
    gruff: { area: 'barracks', room: 'gruff-ironside', name: 'Sergeant Gruff Ironside', role: 'Drill sergeant of the Watch', at: [5, 5], face: 'down', item: 'line' },
    tamsy: { area: 'barracks', room: 'tamsy', name: 'Tamsy', role: 'Recruit. On polish duty', at: [1, 5], face: 'down', item: 'helmets' },
    wynn: { area: 'barracks', room: 'wynn', name: 'Wynn', role: 'Recruit. Guarding the trapdoor', at: [11, 5], face: 'left', chief: 'watch' },
    fluff: { area: 'dungeon', beast: 'gwi-dungeon-head0', rate: 1, name: 'Fluffikins', role: 'A very good boy, three times', at: [11, 2], face: 'down', item: 'torches' },
    chesty: { area: 'vault', beast: 'gwi-dungeon-mimic', cut: 'm', rate: 2, name: 'Chesty', role: 'Definitely a chest', at: [0, 6], face: 'right', item: 'mimics' },
    oldhob: { area: 'vault', room: 'wynn', name: 'Old Tobin', role: 'Retired adventurer. Gone fishing', at: [9, 4], face: 'left', item: 'flags' },
    tickwick: { area: 'clockvault', beast: 'gwi-dungeon-clock-tick', cut: 't', seq: [4, 4, 4, 5], rate: 3, name: 'Tickwick', role: 'Clockwork warden', at: [10, 5], face: 'down', item: 'cogs' },
    ondine_h: { area: 'clocks', room: 'ondine-halt', name: 'Madame Ondine Halt', role: 'Curator of the stopped clocks', at: [4, 5], face: 'down', chief: 'vault', late: true }
  });
  var W = {
    tilda: {
      first: [['tilda', 'Mind your feet! Oh, you\'re not a first-year. Good. I\'ve had eleven of them today, and one was in a cupboard.'], ['tilda', 'Tilda Ashdown, prefect. This is the Great Staircase. It\'s supposed to float about and take people to bed. This morning it stopped, and nobody can get up to the houses.'],
              ['tilda', 'It has always gone round with the school day. Arrive, lessons, supper, bed. But Pip\'s luggage has jammed the hall, the band can\'t agree where to sit, and the beasts won\'t eat.'], ['tilda', 'If somebody could get the day unstuck, I think that the stairs would follow. Music is under the window, and beast-keeping is at the far end.']],
      again: [['tilda', 'Pip\'s trunks, the band, and the feed buckets. I\'d help, but I\'m holding a first-year\'s hamster.']],
      finale: [['tilda', 'The hall\'s clear, I can hear actual music, and something in beast-keeping just burped. Now, hold on to your hat...'], ['tilda', 'It\'s moving! Look at it go! Oh, well done, you grumpy old thing!'], ['larkwater', 'Does that mean I can go to bed? I\'m not tired. I just want to see which bed is mine.'],
               ['tilda', 'Stand on the compass in the middle of the floor, and tell the stairs which house you want. Ember Hart, Tidewing, Thornfox or Starmoth.'], ['tilda', 'And the garden gate\'s open again. That green one, on the left. Go and get some air, {name}. You\'ve earned it.']],
      done: [['tilda', 'Stand on the compass, and the stairs will take you to any of the houses. Say please. It remembers.']]
    },
    larkwater: {
      first: [['larkwater', 'Hello! I\'m Pip. It\'s my first day. My gran packed for me. She packed for ALL the weathers.'], ['larkwater', 'The stairs stand on that brass foot, over on the right. It has to slide along to the left edge of the carpet, or nothing moves. But my trunks are in the way.'],
              ['larkwater', 'The trunks only slide lengthways. Stand at one end, and push. They won\'t go sideways. I tried. I made a noise.'], ['larkwater', 'I\'m very sorry about the hat trunk. There\'s only one hat in it. It\'s a big hat.']],
      again: [['larkwater', 'Get the brass foot over to the left edge. Stand at the end of a trunk to push it. They only go lengthways.']], hint: [['larkwater', 'I think that one next! Push it from the bright spot.']], reset: [['larkwater', 'They\'re all back where I dropped them. Sorry.']],
      won: [['larkwater', 'It\'s in! It went CLUNK! Did you hear it go clunk?'], ['larkwater', 'I\'ve stacked all of my trunks in the corner. Gran says that a tidy hall is a tidy mind. I haven\'t got either, usually.']], done: [['larkwater', 'I\'ve been here one day and I\'ve already fixed the stairs. Well. I was standing next to you.']]
    },
    lyra: {
      first: [['lyra', 'Stop, stop, stop! No, not you, darling. You haven\'t started. THEM. My band is sitting in quite the wrong chairs.'], ['lyra', 'Six instruments, six chairs. There is only one way that they\'ll all play nicely.'], ['lyra', 'There are two chairs between the tuba and the drum. The harp has one end of the row, and the flute has the other.'],
              ['lyra', 'The fiddle is right beside the tuba. The drum is right beside the flute. And the bells are somewhere to the left of the drum.'], ['lyra', 'Pick one up, and swap it with another. Left is the end by the stairs door. Your left, darling, not the tuba\'s.']],
      again: [['lyra', 'Two chairs between the tuba and the drum. The harp and the flute have an end each. The fiddle is beside the tuba, the drum is beside the flute, and the bells are to the left of the drum.']], hint: [['lyra', 'Listen...']], reset: [['lyra', 'Back to the muddle that we started with. Deep breaths, everyone.']],
      won: [['lyra', 'Ahh. AHH. Do you hear it? That\'s a CHORD. We haven\'t had one of those since Tuesday.'], ['lyra', 'The tuba is smiling. I didn\'t know that it could.']], done: [['lyra', 'We\'re playing the going-upstairs music. It\'s mostly the same note, but it gets higher.']]
    },
    ysolde: {
      first: [['ysolde', 'Shh. Slow hands. They\'ve had a fright, and they won\'t eat until it\'s fair.'], ['ysolde', 'There are nine buckets, with one scoop in the smallest and nine in the biggest. They stand in a square. Each beast eats along a line: across, down, or corner to corner.'],
              ['ysolde', 'Every line has to come to the same. They can count, you see. The owlet does it on her toes.'], ['ysolde', 'Two of the buckets are iron, and they\'re fixed to the floor. You can swap the rest. Each line should come to fifteen.']],
      again: [['ysolde', 'Fifteen scoops in every line. Across, down, and corner to corner. The iron ones don\'t move.']], hint: [['ysolde', 'Look at the owlet. She\'s staring at a bucket.']], reset: [['ysolde', 'All back. Slow hands.']],
      won: [['ysolde', 'There. Listen. That\'s munching. That\'s the best sound in the whole school.'], ['ysolde', 'The moss-wyrm has just leaned on you. That\'s a very great honour. Don\'t move for a bit.']], done: [['ysolde', 'They\'re all asleep, with full tummies. The wyrm hums when she\'s happy. You can feel it in the floor.']]
    },
    rowanash: { first: [['rowanash', 'You came up on the stairs! They bring people to Ember Hart when they\'re cold. Sit by the fire. That\'s a rule. It\'s our only rule.'], ['rowanash', 'We toast things. Bread, mostly. Once, a sock. We don\'t talk about the sock.']], again: [['rowanash', 'Toast? It\'s bread this time. I checked.']], done: [['rowanash', 'Toast? It\'s bread this time. I checked.']] },
    mirafenn: { first: [['mirafenn', 'Welcome to Tidewing. If you hear waves at night, that\'s the pipes. If you hear singing, that\'s also the pipes. We\'ve asked them to stop.'], ['mirafenn', 'The bottle on the shelf has a message in it. We send one every term. So far, they\'ve all come back.']], again: [['mirafenn', 'The latest message said, "Dear Tidewing, please stop writing." It had lovely handwriting.']], done: [['mirafenn', 'The latest message said, "Dear Tidewing, please stop writing." It had lovely handwriting.']] },
    tibbs: { first: [['tibbs', 'Password? No, don\'t tell me. I\'ve forgotten it too. Come in quickly, before somebody asks us.'], ['tibbs', 'Thornfox has four secret passages. Three of them go to the kitchen. The fourth one goes to the kitchen the long way round.']], again: [['tibbs', 'You didn\'t see a tunnel. If you did see a tunnel, would you mind closing it?']], done: [['tibbs', 'You didn\'t see a tunnel. If you did see a tunnel, would you mind closing it?']] },
    adaquill: { first: [['adaquill', 'Oh! Don\'t turn the lamp down. The moths are doing their homework. So am I. We\'re copying each other.'], ['adaquill', 'Starmoth is at the very top, so we get the stars first. By the time that they get down to Thornfox, they\'re second-hand.']], again: [['adaquill', 'There\'s a new star tonight. I\'ve called it Kevin.']], done: [['adaquill', 'There\'s a new star tonight. I\'ve called it Kevin.']] },
    alder: {
      first: [['alder', 'Afternoon. Alder Pruett. I look after everything here that hasn\'t got a roof on.'], ['alder', 'It\'s the Summer Fair tomorrow, and the grounds aren\'t ready. Holly\'s pots won\'t sing in tune. The Coach can\'t stand his duellists up without somebody getting singed. And there\'s a traffic jam on the lake. Of frogs.'],
              ['alder', 'The glasshouse is through the iron gate. The practice grounds are through the wooden one, and the lake\'s beyond that.'], ['alder', 'You can have a go at my hedge maze, too. It\'s only a small one. We\'ve only lost the one student. He\'s fine. I can hear him.']],
      again: [['alder', 'Holly\'s pots, the Coach\'s duellists, and the frogs. Then we can put out the bunting.']],
      finale: [['alder', 'The pots are singing, nobody\'s on fire, and the frogs have shaken hands. That\'s a Fair, that is.'], ['calla', 'Is it the Fair already? I\'ve revised one page. It was the page with my name on it.'], ['alder', 'I do like it when it\'s all ready and nobody\'s here yet. It\'s like holding your breath.'],
               ['alder', 'Funny thing, though. When the pots sang, something underneath us sang back. A long way down. Three voices, and one of them was snoring.'], ['alder', 'There\'s nothing under here but the old dungeon. And the Watch keeps the key to that. It\'s the barracks door, in the castle wall. You might just ask them.']],
      done: [['alder', 'Best Fair in years. Somebody won a marrow. I\'m not saying who. It was me.']]
    },
    calla: { first: [['calla', 'I\'m revising. I came out here so that nobody would interrupt me. Then I watched a sparrow for an hour.'], ['calla', 'He\'s called Bernard. He\'s got a wife, and strong opinions about crusts.']], again: [['calla', 'Bernard has just had an argument with a leaf. He won.']], done: [['calla', 'Bernard entered the Fair. He came third in Best Hat. It was a crumb.']] },
    holly: {
      first: [['holly', 'Don\'t slam the door. The fern sulks. Hollyhock Fenn. Holly will do.'], ['holly', 'These are singing pots. There are two ones, two twos, two threes and two fours, and they only sing if they\'re spaced just so.'], ['holly', 'Between the two ones, there\'s exactly one pot. Between the two twos, exactly two. Three between the threes, and four between the fours.'],
              ['holly', 'The four at the end is rooted to the shelf, so leave it be. Pick up the others and swap them about. When a pair\'s happy, it glows.']],
      again: [['holly', 'One pot between the ones, two between the twos, three between the threes, four between the fours.']], hint: [['holly', 'That one there has got its mouth open. It\'s trying to tell you something.']], reset: [['holly', 'Back as they were. The fern\'s rolling its eyes.']],
      won: [['holly', 'Hush, now. There! That\'s the tune. My mother had these pots, and hers before her. I haven\'t heard them all sing at once since I was knee-high to a bean.'], ['holly', 'The fern\'s crying. It\'ll say it\'s pollen.']], done: [['holly', 'If you\'re off into the maze, keep the hedge on your right hand. Or on your left. Just don\'t ask the signpost.']]
    },
    thump: {
      first: [['thump', 'HELLO! Coach Thump! I\'m not shouting, this is my voice!'], ['thump', 'Seven duellists, seven rows! A spell flies in a straight line, or cornerways, until it hits something! So nobody stands in line with anybody else! Not across, not down, not cornerways!'],
              ['thump', 'Ida and Tobias are already on the lawn, and they\'re not to be moved! They\'ve bowed! Find places for the other five!'], ['thump', 'We tried it without a plan last week! That\'s why the bench is purple!']],
      again: [['thump', 'Seven on the lawn, and nobody in line with anybody! Across, down or cornerways! If they glow red, they\'re about to get wet!']], hint: [['thump', 'THERE! Somebody ought to stand THERE! Or ought not to!']], reset: [['thump', 'Everybody off! Except for Ida and Tobias! They\'ve bowed!']],
      won: [['thump', 'BEAUTIFUL! Seven spells, and nobody\'s a teapot!'], ['thump', '(This is my quiet voice. That was really very good. Don\'t tell them I\'ve got a quiet voice.)']], done: [['thump', 'FINE FORM! KEEP YOUR ELBOWS IN!']]
    },
    nessa: {
      first: [['nessa', 'No running, no diving, no turning anybody into anything within three feet of the edge. Nessa. Lifeguard.'], ['nessa', 'Three green frogs want to go right. Three brown frogs want to go left. There\'s one empty pad. They\'ve been saying "after you" since breakfast.'],
              ['nessa', 'A frog can hop on to the next pad if it\'s empty, or over one frog on to an empty pad. They never go backwards. It\'s a matter of pride.'], ['nessa', 'Tap on the edge beside a frog, and it\'ll hop. If they get stuck, I\'ll blow the whistle and they\'ll all start again.']],
      again: [['nessa', 'Green frogs to the right, brown frogs to the left. Hop to the next pad, or over one frog. No going back.']], hint: [['nessa', 'That one looks ready to go.']], reset: [['nessa', 'Peep! Everybody back to the start.']],
      won: [['nessa', 'And they\'re across. No splashing, no arguing. One of them just bowed.'], ['nessa', 'Best behaved swimmers I\'ve had all year. You should see the third-years.']], done: [['nessa', 'The frogs have started a club. It\'s called After You. Nobody will go in first.']]
    },
    osric: { first: [['osric', 'Come in, mind the tar. This\'ll be the finest rowing boat in Griffinwood, when I\'ve found out which end\'s the front.'], ['osric', 'Every oar on that wall has got a name. The third one along is Gerald. He pulls to the left. We don\'t mention it.']], again: [['osric', 'I\'ve decided this is the front. No. Wait. That\'s a bench.']], done: [['osric', 'We raced her at the Fair. She went round in a circle, but she did it very fast.']] },
    hugo: { first: [['hugo', 'Oh, thank goodness, a person! Are you lost too? We could be lost together. I\'ve got half a sandwich.'], ['hugo', 'I came in at lunchtime to see the sundial in the middle. I\'ve found the way in nine times. I don\'t WANT the way in.'], ['hugo', 'The signpost says "This way", and points at the hedge. I think that it\'s the hedge\'s signpost.']], again: [['hugo', 'I\'m not lost. I\'m just resting, in a place that I don\'t know.']], done: [['hugo', 'I heard the Fair over the hedge. It sounded nice. I had the rest of my sandwich.']] }
  };
  Object.assign(W, {
    wynn: {
      first: [['wynn', 'Halt! Who goes there? Sorry. I have to say that. I like your hat.'], ['wynn', 'Wynn, of the Watch. I\'m guarding this trapdoor. It\'s the dungeon down there. It\'s been making noises. Not scary noises. Sad ones.'],
              ['wynn', 'I\'d let you down to look, but the Sergeant won\'t sign anything until the parade\'s straight. And Tamsy won\'t stop crying until the helmets are put away.'], ['wynn', 'Sort those two out, and I\'ll look the other way. I\'ve been practising. See? The other way.']],
      again: [['wynn', 'Straighten the parade for the Sergeant, and stack the helmets with Tamsy. Then it\'s down the hatch, and see what\'s so sad.']],
      finale: [['wynn', 'It\'s stopped! The sad noise has stopped! What WAS it?'], ['wynn', 'A dog? THREE heads? And he was only scared of the DARK?'], ['gruff', 'What\'s this? Fourteen years I\'ve been posting guards on that hatch, against a PUPPY?'], ['gruff', '...Is he a good boy?'],
               ['wynn', 'The Sergeant\'s got something in his eye. In both of them. He\'s taking a biscuit down.'], ['wynn', 'They say that there\'s another door down there, in the back wall. Iron. It goes to the vault. If the hound likes you, I don\'t suppose there\'s anybody left to stop you.']],
      done: [['wynn', 'I guard the biscuits now. It\'s a promotion. The iron door in the dungeon\'s open, if you\'re going on down.']]
    },
    gruff: {
      first: [['gruff', 'CHIN UP! SHOULDERS BACK! Oh. You\'re a civilian. As you were.'], ['gruff', 'Seven shields, and they\'re in no sort of order! I want RED at the left, then BLUE, GREEN, GOLD, PURPLE, ORANGE and TEAL! Smallest number at the left!'],
              ['gruff', 'They only know one order! "ABOUT TURN!" Tap a shield, and everybody from the left-hand end up to that shield turns about, all in one block! First becomes last, and last becomes first!'], ['gruff', 'You\'ve got eight shouts! After that, my voice goes, and they all wander off for soup!']],
      again: [['gruff', 'One to seven, left to right! Tap a shield, and everybody up to that one turns about! Eight shouts!']], hint: [['gruff', 'I\'d shout at THAT one!']], reset: [['gruff', 'FALL OUT! And fall back in again, exactly as wrong as before!']],
      won: [['gruff', 'LOOK AT THAT! Straight as a ruler! I could lay a table on them!'], ['gruff', 'I shall write to my mother. Permission granted, civilian. For whatever it was.']], done: [['gruff', 'I go down there on Thursdays. For security. I take a brush, and a squeaky duck. For security.']]
    },
    tamsy: {
      first: [['tamsy', '(sniff) I polished them all. Every single helmet. And I put them back on the wrong stands. He\'ll make me polish the soup.'], ['tamsy', 'All five go on the last stand, the one with the ribbon. The biggest goes at the bottom, and the smallest at the top.'],
              ['tamsy', 'You can only lift the top one off a stand. And you mustn\'t ever put a big one on top of a little one, or it squashes the feather.'], ['tamsy', 'Press once to lift a helmet, and again to put it down.']],
      again: [['tamsy', 'All five on the ribbon stand. One at a time, and never a big one on top of a little one.']], hint: [['tamsy', 'I think you lift that one next. Then it goes over there, where it\'s sparkling.']], reset: [['tamsy', 'Back where I put them. The wrong way. (sniff)']],
      won: [['tamsy', 'It\'s a perfect stack! And not one squashed feather!'], ['tamsy', 'I can see my face in them. I look a lot happier than I did this morning.']], done: [['tamsy', 'The Sergeant said, "Adequate." ADEQUATE! He\'s never said that to anybody!']]
    },
    fluff: {
      first: [['fluff', '(The first head looks at you over its spectacles, and shakes.) Oh. Oh dear. Is it a burglar? We\'re supposed to bark at burglars. Would you mind if we didn\'t?'], ['fluff', '(The second head is asleep. The third one licks your hand.) That\'s Lefty. That\'s Middle. I\'m Specs. Together, we\'re Fluffikins.'],
              ['fluff', 'The torches went out. It\'s very dark, you see, and we\'ve only got six eyes.'], ['fluff', 'Would you light the flagstones, over on the other side? Every one of them? Torchlight goes in straight lines, until it meets a crate.'], ['fluff', 'But don\'t let two torches shine on each other. It makes them jealous. And a number on a crate means that exactly that many torches should be touching it.']],
      again: [['fluff', 'Light every stone. Torches shine straight, and crates stop them. No two torches may see each other. The numbers say how many torches touch that crate.']], hint: [['fluff', 'Middle just talked in his sleep. He said, "There."']], reset: [['fluff', 'It\'s dark again. We\'re being ever so brave.']],
      won: [['fluff', 'Oh! There\'s a floor! It\'s got no monsters on it at all! We\'d been imagining LOTS.'], ['fluff', '(All three heads bark at once. It is the happiest noise you have ever heard. Something upstairs falls over.)']], done: [['fluff', '(Lefty is chewing a squeaky duck. Middle is snoring. Specs is reading the label on the biscuit tin.) Best. Day.']]
    },
    chesty: {
      first: [['chesty', 'Hello. I am a chest. An ordinary one. I have never blinked.'], ['chesty', '...All right. You saw that. I\'m a mimic. We\'re ALL mimics, except for one of us. Would you like to play? Nobody ever comes down here to play.'],
              ['chesty', 'Each of those chests has a label. Some of the labels are true, and some of them are fibs. I\'ll tell you how many are true. You work out which one\'s the real chest.'], ['chesty', 'There are three rounds. Read the labels, and open one. If you open a mimic, you only get licked.']],
      again: [['chesty', 'Read every label. I\'ve told you how many are true. Only one chest can make that add up.']], hint: [['chesty', 'Pretend that it\'s the first one, and count up the true labels. Then pretend that it\'s the second one. Keep going.']], reset: [['chesty', 'From the top! Round one!']],
      won: [['chesty', 'You found it three times! And you never once kicked anybody! You\'d be amazed how rare that is.'], ['chesty', 'The treasure\'s a button. It\'s a really good button. You can look at it whenever you like.']], done: [['chesty', 'I\'m practising being a wardrobe. Don\'t laugh. Do I look like a wardrobe?']]
    },
    oldhob: {
      first: [['oldhob', 'Mind where you put your feet. Tobin\'s the name. I used to be an adventurer like you. Then I sat down, and it was lovely.'], ['oldhob', 'This floor\'s got eight loose flagstones in it. Nothing nasty. They tip you into the laundry.'],
              ['oldhob', 'I\'ve chalked some numbers. A number says how many of the stones round it are loose. That\'s all eight ways, corners as well. The numbered ones are safe.'], ['oldhob', 'Put a flag on every loose one, and we can all walk about in peace.']],
      again: [['oldhob', 'Eight loose stones. Each number counts the loose ones round it, corners as well.']], hint: [['oldhob', 'I\'ve got a feeling in my knee about that one.']], reset: [['oldhob', 'I\'ve pulled up the flags. Start fresh. Sit down first, if you like. I would.']],
      won: [['oldhob', 'That\'s the lot. Thirty years I\'ve been walking round the edge of this room.'], ['oldhob', 'I might go across the middle, now. I might not. It\'s nice just to know that I could.']], done: [['oldhob', 'I went across the middle. Twice. Then I had a sit down.']]
    },
    tickwick: {
      first: [['tickwick', 'Tick. Good. Tock. Morning. Tick. Or evening. I am Tickwick. I look after the. Tock. Clockwork.'], ['tickwick', 'It has all run down. The big spring is behind that door, and the door needs a. Tick. Train. Not a choo-choo. A train of cogs.'],
              ['tickwick', 'There are five pegs, and eight cogs in the tray. Two cogs will turn together if their teeth meet. The number on the floor between two pegs says what those two cogs must add up to.'], ['tickwick', 'No cog can be in two. Tock. Places at once. I have tried.']],
      again: [['tickwick', 'Each number is what the two cogs beside it must. Tick. Add up to. Every cog can be used once.']], hint: [['tickwick', 'That peg. My spring says. Tock. That peg.']], reset: [['tickwick', 'All the cogs are back in the. Tick. Tray.']],
      won: [['tickwick', 'Tick tock tick tock tick tock! Listen! No gaps! I can say a whole sentence! I can say TWO!'], ['tickwick', 'The Mainspring Door is open. The Gearworks is through there, and beyond that, the hall where the clocks have stopped. There\'s a lady in there who will want to know. Do run. I\'ll dust.']], done: [['tickwick', 'I have dusted everything. I have dusted the snail. It said thank you, I think. It takes a while.']]
    },
    ondine_h: {
      first: [['ondine_h', 'Hush. Do you hear that? No. Neither do I. That\'s what a stopped clock sounds like.'], ['ondine_h', 'Every clock in here keeps one moment, the one that it stopped at. A first step. A last dance. The very second that somebody said yes.'], ['ondine_h', 'They all wound down when the big spring did. Without it, I can\'t open them and look. If Tickwick\'s cogs were turning, and the floor were safe, and the chests had had their game... well.']],
      again: [['ondine_h', 'The chests, the floor, and Tickwick\'s cogs. Then we shall see what the clocks have kept.']],
      finale: [['ondine_h', 'There. Do you feel it, in the floor? The big spring\'s breathing again.'], ['ondine_h', 'Look, they\'re opening. That\'s the day the school was built. That\'s the first lamp in the village. And that little one, there, is from this year.'], ['ondine_h', 'It\'s you. You\'re walking up to the gate in your new hat, and you don\'t know a single person.'],
               ['ondine_h', 'And now look at how many there are. The bard, and the goose, and the prefect. A dog with three heads. All of that was still to come, and you just walked in.'], ['ondine_h', 'I\'ll keep that one wound, I think. It\'s a good moment. You\'ll have others. Go on, {name}. Go and have them.']],
      done: [['ondine_h', 'Yours is third from the left, on the top row. It runs a little fast. It\'s excited.']]
    }
  });
  for (k in W) ST[k] = W[k];
  ST.CARD.watch = { title: 'A very good boy', line: '{name} straightened the parade, stacked the helmets, and lit the dungeon from end to end. It turns out that the monster under the castle just wanted a night-light.' };
  ST.CARD.vault = { title: 'The big spring', line: '{name} won a game against five chests, flagged the floor, and set the clockwork turning. Deep under the castle, every stopped clock is remembering something nice.' };
  ST.CARD.stairs = { title: 'Going up', line: '{name} cleared the hall, seated the band, and got supper on for the beasts. The Great Staircase is moving again, and it knows where everybody sleeps.' };
  ST.CARD.grounds = { title: 'Ready for the Fair', line: '{name} tuned the singing pots, kept seven duellists apart, and taught six frogs to take turns. The bunting is up. Something under the lawn is humming along.' };
})();
