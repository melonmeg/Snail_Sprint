import { Snail, TriviaQuestion, QuestionPack } from './types';

export const SNAILS: Snail[] = [
  {
    id: 'garden_snail',
    name: 'Penny Pincher',
    emoji: '🐌',
    rarity: 'Common',
    traits: { speed: 4, acceleration: 6, luck: 5 },
    description: 'A traditional garden traveler. Loves fresh lettuce, long glides in the shade, and pacing herself. Super reliable!',
    color: '#e2a175', // peach flesh
    shellColor: '#a16a44', // brown shell
    shellPattern: 'spiral',
    unlocked: true,
    unlockRequirement: 'Unlocked by default!'
  },
  {
    id: 'strawberry_snail',
    name: 'Berry Sweet',
    emoji: '🍓',
    rarity: 'Rare',
    traits: { speed: 6, acceleration: 7, luck: 5 },
    description: 'A pastel pink explorer with a shell resembling a wild strawberry. She gets high acceleration boosts when excited!',
    color: '#ffcad4', // light pink skin
    shellColor: '#ff4d6d', // strawberry pink/red shell
    shellPattern: 'spots',
    unlocked: true,
    unlockRequirement: 'Unlocked by default!'
  },
  {
    id: 'sunflower_snail',
    name: 'Sunny Side',
    emoji: '🌻',
    rarity: 'Rare',
    traits: { speed: 7, acceleration: 5, luck: 6 },
    description: 'Wearing a custom collar of golden sunflower petals. Sunny flourishes in the warm sunbeams and gains extra velocity.',
    color: '#ffe3e3', // pale warm skin
    shellColor: '#ffb703', // sunny yellow shell
    shellPattern: 'stripes',
    unlocked: true,
    unlockRequirement: 'Win 1 race to claim Sunny!'
  },
  {
    id: 'moon_dew_snail',
    name: 'Luna Glow',
    emoji: '🌙',
    rarity: 'Epic',
    traits: { speed: 5, acceleration: 5, luck: 9 },
    description: 'An ethereal lavender snail that leaves a glistening trail of starlight. Her extreme luck creates easier trivia events.',
    color: '#e8dcff', // pale violet skin
    shellColor: '#7209b7', // rich indigo shell
    shellPattern: 'spiral',
    unlocked: true,
    unlockRequirement: 'Win 2 races in a row!'
  },
  {
    id: 'amanita_snail',
    name: 'Shroomy Spore',
    emoji: '🍄',
    rarity: 'Epic',
    traits: { speed: 6, acceleration: 8, luck: 6 },
    description: 'Covered in a scarlet amanita shell with cute white spots. Shroomy is quirky, eccentric, and absolutely adores damp pebbles.',
    color: '#e5ffd1', // lime-yellow tint skin
    shellColor: '#d90429', // vibrant crimson red shell
    shellPattern: 'spots',
    unlocked: true,
    unlockRequirement: 'Answer 10 garden trivia questions correctly!'
  },
  {
    id: 'prism_snail',
    name: 'Cosmic Prism',
    emoji: '🌈',
    rarity: 'Legendary',
    traits: { speed: 9, acceleration: 6, luck: 8 },
    description: 'A magical, shimmering rainbow-hued legend. It refracts morning garden dews into dazzling light paths.',
    color: '#e3f2fd', // celestial blue skin
    shellColor: '#6366f1', // violet/rainbow base
    shellPattern: 'stripes',
    unlocked: true,
    unlockRequirement: 'Achieve a trivia streak of 5 correct answers!'
  }
];

export const QUESTION_PACKS: QuestionPack[] = [
  {
    id: 'cozy_garden',
    name: 'Cozy Garden',
    description: 'Delightful questions about plants, flowers, and standard garden life.',
    difficulty: 'Easy',
    icon: '🌱',
    color: 'from-emerald-400 to-teal-500'
  },
  {
    id: 'mini_beasts',
    name: 'Mini Beasts',
    description: 'Discover the tiny wonders: bees, ants, butterflies, and snail friends!',
    difficulty: 'Medium',
    icon: '🦋',
    color: 'from-cyan-400 to-blue-500'
  },
  {
    id: 'mystical_fungi',
    name: 'Fungi & Flora',
    description: 'Magical secret garden lore, mushrooms, spores, and ancient botanical trivia.',
    difficulty: 'Hard',
    icon: '🍄',
    color: 'from-pink-400 to-rose-500'
  },
  {
    id: 'math_sprint',
    name: 'Garden Math',
    description: 'Crunch addition, subtraction, geometry, and logic patterns to speed up your snail.',
    difficulty: 'Easy',
    icon: '🧮',
    color: 'from-amber-400 to-orange-500'
  }
];

