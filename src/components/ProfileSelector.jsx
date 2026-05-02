import React, { useState } from 'react';
import { useProfile } from '../context/ProfileContext';
import PinPad from './PinPad';
import { AVATAR_OPTIONS, COLOR_OPTIONS } from '../utils/profileStorage';

const STEPS = { LIST: 'list', PIN: 'pin', CREATE_1: 'create_1', CREATE_2: 'create_2' };

const ProfileSelector = () => {
  const { profiles, addProfile, selectProfile, removeProfile } = useProfile();
  const [step, setStep] = useState(STEPS.LIST);
  const [pendingProfile, setPendingProfile] = useState(null);
  const [newProfile, setNewProfile] = useState({ name: '', avatar: '🦁', color: COLOR_OPTIONS[0].value, pin: '' });
  const [newPinEntry, setNewPinEntry] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // ── PIN check on profile selection ────────────────────────────────────────
  const handleProfileClick = (profile) => {
    setPendingProfile(profile);
    setStep(STEPS.PIN);
  };

  const handlePinSuccess = (enteredPin, onWrong) => {
    if (enteredPin === pendingProfile.pin) {
      selectProfile(pendingProfile.id);
    } else {
      onWrong();
    }
  };

  // ── New profile creation ───────────────────────────────────────────────────
  const handleCreateNext = () => {
    if (!newProfile.name.trim()) return;
    setStep(STEPS.CREATE_2);
  };

  const handleSetPin = (pin) => {
    const created = addProfile({ ...newProfile, pin });
    selectProfile(created.id);
  };

  const handleDeleteConfirm = (id, profilePin, enteredPin, onWrong) => {
    if (enteredPin === profilePin) {
      removeProfile(id);
      setDeleteConfirmId(null);
      setStep(STEPS.LIST);
    } else {
      onWrong();
    }
  };

  // ── UI ─────────────────────────────────────────────────────────────────────
  if (step === STEPS.PIN && pendingProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white rounded-3xl p-12 shadow-2xl text-center max-w-sm mx-auto w-full">
          <div className={`text-8xl mb-4 bg-gradient-to-br ${pendingProfile.color} rounded-full w-32 h-32 flex items-center justify-center mx-auto`}>
            {pendingProfile.avatar}
          </div>
          <p className="text-3xl font-['Bubblegum_Sans'] text-gray-700 mb-6">Hi, {pendingProfile.name}!</p>
          <PinPad
            title="Enter Your PIN 🔒"
            onSuccess={handlePinSuccess}
            onCancel={() => { setStep(STEPS.LIST); setPendingProfile(null); }}
          />
        </div>
      </div>
    );
  }

  if (step === STEPS.CREATE_1) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white rounded-3xl p-10 shadow-2xl max-w-lg mx-auto w-full">
          <h2 className="text-4xl font-['Bubblegum_Sans'] text-pink-500 text-center mb-8">Create Your Profile!</h2>

          {/* Name */}
          <div className="mb-6">
            <label className="block text-xl font-bold text-gray-600 mb-2">Your Name</label>
            <input
              type="text"
              value={newProfile.name}
              onChange={e => setNewProfile(p => ({ ...p, name: e.target.value }))}
              placeholder="Enter your name..."
              maxLength={16}
              className="w-full px-5 py-4 text-2xl border-4 border-blue-300 rounded-2xl outline-none focus:border-pink-400 transition-all"
            />
          </div>

          {/* Avatar picker */}
          <div className="mb-6">
            <label className="block text-xl font-bold text-gray-600 mb-2">Choose Your Avatar</label>
            <div className="grid grid-cols-6 gap-2">
              {AVATAR_OPTIONS.map(av => (
                <button key={av}
                  onClick={() => setNewProfile(p => ({ ...p, avatar: av }))}
                  className={`text-4xl p-2 rounded-2xl border-4 transition-all hover:scale-110 ${
                    newProfile.avatar === av ? 'border-pink-500 bg-pink-50 scale-110' : 'border-gray-200 bg-gray-50'
                  }`}>
                  {av}
                </button>
              ))}
            </div>
          </div>

          {/* Color picker */}
          <div className="mb-8">
            <label className="block text-xl font-bold text-gray-600 mb-2">Choose Your Color</label>
            <div className="flex gap-3 flex-wrap">
              {COLOR_OPTIONS.map(c => (
                <button key={c.value}
                  onClick={() => setNewProfile(p => ({ ...p, color: c.value }))}
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${c.value} border-4 transition-all hover:scale-110 ${
                    newProfile.color === c.value ? 'border-gray-700 scale-110' : 'border-white'
                  } shadow-md`}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <button onClick={() => setStep(STEPS.LIST)}
              className="flex-1 py-4 rounded-2xl border-4 border-gray-300 text-xl font-bold text-gray-500 hover:scale-105 transition-all">
              Cancel
            </button>
            <button onClick={handleCreateNext} disabled={!newProfile.name.trim()}
              className="flex-1 bg-gradient-to-r from-pink-500 to-orange-400 text-white py-4 rounded-2xl text-xl font-bold shadow-lg hover:scale-105 transition-all disabled:opacity-40 disabled:cursor-not-allowed">
              Next →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === STEPS.CREATE_2) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white rounded-3xl p-12 shadow-2xl text-center max-w-sm mx-auto w-full">
          {/* Profile preview */}
          <div className={`text-7xl mb-3 bg-gradient-to-br ${newProfile.color} rounded-full w-28 h-28 flex items-center justify-center mx-auto`}>
            {newProfile.avatar}
          </div>
          <p className="text-3xl font-['Bubblegum_Sans'] text-gray-700 mb-6">{newProfile.name}</p>

          <PinPad
            title="Choose a 4-digit PIN 🔢"
            onSuccess={(pin) => handleSetPin(pin)}
            onCancel={() => setStep(STEPS.CREATE_1)}
          />
        </div>
      </div>
    );
  }

  // Delete confirmation screen
  if (deleteConfirmId) {
    const prof = profiles.find(p => p.id === deleteConfirmId);
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white rounded-3xl p-12 shadow-2xl text-center max-w-sm mx-auto w-full">
          <div className="text-6xl mb-4">⚠️</div>
          <h3 className="text-3xl font-['Bubblegum_Sans'] text-red-500 mb-2">Delete Profile?</h3>
          <p className="text-lg text-gray-500 mb-6">Enter PIN to confirm deleting <strong>{prof?.name}</strong>'s profile and all their progress.</p>
          <PinPad
            title="Enter PIN to confirm"
            onSuccess={(pin, onWrong) => handleDeleteConfirm(deleteConfirmId, prof?.pin, pin, onWrong)}
            onCancel={() => setDeleteConfirmId(null)}
          />
        </div>
      </div>
    );
  }

  // ── Profile list ──────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <h1 className="text-7xl font-['Bubblegum_Sans'] text-pink-500 mb-4 text-center"
        style={{ textShadow: '4px 4px 0 #FFD93D, 8px 8px 0 #4D96FF' }}>
        🌈 Kids Activity Hub
      </h1>
      <p className="text-3xl font-semibold text-gray-700 mb-12">Who's playing today?</p>

      <div className="flex flex-wrap gap-6 justify-center max-w-4xl">
        {profiles.map(profile => (
          <div key={profile.id} className="relative group">
            <button
              onClick={() => handleProfileClick(profile)}
              className={`w-40 h-48 rounded-3xl bg-gradient-to-br ${profile.color} flex flex-col items-center justify-center shadow-xl hover:scale-110 transition-all p-4`}>
              <span className="text-7xl mb-2">{profile.avatar}</span>
              <span className="text-white text-xl font-bold text-shadow">{profile.name}</span>
            </button>
            {/* Delete button on hover */}
            <button
              onClick={() => setDeleteConfirmId(profile.id)}
              className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 text-white rounded-full text-sm font-bold opacity-0 group-hover:opacity-100 transition-all hover:scale-110 shadow-md">
              ✕
            </button>
          </div>
        ))}

        {/* Add new profile */}
        {profiles.length < 8 && (
          <button
            onClick={() => {
              setNewProfile({ name: '', avatar: '🦁', color: COLOR_OPTIONS[0].value, pin: '' });
              setStep(STEPS.CREATE_1);
            }}
            className="w-40 h-48 rounded-3xl border-4 border-dashed border-white/60 flex flex-col items-center justify-center hover:scale-110 transition-all bg-white/20 text-white">
            <span className="text-6xl mb-2">＋</span>
            <span className="text-xl font-bold">New Kid</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default ProfileSelector;
