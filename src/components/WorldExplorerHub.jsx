import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { EXPLORER_GAMES } from '../config/explorerGames';

const WorldExplorerHub = () => {
  const navigate = useNavigate();
  const { activeProfile, getStats, isFullyExplored } = useProfile();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <div className="flex-1" />
          <h1
            className="text-6xl font-['Bubblegum_Sans'] text-pink-500 flex-1 text-center"
            style={{ textShadow: '4px 4px 0 #FFD93D, 8px 8px 0 #4D96FF' }}
          >
            🌍 World Explorer
          </h1>
          <div className="flex-1 flex justify-end">
            <button
              onClick={() => navigate('/')}
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl px-8 py-3 font-bold text-lg shadow-lg hover:scale-105 transition-all inline-flex items-center gap-2"
            >
              ⬅️ Back to Home
            </button>
          </div>
        </div>
        <p className="text-2xl font-semibold text-gray-700 text-center">
          Learn, Review & Explore the world!
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {EXPLORER_GAMES.map((game, idx) => {
          const stats = activeProfile ? (getStats(game.id) || {}) : {};
          const explored = activeProfile && isFullyExplored(game.id);
          const sessions = stats.completedSessions || 0;

          return (
            <div
              key={game.id}
              onClick={() => navigate(`/explorer/${game.id}`)}
              className={`relative bg-gradient-to-br ${game.color} rounded-3xl p-8 text-center cursor-pointer transition-all hover:scale-105 hover:shadow-2xl shadow-xl`}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {explored && (
                <span className="absolute top-4 right-4 bg-white/90 text-green-700 text-sm font-bold px-3 py-1 rounded-full shadow">
                  ✅ All Done!
                </span>
              )}

              <div className="text-8xl mb-4 bounce-icon" style={{ animationDelay: `${idx * 0.1}s` }}>
                {game.icon}
              </div>
              <h2 className="text-3xl font-extrabold text-white mb-2">{game.title}</h2>
              <p className="text-lg text-white/90 mb-4">{game.description}</p>

              <div className="flex gap-2 justify-center flex-wrap">
                <div className="bg-white/30 rounded-full py-1 px-4 text-white font-semibold text-sm">
                  {game.count} cards
                </div>
                <div className="bg-white/30 rounded-full py-1 px-4 text-white font-semibold text-sm">
                  {game.ageRange}
                </div>
                {sessions > 0 && (
                  <div className="bg-white/30 rounded-full py-1 px-4 text-white font-semibold text-sm">
                    {sessions} quiz{sessions !== 1 ? 'zes' : ''} done
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WorldExplorerHub;
