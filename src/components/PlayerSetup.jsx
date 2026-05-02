import React, { useState } from 'react';

const PlayerSetup = ({ minPlayers, maxPlayers, onStart, gameName, gameIcon }) => {
  const [numPlayers, setNumPlayers] = useState(minPlayers);
  const [playerNames, setPlayerNames] = useState(
    Array(minPlayers).fill('').map((_, i) => `Player ${i + 1}`)
  );

  const handlePlayerCountChange = (count) => {
    setNumPlayers(count);
    setPlayerNames(prev => {
      const newNames = Array(count).fill('').map((_, i) => 
        prev[i] || `Player ${i + 1}`
      );
      return newNames;
    });
  };

  const handleNameChange = (index, name) => {
    const newNames = [...playerNames];
    newNames[index] = name || `Player ${index + 1}`;
    setPlayerNames(newNames);
  };

  const handleStart = () => {
    const finalNames = playerNames.slice(0, numPlayers).map((name, i) => 
      name.trim() || `Player ${i + 1}`
    );
    onStart(finalNames);
  };

  const playerColors = [
    'from-red-400 to-red-500',
    'from-blue-400 to-blue-500',
    'from-green-400 to-green-500',
    'from-yellow-400 to-yellow-500'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-200 via-pink-200 to-purple-300 p-4 flex items-center justify-center">
      <div className="bg-white rounded-3xl p-10 shadow-2xl max-w-2xl w-full">
        <div className="text-center mb-8">
          <div className="text-8xl mb-4">{gameIcon}</div>
          <h2 className="text-5xl font-['Bubblegum_Sans'] text-pink-500 mb-2">
            {gameName}
          </h2>
          <p className="text-2xl text-gray-600">Who's Playing Today?</p>
        </div>

        {/* Number of Players Selection */}
        {minPlayers !== maxPlayers && (
          <div className="mb-8">
            <label className="block text-2xl font-bold text-gray-700 mb-4 text-center">
              How many players? 👥
            </label>
            <div className="flex gap-3 justify-center">
              {Array.from({ length: maxPlayers - minPlayers + 1 }, (_, i) => minPlayers + i).map(count => (
                <button
                  key={count}
                  onClick={() => handlePlayerCountChange(count)}
                  className={`px-8 py-4 rounded-2xl text-3xl font-bold transition-all shadow-lg ${
                    numPlayers === count
                      ? 'bg-gradient-to-r from-pink-500 to-orange-400 text-white scale-110'
                      : 'bg-gray-200 text-gray-600 hover:scale-105'
                  }`}
                >
                  {count}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Player Name Inputs */}
        <div className="space-y-4 mb-8">
          {Array.from({ length: numPlayers }).map((_, index) => (
            <div key={index} className={`bg-gradient-to-r ${playerColors[index]} p-4 rounded-2xl shadow-md`}>
              <label className="block text-xl font-bold text-white mb-2">
                Player {index + 1} Name:
              </label>
              <input
                type="text"
                value={playerNames[index]}
                onChange={(e) => handleNameChange(index, e.target.value)}
                maxLength={20}
                className="w-full px-4 py-3 rounded-xl text-2xl font-bold text-gray-800 border-4 border-white focus:outline-none focus:ring-4 focus:ring-yellow-300"
                placeholder={`Player ${index + 1}`}
              />
            </div>
          ))}
        </div>

        {/* Start Button */}
        <button
          onClick={handleStart}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-5 rounded-2xl text-3xl font-bold shadow-lg hover:scale-105 transition-all"
        >
          Start Game! 🎮
        </button>
      </div>
    </div>
  );
};

export default PlayerSetup;
