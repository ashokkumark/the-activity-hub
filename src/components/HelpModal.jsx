import React from 'react';

const HelpModal = ({ isOpen, onClose, game }) => {
  if (!isOpen || !game) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl p-8 max-w-2xl w-full shadow-2xl animate-pop-in" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-4xl font-['Bubblegum_Sans'] text-pink-500 flex items-center gap-3">
            <span>{game.icon}</span>
            How to Play {game.title}
          </h2>
          <button 
            onClick={onClose}
            className="text-4xl text-gray-400 hover:text-gray-600 transition-colors leading-none"
          >
            ×
          </button>
        </div>
        
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 mb-6">
          <div className="text-lg text-gray-700 mb-2">
            <span className="font-bold">👥 Players:</span> {game.players}
          </div>
          <div className="text-lg text-gray-700">
            <span className="font-bold">🎯 Ages:</span> {game.ageRange}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">📖 Instructions:</h3>
          {game.howToPlay.map((step, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-pink-500 to-orange-400 text-white rounded-full flex items-center justify-center font-bold">
                {index + 1}
              </div>
              <p className="text-xl text-gray-700 pt-1">{step}</p>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="mt-8 w-full bg-gradient-to-r from-pink-500 to-orange-400 text-white px-8 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all"
        >
          Got It! Let's Play! 🎮
        </button>
      </div>
    </div>
  );
};

export default HelpModal;
