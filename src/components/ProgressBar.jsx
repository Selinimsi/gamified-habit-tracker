import React from 'react';
import './ProgressBar.css';

const ProgressBar = ({ current, max, color = 'var(--primary)', label = '' }) => {
  const percentage = Math.min(100, Math.max(0, (current / max) * 100));

  return (
    <div className="progress-container">
      {label && <div className="progress-label text-sm font-medium mb-1">{label}</div>}
      <div className="progress-bar-bg">
        <div 
          className="progress-bar-fill" 
          style={{ 
            width: `${percentage}%`, 
            backgroundColor: color 
          }}
        />
      </div>
      <div className="progress-text text-xs text-secondary text-right mt-1">
        {current} / {max}
      </div>
    </div>
  );
};

export default ProgressBar;
