import React, { useState, useEffect } from 'react';
import { Moon, Sun, Monitor, Bell, User, X } from 'lucide-react';
import { useHabits } from '../context/HabitContext';

const SettingsModal = ({ onClose }) => {
  const { userName, setUserName } = useHabits();
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'system');
  const [notifications, setNotifications] = useState(true);
  const [editName, setEditName] = useState(userName);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    const applyTheme = (t) => {
      if (t === 'dark' || (t === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
    };
    applyTheme(theme);
  }, [theme]);

  const handleNameChange = (e) => {
    setEditName(e.target.value);
  };

  const handleNameBlur = () => {
    if (editName.trim()) {
      setUserName(editName.trim());
    } else {
      setEditName(userName);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass animate-bounceIn relative" onClick={e => e.stopPropagation()}>
        <button 
          className="absolute right-4 top-4 text-secondary hover:text-primary transition"
          onClick={onClose}
        >
          <X size={24} />
        </button>
        
        <h3 className="font-bold text-2xl mb-6">Ayarlar</h3>

        <div className="setting-item glass flex-col items-start gap-4 mb-4">
          <div className="flex items-center gap-3 w-full">
            <User size={20} className="text-primary" />
            <span className="font-semibold">Kullanıcı Adı</span>
          </div>
          <input 
            type="text" 
            className="input w-full p-2" 
            value={editName}
            onChange={handleNameChange}
            onBlur={handleNameBlur}
            placeholder="Adınızı girin"
          />
        </div>

        <div className="setting-item glass mb-4">
          <div className="flex items-center gap-3">
            <Bell size={20} className="text-secondary" />
            <span className="font-semibold">Bildirimler</span>
          </div>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={notifications} 
              onChange={() => setNotifications(!notifications)} 
            />
            <span className="slider round"></span>
          </label>
        </div>

        <div className="setting-item glass flex-col items-start gap-4 mb-4">
          <div className="flex items-center gap-3 w-full">
            <Moon size={20} className="text-primary" />
            <span className="font-semibold">Tema</span>
          </div>
          <div className="theme-options w-full">
            <button 
              className={`theme-btn ${theme === 'light' ? 'active' : ''}`}
              onClick={() => setTheme('light')}
            >
              <Sun size={18} /> Light
            </button>
            <button 
              className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
              onClick={() => setTheme('dark')}
            >
              <Moon size={18} /> Dark
            </button>
            <button 
              className={`theme-btn ${theme === 'system' ? 'active' : ''}`}
              onClick={() => setTheme('system')}
            >
              <Monitor size={18} /> Sistem
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