export const TRIVIA_QUESTIONS: Record<string, TriviaQuestion[]> = {
  cozy_garden: [
    {
      id: 'g1',
      category: 'Plants',
      question: 'Which of these flowers is famous for turning its head to face the sun?',
      options: ['Tulip', 'Sunflower', 'Rose'],
      correctAnswer: 'Sunflower',
      explanation: 'Sunflowers exhibit heliotropism, turning from east to west to follow the sun across the daytime sky.',
      eventTitle: 'Golden Petal',
      eventDescription: 'A towering golden blossom bows down to reveal a puzzle! Help your snail solve it.',
      eventIllustration: 'flower'
    },
    {
      id: 'g2',
      category: 'Botany',
      question: 'What sweet nectar do bees gather from colorful garden flowers to make honey?',
      options: ['Nectar', 'Sap', 'Dewdrop'],
      correctAnswer: 'Nectar',
      explanation: 'Bees drink nectar from flowers and transform it into honey inside their cozy hives.',
      eventTitle: 'Dreamy Bumble',
      eventDescription: 'A chubby bubblebee drops a glowing nectar drop but will only share if you answer correctly!',
      eventIllustration: 'butterfly'
    },
    {
      id: 'g3',
      category: 'Garden Critters',
      question: 'Earthworms are fantastic helpers! What do they do that makes garden soil rich and healthy?',
      options: ['Burrow & aerate soil', 'Sing bedtime songs', 'Carry giant twigs'],
      correctAnswer: 'Burrow & aerate soil',
      explanation: 'Earthworms tunnel through soil, creating spaces for air and water to help baby roots breathe.',
      eventTitle: 'Wiggle Tunnel',
      eventDescription: 'A friendly worm pops up from the ground offering a shortcut through its cozy tunnel!',
      eventIllustration: 'pebble'
    },
    {
      id: 'g4',
      category: 'Plants',
      question: 'What is the green substance in plant leaves that captures sunlight to generate energy?',
      options: ['Chlorophyll', 'Spore Dust', 'Pollen Juice'],
      correctAnswer: 'Chlorophyll',
      explanation: 'Chlorophyll makes leaves green and drives photosynthesis, converting solar rays into plant treats.',
      eventTitle: 'Radiant Leaf',
      eventDescription: 'An ultra-shiny leaf floats down, capturing bright sunbeams. Touch it and solve its riddle!',
      eventIllustration: 'flower'
    },
    {
      id: 'g5',
      category: 'Flowers',
      question: 'Which of these is NOT a real type of flower?',
      options: ['Snapdragon', 'Tiger Lily', 'Cotton Candy Tulip'],
      correctAnswer: 'Cotton Candy Tulip',
      explanation: 'While adorable, a Cotton Candy Tulip is made up! Snapdragons and Tiger Lilies are real garden beauties.',
      eventTitle: 'Witchy Petal Shop',
      eventDescription: 'A mysterious wooden shop offers a rare bulb tag. Identify the real flower to buy it!',
      eventIllustration: 'flower'
    },
    {
      id: 'g6',
      category: 'Critters',
      question: 'Which of these garden guests is well known for sleeping upside down?',
      options: ['Bat', 'Squirrely', 'Robin Bird'],
      correctAnswer: 'Bat',
      explanation: 'Little garden micro-bats hang upside down by their tiny feet to rest during bright sunny days.',
      eventTitle: 'Under the Roof',
      eventDescription: 'An upside-down bat yawns and asks you a twilight query from the garden archway.',
      eventIllustration: 'snail'
    },
    {
      id: 'g7',
      category: 'Botanical',
      question: 'How do carrots grow their edible orange treasure?',
      options: ['As underground taproots', 'Hanging high on trees', 'Floating on ponds'],
      correctAnswer: 'As underground taproots',
      explanation: 'Carrots are taproots that plunge straight down into the garden soil, storing sweetness underground.',
      eventTitle: 'Giant Carrot Patch',
      eventDescription: 'You run directly into a rich carrot patch. Help pull the taproot for a delicious energy booster!',
      eventIllustration: 'pebble'
    },
    {
      id: 'g8',
      category: 'Garden Math',
      question: 'If a daisy has 12 white petals, and a gust of wind blows away 4 petals, how many petals are left?',
      options: ['8 petals', '9 petals', '6 petals'],
      correctAnswer: '8 petals',
      explanation: '12 - 4 = 8 petals left on the flower head.',
      eventTitle: 'Daisy Breeze',
      eventDescription: 'A wind gust ruffles a daisy! Help count the remaining petals.',
      eventIllustration: 'flower'
    },
    {
      id: 'g9',
      category: 'Garden Math',
      question: 'You plant 3 sunflower seeds in each of 6 garden containers. How many sunflower plants grow if all succeed?',
      options: ['15 plants', '18 plants', '21 plants'],
      correctAnswer: '18 plants',
      explanation: '3 times 6 equals 18 gorgeous towering sunflowers!',
      eventTitle: 'Sunflower Rows',
      eventDescription: 'Count the beautiful future giant yellow blossoms.',
      eventIllustration: 'flower'
    },
    {
      id: 'g10',
      category: 'Garden Math',
      question: 'A garden watering system sprays 5 liters of water per minute. How much water does it spray in 8 minutes?',
      options: ['35 liters', '40 liters', '45 liters'],
      correctAnswer: '40 liters',
      explanation: '5 liters/min times 8 minutes equals 40 liters of hydrating rain!',
      eventTitle: 'Sprinkler Math',
      eventDescription: 'Configure the garden sprinkler valve before it shuts off!',
      eventIllustration: 'clover'
    }
  ],
  mini_beasts: [
    {
      id: 'b1',
      category: 'Snail Lore',
      question: 'What are the tentacles on a snail’s head primarily used for?',
      options: ['Seeing and smelling', 'Biting lettuce', 'Fending off frogs'],
      correctAnswer: 'Seeing and smelling',
      explanation: 'The upper tentacles hold eyes, while the lower short tentacles smell and feel around the earth!',
      eventTitle: 'Curious Antennae',
      eventDescription: 'A wise old snail blocks the path, asking what your top tentacles are really for.',
      eventIllustration: 'snail'
    },
    {
      id: 'b2',
      category: 'Anatomy',
      question: 'How many legs does a garden spider have?',
      options: ['6 legs', '8 legs', '10 legs'],
      correctAnswer: '8 legs',
      explanation: 'Spiders are arachnids and proudly hold 8 legs, distinguishing them from six-legged insects!',
      eventTitle: 'Dewy Web Barrier',
      eventDescription: 'A beautiful silver web covered in sparkling morning dew blocks the path. Crawl through!',
      eventIllustration: 'butterfly'
    },
    {
      id: 'b3',
      category: 'Insects',
      question: 'Which insect goes through a cozy cocoon phase to transform into a gorgeous butterfly?',
      options: ['Caterpillar', 'Ladybug', 'Grasshopper'],
      correctAnswer: 'Caterpillar',
      explanation: 'Caterpillars build a chrysalis (or cocoon) and undergo metamorphosis to become flying butterflies!',
      eventTitle: 'Silk Hammock',
      eventDescription: 'A little caterpillar hanging in a silk sleeping bag asks a riddle before starting its nap.',
      eventIllustration: 'butterfly'
    },
    {
      id: 'b4',
      category: 'Critters',
      question: 'What keeps a snail from drying out when traveling over warm sidewalks or soil?',
      options: ['Moist slime trail', 'Sipping bubble tea', 'A tiny sun umbrella'],
      correctAnswer: 'Moist slime trail',
      explanation: 'Snails produce a hydrating layer of mucus/slime that protects them and lets them glide safely!',
      eventTitle: 'Glittery Trail',
      eventDescription: 'The road gets dry and rough! Keep your hydration high by validating the slime trail mechanic.',
      eventIllustration: 'snail'
    },
    {
      id: 'b5',
      category: 'Beasts',
      question: 'Which of these garden critters can jump up to twenty times their own body length?',
      options: ['Grasshopper', 'Stag Beetle', 'Common Snail'],
      correctAnswer: 'Grasshopper',
      explanation: 'Grasshoppers have powerful hind leg springs, launching them high above tall garden grass weeds!',
      eventTitle: 'Grass Launcher',
      eventDescription: 'A friendly grasshopper offers to lift you on its springy legs if you solve its riddle!',
      eventIllustration: 'clover'
    },
    {
      id: 'b6',
      category: 'Insects',
      question: 'What insect is famous for carrying up to 50 times its own body weight?',
      options: ['Worker Ant', 'Dragonfly', 'Mosquito'],
      correctAnswer: 'Worker Ant',
      explanation: 'Ants are incredibly strong! They easily carry massive leaves and breadcrumbs back to their nest.',
      eventTitle: 'The Ant Highway',
      eventDescription: 'A line of worker ants marching in perfect unison demands you state their strength limit!',
      eventIllustration: 'pebble'
    },
    {
      id: 'b7',
      category: 'Insects',
      question: 'How do cute crickets make their cheerful evening chirping sounds?',
      options: ['By rubbing wings together', 'Singing with tiny vocal cords', 'Stomping on logs'],
      correctAnswer: 'By rubbing wings together',
      explanation: 'Male crickets rub the comb-like ridges of their wings together to serenade the garden twilight.',
      eventTitle: 'Twilight Orchestra',
      eventDescription: 'A cricket conductor warms up his band. Help tune their song with your answer!',
      eventIllustration: 'clover'
    },
    {
      id: 'b8',
      category: 'Beast Math',
      question: 'An ant carries 3 bits of leaf, while its buddy carries 4 times as much. How many leaf bits is the buddy carrying?',
      options: ['12 bits', '16 bits', '7 bits'],
      correctAnswer: '12 bits',
      explanation: '3 multiplied by 4 equals 12 leaf pieces!',
      eventTitle: 'Ant Payloads',
      eventDescription: 'Calculate the total strength carried by the heavy helper ant!',
      eventIllustration: 'pebble'
    },
    {
      id: 'b9',
      category: 'Beast Math',
      question: 'A caterpillar crawls 2 cm every 5 seconds. How far will it travel in 25 seconds?',
      options: ['10 cm', '8 cm', '15 cm'],
      correctAnswer: '10 cm',
      explanation: 'In 25 seconds, there are five 5-second intervals. 5 times 2 cm equals 10 cm!',
      eventTitle: 'Caterpillar Speed',
      eventDescription: 'Calculate the crawler progress along the horizontal stem.',
      eventIllustration: 'butterfly'
    },
    {
      id: 'b10',
      category: 'Beast Math',
      question: 'A spider spinning a web has 8 anchor points. If each anchor has 3 threads, how many thread paths meet in the center?',
      options: ['24 paths', '16 paths', '32 paths'],
      correctAnswer: '24 paths',
      explanation: '8 anchor points multiplied by 3 threads per anchor equals 24 thread paths!',
      eventTitle: 'Web Geometric Grid',
      eventDescription: 'Solve the spider’s geometric thread count formula.',
      eventIllustration: 'butterfly'
    }
  ],
  mystical_fungi: [
    {
      id: 'f1',
      category: 'Invertebrates',
      question: 'Which of these marine animals is a distant cousin to snails, also belonging to the Mollusk family?',
      options: ['Octopus', 'Sea Jelly', 'Seahorse'],
      correctAnswer: 'Octopus',
      explanation: 'Both snails and octopuses are mollusks! They share specialized muscular feet and mantle systems.',
      eventTitle: 'Cosmic Uncle',
      eventDescription: 'An ancient ocean tapestry on a ancient stone plaque shows a multi-armed cousin. Decode it!',
      eventIllustration: 'pebble'
    },
    {
      id: 'f2',
      category: 'Mycology',
      question: 'What is the secret underground network of fine white fungal web threads called?',
      options: ['Mycelium', 'Spore root', 'Glitter Net'],
      correctAnswer: 'Mycelium',
      explanation: 'Mycelium is a huge hidden web feeding mushrooms and exchanging nutrients with tree roots!',
      eventTitle: 'Whispering Ground',
      eventDescription: 'The ground glows pale neon. The secret mycelium path asks you to name its vast network.',
      eventIllustration: 'mushroom'
    },
    {
      id: 'f3',
      category: 'Fauna',
      question: 'Which adorable little garden-dwelling mammal roll themselves into a prickly ball when scared?',
      options: ['Hedgehog', 'Mole rat', 'Wild Hamster'],
      correctAnswer: 'Hedgehog',
      explanation: 'Hedgehogs use sweet defensive spines by curling into a tight round ball of safety.',
      eventTitle: 'Prickly Roll',
      eventDescription: 'A nervous little hedgehog blocks the path as a prickly sphere. Give the passcode to unroll!',
      eventIllustration: 'clover'
    },
    {
      id: 'f4',
      category: 'Mycology',
      question: 'Are mushrooms classified as plants, animals, or fungi?',
      options: ['Fungi', 'Plants', 'Animals'],
      correctAnswer: 'Fungi',
      explanation: 'Mushrooms are Fungi! They do not perform photosynthesis, instead eating decayed organic matter.',
      eventTitle: 'The Wise Amanita',
      eventDescription: 'A huge, gorgeous crimson toadstool asks you to declare its biological kingdom!',
      eventIllustration: 'mushroom'
    },
    {
      id: 'f5',
      category: 'Mystical Plants',
      question: 'What glowing biological phenomenon lets select fungi and insects shine in dark garden nights?',
      options: ['Bioluminescence', 'Phosphor magic', 'Photosynthesis of night'],
      correctAnswer: 'Bioluminescence',
      explanation: 'Bioluminescence is a chemical reaction emitting soft, radiant light, guiding night garden life.',
      eventTitle: 'Glow Spore Grotto',
      eventDescription: 'An ultra-dark mossy cave invites you in. Light up the cave with your knowledge!',
      eventIllustration: 'mushroom'
    },
    {
      id: 'f6',
      category: 'Flora',
      question: 'Which plant is carnivorous and devours unsuspecting bugs that land inside its springy traps?',
      options: ['Venus Flytrap', 'Dandelion puff', 'Stinging Nettle'],
      correctAnswer: 'Venus Flytrap',
      explanation: 'Venus Flytraps snap closed in a split second when prey triggers sensitive hairs inside their leaves!',
      eventTitle: 'Toothy Blossom',
      eventDescription: 'A sleeping Venus Flytrap is blocking the road. Answer to safely pass its sweet teeth!',
      eventIllustration: 'flower'
    },
    {
      id: 'f7',
      category: 'Botany',
      question: 'How do ferns and mosses reproduce since they don’t grow any seeds or colorful flowers?',
      options: ['Spores', 'Baby seedlings', 'Bud divisions'],
      correctAnswer: 'Spores',
      explanation: 'Ferns and mosses release microscopic spores carried on the wind to grow new plants.',
      eventTitle: 'Misty Fern Archway',
      eventDescription: 'Under a grand green frond arch, spores mist down. Identify the propagation dust!',
      eventIllustration: 'clover'
    },
    {
      id: 'f8',
      category: 'Flora Math',
      question: 'A glowing mushroom colony grows by doubling every day. If there are 7 mushrooms today, how many will there be in 2 days?',
      options: ['14 mushrooms', '28 mushrooms', '21 mushrooms'],
      correctAnswer: '28 mushrooms',
      explanation: 'Day 1: 7 * 2 = 14. Day 2: 14 * 2 = 28 mushrooms!',
      eventTitle: 'Mushroom Double',
      eventDescription: 'Solve the exponential decay/growth of the bio-luminescent colony.',
      eventIllustration: 'mushroom'
    },
    {
      id: 'f9',
      category: 'Flora Math',
      question: 'A moss carpet covers 3 square meters. If spores spread the carpet by +12 square meters, what is the new size?',
      options: ['15 sq.m', '24 sq.m', '18 sq.m'],
      correctAnswer: '15 sq.m',
      explanation: '3 + 12 equals exactly 15 square meters of lush moss!',
      eventTitle: 'Moss Cover',
      eventDescription: 'Solve the total sum of moss spread across the damp stone floor.',
      eventIllustration: 'clover'
    },
    {
      id: 'f10',
      category: 'Flora Math',
      question: 'A wild truffle hunter finds 24 truffles and distributes them evenly among 4 baskets. How many in each?',
      options: ['6 truffles', '8 truffles', '5 truffles'],
      correctAnswer: '6 truffles',
      explanation: '24 divided by 4 equals 6 delicious truffles per basket!',
      eventTitle: 'Truffle Division',
      eventDescription: 'Divide the valuable underground fungi evenly into each basket.',
      eventIllustration: 'pebble'
    }
  ],
  math_sprint: [
    {
      id: 'm1',
      category: 'Arithmetic',
      question: 'A garden snail crawls at 4 cm/min. If it gets a speed boost of +8 cm/min, what is its new speed?',
      options: ['10 cm/min', '12 cm/min', '16 cm/min'],
      correctAnswer: '12 cm/min',
      explanation: '4 + 8 = 12 cm/min! A super fast acceleration surge.',
      eventTitle: 'Snail Speedup',
      eventDescription: 'Calculate the total speed boost before your snail crosses the leaf bridge!',
      eventIllustration: 'snail'
    },
    {
      id: 'm2',
      category: 'Subtraction',
      question: 'A clover patch has 15 ladybugs. If 6 ladybugs fly away to visit a rose, how many are left?',
      options: ['9 ladybugs', '8 ladybugs', '7 ladybugs'],
      correctAnswer: '9 ladybugs',
      explanation: '15 - 6 = 9! Basic crawly bug subtraction.',
      eventTitle: 'Ladybug Flight',
      eventDescription: 'Help count the ladybugs remaining in the clover shade.',
      eventIllustration: 'clover'
    },
    {
      id: 'm3',
      category: 'Multiplication',
      question: 'A small garden bed has 4 rows of marigolds. If each row has exactly 5 flowers, how many in total?',
      options: ['16 flowers', '20 flowers', '24 flowers'],
      correctAnswer: '20 flowers',
      explanation: '4 rows times 5 flowers/row equals 20 garden marigolds!',
      eventTitle: 'Marigold Grid',
      eventDescription: 'Calculate the total flower count to nourish your snail wrapper.',
      eventIllustration: 'flower'
    },
    {
      id: 'm4',
      category: 'Geometry',
      question: 'A garden bed shaped like a square has sides measuring 6 meters. What is its total perimeter?',
      options: ['12 meters', '24 meters', '36 meters'],
      correctAnswer: '24 meters',
      explanation: 'A square has 4 sides. 4 times 6 meters equals 24 meters total perimeter!',
      eventTitle: 'Square Bed',
      eventDescription: 'The portal gate is locked with a geometric perimeter puzzle.',
      eventIllustration: 'pebble'
    },
    {
      id: 'm5',
      category: 'Division',
      question: 'Penny has 18 lettuce seeds to distribute equally among 3 snail friends. How many does each get?',
      options: ['6 seeds', '5 seeds', '8 seeds'],
      correctAnswer: '6 seeds',
      explanation: '18 divided by 3 equals 6 seeds per snail!',
      eventTitle: 'Lettuce Feast',
      eventDescription: 'Share the lettuce seeds equitably with your fellow shell buddies.',
      eventIllustration: 'snail'
    },
    {
      id: 'm6',
      category: 'Patterns',
      question: 'What is the next number in this leafy sequence: 2, 5, 8, 11, __ ?',
      options: ['12', '14', '15'],
      correctAnswer: '14',
      explanation: 'The sequence increases by adding 3 every step. 11 + 3 satisfies 14!',
      eventTitle: 'Leafy Sequence',
      eventDescription: 'A pattern of dew drops follows a sequence. Solve for the last drop!',
      eventIllustration: 'clover'
    },
    {
      id: 'm7',
      category: 'Fractions',
      question: 'An apple falls from a tree and decomposes. Woodlice eat exactly 1/4th of it. In percentage, how much is eaten?',
      options: ['20%', '25%', '50%'],
      correctAnswer: '25%',
      explanation: '1/4th of any garden organic amount translates directly to 25%!',
      eventTitle: 'Apple Feast',
      eventDescription: 'Track the digestion progress percentage of the decomposing apple!',
      eventIllustration: 'butterfly'
    },
    {
      id: 'm8',
      category: 'Arithmetic',
      question: 'If a honeybee visits 9 flowers per minute, how many flowers will it visit in 6 minutes?',
      options: ['45 flowers', '54 flowers', '63 flowers'],
      correctAnswer: '54 flowers',
      explanation: '9 multiplied by 6 equals 54 flower stops!',
      eventTitle: 'Honeybee Count',
      eventDescription: 'Formulate the busy bee flower schedule to get honey.',
      eventIllustration: 'butterfly'
    },
    {
      id: 'm9',
      category: 'Subtraction',
      question: 'A garden watering can holds 12 liters. You use 7 liters on the rose beds. How many liters are left?',
      options: ['5 liters', '6 liters', '4 liters'],
      correctAnswer: '5 liters',
      explanation: '12 minus 7 leaves exactly 5 liters of garden watering can reservoir.',
      eventTitle: 'Watering Can',
      eventDescription: 'Calculate the leftover reservoir to prevent dry trails.',
      eventIllustration: 'pebble'
    },
    {
      id: 'm10',
      category: 'Logic',
      question: 'If red snails are faster than blue snails, and blue snails are faster than yellow snails, which is fastest?',
      options: ['Red snails', 'Blue snails', 'Yellow snails'],
      correctAnswer: 'Red snails',
      explanation: 'Since Red > Blue and Blue > Yellow, transitive logic determines Red is the fastest!',
      eventTitle: 'Transitive Speed',
      eventDescription: 'Derive the speedy champion using transitive logic!',
      eventIllustration: 'snail'
    }
  ]
};
