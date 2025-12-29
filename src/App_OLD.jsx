import React, { useState, useEffect } from 'react';

// ==================== DATA MODULES ====================

const GAME_DATA = {
  spelling: {
    A: [{word: 'APPLE', emoji: '🍎'}, {word: 'ANT', emoji: '🐜'}, {word: 'AIRPLANE', emoji: '✈️'}, {word: 'AVOCADO', emoji: '🥑'}, {word: 'ARROW', emoji: '➡️'}, {word: 'ANCHOR', emoji: '⚓'}, {word: 'ASTRONAUT', emoji: '👨‍🚀'}, {word: 'ANGEL', emoji: '👼'}, {word: 'ALLIGATOR', emoji: '🐊'}, {word: 'AMBULANCE', emoji: '🚑'}, {word: 'ACORN', emoji: '🌰'}, {word: 'AXE', emoji: '🪓'}, {word: 'APRON', emoji: '👔'}, {word: 'ALIEN', emoji: '👽'}, {word: 'AWARD', emoji: '🏆'}, {word: 'ARMCHAIR', emoji: '🪑'}, {word: 'ARCH', emoji: '🏛️'}, {word: 'ARTIST', emoji: '🎨'}, {word: 'ANVIL', emoji: '⚒️'}, {word: 'ALARM', emoji: '⏰'}],
    B: [{word: 'BALL', emoji: '⚽'}, {word: 'BANANA', emoji: '🍌'}, {word: 'BEE', emoji: '🐝'}, {word: 'BOOK', emoji: '📚'}, {word: 'BUTTERFLY', emoji: '🦋'}, {word: 'BIRD', emoji: '🐦'}, {word: 'BEAR', emoji: '🐻'}, {word: 'BALLOON', emoji: '🎈'}, {word: 'BOAT', emoji: '⛵'}, {word: 'BELL', emoji: '🔔'}, {word: 'BONE', emoji: '🦴'}, {word: 'BOTTLE', emoji: '🍼'}, {word: 'BASKET', emoji: '🧺'}, {word: 'BRIDGE', emoji: '🌉'}, {word: 'BREAD', emoji: '🍞'}, {word: 'BATTERY', emoji: '🔋'}, {word: 'BRAIN', emoji: '🧠'}, {word: 'BOMB', emoji: '💣'}, {word: 'BUS', emoji: '🚌'}, {word: 'BABY', emoji: '👶'}],
    C: [{word: 'CAT', emoji: '🐱'}, {word: 'CAR', emoji: '🚗'}, {word: 'CAKE', emoji: '🎂'}, {word: 'CLOUD', emoji: '☁️'}, {word: 'CROWN', emoji: '👑'}, {word: 'COOKIE', emoji: '🍪'}, {word: 'CRAB', emoji: '🦀'}, {word: 'CANDLE', emoji: '🕯️'}, {word: 'CAMERA', emoji: '📷'}, {word: 'CARROT', emoji: '🥕'}, {word: 'CHEESE', emoji: '🧀'}, {word: 'CHERRY', emoji: '🍒'}, {word: 'CLOWN', emoji: '🤡'}, {word: 'CORN', emoji: '🌽'}, {word: 'COMPASS', emoji: '🧭'}, {word: 'CASTLE', emoji: '🏰'}, {word: 'CHAIR', emoji: '🪑'}, {word: 'CHICKEN', emoji: '🐔'}, {word: 'CLOCK', emoji: '🕐'}, {word: 'COMET', emoji: '☄️'}],
    D: [{word: 'DOG', emoji: '🐕'}, {word: 'DUCK', emoji: '🦆'}, {word: 'DINOSAUR', emoji: '🦕'}, {word: 'DRUM', emoji: '🥁'}, {word: 'DONUT', emoji: '🍩'}, {word: 'DOLPHIN', emoji: '🐬'}, {word: 'DIAMOND', emoji: '💎'}, {word: 'DOOR', emoji: '🚪'}, {word: 'DEER', emoji: '🦌'}, {word: 'DRAGON', emoji: '🐉'}, {word: 'DRESS', emoji: '👗'}, {word: 'DICE', emoji: '🎲'}, {word: 'DANDELION', emoji: '🌼'}, {word: 'DRAGONFLY', emoji: '🦟'}, {word: 'DUMBBELL', emoji: '🏋️'}, {word: 'DESERT', emoji: '🏜️'}, {word: 'DOVE', emoji: '🕊️'}, {word: 'DOLL', emoji: '🪆'}, {word: 'DART', emoji: '🎯'}, {word: 'DANCER', emoji: '💃'}],
    E: [{word: 'EGG', emoji: '🥚'}, {word: 'ELEPHANT', emoji: '🐘'}, {word: 'EARTH', emoji: '🌍'}, {word: 'EYE', emoji: '👁️'}, {word: 'EAGLE', emoji: '🦅'}, {word: 'EGGPLANT', emoji: '🍆'}, {word: 'ELF', emoji: '🧝'}, {word: 'ENVELOPE', emoji: '✉️'}, {word: 'ENGINE', emoji: '🚂'}, {word: 'ERASER', emoji: '🧹'}, {word: 'EMERALD', emoji: '💚'}, {word: 'EASEL', emoji: '🎨'}, {word: 'ENERGY', emoji: '⚡'}, {word: 'EIGHT', emoji: '8️⃣'}, {word: 'ESCALATOR', emoji: '🛗'}, {word: 'EARRING', emoji: '👂'}, {word: 'ENTRANCE', emoji: '🚪'}, {word: 'ECLIPSE', emoji: '🌑'}, {word: 'ELBOW', emoji: '💪'}, {word: 'EXIT', emoji: '🚪'}],
    F: [{word: 'FISH', emoji: '🐟'}, {word: 'FLOWER', emoji: '🌸'}, {word: 'FIRE', emoji: '🔥'}, {word: 'FOX', emoji: '🦊'}, {word: 'FROG', emoji: '🐸'}, {word: 'FLAG', emoji: '🚩'}, {word: 'FOOTBALL', emoji: '🏈'}, {word: 'FORK', emoji: '🍴'}, {word: 'FLASHLIGHT', emoji: '🔦'}, {word: 'FEATHER', emoji: '🪶'}, {word: 'FAIRY', emoji: '🧚'}, {word: 'FAN', emoji: '🪭'}, {word: 'FOUNTAIN', emoji: '⛲'}, {word: 'FLAME', emoji: '🔥'}, {word: 'FRUIT', emoji: '🍇'}, {word: 'FACTORY', emoji: '🏭'}, {word: 'FENCE', emoji: '🚧'}, {word: 'FINGER', emoji: '👆'}, {word: 'FIREWORK', emoji: '🎆'}, {word: 'FOLDER', emoji: '📁'}],
    G: [{word: 'GRAPES', emoji: '🍇'}, {word: 'GIRAFFE', emoji: '🦒'}, {word: 'GUITAR', emoji: '🎸'}, {word: 'GIFT', emoji: '🎁'}, {word: 'GHOST', emoji: '👻'}, {word: 'GLOBE', emoji: '🌐'}, {word: 'GOAT', emoji: '🐐'}, {word: 'GARDEN', emoji: '🏡'}, {word: 'GORILLA', emoji: '🦍'}, {word: 'GLASSES', emoji: '👓'}, {word: 'GLOVE', emoji: '🧤'}, {word: 'GEM', emoji: '💎'}, {word: 'GATE', emoji: '🚧'}, {word: 'GOLDFISH', emoji: '🐠'}, {word: 'GAME', emoji: '🎮'}, {word: 'GENIE', emoji: '🧞'}, {word: 'GEAR', emoji: '⚙️'}, {word: 'GIRL', emoji: '👧'}, {word: 'GOOSE', emoji: '🪿'}, {word: 'GRAVEL', emoji: '🪨'}],
    H: [{word: 'HEART', emoji: '❤️'}, {word: 'HOUSE', emoji: '🏠'}, {word: 'HORSE', emoji: '🐴'}, {word: 'HAT', emoji: '🎩'}, {word: 'HAMBURGER', emoji: '🍔'}, {word: 'HAMMER', emoji: '🔨'}, {word: 'HELICOPTER', emoji: '🚁'}, {word: 'HONEY', emoji: '🍯'}, {word: 'HIPPO', emoji: '🦛'}, {word: 'HOOK', emoji: '🪝'}, {word: 'HARP', emoji: '🎵'}, {word: 'HELMET', emoji: '🪖'}, {word: 'HAND', emoji: '✋'}, {word: 'HEDGEHOG', emoji: '🦔'}, {word: 'HORN', emoji: '📯'}, {word: 'HOSPITAL', emoji: '🏥'}, {word: 'HOTEL', emoji: '🏨'}, {word: 'HURRICANE', emoji: '🌀'}, {word: 'HUMMINGBIRD', emoji: '🐦'}, {word: 'HARMONICA', emoji: '🎼'}],
    I: [{word: 'ICE CREAM', emoji: '🍦'}, {word: 'ISLAND', emoji: '🏝️'}, {word: 'IGLOO', emoji: '⛄'}, {word: 'INK', emoji: '🖊️'}, {word: 'INSECT', emoji: '🪲'}, {word: 'IRON', emoji: '🔨'}, {word: 'IGUANA', emoji: '🦎'}, {word: 'ICICLE', emoji: '🧊'}, {word: 'IDEA', emoji: '💡'}, {word: 'INSTRUMENT', emoji: '🎺'}, {word: 'INBOX', emoji: '📥'}, {word: 'IRIS', emoji: '🌸'}, {word: 'INCH', emoji: '📏'}, {word: 'ICEBERG', emoji: '🧊'}, {word: 'INVITATION', emoji: '💌'}, {word: 'IVORY', emoji: '🐘'}, {word: 'ICON', emoji: '🖼️'}, {word: 'IMPALA', emoji: '🦌'}, {word: 'IGUANA', emoji: '🦎'}, {word: 'IRON', emoji: '⚙️'}],
    J: [{word: 'JELLYFISH', emoji: '🪼'}, {word: 'JACKET', emoji: '🧥'}, {word: 'JUICE', emoji: '🧃'}, {word: 'JET', emoji: '✈️'}, {word: 'JIGSAW', emoji: '🧩'}, {word: 'JAGUAR', emoji: '🐆'}, {word: 'JAR', emoji: '🫙'}, {word: 'JEANS', emoji: '👖'}, {word: 'JEWEL', emoji: '💎'}, {word: 'JUGGLER', emoji: '🤹'}, {word: 'JOYSTICK', emoji: '🕹️'}, {word: 'JUMP', emoji: '🦘'}, {word: 'JELLY', emoji: '🍮'}, {word: 'JAVELIN', emoji: '🏹'}, {word: 'JOURNEY', emoji: '🗺️'}, {word: 'JUNGLE', emoji: '🌴'}, {word: 'JOURNAL', emoji: '📓'}, {word: 'JESTER', emoji: '🃏'}, {word: 'JADE', emoji: '💚'}, {word: 'JERSEY', emoji: '👕'}],
    K: [{word: 'KITE', emoji: '🪁'}, {word: 'KEY', emoji: '🔑'}, {word: 'KING', emoji: '🤴'}, {word: 'KOALA', emoji: '🐨'}, {word: 'KANGAROO', emoji: '🦘'}, {word: 'KEYBOARD', emoji: '⌨️'}, {word: 'KETTLE', emoji: '🫖'}, {word: 'KNIFE', emoji: '🔪'}, {word: 'KNIGHT', emoji: '♞'}, {word: 'KIWI', emoji: '🥝'}, {word: 'KAYAK', emoji: '🛶'}, {word: 'KITTEN', emoji: '🐱'}, {word: 'KITCHEN', emoji: '🍳'}, {word: 'KETCHUP', emoji: '🍅'}, {word: 'KNOT', emoji: '🪢'}, {word: 'KERNEL', emoji: '🌽'}, {word: 'KNAPSACK', emoji: '🎒'}, {word: 'KALEIDOSCOPE', emoji: '🔮'}, {word: 'KISS', emoji: '💋'}, {word: 'KINGDOM', emoji: '🏰'}],
    L: [{word: 'LION', emoji: '🦁'}, {word: 'LEAF', emoji: '🍃'}, {word: 'LEMON', emoji: '🍋'}, {word: 'LIZARD', emoji: '🦎'}, {word: 'LOCK', emoji: '🔒'}, {word: 'LIGHTNING', emoji: '⚡'}, {word: 'LADYBUG', emoji: '🐞'}, {word: 'LAMP', emoji: '💡'}, {word: 'LOBSTER', emoji: '🦞'}, {word: 'LADDER', emoji: '🪜'}, {word: 'LLAMA', emoji: '🦙'}, {word: 'LIBRARY', emoji: '📚'}, {word: 'LIGHTHOUSE', emoji: '🗼'}, {word: 'LAPTOP', emoji: '💻'}, {word: 'LOTUS', emoji: '🪷'}, {word: 'LOLLIPOP', emoji: '🍭'}, {word: 'LUNCH', emoji: '🍱'}, {word: 'LIPSTICK', emoji: '💄'}, {word: 'LETTUCE', emoji: '🥬'}, {word: 'LEMUR', emoji: '🐒'}],
    M: [{word: 'MOON', emoji: '🌙'}, {word: 'MONKEY', emoji: '🐵'}, {word: 'MOUSE', emoji: '🐭'}, {word: 'MUSIC', emoji: '🎵'}, {word: 'MUSHROOM', emoji: '🍄'}, {word: 'MEDAL', emoji: '🏅'}, {word: 'MOUNTAIN', emoji: '⛰️'}, {word: 'MAGNET', emoji: '🧲'}, {word: 'MANGO', emoji: '🥭'}, {word: 'MIRROR', emoji: '🪞'}, {word: 'MASK', emoji: '🎭'}, {word: 'MERMAID', emoji: '🧜'}, {word: 'MAILBOX', emoji: '📬'}, {word: 'MICROSCOPE', emoji: '🔬'}, {word: 'MICROPHONE', emoji: '🎤'}, {word: 'METEOR', emoji: '☄️'}, {word: 'MAGICIAN', emoji: '🎩'}, {word: 'MARBLE', emoji: '🔮'}, {word: 'MOOSE', emoji: '🦌'}, {word: 'MONSTER', emoji: '👹'}],
    N: [{word: 'NOSE', emoji: '👃'}, {word: 'NEST', emoji: '🪺'}, {word: 'NOTEBOOK', emoji: '📓'}, {word: 'NINJA', emoji: '🥷'}, {word: 'NAIL', emoji: '💅'}, {word: 'NURSE', emoji: '👨‍⚕️'}, {word: 'NECKLACE', emoji: '📿'}, {word: 'NET', emoji: '🥅'}, {word: 'NARWHAL', emoji: '🐋'}, {word: 'NEEDLE', emoji: '🪡'}, {word: 'NIGHT', emoji: '🌃'}, {word: 'NEWSPAPER', emoji: '📰'}, {word: 'NATURE', emoji: '🌿'}, {word: 'NOODLE', emoji: '🍜'}, {word: 'NUTCRACKER', emoji: '🔩'}, {word: 'NINE', emoji: '9️⃣'}, {word: 'NICKEL', emoji: '🪙'}, {word: 'NEBULA', emoji: '🌌'}, {word: 'NAPKIN', emoji: '🧻'}, {word: 'NEPTUNE', emoji: '🪐'}],
    O: [{word: 'ORANGE', emoji: '🍊'}, {word: 'OCTOPUS', emoji: '🐙'}, {word: 'OWL', emoji: '🦉'}, {word: 'OCEAN', emoji: '🌊'}, {word: 'ONION', emoji: '🧅'}, {word: 'OTTER', emoji: '🦦'}, {word: 'OSTRICH', emoji: '🦢'}, {word: 'OLIVE', emoji: '🫒'}, {word: 'ORCHID', emoji: '🌺'}, {word: 'OVEN', emoji: '🔥'}, {word: 'OAK', emoji: '🌳'}, {word: 'ORBIT', emoji: '🛸'}, {word: 'OASIS', emoji: '🏝️'}, {word: 'OPERA', emoji: '🎭'}, {word: 'OXYGEN', emoji: '💨'}, {word: 'ORIGAMI', emoji: '📄'}, {word: 'ORNAMENT', emoji: '🎄'}, {word: 'OYSTER', emoji: '🦪'}, {word: 'OPAL', emoji: '💎'}, {word: 'OBSTACLE', emoji: '🚧'}],
    P: [{word: 'PIZZA', emoji: '🍕'}, {word: 'PANDA', emoji: '🐼'}, {word: 'PENGUIN', emoji: '🐧'}, {word: 'PIANO', emoji: '🎹'}, {word: 'PARROT', emoji: '🦜'}, {word: 'PUMPKIN', emoji: '🎃'}, {word: 'PENCIL', emoji: '✏️'}, {word: 'PEACOCK', emoji: '🦚'}, {word: 'POPCORN', emoji: '🍿'}, {word: 'PINEAPPLE', emoji: '🍍'}, {word: 'PLANET', emoji: '🪐'}, {word: 'PAINTBRUSH', emoji: '🖌️'}, {word: 'PYRAMID', emoji: '🔺'}, {word: 'PEARL', emoji: '🦪'}, {word: 'PILLOW', emoji: '🛏️'}, {word: 'POLICE', emoji: '👮'}, {word: 'POTATO', emoji: '🥔'}, {word: 'PRESENT', emoji: '🎁'}, {word: 'PIRATE', emoji: '🏴‍☠️'}, {word: 'PIGGY', emoji: '🐷'}],
    Q: [{word: 'QUEEN', emoji: '👸'}, {word: 'QUESTION', emoji: '❓'}, {word: 'QUILT', emoji: '🧶'}, {word: 'QUAIL', emoji: '🐦'}, {word: 'QUIZ', emoji: '📝'}, {word: 'QUARTER', emoji: '🪙'}, {word: 'QUARTZ', emoji: '💎'}, {word: 'QUIVER', emoji: '🏹'}, {word: 'QUIET', emoji: '🤫'}, {word: 'QUICK', emoji: '⚡'}, {word: 'QUICHE', emoji: '🥧'}, {word: 'QUALITY', emoji: '⭐'}, {word: 'QUANTUM', emoji: '⚛️'}, {word: 'QUOTATION', emoji: '💬'}, {word: 'QUADRANT', emoji: '📐'}, {word: 'QUARRY', emoji: '⛏️'}, {word: 'QUASAR', emoji: '🌟'}, {word: 'QUEST', emoji: '🗺️'}, {word: 'QUOTA', emoji: '📊'}, {word: 'QUOKKA', emoji: '🐹'}],
    R: [{word: 'RAINBOW', emoji: '🌈'}, {word: 'ROBOT', emoji: '🤖'}, {word: 'ROCKET', emoji: '🚀'}, {word: 'ROSE', emoji: '🌹'}, {word: 'RABBIT', emoji: '🐰'}, {word: 'RING', emoji: '💍'}, {word: 'RACCOON', emoji: '🦝'}, {word: 'ROLLER', emoji: '🎢'}, {word: 'RUBY', emoji: '💎'}, {word: 'RHINOCEROS', emoji: '🦏'}, {word: 'RAIN', emoji: '🌧️'}, {word: 'RULER', emoji: '📏'}, {word: 'RIBBON', emoji: '🎀'}, {word: 'RAKE', emoji: '🍂'}, {word: 'RAVEN', emoji: '🐦‍⬛'}, {word: 'RADIO', emoji: '📻'}, {word: 'ROPE', emoji: '🪢'}, {word: 'ROOSTER', emoji: '🐓'}, {word: 'RASPBERRY', emoji: '🫐'}, {word: 'RIVER', emoji: '🏞️'}],
    S: [{word: 'SUN', emoji: '☀️'}, {word: 'STAR', emoji: '⭐'}, {word: 'SNAKE', emoji: '🐍'}, {word: 'SNOWMAN', emoji: '⛄'}, {word: 'SPIDER', emoji: '🕷️'}, {word: 'STRAWBERRY', emoji: '🍓'}, {word: 'SHARK', emoji: '🦈'}, {word: 'SNAIL', emoji: '🐌'}, {word: 'SAXOPHONE', emoji: '🎷'}, {word: 'SCISSORS', emoji: '✂️'}, {word: 'SEAL', emoji: '🦭'}, {word: 'SATELLITE', emoji: '🛰️'}, {word: 'SWORD', emoji: '⚔️'}, {word: 'SWAN', emoji: '🦢'}, {word: 'SPACESHIP', emoji: '🚀'}, {word: 'SKATEBOARD', emoji: '🛹'}, {word: 'SANDWICH', emoji: '🥪'}, {word: 'SUITCASE', emoji: '💼'}, {word: 'SUNFLOWER', emoji: '🌻'}, {word: 'SNOWFLAKE', emoji: '❄️'}],
    T: [{word: 'TREE', emoji: '🌳'}, {word: 'TIGER', emoji: '🐯'}, {word: 'TURTLE', emoji: '🐢'}, {word: 'TRAIN', emoji: '🚂'}, {word: 'TRUCK', emoji: '🚚'}, {word: 'TROPHY', emoji: '🏆'}, {word: 'TOMATO', emoji: '🍅'}, {word: 'TELESCOPE', emoji: '🔭'}, {word: 'TORNADO', emoji: '🌪️'}, {word: 'TREASURE', emoji: '💰'}, {word: 'TOUCAN', emoji: '🦜'}, {word: 'TENT', emoji: '⛺'}, {word: 'TULIP', emoji: '🌷'}, {word: 'TURKEY', emoji: '🦃'}, {word: 'TRUMPET', emoji: '🎺'}, {word: 'TIGER', emoji: '🐅'}, {word: 'TOOTH', emoji: '🦷'}, {word: 'TELEVISION', emoji: '📺'}, {word: 'TOOLBOX', emoji: '🧰'}, {word: 'TRACTOR', emoji: '🚜'}],
    U: [{word: 'UMBRELLA', emoji: '☂️'}, {word: 'UNICORN', emoji: '🦄'}, {word: 'UFO', emoji: '🛸'}, {word: 'UNIFORM', emoji: '👔'}, {word: 'UKULELE', emoji: '🎸'}, {word: 'UNIVERSE', emoji: '🌌'}, {word: 'UMPIRE', emoji: '👨‍⚖️'}, {word: 'UTENSIL', emoji: '🍴'}, {word: 'URCHIN', emoji: '🦔'}, {word: 'UNDERSHIRT', emoji: '👕'}, {word: 'UNDERGROUND', emoji: '🚇'}, {word: 'UNLOCK', emoji: '🔓'}, {word: 'UPSTAIRS', emoji: '🪜'}, {word: 'ULTRAVIOLET', emoji: '🟣'}, {word: 'UMBRELLA', emoji: '🌂'}, {word: 'UPGRADE', emoji: '⬆️'}, {word: 'UPLOAD', emoji: '📤'}, {word: 'URANUS', emoji: '🪐'}, {word: 'UNICYCLE', emoji: '🚲'}, {word: 'USHER', emoji: '🎭'}],
    V: [{word: 'VIOLIN', emoji: '🎻'}, {word: 'VOLCANO', emoji: '🌋'}, {word: 'VAN', emoji: '🚐'}, {word: 'VASE', emoji: '🏺'}, {word: 'VAMPIRE', emoji: '🧛'}, {word: 'VEST', emoji: '🦺'}, {word: 'VIOLET', emoji: '💜'}, {word: 'VULTURE', emoji: '🦅'}, {word: 'VALLEY', emoji: '🏞️'}, {word: 'VINE', emoji: '🌿'}, {word: 'VACUUM', emoji: '🧹'}, {word: 'VENUS', emoji: '🪐'}, {word: 'VETERINARIAN', emoji: '👨‍⚕️'}, {word: 'VILLAGE', emoji: '🏘️'}, {word: 'VIKING', emoji: '⚔️'}, {word: 'VICTORY', emoji: '🏆'}, {word: 'VIDEO', emoji: '📹'}, {word: 'VANILLA', emoji: '🍦'}, {word: 'VIPER', emoji: '🐍'}, {word: 'VOYAGE', emoji: '⛵'}],
    W: [{word: 'WATERMELON', emoji: '🍉'}, {word: 'WHALE', emoji: '🐋'}, {word: 'WATCH', emoji: '⌚'}, {word: 'WOLF', emoji: '🐺'}, {word: 'WORM', emoji: '🪱'}, {word: 'WINDOW', emoji: '🪟'}, {word: 'WINDMILL', emoji: '🌾'}, {word: 'WIZARD', emoji: '🧙'}, {word: 'WALRUS', emoji: '🦭'}, {word: 'WOODPECKER', emoji: '🐦'}, {word: 'WAGON', emoji: '🛒'}, {word: 'WAFFLE', emoji: '🧇'}, {word: 'WREATH', emoji: '🎄'}, {word: 'WILLOW', emoji: '🌳'}, {word: 'WINGS', emoji: '🪽'}, {word: 'WRENCH', emoji: '🔧'}, {word: 'WALLET', emoji: '👛'}, {word: 'WATERFALL', emoji: '💦'}, {word: 'WHEAT', emoji: '🌾'}, {word: 'WHISTLE', emoji: '🎵'}],
    X: [{word: 'XYLOPHONE', emoji: '🎹'}, {word: 'X-RAY', emoji: '🩻'}, {word: 'XBOX', emoji: '🎮'}, {word: 'XEROX', emoji: '📄'}, {word: 'XMAS', emoji: '🎄'}, {word: 'XENON', emoji: '💡'}, {word: 'XEROPHYTE', emoji: '🌵'}, {word: 'XYLOGRAPH', emoji: '🖼️'}, {word: 'XENOPS', emoji: '🐦'}, {word: 'XENIAL', emoji: '🤝'}, {word: 'XYST', emoji: '🏛️'}, {word: 'XEBEC', emoji: '⛵'}, {word: 'XYSTER', emoji: '🔪'}, {word: 'XANTHIC', emoji: '🟡'}, {word: 'XING', emoji: '🚸'}, {word: 'XERIC', emoji: '🏜️'}, {word: 'XIPHOID', emoji: '🗡️'}, {word: 'XOANON', emoji: '🗿'}, {word: 'XENOGRAFT', emoji: '🧬'}, {word: 'XUREL', emoji: '🐟'}],
    Y: [{word: 'YARN', emoji: '🧶'}, {word: 'YOYO', emoji: '🪀'}, {word: 'YACHT', emoji: '⛵'}, {word: 'YAK', emoji: '🦬'}, {word: 'YELLOW', emoji: '🟡'}, {word: 'YOGURT', emoji: '🥛'}, {word: 'YAWN', emoji: '🥱'}, {word: 'YOLK', emoji: '🍳'}, {word: 'YARD', emoji: '🏡'}, {word: 'YETI', emoji: '☃️'}, {word: 'YAM', emoji: '🍠'}, {word: 'YOUTH', emoji: '👦'}, {word: 'YELL', emoji: '📢'}, {word: 'YIELD', emoji: '⚠️'}, {word: 'YODEL', emoji: '🎵'}, {word: 'YEARBOOK', emoji: '📖'}, {word: 'YUCCA', emoji: '🌿'}, {word: 'YEARLING', emoji: '🐴'}, {word: 'YOKE', emoji: '🐂'}, {word: 'YONDER', emoji: '👉'}],
    Z: [{word: 'ZEBRA', emoji: '🦓'}, {word: 'ZIPPER', emoji: '🤐'}, {word: 'ZOMBIE', emoji: '🧟'}, {word: 'ZOO', emoji: '🦁'}, {word: 'ZEPPELIN', emoji: '🎈'}, {word: 'ZUCCHINI', emoji: '🥒'}, {word: 'ZIGZAG', emoji: '〰️'}, {word: 'ZONE', emoji: '🚧'}, {word: 'ZENITH', emoji: '⬆️'}, {word: 'ZERO', emoji: '0️⃣'}, {word: 'ZEPHYR', emoji: '💨'}, {word: 'ZINNIA', emoji: '🌺'}, {word: 'ZODIAC', emoji: '♈'}, {word: 'ZOOLOGY', emoji: '🐾'}, {word: 'ZOOM', emoji: '🔍'}, {word: 'ZEST', emoji: '🍋'}, {word: 'ZEAL', emoji: '🔥'}, {word: 'ZINC', emoji: '⚗️'}, {word: 'ZIGGURAT', emoji: '🏛️'}, {word: 'ZIRCON', emoji: '💎'}]
  },
  
  sightWords: [
    {sentence: 'I ___ to school.', answer: 'go', options: ['go', 'went', 'run', 'see']},
    {sentence: 'The dog ___ big.', answer: 'is', options: ['is', 'are', 'was', 'am']},
    {sentence: 'She ___ a red ball.', answer: 'has', options: ['has', 'have', 'had', 'is']},
    {sentence: 'We ___ playing outside.', answer: 'are', options: ['are', 'is', 'was', 'am']},
    {sentence: '___ you like ice cream?', answer: 'Do', options: ['Do', 'Can', 'Are', 'Is']},
    {sentence: 'The cat ___ on the mat.', answer: 'sat', options: ['sat', 'sit', 'sees', 'runs']},
    {sentence: 'I ___ see the moon.', answer: 'can', options: ['can', 'will', 'am', 'do']},
    {sentence: 'This ___ my friend.', answer: 'is', options: ['is', 'are', 'am', 'was']},
    {sentence: 'They ___ very happy.', answer: 'are', options: ['are', 'is', 'was', 'were']},
    {sentence: 'He ___ run fast.', answer: 'can', options: ['can', 'will', 'does', 'is']},
    {sentence: 'I ___ a new book.', answer: 'have', options: ['have', 'has', 'had', 'am']},
    {sentence: 'The sun ___ bright.', answer: 'is', options: ['is', 'are', 'was', 'were']},
    {sentence: 'We ___ to the park.', answer: 'go', options: ['go', 'went', 'come', 'run']},
    {sentence: '___ is your name?', answer: 'What', options: ['What', 'Who', 'When', 'Where']},
    {sentence: 'She ___ sing well.', answer: 'can', options: ['can', 'will', 'does', 'is']},
    {sentence: 'I ___ cookies.', answer: 'like', options: ['like', 'likes', 'love', 'want']},
    {sentence: 'The bird ___ fly.', answer: 'can', options: ['can', 'will', 'does', 'is']},
    {sentence: 'You ___ my best friend.', answer: 'are', options: ['are', 'is', 'am', 'was']},
    {sentence: 'He ___ to school yesterday.', answer: 'went', options: ['went', 'go', 'goes', 'run']},
    {sentence: 'I ___ up early.', answer: 'get', options: ['get', 'got', 'wake', 'come']},
    {sentence: 'The flower ___ pretty.', answer: 'is', options: ['is', 'are', 'was', 'were']},
    {sentence: 'We ___ fun at the beach.', answer: 'had', options: ['had', 'have', 'has', 'get']},
    {sentence: 'She ___ her homework.', answer: 'does', options: ['does', 'do', 'did', 'make']},
    {sentence: 'I ___ pizza for dinner.', answer: 'want', options: ['want', 'wants', 'like', 'eat']},
    {sentence: '___ are you going?', answer: 'Where', options: ['Where', 'When', 'Why', 'What']},
    {sentence: 'They ___ good students.', answer: 'are', options: ['are', 'is', 'was', 'were']},
    {sentence: 'The baby ___ sleeping.', answer: 'is', options: ['is', 'are', 'was', 'am']},
    {sentence: 'I ___ my mom.', answer: 'love', options: ['love', 'like', 'help', 'see']},
    {sentence: 'We ___ to play games.', answer: 'like', options: ['like', 'want', 'love', 'need']},
    {sentence: 'He ___ a blue car.', answer: 'has', options: ['has', 'have', 'had', 'is']}
  ],
  
  pronouns: [
    {emoji: '👦', sentence: '___ is playing.', answer: 'He', options: ['He', 'She', 'It', 'They']},
    {emoji: '👧', sentence: '___ is reading.', answer: 'She', options: ['She', 'He', 'It', 'We']},
    {emoji: '🐱', sentence: '___ is sleeping.', answer: 'It', options: ['It', 'He', 'She', 'They']},
    {emoji: '👨👩', sentence: '___ are happy.', answer: 'They', options: ['They', 'We', 'He', 'She']},
    {emoji: '🧒', sentence: '___ am learning.', answer: 'I', options: ['I', 'We', 'You', 'They']},
    {emoji: '👥', sentence: '___ are friends.', answer: 'We', options: ['We', 'They', 'You', 'I']},
    {emoji: '🐕', sentence: '___ is running.', answer: 'It', options: ['It', 'He', 'She', 'They']},
    {emoji: '👶', sentence: '___ is crying.', answer: 'He', options: ['He', 'She', 'It', 'They']},
    {emoji: '👨', sentence: '___ is tall.', answer: 'He', options: ['He', 'She', 'They', 'It']},
    {emoji: '👩', sentence: '___ is cooking.', answer: 'She', options: ['She', 'He', 'They', 'We']},
    {emoji: '🐦', sentence: '___ is singing.', answer: 'It', options: ['It', 'He', 'She', 'They']},
    {emoji: '👫', sentence: '___ are playing together.', answer: 'They', options: ['They', 'We', 'You', 'I']},
    {emoji: '🧑', sentence: '___ can help you.', answer: 'I', options: ['I', 'He', 'She', 'We']},
    {emoji: '👨‍👩‍👧', sentence: '___ are a family.', answer: 'We', options: ['We', 'They', 'You', 'I']},
    {emoji: '🐶', sentence: '___ is barking.', answer: 'It', options: ['It', 'He', 'She', 'They']},
    {emoji: '👧🏻', sentence: '___ loves ice cream.', answer: 'She', options: ['She', 'He', 'They', 'I']},
    {emoji: '👦🏻', sentence: '___ has a bike.', answer: 'He', options: ['He', 'She', 'It', 'They']},
    {emoji: '🐈', sentence: '___ drinks milk.', answer: 'It', options: ['It', 'He', 'She', 'We']},
    {emoji: '👨‍👨‍👦', sentence: '___ are brothers.', answer: 'They', options: ['They', 'We', 'You', 'He']},
    {emoji: '🧒🏻', sentence: '___ like to draw.', answer: 'I', options: ['I', 'He', 'She', 'They']},
    {emoji: '👨‍👩‍👧‍👦', sentence: '___ go to the park.', answer: 'We', options: ['We', 'They', 'You', 'I']},
    {emoji: '🦁', sentence: '___ roars loudly.', answer: 'It', options: ['It', 'He', 'She', 'They']},
    {emoji: '👩‍🏫', sentence: '___ teaches math.', answer: 'She', options: ['She', 'He', 'They', 'I']},
    {emoji: '👨‍⚕️', sentence: '___ is a doctor.', answer: 'He', options: ['He', 'She', 'They', 'We']},
    {emoji: '🐰', sentence: '___ hops around.', answer: 'It', options: ['It', 'He', 'She', 'They']},
    {emoji: '👫👫', sentence: '___ are classmates.', answer: 'They', options: ['They', 'We', 'You', 'I']},
    {emoji: '🧑‍🎓', sentence: '___ study hard.', answer: 'I', options: ['I', 'He', 'She', 'They']},
    {emoji: '👨‍👩‍👦‍👦', sentence: '___ live here.', answer: 'We', options: ['We', 'They', 'You', 'He']},
    {emoji: '🐘', sentence: '___ is very big.', answer: 'It', options: ['It', 'He', 'She', 'They']},
    {emoji: '👩‍💼', sentence: '___ works in an office.', answer: 'She', options: ['She', 'He', 'They', 'I']}
  ],
  
  questions: [
    {prompt: 'Ask about location: "___ is the park?"', answer: 'Where', options: ['Where', 'When', 'What', 'Who']},
    {prompt: 'Ask about time: "___ is lunch?"', answer: 'When', options: ['When', 'Where', 'What', 'Why']},
    {prompt: 'Ask about person: "___ is that?"', answer: 'Who', options: ['Who', 'What', 'Where', 'When']},
    {prompt: 'Ask about reason: "___ are you sad?"', answer: 'Why', options: ['Why', 'How', 'What', 'When']},
    {prompt: 'Ask about method: "___ do you tie shoes?"', answer: 'How', options: ['How', 'Why', 'What', 'When']},
    {prompt: 'Ask about object: "___ is your name?"', answer: 'What', options: ['What', 'Who', 'Where', 'When']},
    {prompt: 'Ask about choice: "___ book do you like?"', answer: 'Which', options: ['Which', 'What', 'Who', 'Where']},
    {prompt: 'Ask about quantity: "___ many apples?"', answer: 'How', options: ['How', 'What', 'Why', 'When']},
    {prompt: 'Ask about location: "___ do you live?"', answer: 'Where', options: ['Where', 'When', 'Who', 'What']},
    {prompt: 'Ask about time: "___ is your birthday?"', answer: 'When', options: ['When', 'Where', 'What', 'Who']},
    {prompt: 'Ask about person: "___ is your teacher?"', answer: 'Who', options: ['Who', 'What', 'When', 'Where']},
    {prompt: 'Ask about reason: "___ do you like summer?"', answer: 'Why', options: ['Why', 'How', 'When', 'What']},
    {prompt: 'Ask about method: "___ did you make this?"', answer: 'How', options: ['How', 'Why', 'What', 'Who']},
    {prompt: 'Ask about thing: "___ is that sound?"', answer: 'What', options: ['What', 'Who', 'Where', 'When']},
    {prompt: 'Ask about person: "___ ate my cookie?"', answer: 'Who', options: ['Who', 'What', 'When', 'Where']},
    {prompt: 'Ask about place: "___ is the library?"', answer: 'Where', options: ['Where', 'When', 'What', 'Who']},
    {prompt: 'Ask about time: "___ will we arrive?"', answer: 'When', options: ['When', 'Where', 'How', 'Why']},
    {prompt: 'Ask about reason: "___ is the sky blue?"', answer: 'Why', options: ['Why', 'How', 'What', 'When']},
    {prompt: 'Ask about method: "___ old are you?"', answer: 'How', options: ['How', 'What', 'When', 'Who']},
    {prompt: 'Ask about choice: "___ one do you want?"', answer: 'Which', options: ['Which', 'What', 'Who', 'How']},
    {prompt: 'Ask about object: "___ color is it?"', answer: 'What', options: ['What', 'Which', 'Who', 'How']},
    {prompt: 'Ask about location: "___ are my shoes?"', answer: 'Where', options: ['Where', 'What', 'When', 'Who']},
    {prompt: 'Ask about person: "___ won the game?"', answer: 'Who', options: ['Who', 'What', 'When', 'How']},
    {prompt: 'Ask about time: "___ does school start?"', answer: 'When', options: ['When', 'Where', 'What', 'Who']},
    {prompt: 'Ask about reason: "___ are you crying?"', answer: 'Why', options: ['Why', 'How', 'What', 'Who']},
    {prompt: 'Ask about method: "___ do I get there?"', answer: 'How', options: ['How', 'Where', 'When', 'Why']},
    {prompt: 'Ask about thing: "___ time is it?"', answer: 'What', options: ['What', 'When', 'Where', 'How']},
    {prompt: 'Ask about selection: "___ flavor do you prefer?"', answer: 'Which', options: ['Which', 'What', 'Who', 'How']},
    {prompt: 'Ask about person: "___ is your best friend?"', answer: 'Who', options: ['Who', 'What', 'Where', 'When']},
    {prompt: 'Ask about location: "___ should I put this?"', answer: 'Where', options: ['Where', 'When', 'What', 'How']}
  ],

  colors: [
    {name: 'RED', color: '#FF0000', emoji: '🍎', items: ['Apple', 'Fire Truck', 'Stop Sign']},
    {name: 'BLUE', color: '#0000FF', emoji: '🌊', items: ['Ocean', 'Sky', 'Blueberry']},
    {name: 'YELLOW', color: '#FFFF00', emoji: '🌞', items: ['Sun', 'Banana', 'Lemon']},
    {name: 'GREEN', color: '#00FF00', emoji: '🌳', items: ['Tree', 'Grass', 'Frog']},
    {name: 'ORANGE', color: '#FFA500', emoji: '🍊', items: ['Orange', 'Pumpkin', 'Carrot']},
    {name: 'PURPLE', color: '#800080', emoji: '🍇', items: ['Grapes', 'Eggplant', 'Violet']},
    {name: 'PINK', color: '#FFC0CB', emoji: '🌸', items: ['Flower', 'Pig', 'Flamingo']},
    {name: 'BROWN', color: '#8B4513', emoji: '🐻', items: ['Bear', 'Tree Bark', 'Chocolate']},
    {name: 'BLACK', color: '#000000', emoji: '🐈‍⬛', items: ['Cat', 'Night Sky', 'Tire']},
    {name: 'WHITE', color: '#FFFFFF', emoji: '☁️', items: ['Cloud', 'Snow', 'Milk']}
  ],

  shapes: [
    {name: 'CIRCLE', emoji: '⭕', path: 'M50,10 A40,40 0 1,1 49.9,10 Z'},
    {name: 'SQUARE', emoji: '🟦', path: 'M10,10 L90,10 L90,90 L10,90 Z'},
    {name: 'TRIANGLE', emoji: '🔺', path: 'M50,10 L90,90 L10,90 Z'},
    {name: 'RECTANGLE', emoji: '▬', path: 'M10,30 L90,30 L90,70 L10,70 Z'},
    {name: 'STAR', emoji: '⭐', path: 'M50,10 L61,35 L88,35 L66,52 L77,77 L50,60 L23,77 L34,52 L12,35 L39,35 Z'},
    {name: 'HEART', emoji: '❤️', path: 'M50,85 L20,50 Q10,35 20,25 Q30,15 40,20 Q50,25 50,30 Q50,25 60,20 Q70,15 80,25 Q90,35 80,50 Z'},
    {name: 'DIAMOND', emoji: '💎', path: 'M50,10 L90,50 L50,90 L10,50 Z'},
    {name: 'OVAL', emoji: '🥚', path: 'M50,10 A30,40 0 1,1 49.9,10 Z'}
  ],

  rhyming: [
    {word: 'CAT', options: ['HAT', 'DOG', 'BAT', 'MAT'], rhymes: ['HAT', 'BAT', 'MAT']},
    {word: 'DOG', options: ['LOG', 'CAT', 'FOG', 'HOG'], rhymes: ['LOG', 'FOG', 'HOG']},
    {word: 'BEE', options: ['TEA', 'ANT', 'SEE', 'TREE'], rhymes: ['TEA', 'SEE', 'TREE']},
    {word: 'SUN', options: ['FUN', 'MOON', 'RUN', 'BUN'], rhymes: ['FUN', 'RUN', 'BUN']},
    {word: 'CAKE', options: ['MAKE', 'BREAD', 'LAKE', 'SNAKE'], rhymes: ['MAKE', 'LAKE', 'SNAKE']},
    {word: 'BOOK', options: ['LOOK', 'PAGE', 'COOK', 'HOOK'], rhymes: ['LOOK', 'COOK', 'HOOK']},
    {word: 'FISH', options: ['WISH', 'SHARK', 'DISH', 'SWISH'], rhymes: ['WISH', 'DISH', 'SWISH']},
    {word: 'RAIN', options: ['TRAIN', 'SNOW', 'PAIN', 'CHAIN'], rhymes: ['TRAIN', 'PAIN', 'CHAIN']}
  ],

  numbers: [
    {number: 1, word: 'ONE', emoji: '🍎', count: 1},
    {number: 2, word: 'TWO', emoji: '👀', count: 2},
    {number: 3, word: 'THREE', emoji: '🎈', count: 3},
    {number: 4, word: 'FOUR', emoji: '⭐', count: 4},
    {number: 5, word: 'FIVE', emoji: '✋', count: 5},
    {number: 6, word: 'SIX', emoji: '🦋', count: 6},
    {number: 7, word: 'SEVEN', emoji: '🌈', count: 7},
    {number: 8, word: 'EIGHT', emoji: '🐙', count: 8},
    {number: 9, word: 'NINE', emoji: '⚽', count: 9},
    {number: 10, word: 'TEN', emoji: '👆', count: 10}
  ],

  daysMonths: [
    {type: 'day', question: 'What comes after Monday?', answer: 'Tuesday', options: ['Tuesday', 'Wednesday', 'Sunday', 'Friday']},
    {type: 'day', question: 'What day comes before Sunday?', answer: 'Saturday', options: ['Saturday', 'Friday', 'Monday', 'Thursday']},
    {type: 'day', question: 'What is the first day of the week?', answer: 'Monday', options: ['Monday', 'Sunday', 'Tuesday', 'Saturday']},
    {type: 'month', question: 'What month comes after January?', answer: 'February', options: ['February', 'March', 'December', 'April']},
    {type: 'month', question: 'What is the first month of the year?', answer: 'January', options: ['January', 'December', 'March', 'February']},
    {type: 'month', question: 'Which month has Christmas?', answer: 'December', options: ['December', 'November', 'January', 'October']},
    {type: 'day', question: 'What day comes after Friday?', answer: 'Saturday', options: ['Saturday', 'Sunday', 'Thursday', 'Monday']},
    {type: 'month', question: 'What month comes after June?', answer: 'July', options: ['July', 'August', 'May', 'June']}
  ],

  telling_time: [
    {time: '3:00', display: '3 o\'clock', hour: 3, minute: 0, options: ['3:00', '6:00', '9:00', '12:00']},
    {time: '6:00', display: '6 o\'clock', hour: 6, minute: 0, options: ['6:00', '3:00', '9:00', '12:00']},
    {time: '9:00', display: '9 o\'clock', hour: 9, minute: 0, options: ['9:00', '3:00', '6:00', '12:00']},
    {time: '12:00', display: '12 o\'clock', hour: 12, minute: 0, options: ['12:00', '6:00', '3:00', '9:00']},
    {time: '3:30', display: 'Half past 3', hour: 3, minute: 30, options: ['3:30', '3:00', '4:00', '2:30']},
    {time: '6:30', display: 'Half past 6', hour: 6, minute: 30, options: ['6:30', '6:00', '7:00', '5:30']},
    {time: '9:30', display: 'Half past 9', hour: 9, minute: 30, options: ['9:30', '9:00', '10:00', '8:30']},
    {time: '1:00', display: '1 o\'clock', hour: 1, minute: 0, options: ['1:00', '2:00', '12:00', '11:00']}
  ]
};

