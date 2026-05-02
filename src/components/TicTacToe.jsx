import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HelpModal from './HelpModal';
import PlayerSetup from './PlayerSetup';
import { BOARD_GAMES } from '../config/boardGames';

const TicTacToe = () => {
  const navigate = useNavigate();
  const gameConfig = BOARD_GAMES.find(g => g.id === 'tic-tac-toe');
  const [showHelp, setShowHelp] = useState(false);
  const [players, setPlayers] = useState(null);
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [winner, setWinner] = useState(null);
  const [winningLine, setWinningLine] = useState([]);
  const [scores, setScores] = useState({});

  const symbols = ['❌', '⭕'];

  const checkWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6] // diagonals
    ];

    for (let line of lines) {
      const [a, b, c] = line;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line };
      }
    }
    return null;
  };

  const handleStart = (playerNames) => {
    setPlayers(playerNames);
    const initialScores = {};
    playerNames.forEach(name => initialScores[name] = 0);
    setScores(initialScores);
  };

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = symbols[currentPlayerIndex];
    setBoard(newBoard);

    const result = checkWinner(newBoard);
    if (result) {
      setWinner(players[currentPlayerIndex]);
      setWinningLine(result.line);
      setScores(prev => ({
        ...prev,
        [players[currentPlayerIndex]]: prev[players[currentPlayerIndex]] + 1
      }));
    } else if (!newBoard.includes(null)) {
      setWinner('draw');
    } else {
      setCurrentPlayerIndex((currentPlayerIndex + 1) % players.length);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayerIndex(0);
    setWinner(null);
    setWinningLine([]);
  };

  const resetPlayers = () => {
    setPlayers(null);
    setBoard(Array(9).fill(null));
    setCurrentPlayerIndex(0);
    setWinner(null);
    setWinningLine([]);
    setScores({});
  };

  const playerColors = [
    'from-red-400 to-red-500',
    'from-blue-400 to-blue-500'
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
          <div className="flex justify-around items-center">
            {players.map((name, idx) => (
              <div key={name} className={`text-center p-4 rounded-2xl ${currentPlayerIndex === idx && !winner ? 'bg-gradient-to-r ' + playerColors[idx] + ' scale-110 shadow-xl' : 'bg-gray-100'} transition-all`}>
                <div className="text-5xl mb-2">{symbols[idx]}</div>
                <div className={`text-2xl font-bold ${currentPlayerIndex === idx && !winner ? 'text-white' : 'text-gray-800'}`}>
                  {name}
                </div>
                <div className={`text-4xl font-extrabold ${currentPlayerIndex === idx && !winner ? 'text-white' : 'text-pink-500'}`}>
                  {scores[name]}
                </div>
              </div>
            ))}
          </div>
          {!winner && (
            <div className="text-center mt-4 text-2xl font-bold text-gray-700">
              Current Turn: <span className="text-pink-500">{players[currentPlayerIndex]}</span>
            </div>
          )}
        </div>

        {/* Winner Display */}
        {winner && (
          <div className="bg-white rounded-3xl p-10 shadow-lg text-center mb-6 animate-pop-in">
            <div className="text-9xl mb-4">{winner === 'draw' ? '🤝' : '🏆'}</div>
            <h2 className="text-5xl text-pink-500 font-extrabold mb-4">
              {winner === 'draw' ? "It's a Draw!" : `${winner} Wins!`}
            </h2>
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
        <div className="bg-white rounded-3xl p-8 shadow-lg">
          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
            {board.map((cell, index) => (
              <button
                key={index}
                onClick={() => handleClick(index)}
                disabled={cell !== null || winner}
                className={`aspect-square rounded-2xl text-7xl flex items-center justify-center font-bold transition-all transform shadow-lg ${
                  winningLine.includes(index)
                    ? 'bg-gradient-to-br from-green-400 to-green-500 scale-105'
                    : cell
                    ? 'bg-gradient-to-br from-blue-100 to-purple-100'
                    : 'bg-gradient-to-br from-pink-400 to-orange-400 hover:scale-105'
                }`}
              >
                {cell}
              </button>
            ))}
          </div>
          
          {!winner && (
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
          )}
        </div>
      </div>

      <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} game={gameConfig} />
    </div>
  );
};

export default TicTacToe;
