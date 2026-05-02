import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { ACTIVITIES } from '../config/activities';
import { getSessionsToExplore } from '../config/playLimits';

const ProfilePage = () => {
  const navigate = useNavigate();
  const { activeProfile, getStats, isFullyExplored, logOut } = useProfile();

  if (!activeProfile) return null;

  // ── Aggregate stats ─────────────────────────────────────────────────────────
  const allStats = ACTIVITIES.map(a => ({ ...a, stats: getStats(a.id) || {} }));

  const totalPlays      = allStats.reduce((s, a) => s + (a.stats.totalPlays || 0), 0);
  const totalSessions   = allStats.reduce((s, a) => s + (a.stats.completedSessions || 0), 0);
  const gamesStarted    = allStats.filter(a => (a.stats.totalPlays || 0) > 0).length;
  const gamesExplored   = allStats.filter(a => isFullyExplored(a.id)).length;
  const playsToday      = allStats.reduce((s, a) => s + (a.stats.playsToday || 0), 0);

  const favoriteGame = allStats
    .filter(a => (a.stats.totalPlays || 0) > 0)
    .sort((a, b) => (b.stats.totalPlays || 0) - (a.stats.totalPlays || 0))[0];

  // ── Per-game data ────────────────────────────────────────────────────────────
  const played    = allStats.filter(a => (a.stats.totalPlays || 0) > 0);
  const unplayed  = allStats.filter(a => (a.stats.totalPlays || 0) === 0);

  const getProgressPercent = (gameId, completedSessions) => {
    const needed = getSessionsToExplore(gameId);
    if (!needed) return null;
    return Math.min(100, Math.round((completedSessions / needed) * 100));
  };

  const getMedalEmoji = (gameId, completedSessions) => {
    if (isFullyExplored(gameId)) return '🏅';
    const pct = getProgressPercent(gameId, completedSessions);
    if (pct === null) return null;
    if (pct >= 75) return '🥈';
    if (pct >= 40) return '🥉';
    return null;
  };

  return (
    <div className="max-w-4xl mx-auto pb-12">

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('/')}
          className="bg-white/60 hover:bg-white text-gray-600 font-bold px-4 py-2 rounded-xl shadow transition-all text-lg">
          ← Back
        </button>
        <h1 className="text-4xl font-['Bubblegum_Sans'] text-pink-500 flex-1 text-center"
          style={{ textShadow: '3px 3px 0 #FFD93D' }}>
          My Profile
        </h1>
        <button onClick={() => { logOut(); navigate('/'); }}
          className="bg-white/60 hover:bg-white text-gray-500 font-bold px-4 py-2 rounded-xl shadow transition-all text-lg">
          Switch
        </button>
      </div>

      {/* ── Profile card ───────────────────────────────────────────────────── */}
      <div className={`bg-gradient-to-br ${activeProfile.color} rounded-3xl p-8 shadow-xl mb-8 flex items-center gap-6`}>
        <div className="text-7xl bg-white/30 rounded-full w-28 h-28 flex items-center justify-center shadow-inner">
          {activeProfile.avatar}
        </div>
        <div className="text-white">
          <h2 className="text-5xl font-['Bubblegum_Sans'] drop-shadow">{activeProfile.name}</h2>
          <p className="text-white/80 text-lg mt-1">
            Member since {new Date(activeProfile.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </p>
        </div>
      </div>

      {/* ── Summary strip ──────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {[
          { label: 'Total Plays',    value: totalPlays,      emoji: '🎮' },
          { label: 'Sessions Done',  value: totalSessions,   emoji: '✅' },
          { label: 'Games Tried',    value: `${gamesStarted} / ${ACTIVITIES.length}`, emoji: '🕹️' },
          { label: 'Fully Explored', value: `${gamesExplored} / ${ACTIVITIES.filter(a => getSessionsToExplore(a.id)).length}`, emoji: '🏅' },
          { label: 'Plays Today',    value: playsToday,      emoji: '📅' },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-2xl p-4 text-center shadow-md">
            <div className="text-3xl mb-1">{stat.emoji}</div>
            <div className="text-3xl font-extrabold text-gray-800">{stat.value}</div>
            <div className="text-sm text-gray-500 font-semibold mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* ── Favourite game ─────────────────────────────────────────────────── */}
      {favoriteGame && (
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-4 border-yellow-300 rounded-2xl p-5 mb-8 flex items-center gap-4 shadow">
          <div className="text-5xl">{favoriteGame.icon}</div>
          <div>
            <p className="text-sm font-bold text-yellow-700 uppercase tracking-widest">Favourite Game</p>
            <p className="text-2xl font-extrabold text-gray-800">{favoriteGame.title}</p>
            <p className="text-gray-600">{favoriteGame.stats.totalPlays} plays · {favoriteGame.stats.completedSessions} sessions completed</p>
          </div>
          <div className="ml-auto text-4xl">⭐</div>
        </div>
      )}

      {/* ── Games played ───────────────────────────────────────────────────── */}
      {played.length > 0 && (
        <section className="mb-8">
          <h3 className="text-2xl font-['Bubblegum_Sans'] text-gray-700 mb-4">Games Played</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {played.map(activity => {
              const { stats } = activity;
              const pct = getProgressPercent(activity.id, stats.completedSessions || 0);
              const medal = getMedalEmoji(activity.id, stats.completedSessions || 0);
              const explored = isFullyExplored(activity.id);

              return (
                <div key={activity.id}
                  className={`bg-white rounded-2xl p-5 shadow-md flex gap-4 items-start ${explored ? 'ring-2 ring-green-400' : ''}`}>
                  <div className="text-4xl mt-1">{activity.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-extrabold text-gray-800 text-lg">{activity.title}</span>
                      {medal && <span className="text-xl">{medal}</span>}
                      {explored && <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">All Done ✅</span>}
                    </div>
                    <div className="flex gap-4 text-sm text-gray-500 mb-2">
                      <span>🎮 {stats.totalPlays || 0} plays</span>
                      <span>✅ {stats.completedSessions || 0} sessions</span>
                      {(stats.playsToday || 0) > 0 && <span>📅 {stats.playsToday} today</span>}
                    </div>
                    {pct !== null && (
                      <div>
                        <div className="flex justify-between text-xs text-gray-400 mb-1">
                          <span>Content explored</span>
                          <span>{pct}%</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2.5">
                          <div
                            className={`h-2.5 rounded-full transition-all ${explored ? 'bg-gradient-to-r from-green-400 to-emerald-500' : 'bg-gradient-to-r from-yellow-300 to-orange-400'}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ── Not yet played ─────────────────────────────────────────────────── */}
      {unplayed.length > 0 && (
        <section>
          <h3 className="text-2xl font-['Bubblegum_Sans'] text-gray-700 mb-4">Not Tried Yet 🚀</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {unplayed.map(activity => (
              <div key={activity.id}
                className="bg-white/60 rounded-2xl p-4 flex items-center gap-3 shadow opacity-70">
                <div className="text-3xl">{activity.icon}</div>
                <span className="font-bold text-gray-600 text-sm">{activity.title}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProfilePage;
