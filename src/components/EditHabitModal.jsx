import React, { useState } from 'react';
import { useHabits } from '../context/HabitContext';

const EditHabitModal = ({ habit, onClose }) => {
  const { editHabit } = useHabits();
  const [title, setTitle] = useState(habit.title);
  const [target, setTarget] = useState(habit.target);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && target) {
      editHabit(habit.id, { title, target });
      onClose();
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass animate-bounceIn" onClick={e => e.stopPropagation()}>
        <h3 className="font-bold text-xl mb-4">Alışkanlığı Düzenle</h3>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-sm font-semibold mb-1 block">Adı</label>
            <input 
              type="text" 
              className="input p-2" 
              value={title} 
              onChange={e => setTitle(e.target.value)} 
            />
          </div>
          <div>
            <label className="text-sm font-semibold mb-1 block">Hedef</label>
            <input 
              type="text" 
              className="input p-2" 
              value={target} 
              onChange={e => setTarget(e.target.value)} 
            />
          </div>
          
          <div className="flex gap-2 mt-2">
            <button type="button" className="btn btn-outline flex-1" onClick={onClose}>İptal</button>
            <button type="submit" className="btn btn-primary flex-1">Kaydet</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditHabitModal;
