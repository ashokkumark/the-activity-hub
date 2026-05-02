// Play limit configuration for activities
// 
// How it works:
// - maxConsecutive: Limits how many times a game can be played in a row without switching
//   (resets when user navigates away from the game)
// - maxPerSession: Total number of times a game can be played in one browser session
//   (persists until browser is closed or session storage is cleared)
// - enabled: Set to false to disable limits for a specific game
//
// To adjust limits: Simply change the numbers below
// To disable: Set enabled to false
// To reset session counters: Clear browser session storage or close the browser

export const PLAY_LIMITS = {
  // Educational activities for younger kids (shorter attention span)
  spelling: {
    maxConsecutive: 2,
    maxPerSession: 5,
    enabled: true,
    totalItems: null,   // letter-based, no fixed total
    itemsPerSession: 5
  },
  storysequencing: {
    maxConsecutive: 2,
    maxPerSession: 5,
    enabled: true,
    totalItems: 50,
    itemsPerSession: 5
  },
  colors: {
    maxConsecutive: 2,
    maxPerSession: 5,
    enabled: true,
    totalItems: 10,
    itemsPerSession: 5
  },
  numbers: {
    maxConsecutive: 2,
    maxPerSession: 5,
    enabled: true,
    totalItems: 10,
    itemsPerSession: 5
  },
  
  // K-1 activities (allow slightly more)
  math: {
    maxConsecutive: 3,
    maxPerSession: 8,
    enabled: true,
    totalItems: null,   // generated, infinite
    itemsPerSession: 5
  },
  sightwords: {
    maxConsecutive: 3,
    maxPerSession: 8,
    enabled: true,
    totalItems: 50,
    itemsPerSession: 5
  },
  pronouns: {
    maxConsecutive: 3,
    maxPerSession: 8,
    enabled: true,
    totalItems: 50,
    itemsPerSession: 5
  },
  questions: {
    maxConsecutive: 3,
    maxPerSession: 8,
    enabled: true,
    totalItems: 69,
    itemsPerSession: 5
  },
  rhyming: {
    maxConsecutive: 3,
    maxPerSession: 8,
    enabled: true,
    totalItems: 20,
    itemsPerSession: 5
  },
  daysmonths: {
    maxConsecutive: 3,
    maxPerSession: 8,
    enabled: true,
    totalItems: 56,
    itemsPerSession: 5
  },
  time: {
    maxConsecutive: 3,
    maxPerSession: 8,
    enabled: true,
    totalItems: 20,
    itemsPerSession: 5
  },
  countries: {
    maxConsecutive: 3,
    maxPerSession: 8,
    enabled: true,
    totalItems: 65,
    itemsPerSession: 10
  },
  
  // Advanced activities for older kids (more flexibility)
  capitals: {
    maxConsecutive: 4,
    maxPerSession: 10,
    enabled: true,
    totalItems: 51,
    itemsPerSession: 10
  },
  solarsystem: {
    maxConsecutive: 4,
    maxPerSession: 10,
    enabled: true,
    totalItems: 18,
    itemsPerSession: 10
  },
  chemistry: {
    maxConsecutive: 4,
    maxPerSession: 10,
    enabled: true,
    totalItems: 24,
    itemsPerSession: 12
  },
  antonyms: {
    maxConsecutive: 3,
    maxPerSession: 8,
    enabled: true,
    totalItems: 35,
    itemsPerSession: 5
  },
  synonyms: {
    maxConsecutive: 3,
    maxPerSession: 8,
    enabled: true,
    totalItems: 35,
    itemsPerSession: 5
  },
  oddoneout: {
    maxConsecutive: 3,
    maxPerSession: 8,
    enabled: true,
    totalItems: 30,
    itemsPerSession: 5
  },
  comprehension1: {
    maxConsecutive: 3,
    maxPerSession: 8,
    enabled: true,
    totalItems: 25,
    itemsPerSession: 5
  },
  comprehension2: {
    maxConsecutive: 3,
    maxPerSession: 8,
    enabled: true,
    totalItems: 25,
    itemsPerSession: 5
  },
  syllables: {
    maxConsecutive: 3,
    maxPerSession: 10,
    enabled: true,
    totalItems: 35,
    itemsPerSession: 7
  },
  sentencefix: {
    maxConsecutive: 3,
    maxPerSession: 10,
    enabled: true,
    totalItems: 30,
    itemsPerSession: 5
  },};

// Helper to get limits for a specific game
export const getPlayLimits = (gameId) => {
  return PLAY_LIMITS[gameId] || null;
};

// Returns how many sessions are needed to have seen all unique content, or null if infinite
export const getSessionsToExplore = (gameId) => {
  const limits = PLAY_LIMITS[gameId];
  if (!limits || !limits.totalItems) return null;
  return Math.ceil(limits.totalItems / limits.itemsPerSession);
};
