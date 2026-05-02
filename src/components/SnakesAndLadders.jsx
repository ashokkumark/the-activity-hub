import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HelpModal from './HelpModal';
import { BOARD_GAMES } from '../config/boardGames';

const SnakesAndLadders = () => {
  const navigate = useNavigate();
  const gameConfig = BOARD_GAMES.find(g => g.id === 'snakes-and-ladders');
  const [showHelp, setShowHelp] = useState(false);
  const [setupStep, setSetupStep] = useState('playerCount'); // 'playerCount', 'names', 'colors', 'ready'
  const [numPlayers, setNumPlayers] = useState(2);
  const [players, setPlayers] = useState(null);
  const [playerNames, setPlayerNames] = useState(['Player 1', 'Player 2']);
  const [playerColors, setPlayerColors] = useState({});
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [positions, setPositions] = useState({});
  const [positionHistory, setPositionHistory] = useState({});
  const [moveHistory, setMoveHistory] = useState({});
  const [diceValue, setDiceValue] = useState(null);
  const [isRolling, setIsRolling] = useState(false);
  const [winner, setWinner] = useState(null);
  const [message, setMessage] = useState('');
  const [showHistory, setShowHistory] = useState(true);
  const [snakes, setSnakes] = useState({});
  const [ladders, setLadders] = useState({});

  // Generate random snakes and ladders with range-based distribution
  const generateSnakesAndLadders = () => {
    const newSnakes = {};
    const newLadders = {};
    const usedPositions = new Set([1, 100]); // Don't place on start or end

    // Distribution rules for balanced gameplay:
    // Range 1 (2-33): 4 ladders, 1 snake - Help early progress
    // Range 2 (34-66): 2 ladders, 3 snakes - Balanced mid-game
    // Range 3 (67-99): 2 ladders, 4 snakes - Challenge late game
    
    const ranges = [
      { min: 2, max: 33, ladders: 4, snakes: 1 },
      { min: 34, max: 66, ladders: 2, snakes: 3 },
      { min: 67, max: 99, ladders: 2, snakes: 4 }
    ];

    ranges.forEach(range => {
      // Generate ladders for this range
      let laddersPlaced = 0;
      let attempts = 0;
      while (laddersPlaced < range.ladders && attempts < 100) {
        attempts++;
        const bottom = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
        const minClimb = 10;
        const maxClimb = Math.min(30, 99 - bottom);
        const top = bottom + Math.floor(Math.random() * (maxClimb - minClimb + 1)) + minClimb;
        
        if (!usedPositions.has(bottom) && !usedPositions.has(top) && top <= 99) {
          newLadders[bottom] = top;
          usedPositions.add(bottom);
          usedPositions.add(top);
          laddersPlaced++;
        }
      }

      // Generate snakes for this range
      let snakesPlaced = 0;
      attempts = 0;
      while (snakesPlaced < range.snakes && attempts < 100) {
        attempts++;
        const head = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
        const minDrop = 10;
        const maxDrop = Math.min(30, head - 2);
        const tail = head - (Math.floor(Math.random() * (maxDrop - minDrop + 1)) + minDrop);
        
        if (!usedPositions.has(head) && !usedPositions.has(tail) && tail >= 2) {
          newSnakes[head] = tail;
          usedPositions.add(head);
          usedPositions.add(tail);
          snakesPlaced++;
        }
      }
    });

    setSnakes(newSnakes);
    setLadders(newLadders);
  };

  const availableColors = [
    { id: 'red', name: 'Red', emoji: '🔴', bg: 'bg-red-500', gradient: 'from-red-400 to-red-500' },
    { id: 'blue', name: 'Blue', emoji: '🔵', bg: 'bg-blue-500', gradient: 'from-blue-400 to-blue-500' },
    { id: 'green', name: 'Green', emoji: '🟢', bg: 'bg-green-500', gradient: 'from-green-400 to-green-500' },
    { id: 'yellow', name: 'Yellow', emoji: '🟡', bg: 'bg-yellow-500', gradient: 'from-yellow-400 to-yellow-500' },
    { id: 'purple', name: 'Purple', emoji: '🟣', bg: 'bg-purple-500', gradient: 'from-purple-400 to-purple-500' },
    { id: 'orange', name: 'Orange', emoji: '🟠', bg: 'bg-orange-500', gradient: 'from-orange-400 to-orange-500' },
    { id: 'pink', name: 'Pink', emoji: '🩷', bg: 'bg-pink-500', gradient: 'from-pink-400 to-pink-500' },
    { id: 'brown', name: 'Brown', emoji: '🟤', bg: 'bg-amber-700', gradient: 'from-amber-600 to-amber-700' }
  ];

  const handlePlayerCountChange = (count) => {
    setNumPlayers(count);
    setPlayerNames(Array(count).fill('').map((_, i) => `Player ${i + 1}`));
  };

  const handleNameChange = (index, name) => {
    const newNames = [...playerNames];
    newNames[index] = name || `Player ${index + 1}`;
    setPlayerNames(newNames);
  };

  const handleColorSelect = (playerName, color) => {
    setPlayerColors(prev => ({ ...prev, [playerName]: color }));
  };

  const startGame = () => {
    const finalNames = playerNames.slice(0, numPlayers).map((name, i) => 
      name.trim() || `Player ${i + 1}`
    );
    
    // Auto-assign colors if not selected
    const colors = { ...playerColors };
    finalNames.forEach((name, idx) => {
      if (!colors[name]) {
        colors[name] = availableColors[idx];
      }
    });
    
    setPlayers(finalNames);
    setPlayerColors(colors);
    
    // Generate new random snakes and ladders
    generateSnakesAndLadders();
    
    const initialPositions = {};
    const initialHistory = {};
    const initialMoveHistory = {};
    finalNames.forEach(name => {
      initialPositions[name] = 0;
      initialHistory[name] = [0];
      initialMoveHistory[name] = ['Game Start → 0'];
    });
    setPositions(initialPositions);
    setPositionHistory(initialHistory);
    setMoveHistory(initialMoveHistory);
    setSetupStep('ready');
  };

  const rollDice = () => {
    if (isRolling || winner) return;

    setIsRolling(true);
    setMessage('');
    let rolls = 0;
    const rollInterval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      rolls++;
      if (rolls > 10) {
        clearInterval(rollInterval);
        const finalRoll = Math.floor(Math.random() * 6) + 1;
        setDiceValue(finalRoll);
        movePlayer(finalRoll);
      }
    }, 100);
  };

  const movePlayer = (steps) => {
    const currentPlayer = players[currentPlayerIndex];
    const currentPos = positions[currentPlayer];
    let newPos = currentPos + steps;

    // Can't go beyond 100
    if (newPos > 100) {
      setMessage(`${currentPlayer} needs exactly ${100 - currentPos} to win!`);
      setTimeout(() => {
        setIsRolling(false);
        setMessage('');
        setCurrentPlayerIndex((currentPlayerIndex + 1) % players.length);
      }, 2000);
      return;
    }

    // Check for ladders
    if (ladders[newPos]) {
      setTimeout(() => {
        setMessage(`🪜 ${currentPlayer} climbed a ladder! ${newPos} → ${ladders[newPos]}`);
        const finalPos = ladders[newPos];
        updatePosition(currentPlayer, finalPos, steps, 'ladder', newPos);
      }, 500);
    }
    // Check for snakes
    else if (snakes[newPos]) {
      setTimeout(() => {
        setMessage(`🐍 Oh no! ${currentPlayer} got bitten by a snake! ${newPos} → ${snakes[newPos]}`);
        const finalPos = snakes[newPos];
        updatePosition(currentPlayer, finalPos, steps, 'snake', newPos);
      }, 500);
    } else {
      updatePosition(currentPlayer, newPos, steps);
    }
  };

  const updatePosition = (player, newPos, diceRoll, event = null, eventStart = null) => {
    const oldPos = positions[player];
    setPositions(prev => ({ ...prev, [player]: newPos }));
    setPositionHistory(prev => ({
      ...prev,
      [player]: [...prev[player], newPos]
    }));
    
    // Create move description
    let moveDesc = `${oldPos} + 🎲${diceRoll} → ${oldPos + diceRoll}`;
    if (event === 'ladder') {
      moveDesc += ` + 🪜Ladder(${eventStart} → ${newPos})`;
    } else if (event === 'snake') {
      moveDesc += ` + 🐍Snake(${eventStart} → ${newPos})`;
    }
    moveDesc += ` = ${newPos}`;
    
    setMoveHistory(prev => ({
      ...prev,
      [player]: [...prev[player], moveDesc]
    }));
    
    if (newPos === 100) {
      setWinner(player);
    } else {
      setTimeout(() => {
        setIsRolling(false);
        setMessage('');
        setCurrentPlayerIndex((currentPlayerIndex + 1) % players.length);
      }, 2500);
    }
  };

  const resetGame = () => {
    // Generate new random snakes and ladders
    generateSnakesAndLadders();
    
    const initialPositions = {};
    const initialHistory = {};
    const initialMoveHistory = {};
    players.forEach(name => {
      initialPositions[name] = 0;
      initialHistory[name] = [0];
      initialMoveHistory[name] = ['Game Start → 0'];
    });
    setPositions(initialPositions);
    setPositionHistory(initialHistory);
    setMoveHistory(initialMoveHistory);
    setCurrentPlayerIndex(0);
    setDiceValue(null);
    setWinner(null);
    setMessage('');
    setIsRolling(false);
  };

  const resetPlayers = () => {
    setSetupStep('playerCount');
    setPlayers(null);
    setPlayerColors({});
    setPositions({});
    setPositionHistory({});
    setMoveHistory({});
    setSnakes({});
    setLadders({});
    setCurrentPlayerIndex(0);
    setDiceValue(null);
    setWinner(null);
    setMessage('');
    setIsRolling(false);
  };

  const renderBoard = () => {
    const cells = [];
    for (let row = 9; row >= 0; row--) {
      const rowCells = [];
      const isEvenRow = row % 2 === 0;
      
      for (let col = 0; col < 10; col++) {
        const num = row * 10 + (isEvenRow ? col + 1 : 10 - col);
        const isSnake = snakes[num];
        const isLadder = ladders[num];
        
        // Find players on this cell
        const playersHere = players ? players.filter(p => positions[p] === num) : [];
        
        // Check if any player's history includes this cell
        const playersVisited = players ? players.filter(p => 
          positionHistory[p] && positionHistory[p].includes(num) && positions[p] !== num
        ) : [];
        
        rowCells.push(
          <div
            key={num}
            className={`relative aspect-square border-2 border-gray-300 flex flex-col items-center justify-center text-sm font-bold ${
              isSnake ? 'bg-gradient-to-br from-red-100 to-red-200 border-red-400' : isLadder ? 'bg-gradient-to-br from-green-100 to-green-200 border-green-400' : 'bg-white'
            }`}
          >
            <div className="absolute top-1 left-1 text-xs text-gray-600 font-bold">{num}</div>
            
            {/* Snake with destination */}
            {isSnake && (
              <div className="flex flex-col items-center">
                <div className="text-4xl drop-shadow-lg">🐍</div>
                <div className="text-xs font-bold text-red-600 bg-white/80 px-1 rounded mt-1">
                  ↓ {snakes[num]}
                </div>
              </div>
            )}
            
            {/* Ladder with destination */}
            {isLadder && (
              <div className="flex flex-col items-center">
                <div className="text-4xl drop-shadow-lg">🪜</div>
                <div className="text-xs font-bold text-green-600 bg-white/80 px-1 rounded mt-1">
                  ↑ {ladders[num]}
                </div>
              </div>
            )}
            
            {/* Show trail/history */}
            {showHistory && playersVisited.length > 0 && !isSnake && !isLadder && (
              <div className="absolute inset-0 flex items-center justify-center opacity-30">
                {playersVisited.map(p => (
                  <div key={p} className={`w-2 h-2 rounded-full ${playerColors[p].bg} mx-0.5`}></div>
                ))}
              </div>
            )}
            
            {/* Current position */}
            {playersHere.length > 0 && (
              <div className="absolute bottom-1 flex gap-0.5 z-10">
                {playersHere.map(p => (
                  <div key={p} className="text-3xl animate-bounce drop-shadow-lg">
                    {playerColors[p].emoji}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      }
      cells.push(
        <div key={row} className="grid grid-cols-10">
          {rowCells}
        </div>
      ); 
    }
    return cells;
  };

  // Setup screens
  if (setupStep === 'playerCount') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-200 via-pink-200 to-purple-300 p-4 flex items-center justify-center">
        <div className="bg-white rounded-3xl p-10 shadow-2xl max-w-2xl w-full">
          <div className="text-center mb-8">
            <div className="text-8xl mb-4">{gameConfig.icon}</div>
            <h2 className="text-5xl font-['Bubblegum_Sans'] text-pink-500 mb-2">
              {gameConfig.title}
            </h2>
            <p className="text-2xl text-gray-600">How many players?</p>
          </div>

          <div className="flex gap-4 justify-center mb-8">
            {[2, 3, 4].map(count => (
              <button
                key={count}
                onClick={() => handlePlayerCountChange(count)}
                className={`px-8 py-6 rounded-2xl text-4xl font-bold transition-all shadow-lg ${
                  numPlayers === count
                    ? 'bg-gradient-to-r from-pink-500 to-orange-400 text-white scale-110'
                    : 'bg-gray-200 text-gray-600 hover:scale-105'
                }`}
              >
                {count}
              </button>
            ))}
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => navigate('/boardgames')}
              className="flex-1 bg-gray-400 text-white px-8 py-5 rounded-2xl text-3xl font-bold shadow-lg hover:scale-105 transition-all"
            >
              ← Back
            </button>
            <button
              onClick={() => setSetupStep('names')}
              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-5 rounded-2xl text-3xl font-bold shadow-lg hover:scale-105 transition-all"
            >
              Next: Enter Names →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (setupStep === 'names') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-200 via-pink-200 to-purple-300 p-4 flex items-center justify-center">
        <div className="bg-white rounded-3xl p-10 shadow-2xl max-w-2xl w-full">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-['Bubblegum_Sans'] text-pink-500 mb-2">
              Enter Player Names
            </h2>
          </div>

          <div className="space-y-4 mb-8">
            {Array.from({ length: numPlayers }).map((_, index) => (
              <div key={index} className="bg-gray-100 p-4 rounded-2xl">
                <label className="block text-xl font-bold text-gray-700 mb-2">
                  Player {index + 1}:
                </label>
                <input
                  type="text"
                  value={playerNames[index]}
                  onChange={(e) => handleNameChange(index, e.target.value)}
                  maxLength={20}
                  className="w-full px-4 py-3 rounded-xl text-2xl font-bold text-gray-800 border-4 border-gray-300 focus:outline-none focus:ring-4 focus:ring-pink-300"
                  placeholder={`Player ${index + 1}`}
                />
              </div>
            ))}
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setSetupStep('playerCount')}
              className="flex-1 bg-gray-400 text-white px-8 py-5 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all"
            >
              ← Back
            </button>
            <button
              onClick={() => setSetupStep('colors')}
              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-5 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all"
            >
              Next: Pick Colors →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (setupStep === 'colors') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-200 via-pink-200 to-purple-300 p-4 flex items-center justify-center">
        <div className="bg-white rounded-3xl p-10 shadow-2xl max-w-3xl w-full">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-['Bubblegum_Sans'] text-pink-500 mb-2">
              Pick Your Colors! 🎨
            </h2>
          </div>

          <div className="space-y-6 mb-8">
            {playerNames.slice(0, numPlayers).map((name, playerIdx) => (
              <div key={playerIdx}>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{name}'s Color:</h3>
                <div className="grid grid-cols-4 gap-3">
                  {availableColors.map(color => {
                    const isSelected = playerColors[name]?.id === color.id;
                    const isUsedByOther = Object.entries(playerColors).some(
                      ([player, c]) => player !== name && c.id === color.id
                    );
                    
                    return (
                      <button
                        key={color.id}
                        onClick={() => !isUsedByOther && handleColorSelect(name, color)}
                        disabled={isUsedByOther}
                        className={`p-4 rounded-2xl font-bold text-white transition-all ${
                          isUsedByOther 
                            ? 'opacity-30 cursor-not-allowed bg-gray-300' 
                            : isSelected
                            ? `bg-gradient-to-r ${color.gradient} scale-110 shadow-xl ring-4 ring-yellow-400`
                            : `bg-gradient-to-r ${color.gradient} hover:scale-105 shadow-lg`
                        }`}
                      >
                        <div className="text-4xl mb-2">{color.emoji}</div>
                        <div className="text-lg">{color.name}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setSetupStep('names')}
              className="flex-1 bg-gray-400 text-white px-8 py-5 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all"
            >
              ← Back
            </button>
            <button
              onClick={startGame}
              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-5 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all"
            >
              Start Game! 🎮
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-200 via-pink-200 to-purple-300 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg flex justify-between items-center">
          <h2 className="text-4xl font-['Bubblegum_Sans'] text-pink-500">
            {gameConfig.icon} {gameConfig.title}
          </h2>
          <div className="flex gap-3">
            <button 
              onClick={() => setShowHistory(!showHistory)}
              className={`${showHistory ? 'bg-gradient-to-r from-green-500 to-emerald-600' : 'bg-gray-400'} text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition-all`}
            >
              {showHistory ? '👁️ Hide' : '👁️ Show'} Trail
            </button>
            <button 
              onClick={() => setShowHelp(true)}
              className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition-all"
            >
              ❓ Help
            </button>
            <button 
              onClick={() => navigate('/boardgames')}
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition-all"
            >
              ← Back
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Game Board */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl p-4 shadow-lg">
              {renderBoard()}
            </div>
          </div>

          {/* Control Panel */}
          <div className="space-y-6">
            {/* Players Status */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Players</h3>
              <div className="space-y-3">
                {players.map((name, idx) => (
                  <div 
                    key={name}
                    className={`p-4 rounded-xl ${currentPlayerIndex === idx && !winner ? 'bg-gradient-to-r ' + playerColors[name].gradient + ' scale-105' : 'bg-gray-100'} transition-all`}
                  >
                    <div className={`flex items-center justify-between ${currentPlayerIndex === idx && !winner ? 'text-white' : 'text-gray-800'}`}>
                      <div className="flex items-center gap-2">
                        <span className="text-3xl">{playerColors[name].emoji}</span>
                        <div>
                          <div className="font-bold text-lg">{name}</div>
                          <div className="text-sm opacity-75">
                            {positionHistory[name]?.length - 1} moves
                          </div>
                        </div>
                      </div>
                      <span className="text-2xl font-extrabold">{positions[name]}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dice */}
            {!winner && (
              <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  {players[currentPlayerIndex]}'s Turn
                </h3>
                <div className="mb-4">
                  <div className={`inline-block text-8xl ${isRolling ? 'animate-bounce' : ''}`}>
                    {diceValue ? `⚄⚃⚁⚂⚀⚅`[diceValue - 1] : '🎲'}
                  </div>
                </div>
                {message && (
                  <div className="mb-4 text-xl font-bold text-pink-600 animate-pulse">
                    {message}
                  </div>
                )}
                <button
                  onClick={rollDice}
                  disabled={isRolling}
                  className={`w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-5 rounded-2xl text-3xl font-bold shadow-lg transition-all ${
                    isRolling ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
                  }`}
                >
                  {isRolling ? '🎲 Rolling...' : '🎲 Roll Dice'}
                </button>
              </div>
            )}

            {/* Winner */}
            {winner && (
              <div className="bg-white rounded-2xl p-8 shadow-lg text-center animate-pop-in">
                <div className="text-8xl mb-4">🏆</div>
                <h2 className="text-4xl text-pink-500 font-extrabold mb-2">
                  {winner} Wins!
                </h2>
                <div className="text-xl text-gray-600 mb-6">
                  {playerColors[winner].emoji} Finished in {positionHistory[winner]?.length - 1} moves!
                </div>
                <div className="space-y-3">
                  <button
                    onClick={resetGame}
                    className="w-full bg-gradient-to-r from-pink-500 to-orange-400 text-white px-6 py-4 rounded-2xl text-xl font-bold shadow-lg hover:scale-105 transition-all"
                  >
                    Play Again 🎮
                  </button>
                  <button
                    onClick={resetPlayers}
                    className="w-full bg-gradient-to-r from-gray-500 to-gray-600 text-white px-6 py-4 rounded-2xl text-xl font-bold shadow-lg hover:scale-105 transition-all"
                  >
                    Change Players 👥
                  </button>
                </div>
              </div>
            )}

            {/* Move History */}
            <div className="bg-white rounded-2xl p-6 shadow-lg max-h-96 overflow-y-auto">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">📜 Move History</h3>
              {players.map(name => (
                <div key={name} className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{playerColors[name].emoji}</span>
                    <span className="font-bold text-lg text-gray-800">{name}</span>
                  </div>
                  <div className="space-y-1 ml-8">
                    {moveHistory[name]?.map((move, idx) => (
                      <div key={idx} className="text-sm text-gray-600 font-mono">
                        {move}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Reset Button */}
            {!winner && (
              <button
                onClick={resetPlayers}
                className="w-full bg-gradient-to-r from-purple-400 to-purple-500 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition-all"
              >
                👥 Change Players
              </button>
            )}
          </div>
        </div>
      </div>

      <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} game={gameConfig} />
    </div>
  );
};

export default SnakesAndLadders;
