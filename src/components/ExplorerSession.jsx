import React, { useState, useEffect } from 'react';

// ─── Game config: defines what shows on each card and how to quiz ────────────
const getGameConfig = (gameType) => {
  switch (gameType) {
    case 'flags':
      return {
        frontLabel: 'What country?',
        front: (item) => <span className="text-[7rem] leading-none">{item.flag}</span>,
        back: (item) => <span className="text-5xl font-extrabold text-gray-800">{item.name}</span>,
        quizPrompt: () => 'Which country does this flag belong to? 🤔',
        quizFront: (item) => <span className="text-[8rem] leading-none block">{item.flag}</span>,
        answer: (item) => item.name,
        optionLabel: (item) => item.name,
      };
    case 'capitals':
      return {
        frontLabel: 'What\'s the capital?',
        front: (item) => (
          <div className="flex flex-col items-center gap-2">
            <span className="text-[5rem] leading-none">{item.flag}</span>
            <span className="text-4xl font-bold text-gray-700">{item.country}</span>
          </div>
        ),
        back: (item) => (
          <div className="flex flex-col items-center gap-1">
            <span className="text-3xl text-gray-500">Capital:</span>
            <span className="text-5xl font-extrabold text-blue-700">{item.capital}</span>
          </div>
        ),
        quizPrompt: (item) => `What is the capital of ${item.country}? 🏙️`,
        quizFront: (item) => (
          <div className="flex flex-col items-center gap-3 mb-4">
            <span className="text-[6rem] leading-none">{item.flag}</span>
            <span className="text-4xl font-bold text-gray-700">{item.country}</span>
          </div>
        ),
        answer: (item) => item.capital,
        optionLabel: (item) => item.capital,
      };
    case 'usstates':
      return {
        frontLabel: 'What\'s the capital?',
        front: (item) => (
          <div className="flex flex-col items-center gap-2">
            <span className="text-[5rem] leading-none">{item.emoji}</span>
            <span className="text-4xl font-bold text-gray-700">{item.state}</span>
            <span className="text-2xl text-gray-400">{item.abbreviation}</span>
          </div>
        ),
        back: (item) => (
          <div className="flex flex-col items-center gap-1">
            <span className="text-3xl text-gray-500">Capital:</span>
            <span className="text-5xl font-extrabold text-red-700">{item.capital}</span>
          </div>
        ),
        quizPrompt: (item) => `What is the capital of ${item.state}? 🏛️`,
        quizFront: (item) => (
          <div className="flex flex-col items-center gap-2 mb-4">
            <span className="text-[6rem] leading-none">{item.emoji}</span>
            <span className="text-4xl font-bold text-gray-700">{item.state}</span>
          </div>
        ),
        answer: (item) => item.capital,
        optionLabel: (item) => item.capital,
      };
    case 'continents':
      return {
        frontLabel: 'Learn about this continent!',
        front: (item) => (
          <div className="flex flex-col items-center gap-2">
            <span className="text-[5rem] leading-none">{item.emoji}</span>
            <span className="text-4xl font-extrabold text-gray-800">{item.name}</span>
          </div>
        ),
        back: (item) => (
          <div className="flex flex-col items-start gap-2 text-left max-w-xs">
            <div className="text-xl font-bold text-purple-700 mb-1">{item.emoji} {item.name}</div>
            <div className="text-base text-gray-600">🌐 {item.countries} countries</div>
            <div className="text-base text-gray-600">👥 Population: {item.population}</div>
            <div className="text-base text-gray-600">📐 Area: {item.area}</div>
            <div className="text-sm text-indigo-700 italic mt-1">{item.facts[0]}</div>
          </div>
        ),
        quizPrompt: () => 'Which continent matches this clue? 🌍',
        quizFront: (item) => (
          <div className="bg-purple-50 border-2 border-purple-200 rounded-2xl p-5 mb-4 max-w-lg mx-auto">
            <div className="text-lg font-semibold text-purple-700 mb-1">Clue:</div>
            <div className="text-xl text-gray-700">{item.facts[0]}</div>
            <div className="text-base text-gray-500 mt-2">🌐 {item.countries} countries &nbsp;|&nbsp; 👥 {item.population}</div>
          </div>
        ),
        answer: (item) => item.name,
        optionLabel: (item) => `${item.emoji} ${item.name}`,
      };
    case 'oceans':
      return {
        frontLabel: 'Learn about this ocean!',
        front: (item) => (
          <div className="flex flex-col items-center gap-2">
            <span className="text-[5rem] leading-none">{item.emoji}</span>
            <span className="text-4xl font-extrabold text-gray-800">{item.name}</span>
          </div>
        ),
        back: (item) => (
          <div className="flex flex-col items-start gap-2 text-left max-w-xs">
            <div className="text-xl font-bold text-blue-700 mb-1">{item.emoji} {item.name}</div>
            <div className="text-base text-gray-600">📍 {item.location}</div>
            <div className="text-base text-gray-600">📐 Area: {item.area}</div>
            <div className="text-base text-gray-600">🌊 Deepest: {item.deepestPoint}</div>
            <div className="text-sm text-blue-700 italic mt-1">{item.facts[0]}</div>
          </div>
        ),
        quizPrompt: () => 'Which ocean matches this clue? 🌊',
        quizFront: (item) => (
          <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-5 mb-4 max-w-lg mx-auto">
            <div className="text-lg font-semibold text-blue-700 mb-1">Clue:</div>
            <div className="text-xl text-gray-700">{item.facts[0]}</div>
            <div className="text-base text-gray-500 mt-2">📍 {item.location}</div>
          </div>
        ),
        answer: (item) => item.name,
        optionLabel: (item) => item.name,
      };
    default:
      return null;
  }
};

