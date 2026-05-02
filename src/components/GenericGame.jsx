import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const GenericGame = ({gameId, item, onAnswer, feedback, progress, activity, onBack}) => {
  const navigate = useNavigate();
  const { gradeId } = useParams();
  const handleBack = onBack || (() => navigate(`/grade/${gradeId}`));
  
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

      case 'antonyms':
        return (
          <>
            <div className="text-4xl font-extrabold mb-4 text-rose-600">What is the OPPOSITE of...</div>
            <div className="text-7xl mb-2 wiggle-emoji">{item.emoji}</div>
            <div className="text-7xl font-extrabold text-gray-800 mb-8">{item.word}</div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''}
                  className="bg-gradient-to-br from-rose-100 to-pink-200 border-4 border-rose-400 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md">
                  {opt}
                </button>
              ))}
            </div>
          </>
        );

      case 'synonyms':
        return (
          <>
            <div className="text-4xl font-extrabold mb-4 text-sky-600">Which word means the SAME as...</div>
            <div className="text-7xl mb-2 wiggle-emoji">{item.emoji}</div>
            <div className="text-7xl font-extrabold text-gray-800 mb-8">{item.word}</div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''}
                  className="bg-gradient-to-br from-sky-100 to-cyan-200 border-4 border-sky-400 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md">
                  {opt}
                </button>
              ))}
            </div>
          </>
        );

      case 'oddoneout':
        return (
          <>
            <div className="text-4xl font-extrabold mb-8 text-orange-600">Which one does NOT belong? 🔍</div>
            <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''}
                  className="bg-gradient-to-br from-orange-100 to-amber-200 border-4 border-orange-400 p-6 rounded-3xl text-2xl font-bold hover:scale-105 transition-all shadow-md flex flex-col items-center gap-1">
                  <span className="text-4xl">{item.emojis[idx]}</span>
                  <span>{opt}</span>
                </button>
              ))}
            </div>
            {feedback === 'correct' && item.reason && (
              <div className="mt-8 bg-gradient-to-r from-orange-50 to-yellow-50 border-4 border-orange-400 rounded-2xl p-5 text-xl text-orange-900">
                💡 {item.reason}
              </div>
            )}
          </>
        );

      case 'comprehension1':
      case 'comprehension2': {
        const isLevel2 = gameId === 'comprehension2';
        return (
          <>
            <div className={`text-5xl mb-4 wiggle-emoji`}>{item.emoji}</div>
            <div className={`bg-gradient-to-br ${isLevel2 ? 'from-teal-50 to-emerald-50 border-teal-300' : 'from-lime-50 to-green-50 border-lime-300'} border-4 rounded-2xl p-6 mb-6 text-left shadow-inner`}>
              <p className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">📖 Read this:</p>
              <p className={`${isLevel2 ? 'text-xl' : 'text-2xl'} text-gray-800 leading-relaxed font-medium`}>{item.passage}</p>
            </div>
            <div className={`text-2xl font-extrabold mb-6 ${isLevel2 ? 'text-teal-700' : 'text-lime-700'}`}>
              ❓ {item.question}
            </div>
            <div className="grid grid-cols-1 gap-4 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''}
                  className={`bg-gradient-to-br ${isLevel2 ? 'from-teal-100 to-emerald-200 border-teal-400' : 'from-lime-100 to-green-200 border-lime-400'} border-4 px-6 py-4 rounded-2xl text-xl font-bold hover:scale-105 transition-all shadow-md text-left`}>
                  {opt}
                </button>
              ))}
            </div>
          </>
        );
      }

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

      case 'syllables':
        return (
          <>
            <div className="text-4xl font-extrabold mb-4 text-violet-600">How many syllables? 🔊</div>
            <div className="text-7xl mb-2 wiggle-emoji">{item.emoji}</div>
            <div className="text-7xl font-extrabold text-gray-800 mb-10">{item.word}</div>
            <div className="grid grid-cols-4 gap-4 max-w-xl mx-auto">
              {['1', '2', '3', '4'].map((num) => (
                <button key={num} onClick={() => onAnswer(num)} disabled={feedback !== ''}
                  className="bg-gradient-to-br from-violet-100 to-purple-200 border-4 border-violet-400 p-6 rounded-3xl text-5xl font-extrabold hover:scale-105 transition-all shadow-md">
                  {num}
                </button>
              ))}
            </div>
            {feedback === 'correct' && (
              <div className="mt-6 bg-violet-50 border-2 border-violet-300 rounded-2xl p-4 text-2xl font-bold text-violet-700">
                ✅ {item.word} → {item.syllableBreak}
              </div>
            )}
          </>
        );

      case 'sentencefix':
        return (
          <>
            <div className="text-4xl font-extrabold mb-8 text-fuchsia-600">✍️ Pick the correct sentence!</div>
            <div className="flex flex-col gap-4 max-w-2xl mx-auto">
              {item.options.map((opt, idx) => (
                <button key={idx} onClick={() => onAnswer(opt)} disabled={feedback !== ''}
                  className="bg-gradient-to-br from-fuchsia-50 to-pink-100 border-4 border-fuchsia-300 px-6 py-4 rounded-2xl text-xl font-semibold hover:scale-102 hover:border-fuchsia-500 transition-all shadow-md text-left">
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
          onClick={handleBack} 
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
