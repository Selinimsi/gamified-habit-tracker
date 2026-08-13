import React, { useState } from 'react';
import { Settings } from 'lucide-react';
import { useHabits } from '../context/HabitContext';
import SettingsModal from '../components/SettingsModal';
import './Profile.css';

const AVATARS = ['🦊', '🐼', '🐯', '🐱', '🐶', '🐰', '🦁', '🐸'];

const Profile = () => {
  const { level, xp, avatar, setAvatar, userName } = useHabits();
  const [showSettings, setShowSettings] = useState(false);

  return (
    <div className="profile-container animate-slideUp pb-24 relative">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Profil</h2>
        <button 
          className="p-2 bg-bg-secondary rounded-full border border-border shadow-sm text-secondary hover:text-primary transition"
          onClick={() => setShowSettings(true)}
        >
          <Settings size={24} />
        </button>
      </div>
      
      <div className="profile-header glass mb-6">
        <div className="avatar-large mx-auto mb-4 flex items-center justify-center text-5xl">
          {avatar}
        </div>
        <h3 className="text-xl font-bold text-center mb-1">{userName}</h3>
        <p className="text-center text-brand font-medium mb-4">Seviye {level} • {xp} XP</p>
        
        <div className="avatar-selector">
          <p className="text-center text-sm text-secondary mb-2">Avatarını Seç</p>
          <div className="avatar-grid flex justify-center gap-2 flex-wrap">
            {AVATARS.map(a => (
              <button 
                key={a} 
                className={`avatar-btn ${avatar === a ? 'active' : ''}`}
                onClick={() => setAvatar(a)}
              >
                {a}
              </button>
            ))}
          </div>
        </div>
      </div>

      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
    </div>
  );
};

export default Profile;
