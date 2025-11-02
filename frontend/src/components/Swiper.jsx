import React, { useState } from 'react';
import '../styles/Swiper.css';

function Swiper({ children }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = React.Children.count(children);

  const goToSlide = (index, animate = true) => {
    if (index < 0 || index >= totalSlides) return;
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      goToSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      goToSlide(currentSlide - 1);
    }
  };

  return (
    <div className="demo-swiper-container">
      <div className="swiper-navigation">
        <button 
          className={`swiper-arrow prev ${currentSlide === 0 ? 'disabled' : ''}`}
          onClick={prevSlide}
        >
          <i className="fas fa-chevron-left"></i>
        </button>
        <button 
          className={`swiper-arrow next ${currentSlide === totalSlides - 1 ? 'disabled' : ''}`}
          onClick={nextSlide}
        >
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>

      <div className="demo-swiper-wrapper" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
        {children}
      </div>

      <div className="swipe-dots">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <div
            key={index}
            className={`swipe-dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          ></div>
        ))}
      </div>
    </div>
  );
}

export default Swiper;
