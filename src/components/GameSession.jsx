import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { loadGameData } from '../utils/dataLoader';
import { selectRandom, generateMathProblems, generateCountryOptions, generateCapitalOptions, generateSolarSystemOptions, generateChemistryOptions } from '../utils/gameUtils';
import { checkGameAnswer } from '../utils/answerChecker';
import { ACTIVITIES } from '../config/activities';
import SpellingModule from './SpellingModule';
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

  const initGame = useCallback(async () => {
    setGameState(prev => ({ ...prev, loading: true, isComplete: false, index: 0, completed: 0, input: '', feedback: '' }));
    
    let data = { items: [] };
    
    if (gameId === 'math') {
      data = { items: generateMathProblems(5) };
    } else if (gameId === 'spelling') {
      // For spelling, we need the full data structure, not flattened
      const rawData = await loadGameData(gameId);
      if (rawData) {
        data = { wordBank: rawData };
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
  }, [gameId]);

  useEffect(() => {
    initGame();
  }, [initGame]);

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
    const gamesWithFacts = ['chemistry', 'solarsystem'];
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
        onBackToHub={() => navigate(`/grade/${gradeId}`)}
      />
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
       {gameId === 'spelling' ? (
         <SpellingModule 
           wordBank={gameState.wordBank}
           onBack={() => navigate(`/grade/${gradeId}`)}
         />
       ) : gameState.items && gameState.items[gameState.index] ? (
         <GenericGame 
           gameId={gameId}
           item={gameState.items[gameState.index]}
           onAnswer={checkAnswer}
           feedback={gameState.feedback}
           progress={{current: gameState.index + 1, total: gameState.items.length}}
           activity={ACTIVITIES.find(a => a.id === gameId)}
         />
       ) : null}
    </div>
  );
};

export default GameSession;
