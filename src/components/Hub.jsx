import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';

const Hub = ({activities, onActivitySelect, onBackToGrades, gradeName}) => {
  const navigate = useNavigate();
  const { activeProfile, getStats, logOut, isFullyExplored } = useProfile();

  const getActivityBadge = (gameId) => {
    if (!activeProfile) return null;
    const stats = getStats(gameId);
    if (!stats || stats.completedSessions === 0) return null;
    if (isFullyExplored(gameId)) return { label: '✅ All Done!', color: 'bg-green-500 text-white' };
    if (stats.completedSessions >= 10) return { label: '🏆 Master', color: 'bg-yellow-400 text-yellow-900' };
    if (stats.completedSessions >= 5)  return { label: '⭐ Pro', color: 'bg-purple-400 text-white' };
    return { label: `✅ ×${stats.completedSessions}`, color: 'bg-green-400 text-white' };
  };

  return (
    <div>
      <header className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <div className="flex-1">
            {activeProfile && (
              <div className="flex items-center gap-3">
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
                  <button onClick={logOut}
                    className="text-sm text-gray-400 hover:text-gray-600 font-bold transition-all">
                    (switch)
                  </button>
                </div>
              </div>
            )}
          </div>
          <h1 className="text-6xl font-['Bubblegum_Sans'] text-pink-500 flex-1 text-center" style={{textShadow: '4px 4px 0 #FFD93D, 8px 8px 0 #4D96FF'}}>
            {gradeName ? `${gradeName} Activities` : 'Kids Activity Hub'}
          </h1>
          <div className="flex-1 flex justify-end">
            {onBackToGrades && (
              <button
                onClick={onBackToGrades}
                className="bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl px-8 py-3 font-bold text-lg shadow-lg hover:scale-105 transition-all inline-flex items-center gap-2"
              >
                <span>⬅️</span> Back to Grade Selection
              </button>
            )}
          </div>
        </div>
        <p className="text-2xl font-semibold text-gray-700 text-center">Choose Your Adventure!</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activities.map((activity, idx) => {
          const badge = getActivityBadge(activity.id);
          return (
            <div
              key={activity.id}
              onClick={() => onActivitySelect(activity.id)}
              className={`relative bg-white rounded-3xl p-6 text-center cursor-pointer transition-all hover:scale-105 hover:shadow-2xl shadow-lg ${
                isFullyExplored(activity.id) ? 'ring-4 ring-green-400' : ''
              }`}
            >
              {badge && (
                <span className={`absolute top-3 right-3 text-sm font-bold px-3 py-1 rounded-full ${badge.color}`}>
                  {badge.label}
                </span>
              )}
              <div className="text-7xl mb-3 bounce-icon" style={{animationDelay: `${idx * 0.1}s`}}>{activity.icon}</div>
              <h2 className="text-2xl font-extrabold mb-2">{activity.title}</h2>
              <p className="text-base text-gray-600">{activity.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Hub;
