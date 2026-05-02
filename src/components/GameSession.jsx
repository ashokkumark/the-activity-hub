import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { loadGameData } from '../utils/dataLoader';
import { selectRandom, generateMathProblems, generateCountryOptions, generateCapitalOptions, generateSolarSystemOptions, generateChemistryOptions } from '../utils/gameUtils';
import { checkGameAnswer } from '../utils/answerChecker';
import { ACTIVITIES } from '../config/activities';
import { usePlayLimits } from '../hooks/usePlayLimits';
import { useProfile } from '../context/ProfileContext';
import SpellingModule from './SpellingModule';
import StorySequencing from './StorySequencing';
import GenericGame from './GenericGame';
import CompletionScreen from './CompletionScreen';

const GameSession = () => {
  const { gameId, gradeId } = useParams();
  const navigate = useNavigate();
  const [gameState, setGameState] = useState({
    loading: true,
    items: [],
    index: 0,
    completed: 0,
    input: '',
    feedback: '',
    isComplete: false
  });

  // Play limits hook
  const { checkCanPlay, incrementPlayCount } = usePlayLimits(gameId);
  const { isFullyExplored } = useProfile();
  const [limitWarning, setLimitWarning] = useState(null);
  const recordedRef = useRef(false);

  const initGame = useCallback(async () => {
    // Check if user can play before loading
    const { canPlay, message } = checkCanPlay();
    if (!canPlay) {
      setLimitWarning(message);
      setGameState(prev => ({ ...prev, isComplete: true }));
      return;
    }

    setGameState(prev => ({ ...prev, loading: true, isComplete: false, index: 0, completed: 0, input: '', feedback: '' }));
    setLimitWarning(null);
    
    let data = { items: [] };
    
    if (gameId === 'math') {
      data = { items: generateMathProblems(5) };
    } else if (gameId === 'spelling') {
      // For spelling, we need the full data structure, not flattened
      const rawData = await loadGameData(gameId);
      if (rawData) {
        data = { wordBank: rawData };
      }
    } else if (gameId === 'storysequencing') {
      const rawData = await loadGameData(gameId);
      if (rawData) {
        const shuffled = [...rawData].sort(() => Math.random() - 0.5);
        data = { stories: shuffled.slice(0, 5) };
      }
    } else {
      const rawData = await loadGameData(gameId);
      if (rawData) {
         if (gameId === 'colors') {
           data = { items: selectRandom(rawData, 5), mode: 'identify' };
         } else if (gameId === 'countries') {
           const selectedCountries = selectRandom(rawData, 10);
           data = { items: generateCountryOptions(rawData, selectedCountries) };
         } else if (gameId === 'capitals') {
           const selectedCapitals = selectRandom(rawData, 10);
           data = { items: generateCapitalOptions(rawData, selectedCapitals) };
         } else if (gameId === 'solarsystem') {
           const selectedQuestions = selectRandom(rawData, 10);
           data = { items: generateSolarSystemOptions(rawData, selectedQuestions) };
         } else if (gameId === 'chemistry') {
           const selectedQuestions = selectRandom(rawData, 12);
           data = { items: generateChemistryOptions(rawData, selectedQuestions) };
         } else {
           data = { items: selectRandom(rawData, 5) };
         }
      }
    }

    setGameState(prev => ({
      ...prev,
      gameId,
      ...data,
      loading: false
    }));
  }, [gameId, checkCanPlay]);

  useEffect(() => {
    initGame();
  }, [initGame]);

  // Increment play count once when game is completed
  useEffect(() => {
    if (gameState.isComplete && !limitWarning && !recordedRef.current) {
      recordedRef.current = true;
      incrementPlayCount();
    }
    if (!gameState.isComplete) recordedRef.current = false;
  }, [gameState.isComplete, limitWarning, incrementPlayCount]);

  const checkAnswer = (selected) => {
    const { items, index } = gameState;
    const item = items[index];
    const isCorrect = checkGameAnswer(gameId, item, selected);

    setGameState(prev => ({
      ...prev,
      input: selected,
      feedback: isCorrect ? 'correct' : 'incorrect',
      completed: isCorrect ? prev.completed + 1 : prev.completed
    }));

    // Games with educational facts need more time to read
    const gamesWithFacts = ['chemistry', 'solarsystem', 'oddoneout', 'comprehension1', 'comprehension2'];
    const delay = gamesWithFacts.includes(gameId) && isCorrect ? 4500 : 2000;

    setTimeout(() => {
      if (isCorrect) {
        if (index < items.length - 1) {
          setGameState(prev => ({...prev, index: prev.index + 1, input: '', feedback: ''}));
        } else {
          setGameState(prev => ({...prev, isComplete: true}));
        }
      } else {
        setGameState(prev => ({...prev, input: '', feedback: ''}));
      }
    }, delay);
  };

  if (gameState.loading) {
    return <div className="flex items-center justify-center min-h-screen text-4xl text-white font-bold animate-pulse">Loading Activity...</div>;
  }

  if (gameState.isComplete) {
    return (
      <CompletionScreen 
        gameId={gameId}
        activity={ACTIVITIES.find(a => a.id === gameId)}
        onPlayAgain={initGame} 
        onBackToHub={() => navigate(!gradeId ? '/comprehension' : `/grade/${gradeId}`)}
        limitMessage={limitWarning}
        canPlayAgain={!limitWarning}
        fullyExplored={!limitWarning && isFullyExplored(gameId)}
      />
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
       {gameId === 'spelling' ? (
         <SpellingModule 
           wordBank={gameState.wordBank}
           onBack={() => navigate(!gradeId ? '/comprehension' : `/grade/${gradeId}`)}
         />
       ) : gameId === 'storysequencing' ? (
         <StorySequencing
           stories={gameState.stories || []}
           onBack={() => navigate(!gradeId ? '/comprehension' : `/grade/${gradeId}`)}
           activity={ACTIVITIES.find(a => a.id === gameId)}
         />
       ) : gameState.items && gameState.items[gameState.index] ? (
         <GenericGame 
           gameId={gameId}
           item={gameState.items[gameState.index]}
           onAnswer={checkAnswer}
           feedback={gameState.feedback}
           progress={{current: gameState.index + 1, total: gameState.items.length}}
           activity={ACTIVITIES.find(a => a.id === gameId)}
           onBack={() => navigate(!gradeId ? '/comprehension' : `/grade/${gradeId}`)}
         />
       ) : null}
    </div>
  );
};

export default GameSession;
