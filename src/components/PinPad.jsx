import React, { useState } from 'react';

const PinPad = ({ onSuccess, onCancel, title = 'Enter Your PIN' }) => {
  const [pin, setPin] = useState('');
  const [shake, setShake] = useState(false);

  const handleKey = (digit) => {
    if (pin.length < 4) {
      const next = pin + digit;
      setPin(next);
      if (next.length === 4) {
        onSuccess(next, () => {
          // On wrong pin callback
          setShake(true);
          setPin('');
          setTimeout(() => setShake(false), 600);
        });
      }
    }
  };

  const handleDelete = () => setPin(prev => prev.slice(0, -1));

  return (
    <div className="flex flex-col items-center">
      <h3 className="text-3xl font-['Bubblegum_Sans'] text-gray-700 mb-6">{title}</h3>

      {/* PIN dots */}
      <div className={`flex gap-4 mb-8 ${shake ? 'shake-anim' : ''}`}>
        {[0, 1, 2, 3].map(i => (
          <div key={i}
            className={`w-6 h-6 rounded-full border-4 transition-all duration-200 ${
              i < pin.length
                ? 'bg-pink-500 border-pink-500 scale-125'
                : 'bg-white border-gray-300'
            }`}
          />
        ))}
      </div>

      {/* Number pad */}
      <div className="grid grid-cols-3 gap-4">
        {[1,2,3,4,5,6,7,8,9].map(n => (
          <button key={n}
            onClick={() => handleKey(String(n))}
            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-200 border-4 border-blue-300 text-3xl font-bold text-gray-700 hover:scale-110 hover:border-blue-500 transition-all shadow-md active:scale-95">
            {n}
          </button>
        ))}
        {/* Bottom row: empty, 0, delete */}
        <div />
        <button onClick={() => handleKey('0')}
          className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-200 border-4 border-blue-300 text-3xl font-bold text-gray-700 hover:scale-110 hover:border-blue-500 transition-all shadow-md active:scale-95">
          0
        </button>
        <button onClick={handleDelete}
          className="w-20 h-20 rounded-2xl bg-gradient-to-br from-red-100 to-red-200 border-4 border-red-300 text-2xl font-bold text-red-600 hover:scale-110 hover:border-red-500 transition-all shadow-md active:scale-95">
          ⌫
        </button>
      </div>

      {onCancel && (
        <button onClick={onCancel}
          className="mt-6 text-gray-400 hover:text-gray-600 font-bold text-lg transition-all">
          Cancel
        </button>
      )}
    </div>
  );
};

export default PinPad;
