import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHabits } from '../context/HabitContext';
import './CreateHabit.css';

const EMOJIS = ['💧', '📚', '🏃', '💻', '🧘', '🥗', '✍️', '🎸', '🎨', '🧹'];
const CATEGORIES = ['Health', 'Education', 'Fitness', 'Personal', 'Work', 'Other'];
const DIFFICULTIES = [
  { label: 'Kolay', value: 'Easy', xp: 10 },
  { label: 'Orta', value: 'Medium', xp: 20 },
  { label: 'Zor', value: 'Hard', xp: 30 }
];

const CreateHabit = () => {
  const { addHabit } = useHabits();
  const navigate = useNavigate();
  
  const [title, setTitle] = useState('');
  const [icon, setIcon] = useState(EMOJIS[0]);
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [target, setTarget] = useState('');
  const [difficulty, setDifficulty] = useState(DIFFICULTIES[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !target) return;
    
    addHabit({
      title,
      icon,
      category,
      target,
      difficulty: difficulty.value,
      xp: difficulty.xp
    });
    
    navigate('/');
  };

  return (
    <div className="create-container animate-slideUp pb-24">
      <h2 className="text-2xl font-bold mb-6">Yeni Alışkanlık</h2>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="form-group">
          <label className="font-semibold mb-2 block">İkon Seç</label>
          <div className="emoji-grid">
            {EMOJIS.map(e => (
              <div 
                key={e} 
                className={`emoji-item ${icon === e ? 'active' : ''}`}
                onClick={() => setIcon(e)}
              >
                {e}
              </div>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label className="font-semibold mb-2 block">Alışkanlık Adı</label>
          <input 
            type="text" 
            className="input" 
            placeholder="Örn: Kitap Oku" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="font-semibold mb-2 block">Hedef (Süre/Miktar)</label>
          <input 
            type="text" 
            className="input" 
            placeholder="Örn: 30 dakika" 
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="font-semibold mb-2 block">Kategori</label>
          <select 
            className="input" 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label className="font-semibold mb-2 block">Zorluk Seviyesi</label>
          <div className="difficulty-grid">
            {DIFFICULTIES.map(d => (
              <div 
                key={d.value} 
                className={`diff-item ${difficulty.value === d.value ? 'active' : ''}`}
                onClick={() => setDifficulty(d)}
              >
                <div className="font-medium">{d.label}</div>
                <div className="text-xs text-brand">+{d.xp} XP</div>
              </div>
            ))}
          </div>
        </div>

        <button type="submit" className="btn btn-primary mt-4">
          Oluştur
        </button>
      </form>
    </div>
  );
};

export default CreateHabit;
