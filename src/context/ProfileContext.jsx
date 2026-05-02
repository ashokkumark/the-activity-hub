import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  getAllProfiles,
  getActiveProfile,
  getActiveProfileId,
  setActiveProfileId,
  createProfile,
  deleteProfile,
  getGameStats,
  incrementPlayCount as _incrementPlayCount,
  resetConsecutivePlays as _resetConsecutivePlays,
  checkPlayLimit
} from '../utils/profileStorage';
import { getPlayLimits, getSessionsToExplore } from '../config/playLimits';

const ProfileContext = createContext(null);

export const ProfileProvider = ({ children }) => {
  const [activeProfile, setActiveProfileState] = useState(() => getActiveProfile());
  const [profiles, setProfiles] = useState(() => getAllProfiles());

  const refreshProfiles = useCallback(() => {
    setProfiles(getAllProfiles());
    setActiveProfileState(getActiveProfile());
  }, []);

  const selectProfile = useCallback((id) => {
    setActiveProfileId(id);
    refreshProfiles();
  }, [refreshProfiles]);

  const logOut = useCallback(() => {
    setActiveProfileId(null);
    setActiveProfileState(null);
  }, []);

  const addProfile = useCallback((profileData) => {
    const profile = createProfile(profileData);
    refreshProfiles();
    return profile;
  }, [refreshProfiles]);

  const removeProfile = useCallback((id) => {
    deleteProfile(id);
    refreshProfiles();
  }, [refreshProfiles]);

  const getStats = useCallback((gameId) => {
    if (!activeProfile) return null;
    return getGameStats(activeProfile.id, gameId);
  }, [activeProfile]);

  const recordCompletion = useCallback((gameId) => {
    if (!activeProfile) return;
    _incrementPlayCount(activeProfile.id, gameId);
    // No re-render needed — localStorage is updated; Hub reads fresh on next nav
  }, [activeProfile]);

  const resetConsecutive = useCallback((gameId) => {
    if (!activeProfile) return;
    _resetConsecutivePlays(activeProfile.id, gameId);
    // No re-render needed
  }, [activeProfile]);

  const checkCanPlay = useCallback((gameId) => {
    if (!activeProfile) return { canPlay: true, message: null };
    const playLimits = getPlayLimits(gameId);
    return checkPlayLimit(activeProfile.id, gameId, playLimits);
  }, [activeProfile]);

  const isFullyExplored = useCallback((gameId) => {
    if (!activeProfile) return false;
    const sessionsNeeded = getSessionsToExplore(gameId);
    if (sessionsNeeded === null) return false; // infinite or letter-based
    const stats = getGameStats(activeProfile.id, gameId);
    return stats.completedSessions >= sessionsNeeded;
  }, [activeProfile]);

  return (
    <ProfileContext.Provider value={{
      activeProfile,
      profiles,
      selectProfile,
      logOut,
      addProfile,
      removeProfile,
      getStats,
      recordCompletion,
      resetConsecutive,
      checkCanPlay,
      isFullyExplored
    }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used inside ProfileProvider');
  return ctx;
};
