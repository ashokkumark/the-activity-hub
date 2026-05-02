import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';

const GradePicker = ({ grades, onGradeSelect }) => {
  const navigate = useNavigate();
  const { activeProfile, logOut } = useProfile();

  return (
    <div className="min-h-screen flex flex-col">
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
                  <button onClick={logOut} className="text-sm text-gray-400 hover:text-gray-600 font-bold transition-all">
                    switch profile
                  </button>
                </div>
              </div>
            )}
          </div>
          <h1
            className="text-6xl font-['Bubblegum_Sans'] text-pink-500 flex-1 text-center"
            style={{ textShadow: '4px 4px 0 #FFD93D, 8px 8px 0 #4D96FF' }}
          >
            🎓 Pick Your Grade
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
        <p className="text-2xl font-semibold text-gray-700 text-center">Choose your grade level!</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {grades.map((grade, idx) => (
          <div
            key={grade.id}
            onClick={() => onGradeSelect(grade.id)}
            className={`bg-gradient-to-br ${grade.color} rounded-3xl p-10 text-center cursor-pointer transition-all hover:scale-105 hover:shadow-2xl shadow-xl`}
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <div className="text-8xl mb-4 bounce-icon" style={{ animationDelay: `${idx * 0.1}s` }}>{grade.icon}</div>
            <h2 className="text-4xl font-extrabold text-white mb-2">{grade.title}</h2>
            <p className="text-lg text-white/90 mb-4">{grade.description}</p>
            <div className="bg-white/30 rounded-full py-2 px-4 text-white font-semibold inline-block">
              {grade.ageRange}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GradePicker;
