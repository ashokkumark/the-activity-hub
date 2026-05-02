import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';

const GradeSelector = ({onBoardGamesClick, onReadingClick, onGradesClick, onExplorerClick}) => {
  const navigate = useNavigate();
  const { activeProfile, logOut } = useProfile();
  return (
    <div className="min-h-screen flex flex-col">
      <header className="text-center mb-10 pt-8 relative">
        {activeProfile && (
          <div className="absolute top-0 right-0 flex items-center gap-3">
              <div
                onClick={() => navigate('/profile')}
                className={`w-12 h-12 rounded-full bg-gradient-to-br ${activeProfile.color} flex items-center justify-center text-2xl shadow-md cursor-pointer hover:scale-110 transition-all`}>
                {activeProfile.avatar}
              </div>
              <div className="text-left">
                <div
                  onClick={() => navigate('/profile')}
                  className="font-bold text-gray-700 text-lg leading-tight cursor-pointer hover:text-pink-500 transition-colors">
                  {activeProfile.name}
                </div>
                <button onClick={logOut} className="text-sm text-gray-400 hover:text-gray-600 font-bold transition-all">
                  switch profile
                </button>
              </div>
            </div>
        )}
        <h1 className="text-7xl font-['Bubblegum_Sans'] text-pink-500 mb-4" style={{textShadow: '4px 4px 0 #FFD93D, 8px 8px 0 #4D96FF'}}>
          🌈 Kids Activity Hub
        </h1>
        <p className="text-3xl font-semibold text-gray-700">Choose Your Adventure!</p>
      </header>
      
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            {/* Reading & Comprehension Tile */}
            <div
              onClick={onReadingClick}
              className="bg-gradient-to-br from-lime-400 via-teal-400 to-cyan-500 rounded-3xl p-10 text-center cursor-pointer transition-all hover:scale-110 hover:shadow-2xl shadow-xl transform"
            >
              <div className="text-9xl mb-6 bounce-icon">📚</div>
              <h2 className="text-3xl font-extrabold text-white mb-3">Reading &amp; Comprehension</h2>
              <p className="text-lg text-white/90 mb-4">Stories, synonyms, opposites &amp; more!</p>
              <div className="bg-white/30 rounded-full py-2 px-4 text-white font-semibold inline-block">
                Ages 5–10
              </div>
            </div>

            {/* Board Games Tile */}
            <div 
              onClick={onBoardGamesClick}
              className="bg-gradient-to-br from-orange-400 via-pink-400 to-purple-500 rounded-3xl p-10 text-center cursor-pointer transition-all hover:scale-110 hover:shadow-2xl shadow-xl transform"
            >
              <div className="text-9xl mb-6 bounce-icon">🎲</div>
              <h2 className="text-3xl font-extrabold text-white mb-3">Board Games</h2>
              <p className="text-lg text-white/90 mb-4">Classic games for everyone!</p>
              <div className="bg-white/30 rounded-full py-2 px-4 text-white font-semibold inline-block">
                All Ages
              </div>
            </div>

            {/* Grades Tile */}
            <div
              onClick={onGradesClick}
              className="bg-gradient-to-br from-blue-400 via-indigo-400 to-violet-500 rounded-3xl p-10 text-center cursor-pointer transition-all hover:scale-110 hover:shadow-2xl shadow-xl transform"
            >
              <div className="text-9xl mb-6 bounce-icon">🎓</div>
              <h2 className="text-3xl font-extrabold text-white mb-3">Grade Activities</h2>
              <p className="text-lg text-white/90 mb-4">Kindergarten to 5th Grade!</p>
              <div className="bg-white/30 rounded-full py-2 px-4 text-white font-semibold inline-block">
                Ages 4–11
              </div>
            </div>

            {/* World Explorer Tile */}
            <div
              onClick={onExplorerClick}
              className="bg-gradient-to-br from-yellow-400 via-orange-400 to-red-500 rounded-3xl p-10 text-center cursor-pointer transition-all hover:scale-110 hover:shadow-2xl shadow-xl transform"
            >
              <div className="text-9xl mb-6 bounce-icon">🌍</div>
              <h2 className="text-3xl font-extrabold text-white mb-3">World Explorer</h2>
              <p className="text-lg text-white/90 mb-4">Flags, capitals, states, oceans &amp; more!</p>
              <div className="bg-white/30 rounded-full py-2 px-4 text-white font-semibold inline-block">
                Ages 6+
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default GradeSelector;
