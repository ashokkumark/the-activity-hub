import React from 'react';

const GradeSelector = ({grades, onGradeSelect}) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="text-center mb-10 pt-8">
        <h1 className="text-7xl font-['Bubblegum_Sans'] text-pink-500 mb-4" style={{textShadow: '4px 4px 0 #FFD93D, 8px 8px 0 #4D96FF'}}>
          🌈 Kids Activity Hub
        </h1>
        <p className="text-3xl font-semibold text-gray-700">Choose Your Grade Level!</p>
      </header>
      
      <div className="flex-1 flex items-center justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl px-4">
          {grades.map((grade, idx) => (
            <div 
              key={grade.id}
              onClick={() => onGradeSelect(grade.id)} 
              className={`bg-gradient-to-br ${grade.color} rounded-3xl p-8 text-center cursor-pointer transition-all hover:scale-110 hover:shadow-2xl shadow-xl transform`}
              style={{animationDelay: `${idx * 0.1}s`}}
            >
              <div className="text-8xl mb-4 bounce-icon" style={{animationDelay: `${idx * 0.1}s`}}>{grade.icon}</div>
              <h2 className="text-3xl font-extrabold text-white mb-2">{grade.title}</h2>
              <p className="text-lg text-white/90 mb-2">{grade.description}</p>
              <div className="bg-white/30 rounded-full py-2 px-4 text-white font-semibold inline-block">
                {grade.ageRange}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GradeSelector;
