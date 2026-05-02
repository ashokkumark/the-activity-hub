// Board games configuration
export const BOARD_GAMES = [
  {
    id: 'memory-match',
    title: 'Memory Match',
    icon: '🃏',
    color: 'from-pink-400 to-purple-400',
    description: 'Find matching pairs of cards!',
    ageRange: 'Ages 4+',
    players: '2-4 players',
    minPlayers: 2,
    maxPlayers: 4,
    howToPlay: [
      'Each player takes turns flipping two cards',
      'Click on a card to flip it over',
      'Click another card to find its match',
      'If they match, you get a point and go again!',
      'If they don\'t match, next player\'s turn',
      '⭐ Player with most pairs wins!'
    ]
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic-Tac-Toe',
    icon: '⭕',
    color: 'from-blue-400 to-cyan-400',
    description: 'Get 3 in a row to win!',
    ageRange: 'Ages 5+',
    players: '2 players',
    minPlayers: 2,
    maxPlayers: 2,
    howToPlay: [
      'Player 1 uses ❌ and goes first',
      'Player 2 uses ⭕ and goes second',
      'Take turns clicking on empty spaces',
      'Try to get 3 of your symbols in a row',
      'You can win across, down, or diagonal!',
      '⭐ First to get 3 in a row wins!'
    ]
  },
  {
    id: 'snakes-and-ladders',
    title: 'Snakes & Ladders',
    icon: '🐍',
    color: 'from-green-400 to-emerald-500',
    description: 'Race to the top!',
    ageRange: 'Ages 5+',
    players: '2-4 players',
    minPlayers: 2,
    maxPlayers: 4,
    howToPlay: [
      'Click "Roll Dice" to roll and move',
      'Land on a ladder 🪜 to climb up!',
      'Land on a snake 🐍 to slide down!',
      'Take turns rolling the dice',
      'First player to reach 100 wins!',
      '⭐ Watch out for those sneaky snakes!'
    ]
  }
];
