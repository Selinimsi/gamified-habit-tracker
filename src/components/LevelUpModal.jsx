import React from 'react';
import './LevelUpModal.css';

const LevelUpModal = ({ level, onClose }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content glass animate-bounceIn">
        <div className="text-center">
          <div className="level-badge animate-float">
            <span>🏆</span>
          </div>
          <h2 className="text-3xl font-bold text-brand mb-2">LEVEL UP!</h2>
          <p className="text-xl mb-6">Seviye {level}'e ulaştın!</p>
          <button className="btn btn-primary w-full" onClick={onClose}>
            Harika!
          </button>
        </div>
      </div>
    </div>
  );
};

export default LevelUpModal;
