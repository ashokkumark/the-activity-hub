import React, { useState, useCallback, useEffect, useRef } from 'react';
import { usePlayLimits } from '../hooks/usePlayLimits';
import { useProfile } from '../context/ProfileContext';

const StorySequencing = ({ stories, onBack, activity }) => {
  const [storyIndex, setStoryIndex] = useState(0);
  const [shuffledSteps, setShuffledSteps] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState([]);
  const [feedback, setFeedback] = useState('');
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const totalStories = Math.min(5, stories.length);
  
  // Play limits hook
  const { checkCanPlay, incrementPlayCount } = usePlayLimits('storysequencing');
  const { isFullyExplored } = useProfile();
  const [limitWarning, setLimitWarning] = useState(null);
  const recordedRef = useRef(false);

  // Increment play count when completing a full session
  useEffect(() => {
    if (isComplete && !limitWarning && !recordedRef.current) {
      recordedRef.current = true;
      incrementPlayCount();
    }
    if (!isComplete) recordedRef.current = false;
  }, [isComplete, limitWarning, incrementPlayCount]);

  const shuffleSteps = useCallback((steps) => {
    const indexed = steps.map((step, i) => ({ ...step, correctIndex: i }));
    let shuffled;
    do {
      shuffled = [...indexed].sort(() => Math.random() - 0.5);
    } while (shuffled.every((s, i) => s.correctIndex === i) && steps.length > 1);
    return shuffled;
  }, []);

  const initRound = useCallback(() => {
    const story = stories[storyIndex];
    setShuffledSteps(shuffleSteps(story.steps));
    setSelectedOrder([]);
    setFeedback('');
    setShowHint(false);
  }, [storyIndex, stories, shuffleSteps]);

  useEffect(() => {
    initRound();
  }, [initRound]);

  const handleSelectStep = (step) => {
    if (feedback !== '') return;
    if (selectedOrder.find(s => s.correctIndex === step.correctIndex)) return;
    const newOrder = [...selectedOrder, step];
    setSelectedOrder(newOrder);

    // Check when all steps are placed
    if (newOrder.length === shuffledSteps.length) {
      const isCorrect = newOrder.every((s, i) => s.correctIndex === i);
      if (isCorrect) {
        setFeedback('correct');
        setScore(prev => prev + 1);
        setTimeout(() => {
          if (storyIndex < totalStories - 1) {
            setStoryIndex(prev => prev + 1);
          } else {
            setIsComplete(true);
          }
        }, 2500);
      } else {
        setFeedback('incorrect');
        setTimeout(() => {
          setSelectedOrder([]);
          setFeedback('');
        }, 2000);
      }
    }
  };

  const handleRemoveStep = (index) => {
    if (feedback !== '') return;
    setSelectedOrder(prev => prev.filter((_, i) => i !== index));
  };

  const handleReset = () => {
    setSelectedOrder([]);
    setFeedback('');
  };

  const handlePlayAgain = () => {
    // Check if user can play again
    const { canPlay, message } = checkCanPlay();
    if (!canPlay) {
      setLimitWarning(message);
      return;
    }

    setLimitWarning(null);
    setStoryIndex(0);
    setScore(0);
    setIsComplete(false);
  };

  if (isComplete) {
    const showLimit = limitWarning;

    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white rounded-3xl p-12 shadow-2xl text-center max-w-2xl mx-auto">
          <div className="text-8xl mb-6 rotate-trophy">🏆</div>
          <h2 className="text-5xl font-['Bubblegum_Sans'] text-pink-500 mb-4">Amazing Job!</h2>
          <p className="text-3xl text-gray-600 mb-2">You sequenced {score} out of {totalStories} stories!</p>
          <div className="text-6xl my-6">
            {'⭐'.repeat(score)}{'☆'.repeat(totalStories - score)}
          </div>
          
          {showLimit ? (
            <div className="mt-6 mb-6">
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
          ) : (
            <div className="flex gap-4 justify-center mt-8 flex-wrap">
              {isFullyExplored('storysequencing') && (
                <div className="w-full bg-gradient-to-r from-green-50 to-emerald-50 border-4 border-green-300 rounded-3xl p-5 mb-4">
                  <div className="text-4xl mb-1">🌟</div>
                  <p className="text-lg font-bold text-green-700">You've explored all the stories!</p>
                  <p className="text-base text-gray-600">You're a superstar! You can play again — or try another game! 🚀</p>
                </div>
              )}
              <button onClick={handlePlayAgain}
                className="bg-gradient-to-r from-pink-500 to-orange-400 text-white px-8 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">
                🔄 Play Again
              </button>
              <button onClick={onBack}
                className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">
                Try Another Game
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  const story = stories[storyIndex];
  const availableSteps = shuffledSteps.filter(
    s => !selectedOrder.find(sel => sel.correctIndex === s.correctIndex)
  );

  return (
    <div>
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg flex justify-between items-center">
        <h2 className="text-4xl font-['Bubblegum_Sans'] text-pink-500">
          {activity?.icon || '📖'} {activity?.title || 'Story Sequencing'}
        </h2>
        <div className="flex gap-3">
          <button onClick={() => setShowHint(!showHint)}
            className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-5 py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition-all">
            💡 Hint
          </button>
          <button onClick={onBack}
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition-all">
            ← Back
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="bg-gray-200 h-9 rounded-full overflow-hidden shadow-inner mb-6">
        <div className="bg-gradient-to-r from-green-400 to-yellow-300 h-full flex items-center justify-end pr-4 text-white font-bold transition-all duration-500"
          style={{ width: `${((storyIndex + 1) / totalStories) * 100}%` }}>
          {storyIndex + 1}/{totalStories}
        </div>
      </div>

      {/* Story title */}
      <div className="bg-white rounded-3xl p-8 shadow-lg text-center mb-6">
        <h3 className="text-4xl font-['Bubblegum_Sans'] text-amber-600 mb-2">
          📖 {story.title}
        </h3>
        <p className="text-2xl text-gray-500">Tap the pictures in the right order to tell the story!</p>
        
        {showHint && (
          <div className="mt-4 bg-yellow-50 border-4 border-yellow-300 rounded-2xl p-4 text-xl text-yellow-800">
            💡 Think about what happens first, then what comes next!
            <br />The first step is: <strong>{story.steps[0].label} {story.steps[0].emoji}</strong>
          </div>
        )}
      </div>

      {/* Sequence slots - where selected items go */}
      <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
        <p className="text-xl text-gray-400 mb-4 font-bold text-center">👇 Your Story Sequence</p>
        <div className="flex justify-center gap-4 flex-wrap min-h-[180px] items-center">
          {Array.from({ length: shuffledSteps.length }).map((_, i) => {
            const placed = selectedOrder[i];
            return (
              <div key={i} className="flex flex-col items-center">
                {i > 0 && <span className="text-3xl text-gray-300 absolute -ml-10">→</span>}
                <div
                  onClick={() => placed && handleRemoveStep(i)}
                  className={`relative w-36 h-36 rounded-2xl flex flex-col items-center justify-center border-4 transition-all duration-300 ${
                    placed
                      ? feedback === 'correct'
                        ? 'border-green-500 bg-green-50 pop-in'
                        : feedback === 'incorrect'
                        ? 'border-red-500 bg-red-50 shake-anim'
                        : 'border-amber-400 bg-amber-50 cursor-pointer hover:scale-105 hover:border-red-400'
                      : 'border-dashed border-gray-300 bg-gray-50'
                  }`}
                >
                  {placed ? (
                    <>
                      <span className="text-7xl">{placed.emoji}</span>
                      <span className="text-sm font-bold text-gray-600 mt-1">{placed.label}</span>
                    </>
                  ) : (
                    <span className="text-4xl text-gray-300">{i + 1}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Available emoji cards to pick */}
      <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
        <p className="text-xl text-gray-400 mb-4 font-bold text-center">🎯 Tap a picture to add it next</p>
        <div className="flex justify-center gap-4 flex-wrap min-h-[120px] items-center">
          {availableSteps.length > 0 ? (
            availableSteps.map((step, idx) => (
              <button key={step.correctIndex} onClick={() => handleSelectStep(step)}
                disabled={feedback !== ''}
                className="w-36 h-36 rounded-2xl flex flex-col items-center justify-center border-4 border-blue-300 bg-gradient-to-br from-blue-50 to-indigo-100 hover:scale-110 hover:border-blue-500 transition-all duration-200 shadow-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ animationDelay: `${idx * 0.1}s` }}>
                <span className="text-7xl wiggle-emoji">{step.emoji}</span>
                <span className="text-sm font-bold text-gray-600 mt-1">{step.label}</span>
              </button>
            ))
          ) : (
            <p className="text-2xl text-gray-400">All pictures placed!</p>
          )}
        </div>
      </div>

      {/* Reset button */}
      {selectedOrder.length > 0 && feedback === '' && (
        <div className="text-center mb-6">
          <button onClick={handleReset}
            className="bg-gradient-to-r from-gray-400 to-gray-500 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition-all">
            🔄 Start Over
          </button>
        </div>
      )}

      {/* Feedback */}
      <div className={`text-center text-3xl font-bold min-h-12 ${
        feedback === 'correct' ? 'text-green-500 pop-in' :
        feedback === 'incorrect' ? 'text-red-500 shake-anim' : ''
      }`}>
        {feedback === 'correct' && '🎉 Perfect! That\'s the right order!'}
        {feedback === 'incorrect' && '❌ Not quite! Try again!'}
      </div>
    </div>
  );
};

export default StorySequencing;
