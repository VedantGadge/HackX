import React from 'react';
import '../styles/LessonCard.css';

function LessonCard({ icon, title, description, duration, level, onStart }) {
  return (
    <div className="lesson-card">
      <div className="lesson-icon">
        <i className={`fas ${icon}`}></i>
      </div>
      <div className="lesson-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="lesson-meta">
          <span className="lesson-duration"><i className="fas fa-clock"></i> {duration}</span>
          <span className="lesson-level"><i className="fas fa-star"></i> {level}</span>
        </div>
        <button className="lesson-button" onClick={onStart}>
          <i className="fas fa-play"></i>
          Start Lesson
        </button>
      </div>
    </div>
  );
}

export default LessonCard;