// Activity Configuration
const ACTIVITIES = [
  {id: 'spelling', title: 'Spell & Type', icon: '✏️', color: 'yellow', description: 'Learn to spell words with fun pictures!'},
  {id: 'math', title: 'Simple Math', icon: '🔢', color: 'blue', description: 'Practice addition and subtraction!'},
  {id: 'sightwords', title: 'Sight Words', icon: '📖', color: 'green', description: 'Fill in the blanks with common words!'},
  {id: 'pronouns', title: 'Pronouns', icon: '👤', color: 'purple', description: 'Learn he, she, it, they and more!'},
  {id: 'questions', title: 'Questions', icon: '❓', color: 'orange', description: 'Practice asking questions!'},
  {id: 'colors', title: 'Colors & Shapes', icon: '🎨', color: 'pink', description: 'Identify colors and shapes!'},
  {id: 'rhyming', title: 'Rhyming Words', icon: '🔤', color: 'cyan', description: 'Find words that rhyme!'},
  {id: 'numbers', title: 'Number Recognition', icon: '🔢', color: 'indigo', description: 'Count and identify numbers 1-10!'},
  {id: 'daysmonths', title: 'Days & Months', icon: '📅', color: 'teal', description: 'Learn days of the week and months!'},
  {id: 'time', title: 'Telling Time', icon: '⏰', color: 'rose', description: 'Learn to read the clock!'}
];

