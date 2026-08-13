import React, { useState } from 'react';
import { useHabits } from '../context/HabitContext';
import HabitCard from '../components/HabitCard';
import ProgressBar from '../components/ProgressBar';
import LevelUpModal from '../components/LevelUpModal';
import { Flame } from 'lucide-react';
import './Home.css';

const Home = () => {
  const { habits, avatar, xp, level, streak, dailyGoal, dailyXp, completeHabit, getXpForNextLevel } = useHabits();
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [newLevel, setNewLevel] = useState(level);

  const xpNeeded = getXpForNextLevel(level);

  const handleCompleteHabit = (id) => {
    const result = completeHabit(id);
    if (result && result.leveledUp) {
      setNewLevel(result.newLevel);
      setShowLevelUp(true);
    }
  };

  return (
    <div className="home-container animate-slideUp">
      {/* Header section */}
      <header className="home-header glass">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-4">
            <div className="avatar flex items-center justify-center text-3xl">
              {avatar}
            </div>
            <div>
              <h2 className="font-bold text-lg">Seviye {level}</h2>
              <p className="text-xs text-secondary">{xp} / {xpNeeded} XP</p>
            </div>
          </div>
          <div className="streak-badge flex items-center gap-1 font-bold text-accent bg-accent-light px-3 py-1 rounded-full">
            <Flame size={16} fill="currentColor" />
            {streak} Gün
          </div>
        </div>
        
        <ProgressBar current={xp} max={xpNeeded} color="var(--primary)" label="XP İlerlemesi" />
      </header>

      {/* Daily Goal section */}
      <div className="daily-goal-section mb-6">
        <h3 className="font-semibold mb-2 flex items-center gap-2">
          <span>🎯</span> Günlük Hedef
        </h3>
        <ProgressBar current={dailyXp} max={dailyGoal} color="var(--secondary)" />
        {dailyXp >= dailyGoal && (
          <div className="mt-2 text-success text-sm font-medium animate-bounceIn text-center">
            Daily Goal Complete! 🎉
          </div>
        )}
      </div>

      {/* Habits section */}
      <div className="habits-section pb-4">
        <h3 className="font-bold text-xl mb-4">Bugünün Görevleri</h3>
        {habits.length === 0 ? (
          <div className="text-center text-secondary py-8">
            <p>Henüz bir alışkanlık eklemedin.</p>
          </div>
        ) : (
          habits.map(habit => (
            <HabitCard 
              key={habit.id} 
              habit={habit} 
              onComplete={handleCompleteHabit} 
            />
          ))
        )}
      </div>

      {showLevelUp && (
        <LevelUpModal level={newLevel} onClose={() => setShowLevelUp(false)} />
      )}
    </div>
  );
};

export default Home;
