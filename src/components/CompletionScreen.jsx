import React from 'react';

const CompletionScreen = ({gameId, onPlayAgain, onBackToHub, activity, limitMessage, canPlayAgain, fullyExplored}) => {
  const showLimit = limitMessage && !canPlayAgain;

  return (
    <div className="bg-white rounded-3xl p-16 shadow-lg text-center">
      <div className="text-10xl mb-6 rotate-trophy">🏆</div>
      <h2 className="text-5xl text-pink-500 font-extrabold mb-6">Amazing Work!</h2>
      <p className="text-3xl mb-6">You completed {activity?.title}!</p>
      <div className="text-6xl mb-8">⭐⭐⭐⭐⭐</div>
      
      {showLimit ? (
        <div className="mt-6 mb-6">
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-4 border-orange-300 rounded-3xl p-6 mb-6">
            <div className="text-6xl mb-3">{limitMessage.emoji}</div>
            <h3 className="text-3xl font-['Bubblegum_Sans'] text-orange-600 mb-3">{limitMessage.title}</h3>
            <p className="text-xl text-gray-700 leading-relaxed">{limitMessage.message}</p>
          </div>
          <button onClick={onBackToHub}
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">
            🎯 Try Another Game
          </button>
        </div>
      ) : (
        <>
          {fullyExplored && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-4 border-green-300 rounded-3xl p-6 mb-6">
              <div className="text-5xl mb-2">🌟</div>
              <h3 className="text-2xl font-['Bubblegum_Sans'] text-green-700 mb-2">You've explored all the puzzles!</h3>
              <p className="text-lg text-gray-600">Wow, you're a superstar! You can play again — but why not try another game and discover something new? 🚀</p>
            </div>
          )}
          <div className="flex gap-4 justify-center flex-wrap">
            <button onClick={onPlayAgain} className="bg-gradient-to-r from-pink-500 to-orange-400 text-white px-8 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">Play Again</button>
            <button onClick={onBackToHub} className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">Try Another Game</button>
          </div>
        </>
      )}
    </div>
  );
};

export default CompletionScreen;