// ==================== MAIN APP COMPONENT ====================

const KidsLearningHub = () => {
  const [currentScreen, setCurrentScreen] = useState('hub');
  const [gameState, setGameState] = useState({});
  const [progress, setProgress] = useState({});

  // Utility function to select random items
  const selectRandom = (array, count) => {
    const shuffled = [...array].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, array.length));
  };

  // Start any game with random selection
  const startGame = (gameId, customData = null) => {
    let data = customData;
    
    if (!data) {
      switch(gameId) {
        case 'math':
          // Generate 5 random math problems
          const problems = [];
          for (let i = 0; i < 5; i++) {
            const num1 = Math.floor(Math.random() * 10) + 1;
            const num2 = Math.floor(Math.random() * 10) + 1;
            const operation = Math.random() > 0.5 ? '+' : '-';
            const answer = operation === '+' ? num1 + num2 : Math.max(num1, num2) - Math.min(num1, num2);
            const question = operation === '+' ? `${num1} + ${num2} = ?` : `${Math.max(num1, num2)} - ${Math.min(num1, num2)} = ?`;
            const options = [answer];
            while (options.length < 4) {
              const wrong = answer + Math.floor(Math.random() * 10) - 5;
              if (wrong > 0 && !options.includes(wrong)) options.push(wrong);
            }
            problems.push({question, answer, options: options.sort(() => Math.random() - 0.5)});
          }
          data = {items: problems};
          break;
        case 'spelling':
          // Flatten spelling data from all letters
          const allSpellingWords = Object.values(GAME_DATA.spelling).flat();
          data = {items: selectRandom(allSpellingWords, 5)};
          break;
        case 'sightwords':
        case 'pronouns':
        case 'questions':
        case 'rhyming':
        case 'daysmonths':
        case 'time':
          const key = gameId === 'sightwords' ? 'sightWords' : gameId === 'time' ? 'telling_time' : gameId === 'daysmonths' ? 'daysMonths' : gameId;
          data = {items: selectRandom(GAME_DATA[key], 5)};
          break;
        case 'colors':
          data = {items: selectRandom(GAME_DATA.colors, 5), mode: 'identify'};
          break;
        case 'numbers':
          data = {items: selectRandom(GAME_DATA.numbers, 5)};
          break;
        default:
          data = {items: []};
      }
    }
    
    setGameState({
      gameId,
      ...data,
      index: 0,
      completed: 0,
      input: '',
      feedback: ''
    });
    setCurrentScreen(gameId);
  };

  const checkAnswer = (selected) => {
    const {gameId, items, index} = gameState;
    const item = items[index];
    let isCorrect = false;

    // Determine correct answer based on game type
    switch(gameId) {
      case 'math':
        isCorrect = selected === item.answer;
        break;
      case 'spelling':
        isCorrect = selected.toLowerCase() === item.word.toLowerCase();
        break;
      case 'sightwords':
      case 'pronouns':
      case 'questions':
      case 'daysmonths':
        isCorrect = selected.toLowerCase() === item.answer.toLowerCase();
        break;
      case 'time':
        isCorrect = selected === item.time;
        break;
      case 'rhyming':
        isCorrect = item.rhymes.includes(selected);
        break;
      case 'colors':
        isCorrect = selected === item.name;
        break;
      case 'numbers':
        isCorrect = selected === item.number;
        break;
      default:
        isCorrect = false;
    }

    setGameState(prev => ({
      ...prev,
      input: selected,
      feedback: isCorrect ? 'correct' : 'incorrect',
      completed: isCorrect ? prev.completed + 1 : prev.completed
    }));

    setTimeout(() => {
      if (isCorrect) {
        if (index < items.length - 1) {
          setGameState(prev => ({...prev, index: prev.index + 1, input: '', feedback: ''}));
        } else {
          setCurrentScreen(`${gameId}-complete`);
        }
      } else {
        setGameState(prev => ({...prev, input: '', feedback: ''}));
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-200 via-pink-200 to-purple-300 p-4 relative overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;800&family=Bubblegum+Sans&display=swap');
        * { font-family: 'Baloo 2', cursive; }
        @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }
        @keyframes wiggle { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-10px); } 75% { transform: translateX(10px); } }
        @keyframes popIn { 0% { transform: scale(0); } 50% { transform: scale(1.2); } 100% { transform: scale(1); } }
        @keyframes rotate { 0%, 100% { transform: rotate(-10deg) scale(1); } 50% { transform: rotate(10deg) scale(1.1); } }
        .bounce-icon { animation: bounce 2s infinite; }
        .wiggle-emoji { animation: wiggle 2s infinite ease-in-out; }
        .shake-anim { animation: shake 0.5s ease; }
        .pop-in { animation: popIn 0.5s ease; }
        .rotate-trophy { animation: rotate 2s ease-in-out infinite; }
      `}</style>

      <div className="max-w-6xl mx-auto relative z-10">
        {currentScreen === 'hub' && (
          <div>
            <header className="text-center mb-10">
              <h1 className="text-6xl font-['Bubblegum_Sans'] text-pink-500 mb-2" style={{textShadow: '4px 4px 0 #FFD93D, 8px 8px 0 #4D96FF'}}>
                🌈 Kids Learning Hub
              </h1>
              <p className="text-2xl font-semibold text-gray-700">Choose Your Adventure!</p>
            </header>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ACTIVITIES.map((activity, idx) => (
                <div 
                  key={activity.id}
                  onClick={() => activity.id === 'spelling' ? setCurrentScreen('spelling') : startGame(activity.id)} 
                  className="bg-white rounded-3xl p-6 text-center cursor-pointer transition-all hover:scale-105 hover:shadow-2xl shadow-lg"
                >
                  <div className="text-7xl mb-3 bounce-icon" style={{animationDelay: `${idx * 0.1}s`}}>{activity.icon}</div>
                  <h2 className="text-2xl font-extrabold mb-2">{activity.title}</h2>
                  <p className="text-base text-gray-600">{activity.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentScreen === 'spelling' && <SpellingModule onBack={() => setCurrentScreen('hub')} wordBank={GAME_DATA.spelling} />}
        
        {/* Generic Game Screen for other activities */}
        {gameState.gameId && currentScreen === gameState.gameId && gameState.items && (
          <GenericGame 
            game={gameState} 
            onAnswer={checkAnswer}
            onBack={() => setCurrentScreen('hub')}
            activity={ACTIVITIES.find(a => a.id === gameState.gameId)}
          />
        )}

        {/* Completion screens */}
        {currentScreen.endsWith('-complete') && (
          <CompletionScreen 
            gameId={currentScreen.replace('-complete', '')}
            onPlayAgain={() => startGame(currentScreen.replace('-complete', ''))}
            onBackToHub={() => setCurrentScreen('hub')}
            activity={ACTIVITIES.find(a => a.id === currentScreen.replace('-complete', ''))}
          />
        )}
      </div>
    </div>
  );
};

// ==================== GAME MODULES ====================

const SpellingModule = ({onBack, wordBank}) => {
  const [screen, setScreen] = useState('select');
  const [letter, setLetter] = useState('');
  const [words, setWords] = useState([]);
  const [index, setIndex] = useState(0);
  const [completed, setCompleted] = useState(0);
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState('');

  const startSpelling = (selectedLetter) => {
    const allWords = wordBank[selectedLetter];
    const selected = [];
    const copy = [...allWords];
    for (let i = 0; i < Math.min(5, copy.length); i++) {
      const randomIndex = Math.floor(Math.random() * copy.length);
      selected.push(copy[randomIndex]);
      copy.splice(randomIndex, 1);
    }
    setLetter(selectedLetter);
    setWords(selected);
    setIndex(0);
    setCompleted(0);
    setInput('');
    setFeedback('');
    setScreen('play');
  };

  const startRandom = () => {
    const letters = Object.keys(wordBank);
    const randomLetter = letters[Math.floor(Math.random() * letters.length)];
    startSpelling(randomLetter);
  };

  const handleInput = (e) => {
    const typed = e.target.value.toUpperCase().trim();
    const target = words[index].word;
    setInput(e.target.value);
    
    if (typed === target) {
      setFeedback('correct');
      setCompleted(completed + 1);
      setTimeout(() => {
        if (index < words.length - 1) {
          setIndex(index + 1);
          setInput('');
          setFeedback('');
        } else {
          setScreen('complete');
        }
      }, 1500);
    } else if (typed.length >= target.length) {
      setFeedback('incorrect');
      setTimeout(() => {
        setInput('');
        setFeedback('');
      }, 1000);
    }
  };

  return (
    <div>
      {screen === 'select' && (
        <div>
          <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg flex justify-between items-center">
            <h2 className="text-4xl font-['Bubblegum_Sans'] text-pink-500">✏️ Spell & Type</h2>
            <button onClick={onBack} className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition-all">← Back</button>
          </div>
          <div className="bg-white rounded-3xl p-10 shadow-lg text-center">
            <h3 className="text-3xl mb-6 font-semibold">Choose a letter to practice!</h3>
            <button onClick={startRandom} className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white px-10 py-5 rounded-3xl text-3xl font-bold shadow-xl hover:scale-110 transition-all mb-8 animate-pulse">
              ✨ Magic Random Word! ✨
            </button>
            <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-9 gap-3 max-w-4xl mx-auto">
              {Object.keys(wordBank).map(l => (
                <button key={l} onClick={() => startSpelling(l)} className="bg-gradient-to-br from-yellow-300 to-yellow-400 p-4 rounded-2xl text-2xl font-bold shadow-md hover:scale-110 transition-all">{l}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      {screen === 'play' && words.length > 0 && (
        <div>
          <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg flex justify-between items-center">
            <h2 className="text-4xl font-['Bubblegum_Sans'] text-pink-500">✏️ Spell & Type</h2>
            <button onClick={() => setScreen('select')} className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition-all">← Back</button>
          </div>
          <div className="bg-gray-200 h-9 rounded-full overflow-hidden shadow-inner mb-6">
            <div className="bg-gradient-to-r from-green-400 to-yellow-300 h-full flex items-center justify-end pr-4 text-white font-bold transition-all duration-500" style={{width: `${(completed / words.length) * 100}%`}}>
              {completed}/{words.length}
            </div>
          </div>
          <div className="bg-white rounded-3xl p-10 shadow-lg text-center">
            <div className="text-9xl mb-6 wiggle-emoji">{words[index].emoji}</div>
            <div className="text-6xl font-extrabold mb-8 tracking-widest">{words[index].word}</div>
            <input
              type="text"
              value={input}
              onChange={handleInput}
              placeholder="Type the word..."
              autoFocus
              className={`w-full max-w-lg px-6 py-5 text-4xl font-semibold border-4 rounded-2xl text-center uppercase tracking-wider outline-none transition-all ${
                feedback === 'correct' ? 'border-green-500 bg-green-100' : 
                feedback === 'incorrect' ? 'border-red-500 shake-anim' : 
                'border-blue-500 focus:border-green-500 focus:scale-105'
              }`}
            />
            <div className={`text-3xl font-bold mt-6 min-h-12 ${feedback === 'correct' ? 'text-green-500 pop-in' : feedback === 'incorrect' ? 'text-red-500' : ''}`}>
              {feedback === 'correct' && '🎉 Perfect!'}
              {feedback === 'incorrect' && '❌ Try again!'}
            </div>
          </div>
        </div>
      )}

      {screen === 'complete' && (
        <div className="bg-white rounded-3xl p-16 shadow-lg text-center">
          <div className="text-10xl mb-6 rotate-trophy">🏆</div>
          <h2 className="text-5xl text-pink-500 font-extrabold mb-6">Awesome!</h2>
          <p className="text-3xl mb-6">You completed letter <span className="text-pink-500 font-bold">{letter}</span>!</p>
          <div className="text-6xl mb-8">⭐⭐⭐⭐⭐</div>
          <div className="flex gap-4 justify-center flex-wrap">
            <button onClick={() => setScreen('select')} className="bg-gradient-to-r from-pink-500 to-orange-400 text-white px-8 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">Try Another Letter</button>
            <button onClick={onBack} className="bg-gradient-to-r from-pink-500 to-orange-400 text-white px-8 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">Back to Hub</button>
          </div>
        </div>
      )}
    </div>
  );
};

const GenericGame = ({game, onAnswer, onBack, activity}) => {
  const {items, index, completed, feedback, input} = game;
  const item = items[index];

  const renderContent = () => {
    switch(game.gameId) {
      case 'sightwords':
        return (
          <>
            <div className="text-4xl leading-loose mb-8 text-gray-700">
              {item.sentence.replace('___', '_____')}
            </div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''} 
                  className={`bg-gradient-to-br from-blue-100 to-blue-200 border-4 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md ${
                    input === opt && feedback === 'correct' ? 'border-green-500 bg-green-100' :
                    input === opt && feedback === 'incorrect' ? 'border-red-500 shake-anim' : 'border-blue-500'
                  }`}>
                  {opt}
                </button>
              ))}
            </div>
          </>
        );
      
      case 'pronouns':
        return (
          <>
            <div className="text-9xl mb-6 wiggle-emoji">{item.emoji}</div>
            <div className="text-4xl leading-loose mb-8 text-gray-700">{item.sentence.replace('___', '_____')}</div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''} 
                  className={`bg-gradient-to-br from-purple-100 to-purple-200 border-4 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md ${
                    input === opt && feedback === 'correct' ? 'border-green-500 bg-green-100' :
                    input === opt && feedback === 'incorrect' ? 'border-red-500 shake-anim' : 'border-purple-500'
                  }`}>
                  {opt}
                </button>
              ))}
            </div>
          </>
        );
      
      case 'questions':
        return (
          <>
            <div className="text-4xl mb-8 text-gray-700">
              {item.prompt.split('___')[0]}<strong className="text-pink-500">___</strong>{item.prompt.split('___')[1]}
            </div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''} 
                  className={`bg-gradient-to-br from-orange-100 to-orange-200 border-4 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md ${
                    input === opt && feedback === 'correct' ? 'border-green-500 bg-green-100' :
                    input === opt && feedback === 'incorrect' ? 'border-red-500 shake-anim' : 'border-orange-500'
                  }`}>
                  {opt}
                </button>
              ))}
            </div>
          </>
        );

      case 'math':
        return (
          <>
            <div className="text-6xl font-extrabold mb-8">{item.question}</div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} 
                  className="bg-gradient-to-br from-blue-100 to-blue-200 border-4 border-blue-500 p-8 rounded-3xl text-5xl font-bold hover:scale-105 transition-all shadow-md">
                  {opt}
                </button>
              ))}
            </div>
          </>
        );

      case 'colors':
        return (
          <>
            <div className="text-6xl font-extrabold mb-4">What color is this?</div>
            <div className="w-48 h-48 rounded-full mx-auto mb-8 shadow-2xl" style={{backgroundColor: item.color}}></div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {['RED', 'BLUE', 'YELLOW', 'GREEN'].map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''} 
                  className={`bg-gradient-to-br from-pink-100 to-pink-200 border-4 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md ${
                    input === opt && feedback === 'correct' ? 'border-green-500 bg-green-100' :
                    input === opt && feedback === 'incorrect' ? 'border-red-500 shake-anim' : 'border-pink-500'
                  }`}>
                  {opt}
                </button>
              ))}
            </div>
          </>
        );

      case 'rhyming':
        return (
          <>
            <div className="text-6xl font-extrabold mb-8">Which words rhyme with <span className="text-pink-500">{item.word}</span>?</div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''} 
                  className={`bg-gradient-to-br from-cyan-100 to-cyan-200 border-4 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md ${
                    input === opt && feedback === 'correct' ? 'border-green-500 bg-green-100' :
                    input === opt && feedback === 'incorrect' ? 'border-red-500 shake-anim' : 'border-cyan-500'
                  }`}>
                  {opt}
                </button>
              ))}
            </div>
          </>
        );

      case 'numbers':
        return (
          <>
            <div className="text-6xl font-extrabold mb-8">How many {item.emoji}?</div>
            <div className="text-9xl mb-8">{item.emoji.repeat(item.count)}</div>
            <div className="grid grid-cols-5 gap-4 max-w-2xl mx-auto">
              {[...Array(10)].map((_, i) => (
                <button key={i} onClick={() => onAnswer(i + 1)} 
                  className="bg-gradient-to-br from-indigo-100 to-indigo-200 border-4 border-indigo-500 p-6 rounded-3xl text-4xl font-bold hover:scale-110 transition-all shadow-md">
                  {i + 1}
                </button>
              ))}
            </div>
          </>
        );

      case 'daysmonths':
        return (
          <>
            <div className="text-4xl mb-8 text-gray-700">{item.question}</div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''} 
                  className={`bg-gradient-to-br from-teal-100 to-teal-200 border-4 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md ${
                    input === opt && feedback === 'correct' ? 'border-green-500 bg-green-100' :
                    input === opt && feedback === 'incorrect' ? 'border-red-500 shake-anim' : 'border-teal-500'
                  }`}>
                  {opt}
                </button>
              ))}
            </div>
          </>
        );

      case 'time':
        return (
          <>
            <div className="text-6xl font-extrabold mb-8">What time is it?</div>
            <div className="mb-8">
              <svg width="200" height="200" viewBox="0 0 200 200" className="mx-auto">
                <circle cx="100" cy="100" r="90" fill="white" stroke="#333" strokeWidth="4"/>
                {[...Array(12)].map((_, i) => (
                  <text key={i} x={100 + 70 * Math.sin(i * 30 * Math.PI / 180)} y={100 - 70 * Math.cos(i * 30 * Math.PI / 180)} fontSize="16" textAnchor="middle" dominantBaseline="middle">{i === 0 ? 12 : i}</text>
                ))}
                <line x1="100" y1="100" x2={100 + 40 * Math.sin(item.hour * 30 * Math.PI / 180)} y2={100 - 40 * Math.cos(item.hour * 30 * Math.PI / 180)} stroke="#333" strokeWidth="6" strokeLinecap="round"/>
                <line x1="100" y1="100" x2={100 + 60 * Math.sin(item.minute * 6 * Math.PI / 180)} y2={100 - 60 * Math.cos(item.minute * 6 * Math.PI / 180)} stroke="#666" strokeWidth="4" strokeLinecap="round"/>
                <circle cx="100" cy="100" r="8" fill="#333"/>
              </svg>
            </div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''} 
                  className={`bg-gradient-to-br from-rose-100 to-rose-200 border-4 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md ${
                    input === opt && feedback === 'correct' ? 'border-green-500 bg-green-100' :
                    input === opt && feedback === 'incorrect' ? 'border-red-500 shake-anim' : 'border-rose-500'
                  }`}>
                  {opt}
                </button>
              ))}
            </div>
          </>
        );

      default:
        return <div>Game not found</div>;
    }
  };

  return (
    <div>
      <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg flex justify-between items-center">
        <h2 className="text-4xl font-['Bubblegum_Sans'] text-pink-500">{activity?.icon} {activity?.title}</h2>
        <button onClick={onBack} className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition-all">← Back</button>
      </div>
      
      <div className="bg-gray-200 h-9 rounded-full overflow-hidden shadow-inner mb-6">
        <div className="bg-gradient-to-r from-green-400 to-yellow-300 h-full flex items-center justify-end pr-4 text-white font-bold transition-all duration-500" style={{width: `${(completed / items.length) * 100}%`}}>
          {completed}/{items.length}
        </div>
      </div>
      
      <div className="bg-white rounded-3xl p-10 shadow-lg text-center">
        {renderContent()}
        <div className={`text-3xl font-bold mt-6 min-h-12 ${feedback === 'correct' ? 'text-green-500 pop-in' : feedback === 'incorrect' ? 'text-red-500 shake-anim' : ''}`}>
          {feedback === 'correct' && '🎉 Excellent!'}
          {feedback === 'incorrect' && '❌ Try again!'}
        </div>
      </div>
    </div>
  );
};

const CompletionScreen = ({gameId, onPlayAgain, onBackToHub, activity}) => (
  <div className="bg-white rounded-3xl p-16 shadow-lg text-center">
    <div className="text-10xl mb-6 rotate-trophy">🏆</div>
    <h2 className="text-5xl text-pink-500 font-extrabold mb-6">Amazing Work!</h2>
    <p className="text-3xl mb-6">You completed {activity?.title}!</p>
    <div className="text-6xl mb-8">⭐⭐⭐⭐⭐</div>
    <div className="flex gap-4 justify-center flex-wrap">
      <button onClick={onPlayAgain} className="bg-gradient-to-r from-pink-500 to-orange-400 text-white px-8 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">Play Again</button>
      <button onClick={onBackToHub} className="bg-gradient-to-r from-pink-500 to-orange-400 text-white px-8 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">Back to Hub</button>
    </div>
  </div>
);

export default KidsLearningHub;