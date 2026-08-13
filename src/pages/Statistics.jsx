import React from 'react';
import { useHabits } from '../context/HabitContext';
import { Trophy, Star, Target, Flame } from 'lucide-react';
import { addDays, isSameDay } from 'date-fns';
import './Statistics.css';

const Statistics = () => {
  const { xp, habits, streak, level } = useHabits();

  const totalCompleted = habits.reduce((acc, curr) => acc + curr.completedDates.length, 0);

  // Generate 365-day heatmap for the FUTURE
  const generateYearlyHeatmap = () => {
    const data = [];
    const today = new Date();
    
    // We want 365 days starting from today into the future.
    for (let i = 0; i < 365; i++) {
      const date = addDays(today, i);
      let count = 0;
      
      habits.forEach(habit => {
        if (habit.completedDates.some(d => isSameDay(new Date(d), date))) {
          count++;
        }
      });

      // cap level at 4
      let level = count > 4 ? 4 : count;
      
      data.push({
        date,
        level,
        count
      });
    }
    return data;
  };

  const heatmapData = generateYearlyHeatmap();

  return (
    <div className="stats-container animate-slideUp pb-24">
      <h2 className="text-2xl font-bold mb-6">İstatistikler</h2>

      <div className="stats-grid">
        <div className="stat-card glass">
          <div className="stat-icon text-accent"><Star /></div>
          <div className="stat-value">{xp}</div>
          <div className="stat-label">Toplam XP</div>
        </div>
        
        <div className="stat-card glass">
          <div className="stat-icon text-primary"><Target /></div>
          <div className="stat-value">{totalCompleted}</div>
          <div className="stat-label">Tamamlanan</div>
        </div>

        <div className="stat-card glass">
          <div className="stat-icon text-accent"><Flame /></div>
          <div className="stat-value">{streak}</div>
          <div className="stat-label">Mevcut Streak</div>
        </div>

        <div className="stat-card glass">
          <div className="stat-icon text-secondary"><Trophy /></div>
          <div className="stat-value">{level}</div>
          <div className="stat-label">Seviye</div>
        </div>
      </div>

      <div className="heatmap-section glass mt-6">
        <h3 className="font-bold mb-4">Aktivite Haritası (Gelecek 1 Yıl)</h3>
        <div className="heatmap-scroll-container">
          <div className="heatmap-grid-year">
            {heatmapData.map((day, i) => (
              <div 
                key={i} 
                className={`heat-cell level-${day.level}`} 
                title={`${day.date.toDateString()}: ${day.count} görev tamamlandı`} 
              />
            ))}
          </div>
        </div>
        <div className="heatmap-legend mt-4 flex justify-end gap-2 text-xs text-secondary items-center">
          <span>Az</span>
          <div className="heat-cell level-0"></div>
          <div className="heat-cell level-1"></div>
          <div className="heat-cell level-2"></div>
          <div className="heat-cell level-3"></div>
          <div className="heat-cell level-4"></div>
          <span>Çok</span>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