// ─── Generate 4 options (1 correct + 3 random wrong) ─────────────────────────
const buildOptions = (item, allData, config) => {
  const correct = config.answer(item);
  const pool = allData
    .filter(d => config.answer(d) !== correct)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map(d => config.optionLabel(d));
  const options = [...pool, config.optionLabel(item)].sort(() => Math.random() - 0.5);
  return { options, correct };
};

// ─── Flip Card component ──────────────────────────────────────────────────────
const FlipCard = ({ front, back, label }) => {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      className="cursor-pointer select-none"
      style={{ perspective: '1000px' }}
      onClick={() => setFlipped(f => !f)}
    >
      <div style={{
        position: 'relative', width: '100%', minHeight: '220px',
        transition: 'transform 0.5s', transformStyle: 'preserve-3d',
        transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
      }}>
        {/* Front */}
        <div style={{ backfaceVisibility: 'hidden', position: 'absolute', inset: 0 }}
          className="bg-white rounded-3xl shadow-xl flex flex-col items-center justify-center p-6 gap-3">
          {front}
          <div className="text-sm text-gray-400 mt-2">Tap to flip 👆</div>
        </div>
        {/* Back */}
        <div style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', position: 'absolute', inset: 0 }}
          className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl shadow-xl flex flex-col items-center justify-center p-6 gap-2">
          {back}
          <div className="text-sm text-gray-400 mt-2">Tap to flip back 👆</div>
        </div>
      </div>
    </div>
  );
};

