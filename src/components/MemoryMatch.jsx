import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HelpModal from './HelpModal';
import PlayerSetup from './PlayerSetup';
import { BOARD_GAMES } from '../config/boardGames';

const MemoryMatch = () => {
  const navigate = useNavigate();
  const gameConfig = BOARD_GAMES.find(g => g.id === 'memory-match');
  const [showHelp, setShowHelp] = useState(false);
  const [players, setPlayers] = useState(null);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [scores, setScores] = useState({});
  
  // Card emojis
  const emojis = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];
  
  // Initialize cards
  const initializeCards = () => {
    const pairs = [...emojis, ...emojis];
    return pairs
      .map((emoji, index) => ({ id: index, emoji, isFlipped: false, isMatched: false }))
      .sort(() => Math.random() - 0.5);
  };

  const [cards, setCards] = useState(initializeCards());
  const [flippedCards, setFlippedCards] = useState([]);
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    if (flippedCards.length === 2 && players) {
      setIsChecking(true);
      const [first, second] = flippedCards;
      
      if (cards[first].emoji === cards[second].emoji) {
        // Match found!
        setTimeout(() => {
          setCards(prev => prev.map((card, idx) => 
            idx === first || idx === second ? { ...card, isMatched: true } : card
          ));
          // Award point to current player
          const currentPlayer = players[currentPlayerIndex];
          setScores(prev => ({
            ...prev,
            [currentPlayer]: prev[currentPlayer] + 1
          }));
          setFlippedCards([]);
          setIsChecking(false);
          // Player gets another turn on match - don't change player
        }, 1000);
      } else {
        // No match - next player's turn
        setTimeout(() => {
          setCards(prev => prev.map((card, idx) => 
            idx === first || idx === second ? { ...card, isFlipped: false } : card
          ));
          setFlippedCards([]);
          setIsChecking(false);
          // Move to next player
          setCurrentPlayerIndex((currentPlayerIndex + 1) % players.length);
        }, 1500);
      }
    }
  }, [flippedCards, cards, players, currentPlayerIndex]);

  const handleStart = (playerNames) => {
    setPlayers(playerNames);
    const initialScores = {};
    playerNames.forEach(name => initialScores[name] = 0);
    setScores(initialScores);
  };

  const handleCardClick = (index) => {
    if (isChecking || cards[index].isFlipped || cards[index].isMatched || flippedCards.length >= 2) {
      return;
    }

    setCards(prev => prev.map((card, idx) => 
      idx === index ? { ...card, isFlipped: true } : card
    ));
    setFlippedCards(prev => [...prev, index]);
  };

  const resetGame = () => {
    setCards(initializeCards());
    setFlippedCards([]);
    setCurrentPlayerIndex(0);
    setIsChecking(false);
    // Keep scores but reset them
    const resetScores = {};
    Object.keys(scores).forEach(name => resetScores[name] = 0);
    setScores(resetScores);
  };

  const resetPlayers = () => {
    setPlayers(null);
    setCards(initializeCards());
    setFlippedCards([]);
    setCurrentPlayerIndex(0);
    setIsChecking(false);
    setScores({});
  };

  const isGameComplete = cards.every(card => card.isMatched);
  const winner = isGameComplete && players ? 
    Object.entries(scores).reduce((a, b) => a[1] > b[1] ? a : b)[0] : null;

  const playerColors = [
    'from-red-400 to-red-500',
    'from-blue-400 to-blue-500',
    'from-green-400 to-green-500',
    'from-yellow-400 to-yellow-500'
  ];

  if (!players) {
    return (
      <PlayerSetup
        minPlayers={gameConfig.minPlayers}
        maxPlayers={gameConfig.maxPlayers}
        onStart={handleStart}
        gameName={gameConfig.title}
        gameIcon={gameConfig.icon}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-200 via-pink-200 to-purple-300 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg flex justify-between items-center">
          <h2 className="text-4xl font-['Bubblegum_Sans'] text-pink-500">
            {gameConfig.icon} {gameConfig.title}
          </h2>
          <div className="flex gap-3">
            <button 
              onClick={() => setShowHelp(true)}
              className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition-all"
            >
              ❓ Help
            </button>
            <button 
              onClick={() => navigate('/')}
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition-all"
            >
              ← Back
            </button>
          </div>
        </div>

        {/* Scoreboard */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg">
          <div className={`grid ${players.length === 2 ? 'grid-cols-2' : players.length === 3 ? 'grid-cols-3' : 'grid-cols-4'} gap-4`}>
            {players.map((name, idx) => (
              <div 
                key={name} 
                className={`text-center p-4 rounded-2xl ${currentPlayerIndex === idx && !isGameComplete ? 'bg-gradient-to-r ' + playerColors[idx] + ' scale-110 shadow-xl' : 'bg-gray-100'} transition-all`}
              >
                <div className={`text-2xl font-bold mb-2 ${currentPlayerIndex === idx && !isGameComplete ? 'text-white' : 'text-gray-800'}`}>
                  {name}
                  {currentPlayerIndex === idx && !isGameComplete && <span className="ml-2">👈</span>}
                </div>
                <div className={`text-4xl font-extrabold ${currentPlayerIndex === idx && !isGameComplete ? 'text-white' : 'text-pink-500'}`}>
                  {scores[name]} pairs
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Game Complete */}
        {isGameComplete && (
          <div className="bg-white rounded-3xl p-10 shadow-lg text-center mb-6 animate-pop-in">
            <div className="text-9xl mb-4">🏆</div>
            <h2 className="text-5xl text-pink-500 font-extrabold mb-4">{winner} Wins!</h2>
            <div className="text-2xl text-gray-700 mb-6">
              {Object.entries(scores)
                .sort((a, b) => b[1] - a[1])
                .map(([name, score], idx) => (
                  <div key={name} className={`mb-2 ${idx === 0 ? 'text-3xl font-bold text-pink-600' : ''}`}>
                    {idx + 1}. {name}: {score} pairs
                  </div>
                ))}
            </div>
            <div className="flex gap-4 justify-center flex-wrap">
              <button
                onClick={resetGame}
                className="bg-gradient-to-r from-pink-500 to-orange-400 text-white px-8 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all"
              >
                Play Again 🎮
              </button>
              <button
                onClick={resetPlayers}
                className="bg-gradient-to-r from-gray-500 to-gray-600 text-white px-8 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all"
              >
                Change Players 👥
              </button>
            </div>
          </div>
        )}

        {/* Game Board */}
        {!isGameComplete && (
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="grid grid-cols-4 gap-4">
              {cards.map((card, index) => (
                <button
                  key={card.id}
                  onClick={() => handleCardClick(index)}
                  disabled={card.isFlipped || card.isMatched || isChecking}
                  className={`aspect-square rounded-2xl text-6xl flex items-center justify-center font-bold transition-all transform shadow-lg ${
                    card.isMatched
                      ? 'bg-gradient-to-br from-green-400 to-green-500 scale-95 opacity-50'
                      : card.isFlipped
                      ? 'bg-gradient-to-br from-blue-100 to-purple-100 scale-105'
                      : 'bg-gradient-to-br from-pink-400 to-orange-400 hover:scale-105'
                  }`}
                >
                  {card.isFlipped || card.isMatched ? card.emoji : '❓'}
                </button>
              ))}
            </div>
            
            <div className="mt-6 flex gap-4">
              <button
                onClick={resetGame}
                className="flex-1 bg-gradient-to-r from-gray-400 to-gray-500 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition-all"
              >
                🔄 New Game
              </button>
              <button
                onClick={resetPlayers}
                className="flex-1 bg-gradient-to-r from-purple-400 to-purple-500 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition-all"
              >
                👥 Change Players
              </button>
            </div>
          </div>
        )}
      </div>

      <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} game={gameConfig} />
    </div>
  );
};

export default MemoryMatch;
