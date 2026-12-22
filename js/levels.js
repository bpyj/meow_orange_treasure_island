// Game configuration, island content, map positions, and shared state.
// Kept as classic browser globals so GitHub Pages needs no build step.

var PARENT_PASSWORD = "meoworange123";

var islands = [
  {name:"Home Harbor", icon:0x2693},
  {name:"Fruit Cove", icon:0x1F34A},
  {name:"Sunflower Garden", icon:0x1F33B},
  {name:"Splash Lagoon", icon:0x1F30A},
  {name:"Toy Chest Island", icon:0x1F9F8},
  {name:"Soccer Beach", icon:0x26BD},
  {name:"Rainbow Cliffs", icon:0x1F3A8},
  {name:"Magic Library", icon:0x1F4DA},
  {name:"Ice Cream Shore", icon:0x1F368},
  {name:"Treasure Island", icon:0x1F3C6}
];

// Story layer: why Meow Orange is here, the island's themed danger,
// the honest signage clue, and what fails/what is won.
var islandStory = [
  { reason:"The voyage begins! Meow Orange steps onto the dock to set sail.",
    dangerName:"Wobbly Dock", dangerIcon:"🌊",
    clue:"Sign: Count every plank from 0 to 10, paw over paw!",
    fail:"Splash! A wobbly plank tipped Meow Orange into the water!",
    prize:"Set sail with the old treasure map in paw!",
    bg:"https://i.postimg.cc/Y9k5FK5g/home-harbor-bg.jpg" },

  { reason:"The map says: stop here first and gather oranges for the long journey ahead.",
    dangerName:"Naughty Monkeys", dangerIcon:"🐵",
    clue:"Sign: Walk the numbers 10 to 20 in order, or the monkeys will snatch your fruit!",
    fail:"A naughty monkey swung down and swiped an orange!",
    prize:"A basket of juicy oranges, packed for the trip!",
    bg:"https://i.postimg.cc/ydLS4BBN/fruit-cove-bg.webp" },

  { reason:"The map says: pick sunflower seeds here — they'll keep everyone's energy up at sea.",
    dangerName:"Buzzy Bees", dangerIcon:"🐝",
    clue:"Sign: Step only where the numbers 20 to 30 lead, or the bees will buzz you away!",
    fail:"A buzzy bee chased Meow Orange right off the path!",
    prize:"A pouch of golden sunflower seeds!",
    bg:"https://i.postimg.cc/C5WGXYHc/sunflower-garden-bg.webp" },

  { reason:"The map says: find a pearl in the lagoon — it may help later on the water.",
    dangerName:"Slippery Rocks", dangerIcon:"🦀",
    clue:"Sign: Follow 30 to 40 in order, or the slippery rocks (and grumpy crabs!) will trip you up!",
    fail:"A slippery rock — and a pinchy crab — sent Meow Orange tumbling!",
    prize:"A shiny lagoon pearl!",
    bg:"https://i.postimg.cc/gcCXRgMK/splash-lagoon-bg.webp" },

  { reason:"The map says: an old wind-up compass is hidden among the toys here.",
    dangerName:"Marching Toy Soldiers", dangerIcon:"♟️",
    clue:"Sign: March the numbers 40 to 50 in order, in step with the toy soldiers!",
    fail:"A marching toy soldier bumped Meow Orange out of line!",
    prize:"A wind-up compass that always points to Treasure Island!",
    bg:"https://i.postimg.cc/1zBpPbZB/toy-chest-bg.webp" },

  { reason:"The map says: a loyal friend is waiting to join the crew at the beach.",
    dangerName:"Wild Soccer Balls", dangerIcon:"⚽",
    clue:"Sign: Dribble through 50 to 60 in order, or a stray soccer ball will knock you down!",
    fail:"A wild soccer ball rolled right into Meow Orange!",
    prize:"A new first mate: a friendly puppy named Biscuit!",
    bg:"https://i.postimg.cc/kMv2BzYq/soccer-beach-bg.webp" },

  { reason:"The map says: rope and paint are stashed at the top of the cliffs.",
    dangerName:"Gusty Winds", dangerIcon:"💨",
    clue:"Sign: Climb 60 to 70 in careful order, or a gust of wind will blow you off the ledge!",
    fail:"A gusty wind blew Meow Orange right off the cliff path!",
    prize:"Climbing rope and bright paint for the journey!",
    bg:"https://i.postimg.cc/Pr4GFkJr/rainbow-cliffs-bg-v3.webp" },

  { reason:"The map says: half of an old scroll is hidden deep in the library shelves.",
    dangerName:"Shushing Owl", dangerIcon:"🦉",
    clue:"Sign: Tiptoe through 70 to 80 in order, or the shushing owl will chase you out!",
    fail:"The library owl swooped down with a stern \"SHOO!\"",
    prize:"The missing half of the treasure scroll!",
    bg:"https://i.postimg.cc/KjdqkRp1/magic-library-bg-v2.webp" },

  { reason:"The map says: cooling ice cream is needed before the last, hot stretch to Treasure Island.",
    dangerName:"Sticky Puddles", dangerIcon:"🍦",
    clue:"Sign: Scoop your way through 80 to 90 in order, or a sticky puddle will trap your paws!",
    fail:"A sticky melted puddle trapped Meow Orange's paws!",
    prize:"A cooler full of ice cream for the final leg!",
    bg:"https://i.postimg.cc/Kz533V95/ice-cream-shore-bg-v2.webp" },

  { reason:"At last — Treasure Island! One final path stands between Meow Orange and the treasure.",
    dangerName:"Guardian Parrot", dangerIcon:"🦜",
    clue:"Sign: Finish strong! Count 90 all the way to 100, or the guardian parrot will send you back!",
    fail:"Squawk! The guardian parrot shooed Meow Orange back down the path!",
    prize:"THE TREASURE! Meow Orange's quest is complete! 🏆",
    bg:"https://i.postimg.cc/g2Pp1JcD/treasure-island-bg.webp" }
];

var positions = [
  {x:18,y:7},{x:62,y:15},{x:22,y:23},{x:68,y:31},{x:18,y:39},
  {x:65,y:47},{x:20,y:55},{x:62,y:63},{x:24,y:73},{x:52,y:88}
];
var unlockedUpTo = 0;
var currentLevel = 0;
var glowIdx = -1;
