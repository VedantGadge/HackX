import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LessonCard from '../components/LessonCard';
import VideoModal from '../components/VideoModal';
import '../styles/Learn.css';

function Learn() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState({ title: '', videoUrl: '' });

  const lessons = [
    {
      id: 'alphabet',
      icon: 'fa-font',
      title: 'Basic Alphabet',
      description: 'Learn the fundamental signs for each letter of the alphabet with step-by-step video guidance.',
      duration: '15 min',
      level: 'Beginner',
      videoUrl: 'https://www.youtube.com/embed/tkMg8g8vVUo'
    },
    {
      id: 'words',
      icon: 'fa-comments',
      title: 'Common Words',
      description: 'Practice everyday words and phrases that you\'ll use in daily sign language conversations.',
      duration: '20 min',
      level: 'Beginner',
      videoUrl: 'https://www.youtube.com/embed/v1desDduz5M'
    },
    {
      id: 'numbers',
      icon: 'fa-calculator',
      title: 'Numbers',
      description: 'Master counting and number signs from 1 to 100 with clear demonstrations and practice.',
      duration: '12 min',
      level: 'Beginner',
      videoUrl: 'https://www.youtube.com/embed/eVUIqrNgU8s'
    },
    {
      id: 'greetings',
      icon: 'fa-hand-wave',
      title: 'Greetings',
      description: 'Learn how to greet people, introduce yourself, and make polite conversation in sign language.',
      duration: '18 min',
      level: 'Beginner',
      videoUrl: 'https://www.youtube.com/embed/LESaD65xqf8'
    },
    {
      id: 'food',
      icon: 'fa-utensils',
      title: 'Food & Dining',
      description: 'Express your food preferences and navigate dining situations with confidence.',
      duration: '25 min',
      level: 'Intermediate',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 'emotions',
      icon: 'fa-heart',
      title: 'Emotions',
      description: 'Learn to express feelings, emotions, and describe your mental state effectively.',
      duration: '22 min',
      level: 'Intermediate',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    }
  ];

  const openLesson = (lesson) => {
    setModalData({ title: lesson.title, videoUrl: lesson.videoUrl });
    setModalOpen(true);
  };

  const scrollToLessons = () => {
    document.getElementById('lessons')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="learn-page">
      <Navbar />

      {/* Hero Section */}
      <section className="hero learn-hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Master 
              <span className="gradient-text"> Sign Language</span> 
              with Interactive Lessons
            </h1>
            <p className="hero-subtitle">
              Learn at your own pace with our comprehensive video tutorials, 
              practice exercises, and interactive learning modules.
            </p>
            <div className="hero-actions">
              <button className="primary-button" onClick={scrollToLessons}>
                <i className="fas fa-play"></i>
                Start Learning
              </button>
              <button className="secondary-button" onClick={() => window.location.href = '/'}>
                <i className="fas fa-robot"></i>
                Try AI Translator
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Lessons Section */}
      <section id="lessons" className="lessons-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Learning Modules</h2>
            <p className="section-subtitle">Choose a topic to begin your sign language journey</p>
          </div>
          
          <div className="lessons-grid">
            {lessons.map(lesson => (
              <LessonCard
                key={lesson.id}
                icon={lesson.icon}
                title={lesson.title}
                description={lesson.description}
                duration={lesson.duration}
                level={lesson.level}
                onStart={() => openLesson(lesson)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Progress Section */}
      <section className="progress-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Your Learning Progress</h2>
            <p className="section-subtitle">Track your achievements and continue your journey</p>
          </div>
          
          <div className="progress-container">
            <div className="progress-card">
              <div className="progress-icon">
                <i className="fas fa-trophy"></i>
              </div>
              <div className="progress-content">
                <h3>Lessons Completed</h3>
                <div className="progress-stat">0 / 6</div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '0%' }}></div>
                </div>
              </div>
            </div>
            
            <div className="progress-card">
              <div className="progress-icon">
                <i className="fas fa-clock"></i>
              </div>
              <div className="progress-content">
                <h3>Time Spent Learning</h3>
                <div className="progress-stat">0 hours</div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '0%' }}></div>
                </div>
              </div>
            </div>
            
            <div className="progress-card">
              <div className="progress-icon">
                <i className="fas fa-star"></i>
              </div>
              <div className="progress-content">
                <h3>Skill Level</h3>
                <div className="progress-stat">Beginner</div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '15%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <VideoModal
        isOpen={modalOpen}
        title={modalData.title}
        videoUrl={modalData.videoUrl}
        onClose={() => setModalOpen(false)}
        onComplete={() => {
          alert('Lesson marked as complete! Great job!');
          setModalOpen(false);
        }}
      />

      <Footer />
    </div>
  );
}

export default Learn;
