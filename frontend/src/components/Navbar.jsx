import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Hand } from 'lucide-react';
import '../styles/Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // A simpler ease-out transition that matches your CSS
  const easeTransition = {
    duration: 0.35,
    ease: [0.4, 0, 0.2, 1]
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        {/* This is the Framer Motion 'layout' fix.
          - The parent container animates its own style changes (padding, etc.)
          - All three children animate their positions automatically.
        */}
        <motion.div
          layout // This tells Framer to animate any layout changes (size, padding, etc.)
          transition={easeTransition} // Use the ease for the container's resize
          className={`nav-container ${isScrolled ? 'pill-mode' : ''}`}
        >
          {/* Brand - Animate position using layout */}
          <motion.div
            className="nav-brand"
            onClick={() => navigate('/')}
            layout // This tells Framer to animate its position
            transition={easeTransition} // Match the transition
          >
            <Hand size={28} className="nav-icon" />
            <span className="brand-text">SignLink</span>
          </motion.div>

          {/* Center Links - Also needs 'layout' to animate its position */}
          <motion.div
            className="nav-links"
            layout
            transition={easeTransition}
          >
            <a href="#demo" className="nav-link">Demo</a>
            <a href="#features" className="nav-link">Features</a>
            <a href="/classroom" className="nav-link">Classroom</a>
            <a href="/learn" className="nav-link">Learn</a>
          </motion.div>

          {/* CTA Button - Animate position using layout */}
          <motion.button
            className="cta-button"
            layout // This tells Framer to animate its position
            transition={easeTransition} // Match the transition
          >
            Try It Free
          </motion.button>
        </motion.div>
      </nav>
    );
  }
  
  export default Navbar;

