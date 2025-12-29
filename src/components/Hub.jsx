import React from 'react';

const Hub = ({activities, onActivitySelect, onBackToGrades, gradeName}) => {
  return (
    <div>
      <header className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <div className="flex-1"></div>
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
        {activities.map((activity, idx) => (
          <div 
            key={activity.id}
            onClick={() => onActivitySelect(activity.id)} 
            className="bg-white rounded-3xl p-6 text-center cursor-pointer transition-all hover:scale-105 hover:shadow-2xl shadow-lg"
          >
            <div className="text-7xl mb-3 bounce-icon" style={{animationDelay: `${idx * 0.1}s`}}>{activity.icon}</div>
            <h2 className="text-2xl font-extrabold mb-2">{activity.title}</h2>
            <p className="text-base text-gray-600">{activity.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hub;
