// Profile storage using localStorage
// Data persists across browser sessions, keyed by profile

const STORAGE_KEY = 'activity_hub_profiles';
const ACTIVE_PROFILE_KEY = 'activity_hub_active_profile';

// ─── Default profile shape ───────────────────────────────────────────────────
const defaultGameStats = () => ({
  totalPlays: 0,
  completedSessions: 0,
  consecutivePlays: 0, // resets when navigating away
  lastPlayDate: null,
  playsToday: 0
});

// ─── Read / Write helpers ─────────────────────────────────────────────────────
export const getAllProfiles = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
};

const saveAllProfiles = (profiles) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
};

export const getActiveProfileId = () => {
  return localStorage.getItem(ACTIVE_PROFILE_KEY) || null;
};

export const setActiveProfileId = (id) => {
  if (id) {
    localStorage.setItem(ACTIVE_PROFILE_KEY, id);
  } else {
    localStorage.removeItem(ACTIVE_PROFILE_KEY);
  }
};

export const getActiveProfile = () => {
  const id = getActiveProfileId();
  if (!id) return null;
  return getAllProfiles().find(p => p.id === id) || null;
};

// ─── Profile CRUD ─────────────────────────────────────────────────────────────
export const createProfile = ({ name, avatar, color, pin }) => {
  const profiles = getAllProfiles();
  const newProfile = {
    id: `profile_${Date.now()}`,
    name,
    avatar,
    color,
    pin,
    createdAt: new Date().toISOString(),
    stats: {}
  };
  saveAllProfiles([...profiles, newProfile]);
  return newProfile;
};

export const deleteProfile = (id) => {
  const profiles = getAllProfiles().filter(p => p.id !== id);
  saveAllProfiles(profiles);
  if (getActiveProfileId() === id) setActiveProfileId(null);
};

// ─── Game stats ──────────────────────────────────────────────────────────────
const getProfileById = (id) => {
  return getAllProfiles().find(p => p.id === id) || null;
};

const updateProfile = (id, updater) => {
  const profiles = getAllProfiles();
  const idx = profiles.findIndex(p => p.id === id);
  if (idx === -1) return null;
  profiles[idx] = updater(profiles[idx]);
  saveAllProfiles(profiles);
  return profiles[idx];
};

export const getGameStats = (profileId, gameId) => {
  const profile = getProfileById(profileId);
  if (!profile) return defaultGameStats();
  return profile.stats[gameId] || defaultGameStats();
};

// Reset consecutive plays for a game (call on navigate away)
export const resetConsecutivePlays = (profileId, gameId) => {
  updateProfile(profileId, (profile) => ({
    ...profile,
    stats: {
      ...profile.stats,
      [gameId]: {
        ...(profile.stats[gameId] || defaultGameStats()),
        consecutivePlays: 0
      }
    }
  }));
};

// Increment play count — called when a game is completed
export const incrementPlayCount = (profileId, gameId) => {
  if (!profileId) return;

  const today = new Date().toDateString();

  updateProfile(profileId, (profile) => {
    const existing = profile.stats[gameId] || defaultGameStats();
    const isNewDay = existing.lastPlayDate !== today;

    return {
      ...profile,
      stats: {
        ...profile.stats,
        [gameId]: {
          ...existing,
          totalPlays: existing.totalPlays + 1,
          completedSessions: existing.completedSessions + 1,
          consecutivePlays: existing.consecutivePlays + 1,
          lastPlayDate: today,
          playsToday: isNewDay ? 1 : existing.playsToday + 1
        }
      }
    };
  });
};

// Check if limits are hit — returns { canPlay, message }
export const checkPlayLimit = (profileId, gameId, playLimits) => {
  if (!playLimits?.enabled || !profileId) return { canPlay: true, message: null };

  const stats = getGameStats(profileId, gameId);
  const today = new Date().toDateString();
  const playsToday = stats.lastPlayDate === today ? stats.playsToday : 0;
  const consecutive = stats.consecutivePlays;

  if (playsToday >= playLimits.maxPerSession) {
    return {
      canPlay: false,
      message: {
        title: 'Great Practice Today! 🎯',
        message: `You've played ${playsToday} times today! That's awesome! Come back tomorrow or try a different game.`,
        emoji: '🌟'
      }
    };
  }

  if (consecutive >= playLimits.maxConsecutive) {
    return {
      canPlay: false,
      message: {
        title: 'Time for Variety! 🎨',
        message: `You've played ${consecutive} times in a row! Let's explore a different game to keep learning fun and fresh!`,
        emoji: '🎮'
      }
    };
  }

  return { canPlay: true, message: null };
};

// ─── Profile avatar & color options ──────────────────────────────────────────
export const AVATAR_OPTIONS = [
  '🦁', '🐯', '🐻', '🦊', '🐼', '🐨',
  '🦄', '🐸', '🐧', '🦋', '🐬', '🦕',
  '🧸', '🤖', '👦', '👧', '🧒', '🧑'
];

export const COLOR_OPTIONS = [
  { label: 'Sky Blue', value: 'from-blue-400 to-cyan-400' },
  { label: 'Sunset Pink', value: 'from-pink-400 to-orange-400' },
  { label: 'Forest Green', value: 'from-green-400 to-teal-400' },
  { label: 'Royal Purple', value: 'from-purple-400 to-indigo-400' },
  { label: 'Golden Sun', value: 'from-yellow-400 to-orange-400' },
  { label: 'Rose Red', value: 'from-red-400 to-pink-400' }
];
