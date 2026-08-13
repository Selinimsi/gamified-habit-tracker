import React, { createContext, useContext, useState, useEffect } from 'react';
import { format, isSameDay, subDays, differenceInDays } from 'date-fns';

const HabitContext = createContext();

const DEFAULT_HABITS = [
  { id: '1', title: 'Drink Water', target: '2L', icon: '💧', xp: 10, category: 'Health', difficulty: 'Easy', completedDates: [] },
  { id: '2', title: 'Read a Book', target: '30 min', icon: '📚', xp: 20, category: 'Education', difficulty: 'Medium', completedDates: [] },
  { id: '3', title: 'Coding', target: '1 hour', icon: '💻', xp: 30, category: 'Work', difficulty: 'Hard', completedDates: [] }
];

export const HabitProvider = ({ children }) => {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem('habits');
    return saved ? JSON.parse(saved) : DEFAULT_HABITS;
  });

  const [userName, setUserName] = useState(() => localStorage.getItem('userName') || 'Habit Master');
  const [avatar, setAvatar] = useState(() => localStorage.getItem('avatar') || '🦊');
  const [xp, setXp] = useState(() => parseInt(localStorage.getItem('xp') || '0'));
  const [level, setLevel] = useState(() => parseInt(localStorage.getItem('level') || '1'));
  const [streak, setStreak] = useState(() => parseInt(localStorage.getItem('streak') || '0'));
  const [lastActiveDate, setLastActiveDate] = useState(() => localStorage.getItem('lastActiveDate') || new Date().toISOString());
  const [hasOnboarded, setHasOnboarded] = useState(() => localStorage.getItem('hasOnboarded') === 'true');
  const [dailyGoal, setDailyGoal] = useState(() => parseInt(localStorage.getItem('dailyGoal') || '150'));
  const [dailyXp, setDailyXp] = useState(() => {
    const savedDate = localStorage.getItem('dailyXpDate');
    const today = new Date().toDateString();
    if (savedDate === today) {
      return parseInt(localStorage.getItem('dailyXp') || '0');
    }
    return 0;
  });

  // Calculate XP needed for next level
  const getXpForNextLevel = (lvl) => lvl * 150;

  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
    localStorage.setItem('userName', userName);
    localStorage.setItem('avatar', avatar);
    localStorage.setItem('xp', xp.toString());
    localStorage.setItem('level', level.toString());
    localStorage.setItem('streak', streak.toString());
    localStorage.setItem('lastActiveDate', lastActiveDate);
    localStorage.setItem('hasOnboarded', hasOnboarded.toString());
    localStorage.setItem('dailyGoal', dailyGoal.toString());
    localStorage.setItem('dailyXp', dailyXp.toString());
    localStorage.setItem('dailyXpDate', new Date().toDateString());
  }, [habits, userName, avatar, xp, level, streak, lastActiveDate, hasOnboarded, dailyGoal, dailyXp]);

  // Check streak logic on mount
  useEffect(() => {
    const today = new Date();
    const lastActive = new Date(lastActiveDate);
    
    if (differenceInDays(today, lastActive) > 1) {
      // Streak broken
      setStreak(0);
    }
    setLastActiveDate(today.toISOString());
  }, []);

  const gainXp = (amount) => {
    let newXp = xp + amount;
    let newLevel = level;
    let xpNeeded = getXpForNextLevel(newLevel);
    
    // Level up logic
    let leveledUp = false;
    while (newXp >= xpNeeded) {
      newXp -= xpNeeded;
      newLevel++;
      xpNeeded = getXpForNextLevel(newLevel);
      leveledUp = true;
    }

    setXp(newXp);
    setDailyXp(prev => prev + amount);
    if (leveledUp) {
      setLevel(newLevel);
      return { leveledUp, newLevel };
    }
    return { leveledUp: false };
  };

  const completeHabit = (id) => {
    const todayStr = new Date().toISOString();
    let habitXp = 0;
    
    setHabits(prevHabits => 
      prevHabits.map(habit => {
        if (habit.id === id) {
          const isAlreadyCompletedToday = habit.completedDates.some(d => isSameDay(new Date(d), new Date()));
          if (!isAlreadyCompletedToday) {
            habitXp = habit.xp;
            return { ...habit, completedDates: [...habit.completedDates, todayStr] };
          }
        }
        return habit;
      })
    );

    if (habitXp > 0) {
      const today = new Date();
      const lastActive = new Date(lastActiveDate);
      if (differenceInDays(today, lastActive) === 1 || streak === 0) {
        setStreak(s => s + 1);
      }
      setLastActiveDate(today.toISOString());
      
      return gainXp(habitXp);
    }
    return { leveledUp: false };
  };

  const addHabit = (habit) => {
    setHabits([...habits, { ...habit, id: Date.now().toString(), completedDates: [] }]);
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter(h => h.id !== id));
  };

  const editHabit = (id, updatedData) => {
    setHabits(habits.map(h => h.id === id ? { ...h, ...updatedData } : h));
  };

  const completeOnboarding = () => setHasOnboarded(true);

  return (
    <HabitContext.Provider value={{
      habits, avatar, setAvatar, userName, setUserName, xp, level, streak, hasOnboarded, dailyGoal, dailyXp,
      completeHabit, addHabit, deleteHabit, editHabit, completeOnboarding, getXpForNextLevel
    }}>
      {children}
    </HabitContext.Provider>
  );
};

export const useHabits = () => useContext(HabitContext);
