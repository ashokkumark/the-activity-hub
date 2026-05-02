import { useEffect, useCallback } from 'react';
import { useProfile } from '../context/ProfileContext';

/**
 * Custom hook to manage play limits for games using profile storage
 *
 * @param {string} gameId - The ID of the game
 * @returns {{ checkCanPlay, incrementPlayCount }}
 */
export const usePlayLimits = (gameId) => {
  const { checkCanPlay: profileCheckCanPlay, recordCompletion, resetConsecutive } = useProfile();

  // Reset consecutive plays when navigating away from this game
  useEffect(() => {
    return () => {
      resetConsecutive(gameId);
    };
  }, [gameId, resetConsecutive]);

  const checkCanPlay = useCallback(() => {
    return profileCheckCanPlay(gameId);
  }, [gameId, profileCheckCanPlay]);

  const incrementPlayCount = useCallback(() => {
    recordCompletion(gameId);
  }, [gameId, recordCompletion]);

  return { checkCanPlay, incrementPlayCount };
};
