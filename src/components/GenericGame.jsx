import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const GenericGame = ({gameId, item, onAnswer, feedback, progress, activity}) => {
  const navigate = useNavigate();
  const { gradeId } = useParams();
  
  if (!item) return null;

  const renderContent = () => {
    switch(gameId) {
      case 'sightwords':
        return (
          <>
            <div className="text-4xl leading-loose mb-8 text-gray-700">
              {item.sentence.replace('___', '_____')}
            </div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''} 
                  className="bg-gradient-to-br from-blue-100 to-blue-200 border-4 border-blue-500 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md">
                  {opt}
                </button>
              ))}
            </div>
          </>
        );
      
      case 'pronouns':
        return (
          <>
            <div className="text-9xl mb-6 wiggle-emoji">{item.emoji}</div>
            <div className="text-4xl leading-loose mb-8 text-gray-700">{item.sentence.replace('___', '_____')}</div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''} 
                  className="bg-gradient-to-br from-purple-100 to-purple-200 border-4 border-purple-500 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md">
                  {opt}
                </button>
              ))}
            </div>
          </>
        );
      
      case 'questions':
        return (
          <>
            <div className="text-4xl mb-8 text-gray-700">
              {item.prompt.split('___')[0]}<strong className="text-pink-500">___</strong>{item.prompt.split('___')[1]}
            </div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''} 
                  className="bg-gradient-to-br from-orange-100 to-orange-200 border-4 border-orange-500 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md">
                  {opt}
                </button>
              ))}
            </div>
          </>
        );

      case 'math':
        return (
          <>
            <div className="text-6xl font-extrabold mb-8">{item.question}</div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''} 
                  className="bg-gradient-to-br from-blue-100 to-blue-200 border-4 border-blue-500 p-8 rounded-3xl text-5xl font-bold hover:scale-105 transition-all shadow-md">
                  {opt}
                </button>
              ))}
            </div>
          </>
        );

      case 'colors':
        // Generate 4 options including the correct answer
        const generateColorOptions = () => {
          const allColors = ['RED', 'BLUE', 'YELLOW', 'GREEN', 'ORANGE', 'PURPLE', 'PINK', 'BROWN', 'BLACK', 'WHITE'];
          const correctColor = item.name;
          const options = [correctColor];
          
          // Add 3 random wrong answers
          const otherColors = allColors.filter(c => c !== correctColor);
          while (options.length < 4) {
            const randomColor = otherColors[Math.floor(Math.random() * otherColors.length)];
            if (!options.includes(randomColor)) {
              options.push(randomColor);
            }
          }
          
          // Shuffle options
          return options.sort(() => Math.random() - 0.5);
        };
        
        const colorOptions = generateColorOptions();
        
        return (
          <>
            <div className="text-6xl font-extrabold mb-4">What color is this?</div>
            <div className="w-48 h-48 rounded-full mx-auto mb-8 shadow-2xl" style={{backgroundColor: item.color}}></div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {colorOptions.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''} 
                  className="bg-gradient-to-br from-pink-100 to-pink-200 border-4 border-pink-500 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md">
                  {opt}
                </button>
              ))}
            </div>
          </>
        );

      case 'rhyming':
        return (
          <>
            <div className="text-6xl font-extrabold mb-8">Which word rhymes with <span className="text-pink-500">{item.word}</span>?</div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''} 
                  className="bg-gradient-to-br from-cyan-100 to-cyan-200 border-4 border-cyan-500 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md">
                  {opt}
                </button>
              ))}
            </div>
          </>
        );

      case 'numbers':
        return (
          <>
            <div className="text-6xl font-extrabold mb-8">How many {item.emoji}?</div>
            <div className="text-9xl mb-8">{item.emoji.repeat(item.count)}</div>
            <div className="grid grid-cols-5 gap-4 max-w-2xl mx-auto">
              {[...Array(10)].map((_, i) => (
                <button key={i} onClick={() => onAnswer(i + 1)} disabled={feedback !== ''} 
                  className="bg-gradient-to-br from-indigo-100 to-indigo-200 border-4 border-indigo-500 p-6 rounded-3xl text-4xl font-bold hover:scale-110 transition-all shadow-md">
                  {i + 1}
                </button>
              ))}
            </div>
          </>
        );

      case 'daysmonths':
        return (
          <>
            <div className="text-4xl mb-8 text-gray-700">{item.question}</div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''} 
                  className="bg-gradient-to-br from-teal-100 to-teal-200 border-4 border-teal-500 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md">
                  {opt}
                </button>
              ))}
            </div>
          </>
        );

      case 'countries':
        return (
          <>
            <div className="text-6xl font-extrabold mb-6">Which country is this?</div>
            <div className="text-9xl mb-10 wiggle-emoji">{item.flag}</div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''} 
                  className="bg-gradient-to-br from-emerald-100 to-emerald-200 border-4 border-emerald-500 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md">
                  {opt}
                </button>
              ))}
            </div>
          </>
        );

      case 'capitals':
        return (
          <>
            <div className="text-6xl font-extrabold mb-6">What is the capital of</div>
            <div className="text-8xl mb-6 flex items-center justify-center gap-4">
              <span className="wiggle-emoji">{item.flag}</span>
              <span className="text-violet-600">{item.country}</span>
            </div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''} 
                  className="bg-gradient-to-br from-violet-100 to-violet-200 border-4 border-violet-500 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md">
                  {opt}
                </button>
              ))}
            </div>
          </>
        );

      case 'solarsystem':
        return (
          <>
            <div className="text-6xl font-extrabold mb-6 text-indigo-600">{item.question}</div>
            {item.emoji && <div className="text-9xl mb-8 wiggle-emoji">{item.emoji}</div>}
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''} 
                  className="bg-gradient-to-br from-indigo-100 to-indigo-200 border-4 border-indigo-500 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md">
                  {opt}
                </button>
              ))}
            </div>
            {feedback === 'correct' && (
              <div className="mt-8 bg-green-100 border-4 border-green-500 rounded-2xl p-6 text-2xl text-green-800">
                🌟 {item.fact}
              </div>
            )}
          </>
        );

      case 'chemistry':
        return (
          <>
            <div className="text-5xl font-extrabold mb-6 text-purple-600">{item.question}</div>
            {item.emoji && <div className="text-9xl mb-8 wiggle-emoji">{item.emoji}</div>}
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''} 
                  className="bg-gradient-to-br from-purple-100 to-purple-200 border-4 border-purple-500 p-6 rounded-3xl text-2xl font-bold hover:scale-105 transition-all shadow-md">
                  {opt}
                </button>
              ))}
            </div>
            {feedback === 'correct' && item.fact && (
              <div className="mt-8 bg-gradient-to-r from-green-100 to-emerald-100 border-4 border-green-500 rounded-2xl p-6 text-xl text-green-900">
                <span className="text-2xl">🧪</span> <strong>Science Fact:</strong> {item.fact}
              </div>
            )}
          </>
        );

      case 'time':
        return (
          <>
            <div className="text-6xl font-extrabold mb-8">What time is it?</div>
            <div className="mb-8">
              <svg width="200" height="200" viewBox="0 0 200 200" className="mx-auto">
                <circle cx="100" cy="100" r="90" fill="white" stroke="#333" strokeWidth="4"/>
                {[...Array(12)].map((_, i) => (
                  <text key={i} x={100 + 70 * Math.sin(i * 30 * Math.PI / 180)} y={100 - 70 * Math.cos(i * 30 * Math.PI / 180)} fontSize="16" textAnchor="middle" dominantBaseline="middle">{i === 0 ? 12 : i}</text>
                ))}
                <line x1="100" y1="100" x2={100 + 40 * Math.sin(item.hour * 30 * Math.PI / 180)} y2={100 - 40 * Math.cos(item.hour * 30 * Math.PI / 180)} stroke="#333" strokeWidth="6" strokeLinecap="round"/>
                <line x1="100" y1="100" x2={100 + 60 * Math.sin(item.minute * 6 * Math.PI / 180)} y2={100 - 60 * Math.cos(item.minute * 6 * Math.PI / 180)} stroke="#666" strokeWidth="4" strokeLinecap="round"/>
                <circle cx="100" cy="100" r="8" fill="#333"/>
              </svg>
            </div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''} 
                  className="bg-gradient-to-br from-rose-100 to-rose-200 border-4 border-rose-500 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md">
                  {opt}
                </button>
              ))}
            </div>
          </>
        );

      default:
        return <div>Game not found</div>;
    }
  };

  return (
    <div>
      <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg flex justify-between items-center">
        <h2 className="text-4xl font-['Bubblegum_Sans'] text-pink-500">
          {activity?.icon} {activity?.title}
        </h2>
        <button 
          onClick={() => navigate(`/grade/${gradeId}`)} 
          className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition-all"
        >
          ← Back
        </button>
      </div>
      
      <div className="bg-gray-200 h-9 rounded-full overflow-hidden shadow-inner mb-6">
        <div className="bg-gradient-to-r from-green-400 to-yellow-300 h-full flex items-center justify-end pr-4 text-white font-bold transition-all duration-500" style={{width: `${(progress.current / progress.total) * 100}%`}}>
          {progress.current}/{progress.total}
        </div>
      </div>
      
      <div className="bg-white rounded-3xl p-10 shadow-lg text-center">
        {renderContent()}
        <div className={`text-3xl font-bold mt-6 min-h-12 ${feedback === 'correct' ? 'text-green-500 pop-in' : feedback === 'incorrect' ? 'text-red-500 shake-anim' : ''}`}>
          {feedback === 'correct' && '🎉 Excellent!'}
          {feedback === 'incorrect' && '❌ Try again!'}
        </div>
      </div>
    </div>
  );
};

export default GenericGame;
