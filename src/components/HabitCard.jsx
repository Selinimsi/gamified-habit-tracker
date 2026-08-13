import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { useHabits } from '../context/HabitContext';
import { isSameDay, startOfWeek, addDays } from 'date-fns';
import { CheckCircle2, Circle, Check, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import EditHabitModal from './EditHabitModal';
import './HabitCard.css';

const HabitCard = ({ habit, onComplete }) => {
  const { deleteHabit } = useHabits();
  const [animating, setAnimating] = useState(false);
  const [showXp, setShowXp] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  const isCompletedToday = habit.completedDates.some(d => isSameDay(new Date(d), new Date()));

  // Weekly progress
  const startDate = startOfWeek(new Date(), { weekStartsOn: 0 }); // Sunday
  const weekDays = Array.from({ length: 7 }).map((_, i) => addDays(startDate, i));
  const dayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  const handleComplete = () => {
    if (isCompletedToday || animating) return;
    
    setAnimating(true);
    
    // Confetti effect
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#7c3aed', '#14b8a6', '#f59e0b']
    });

    setTimeout(() => {
      setShowXp(true);
      onComplete(habit.id);
      
      setTimeout(() => {
        setShowXp(false);
        setAnimating(false);
      }, 1500);
    }, 500);
  };

  const toggleMenu = (e) => {
    e.stopPropagation();
    setShowMenu(!showMenu);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if(window.confirm('Bu alışkanlığı silmek istediğinize emin misiniz?')) {
      deleteHabit(habit.id);
    }
    setShowMenu(false);
  };

  const openEdit = (e) => {
    e.stopPropagation();
    setShowEdit(true);
    setShowMenu(false);
  };

  return (
    <div className={`habit-card-wrapper ${isCompletedToday ? 'completed' : ''}`}>
      <div className={`habit-card glass ${animating ? 'animating' : ''}`} onClick={handleComplete}>
        <div className="habit-icon">{habit.icon}</div>
        <div className="habit-info">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-lg">{habit.title}</h3>
            <div className="relative">
              <button className="text-secondary p-1" onClick={toggleMenu}>
                <MoreVertical size={18} />
              </button>
              {showMenu && (
                <div className="habit-menu glass">
                  <button className="menu-btn" onClick={openEdit}>
                    <Edit2 size={14} /> Düzenle
                  </button>
                  <button className="menu-btn text-danger" onClick={handleDelete}>
                    <Trash2 size={14} /> Sil
                  </button>
                </div>
              )}
            </div>
          </div>
          <p className="text-secondary text-sm">{habit.target}</p>
          <div className="xp-badge text-xs font-bold text-brand mt-1">+{habit.xp} XP</div>
        </div>
        <div className="habit-action">
          {isCompletedToday ? (
            <CheckCircle2 size={32} className="text-success animate-bounceIn" />
          ) : (
            <Circle size={32} className="text-border" />
          )}
        </div>

        {showXp && (
          <div className="xp-popup animate-float font-bold text-brand text-xl">
            +{habit.xp} XP!
          </div>
        )}
      </div>
      
      {/* Weekly Progress Tracker */}
      <div className="habit-weekly-tracker glass">
        <div className="weekly-days">
          {weekDays.map((day, index) => {
            const isCompleted = habit.completedDates.some(d => isSameDay(new Date(d), day));
            const isToday = isSameDay(day, new Date());
            
            return (
              <div key={index} className="weekly-day-col">
                <span className={`weekly-day-label ${isToday ? 'today' : ''}`}>{dayLabels[index]}</span>
                <div className={`weekly-day-circle ${isCompleted ? 'completed' : ''}`}>
                  {isCompleted && <Check size={14} strokeWidth={4} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {showEdit && (
        <EditHabitModal habit={habit} onClose={() => setShowEdit(false)} />
      )}
    </div>
  );
};

export default HabitCard;
