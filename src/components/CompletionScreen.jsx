import React from 'react';

const CompletionScreen = ({gameId, onPlayAgain, onBackToHub, activity}) => (
  <div className="bg-white rounded-3xl p-16 shadow-lg text-center">
    <div className="text-10xl mb-6 rotate-trophy">🏆</div>
    <h2 className="text-5xl text-pink-500 font-extrabold mb-6">Amazing Work!</h2>
    <p className="text-3xl mb-6">You completed {activity?.title}!</p>
    <div className="text-6xl mb-8">⭐⭐⭐⭐⭐</div>
    <div className="flex gap-4 justify-center flex-wrap">
      <button onClick={onPlayAgain} className="bg-gradient-to-r from-pink-500 to-orange-400 text-white px-8 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">Play Again</button>
      <button onClick={onBackToHub} className="bg-gradient-to-r from-pink-500 to-orange-400 text-white px-8 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">Back to Hub</button>
    </div>
  </div>
);

export default CompletionScreen;