// ─── Main ExplorerSession component ──────────────────────────────────────────
const ExplorerSession = ({ gameType, data, title, icon, onBack }) => {
  const config = getGameConfig(gameType);
  const BATCH_SIZE = Math.min(6, data.length);

  const [phase, setPhase] = useState('menu'); // menu | learn | review | quiz | complete
  const [learnIndex, setLearnIndex] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [batch, setBatch] = useState([]);
  const [quizItems, setQuizItems] = useState([]);

  // Re-generate batch whenever we enter review phase
  useEffect(() => {
    if (phase === 'review') {
      const newBatch = [...data].sort(() => Math.random() - 0.5).slice(0, BATCH_SIZE);
      setBatch(newBatch);
      setQuizItems(newBatch.map(item => ({ item, ...buildOptions(item, data, config) })));
    }
  }, [phase]);

  // Guard: don't render review/quiz until batch is ready
  if ((phase === 'review' || phase === 'quiz') && batch.length === 0) {
    return <div className="flex items-center justify-center min-h-screen text-3xl">Loading...</div>;
  }

  const handleAnswer = (chosen) => {
    const correct = quizItems[quizIndex].correct;
    const isCorrect = chosen === correct;
    setFeedback(isCorrect ? 'correct' : `wrong:${correct}`);
    if (isCorrect) setScore(s => s + 1);
    setTimeout(() => {
      setFeedback('');
      if (quizIndex + 1 >= quizItems.length) {
        setPhase('complete');
      } else {
        setQuizIndex(i => i + 1);
      }
    }, isCorrect ? 1500 : 2500);
  };

  const restart = () => {
    setPhase('menu');
    setLearnIndex(0);
    setReviewIndex(0);
    setQuizIndex(0);
    setScore(0);
    setFeedback('');
  };

  // ── MENU ────────────────────────────────────────────────────────────────────
  if (phase === 'menu') {
    return (
      <div className="min-h-screen flex flex-col">
        <header className="flex justify-between items-center mb-12">
          <button onClick={onBack}
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl px-8 py-3 font-bold text-lg shadow-lg hover:scale-105 transition-all">
            ⬅️ Back
          </button>
          <h1 className="text-5xl font-['Bubblegum_Sans'] text-pink-500 text-center flex-1"
            style={{ textShadow: '3px 3px 0 #FFD93D' }}>
            {icon} {title}
          </h1>
          <div className="w-32" />
        </header>

        <div className="flex-1 flex items-center justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-2xl w-full">
            <div
              onClick={() => { setLearnIndex(0); setPhase('learn'); }}
              className="bg-gradient-to-br from-indigo-400 to-purple-500 rounded-3xl p-10 text-center cursor-pointer hover:scale-105 transition-all shadow-2xl"
            >
              <div className="text-8xl mb-4">📖</div>
              <h2 className="text-3xl font-extrabold text-white mb-2">Learn All</h2>
              <p className="text-white/85 text-lg">Browse all {data.length} cards at your own pace</p>
            </div>
            <div
              onClick={() => { setReviewIndex(0); setPhase('review'); }}
              className="bg-gradient-to-br from-green-400 to-teal-500 rounded-3xl p-10 text-center cursor-pointer hover:scale-105 transition-all shadow-2xl"
            >
              <div className="text-8xl mb-4">🎮</div>
              <h2 className="text-3xl font-extrabold text-white mb-2">Play</h2>
              <p className="text-white/85 text-lg">Review {BATCH_SIZE} cards then take a quiz!</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── LEARN ALL ───────────────────────────────────────────────────────────────
  if (phase === 'learn') {
    const item = data[learnIndex];
    return (
      <div className="min-h-screen flex flex-col">
        <header className="flex justify-between items-center mb-8">
          <button onClick={() => setPhase('menu')}
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl px-8 py-3 font-bold text-lg shadow-lg hover:scale-105 transition-all">
            ⬅️ Back
          </button>
          <h2 className="text-3xl font-bold text-gray-700 text-center flex-1">
            📖 Learn All — Card {learnIndex + 1} of {data.length}
          </h2>
          <div className="w-32" />
        </header>

        <div className="bg-gray-200 h-4 rounded-full mb-8 max-w-xl mx-auto w-full">
          <div className="bg-gradient-to-r from-indigo-400 to-purple-500 h-full rounded-full transition-all"
            style={{ width: `${((learnIndex + 1) / data.length) * 100}%` }} />
        </div>

        <div className="max-w-xl mx-auto w-full mb-8">
          <FlipCard
            front={config.front(item)}
            back={config.back(item)}
          />
        </div>

        <div className="flex gap-6 justify-center">
          <button
            onClick={() => setLearnIndex(i => Math.max(0, i - 1))}
            disabled={learnIndex === 0}
            className="bg-white border-4 border-gray-300 text-gray-600 px-8 py-4 rounded-2xl text-2xl font-bold shadow hover:border-indigo-400 transition-all disabled:opacity-30">
            ◀ Prev
          </button>
          {learnIndex < data.length - 1 ? (
            <button
              onClick={() => setLearnIndex(i => i + 1)}
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-10 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">
              Next ▶
            </button>
          ) : (
            <button
              onClick={() => setPhase('menu')}
              className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-10 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">
              🎉 All Done!
            </button>
          )}
        </div>
      </div>
    );
  }

  // ── REVIEW BATCH ────────────────────────────────────────────────────────────
  if (phase === 'review') {
    const item = batch[reviewIndex];
    return (
      <div className="min-h-screen flex flex-col">
        <header className="flex justify-between items-center mb-8">
          <button onClick={() => setPhase('menu')}
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl px-8 py-3 font-bold text-lg shadow-lg hover:scale-105 transition-all">
            ⬅️ Back
          </button>
          <div className="flex-1 text-center">
            <h2 className="text-3xl font-bold text-gray-700">
              👀 Quick Review — {reviewIndex + 1} of {BATCH_SIZE}
            </h2>
            <p className="text-gray-500 mt-1">Study these {BATCH_SIZE} cards, then the quiz begins!</p>
          </div>
          <div className="w-32" />
        </header>

        <div className="bg-gray-200 h-4 rounded-full mb-8 max-w-xl mx-auto w-full">
          <div className="bg-gradient-to-r from-green-400 to-teal-500 h-full rounded-full transition-all"
            style={{ width: `${((reviewIndex + 1) / BATCH_SIZE) * 100}%` }} />
        </div>

        <div className="max-w-xl mx-auto w-full mb-8">
          {/* In review mode, show both sides of the card together (no flip) */}
          <div className="bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center gap-6">
            <div className="flex flex-col items-center gap-2">
              {config.front(item)}
            </div>
            <div className="w-full border-t-2 border-dashed border-gray-200 my-2" />
            <div className="flex flex-col items-center gap-2">
              {config.back(item)}
            </div>
          </div>
        </div>

        <div className="flex gap-6 justify-center">
          <button
            onClick={() => setReviewIndex(i => Math.max(0, i - 1))}
            disabled={reviewIndex === 0}
            className="bg-white border-4 border-gray-300 text-gray-600 px-8 py-4 rounded-2xl text-2xl font-bold shadow hover:border-green-400 transition-all disabled:opacity-30">
            ◀ Prev
          </button>
          {reviewIndex < BATCH_SIZE - 1 ? (
            <button
              onClick={() => setReviewIndex(i => i + 1)}
              className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-10 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">
              Next ▶
            </button>
          ) : (
            <button
              onClick={() => { setQuizIndex(0); setScore(0); setPhase('quiz'); }}
              className="bg-gradient-to-r from-pink-500 to-orange-400 text-white px-10 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all animate-pulse">
              🎯 I'm Ready — Start Quiz!
            </button>
          )}
        </div>
      </div>
    );
  }

  // ── QUIZ ────────────────────────────────────────────────────────────────────
  if (phase === 'quiz') {
    const { item, options, correct } = quizItems[quizIndex];
    return (
      <div className="min-h-screen flex flex-col">
        <header className="flex justify-between items-center mb-6">
          <button onClick={() => setPhase('menu')}
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl px-6 py-3 font-bold shadow-lg hover:scale-105 transition-all">
            ⬅️ Back
          </button>
          <div className="flex items-center gap-6">
            <span className="text-2xl font-bold text-gray-600">
              Question {quizIndex + 1}/{quizItems.length}
            </span>
            <span className="bg-yellow-400 text-yellow-900 font-extrabold px-5 py-2 rounded-full text-2xl">
              ⭐ {score}
            </span>
          </div>
        </header>

        <div className="bg-gray-200 h-4 rounded-full mb-6 max-w-2xl mx-auto w-full">
          <div className="bg-gradient-to-r from-pink-500 to-orange-400 h-full rounded-full transition-all"
            style={{ width: `${(quizIndex / quizItems.length) * 100}%` }} />
        </div>

        <div className="max-w-2xl mx-auto w-full">
          <div className="bg-white rounded-3xl shadow-lg p-8 text-center mb-6">
            <p className="text-2xl font-bold text-gray-600 mb-4">{config.quizPrompt(item)}</p>
            {config.quizFront(item)}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {options.map((opt, idx) => {
              let cls = 'bg-gradient-to-br from-blue-50 to-indigo-100 border-4 border-indigo-300';
              if (feedback) {
                if (opt === correct) cls = 'bg-green-100 border-4 border-green-500';
                else if (feedback.startsWith('wrong') && opt !== correct) cls = 'bg-red-50 border-4 border-red-300 opacity-60';
              }
              return (
                <button key={idx} onClick={() => !feedback && handleAnswer(opt)}
                  disabled={!!feedback}
                  className={`${cls} p-5 rounded-2xl text-xl font-bold hover:scale-105 transition-all shadow-md text-gray-800`}>
                  {opt}
                </button>
              );
            })}
          </div>

          {feedback && (
            <div className={`mt-6 text-center text-3xl font-extrabold ${feedback === 'correct' ? 'text-green-500' : 'text-red-500'}`}>
              {feedback === 'correct' ? '🎉 Correct!' : `❌ It was: ${correct}`}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── COMPLETE ─────────────────────────────────────────────────────────────────
  const pct = Math.round((score / quizItems.length) * 100);
  const medal = pct === 100 ? '🥇' : pct >= 80 ? '🥈' : pct >= 60 ? '🥉' : '💪';
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center">
      <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-lg w-full">
        <div className="text-9xl mb-4">{medal}</div>
        <h2 className="text-5xl font-['Bubblegum_Sans'] text-pink-500 mb-4">
          {pct === 100 ? 'Perfect!' : pct >= 80 ? 'Great job!' : pct >= 60 ? 'Good effort!' : 'Keep practising!'}
        </h2>
        <p className="text-3xl font-bold text-gray-700 mb-8">
          {score} / {quizItems.length} correct
        </p>
        <div className="flex flex-col gap-4">
          <button onClick={restart}
            className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-10 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">
            🔄 Play Again
          </button>
          <button onClick={onBack}
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-10 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">
            🏠 Back to Hub
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExplorerSession;
