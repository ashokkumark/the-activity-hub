import React, { useState, useEffect, useRef } from 'react';
import { usePlayLimits } from '../hooks/usePlayLimits';

const SpellingModule = ({onBack, wordBank}) => {
  const [screen, setScreen] = useState('select');
  const [letter, setLetter] = useState('');
  const [words, setWords] = useState([]);
  const [index, setIndex] = useState(0);
  const [completed, setCompleted] = useState(0);
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState('');

  // Play limits hook
  const { checkCanPlay, incrementPlayCount } = usePlayLimits('spelling');
  const [limitWarning, setLimitWarning] = useState(null);
  const recordedRef = useRef(false);

  // Increment play count when round completes
  useEffect(() => {
    if (screen === 'complete' && !recordedRef.current) {
      recordedRef.current = true;
      incrementPlayCount();
    }
    if (screen !== 'complete') recordedRef.current = false;
  }, [screen, incrementPlayCount]);

  const startSpelling = (selectedLetter) => {
    // Check if user can play
    const { canPlay, message } = checkCanPlay();
    if (!canPlay) {
      setLimitWarning(message);
      setScreen('limit-warning');
      return;
    }

    setLimitWarning(null);
    const allWords = wordBank[selectedLetter];
    const selected = [];
    const copy = [...allWords];
    for (let i = 0; i < Math.min(5, copy.length); i++) {
      const randomIndex = Math.floor(Math.random() * copy.length);
      selected.push(copy[randomIndex]);
      copy.splice(randomIndex, 1);
    }
    setLetter(selectedLetter);
    setWords(selected);
    setIndex(0);
    setCompleted(0);
    setInput('');
    setFeedback('');
    setScreen('play');
  };

  const startRandom = () => {
    const letters = Object.keys(wordBank);
    const randomLetter = letters[Math.floor(Math.random() * letters.length)];
    startSpelling(randomLetter);
  };

  const handleInput = (e) => {
    const typed = e.target.value.toUpperCase().trim();
    const target = words[index].word;
    setInput(e.target.value);
    
    if (typed === target) {
      setFeedback('correct');
      setCompleted(completed + 1);
      setTimeout(() => {
        if (index < words.length - 1) {
          setIndex(index + 1);
          setInput('');
          setFeedback('');
        } else {
          setScreen('complete');
        }
      }, 1500);
    } else if (typed.length >= target.length) {
      setFeedback('incorrect');
      setTimeout(() => {
        setInput('');
        setFeedback('');
      }, 1000);
    }
  };

  return (
    <div>
      {screen === 'select' && (
        <div>
          <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg flex justify-between items-center">
            <h2 className="text-4xl font-['Bubblegum_Sans'] text-pink-500">✏️ Spell & Type</h2>
            <button onClick={onBack} className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition-all">← Back</button>
          </div>
          <div className="bg-white rounded-3xl p-10 shadow-lg text-center">
            <h3 className="text-3xl mb-6 font-semibold">Choose a letter to practice!</h3>
            <button onClick={startRandom} className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white px-10 py-5 rounded-3xl text-3xl font-bold shadow-xl hover:scale-110 transition-all mb-8 animate-pulse">
              ✨ Magic Random Word! ✨
            </button>
            <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-9 gap-3 max-w-4xl mx-auto">
              {Object.keys(wordBank).map(l => (
                <button key={l} onClick={() => startSpelling(l)} className="bg-gradient-to-br from-yellow-300 to-yellow-400 p-4 rounded-2xl text-2xl font-bold shadow-md hover:scale-110 transition-all">{l}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      {screen === 'play' && words.length > 0 && (
        <div>
          <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg flex justify-between items-center">
            <h2 className="text-4xl font-['Bubblegum_Sans'] text-pink-500">✏️ Spell & Type</h2>
            <button onClick={() => setScreen('select')} className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition-all">← Back</button>
          </div>
          <div className="bg-gray-200 h-9 rounded-full overflow-hidden shadow-inner mb-6">
            <div className="bg-gradient-to-r from-green-400 to-yellow-300 h-full flex items-center justify-end pr-4 text-white font-bold transition-all duration-500" style={{width: `${(completed / words.length) * 100}%`}}>
              {completed}/{words.length}
            </div>
          </div>
          <div className="bg-white rounded-3xl p-10 shadow-lg text-center">
            <div className="text-9xl mb-6 wiggle-emoji">{words[index].emoji}</div>
            <div className="text-6xl font-extrabold mb-8 tracking-widest">{words[index].word}</div>
            <input
              type="text"
              value={input}
              onChange={handleInput}
              placeholder="Type the word..."
              autoFocus
              className={`w-full max-w-lg px-6 py-5 text-4xl font-semibold border-4 rounded-2xl text-center uppercase tracking-wider outline-none transition-all ${
                feedback === 'correct' ? 'border-green-500 bg-green-100' : 
                feedback === 'incorrect' ? 'border-red-500 shake-anim' : 
                'border-blue-500 focus:border-green-500 focus:scale-105'
              }`}
            />
            <div className={`text-3xl font-bold mt-6 min-h-12 ${feedback === 'correct' ? 'text-green-500 pop-in' : feedback === 'incorrect' ? 'text-red-500' : ''}`}>
              {feedback === 'correct' && '🎉 Perfect!'}
              {feedback === 'incorrect' && '❌ Try again!'}
            </div>
          </div>
        </div>
      )}

      {screen === 'complete' && (
        <div className="bg-white rounded-3xl p-16 shadow-lg text-center">
          <div className="text-10xl mb-6 rotate-trophy">🏆</div>
          <h2 className="text-5xl text-pink-500 font-extrabold mb-6">Awesome!</h2>
          <p className="text-3xl mb-6">You completed letter <span className="text-pink-500 font-bold">{letter}</span>!</p>
          <div className="text-6xl mb-8">⭐⭐⭐⭐⭐</div>
          <div className="flex gap-4 justify-center flex-wrap">
            <button onClick={() => setScreen('select')} className="bg-gradient-to-r from-pink-500 to-orange-400 text-white px-8 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">Try Another Letter</button>
            <button onClick={onBack} className="bg-gradient-to-r from-pink-500 to-orange-400 text-white px-8 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">Back to Hub</button>
          </div>
        </div>
      )}

      {screen === 'limit-warning' && limitWarning && (
        <div className="bg-white rounded-3xl p-16 shadow-lg text-center">
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-4 border-orange-300 rounded-3xl p-6 mb-6">
            <div className="text-6xl mb-3">{limitWarning.emoji}</div>
            <h3 className="text-3xl font-['Bubblegum_Sans'] text-orange-600 mb-3">{limitWarning.title}</h3>
            <p className="text-xl text-gray-700 leading-relaxed">{limitWarning.message}</p>
          </div>
          <button onClick={onBack}
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">
            🎯 Try Another Game
          </button>
        </div>
      )}
    </div>
  );
};

export default SpellingModule;
