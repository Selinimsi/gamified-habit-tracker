import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHabits } from '../context/HabitContext';
import './Onboarding.css';

const slides = [
  {
    title: "Her gün küçük bir adım",
    desc: "Büyük hedeflere küçük adımlarla ulaşılır.",
    icon: "🌱"
  },
  {
    title: "Alışkanlıklarını tamamla",
    desc: "Günlük görevlerini tamamlayarak ilerleme kaydet.",
    icon: "✅"
  },
  {
    title: "XP kazan, seviye atla",
    desc: "Oyun oynar gibi kendini geliştir.",
    icon: "🎮"
  },
  {
    title: "Streak'ini koru",
    desc: "Zinciri kırma, momentumu sürdür!",
    icon: "🔥"
  }
];

const Onboarding = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { completeOnboarding } = useHabits();
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    } else {
      completeOnboarding();
      navigate('/');
    }
  };

  return (
    <div className="onboarding-container flex flex-col justify-between items-center text-center">
      <div className="slide-content animate-slideUp" key={currentSlide}>
        <div className="icon-wrapper animate-float">
          {slides[currentSlide].icon}
        </div>
        <h1 className="text-3xl font-bold mb-4">{slides[currentSlide].title}</h1>
        <p className="text-secondary text-lg">{slides[currentSlide].desc}</p>
      </div>

      <div className="bottom-controls w-full flex flex-col items-center gap-4">
        <div className="dots flex gap-2">
          {slides.map((_, i) => (
            <div key={i} className={`dot ${i === currentSlide ? 'active' : ''}`} />
          ))}
        </div>
        
        <button className="btn btn-primary w-full" onClick={handleNext}>
          {currentSlide === slides.length - 1 ? "Başla!" : "İleri"}
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
