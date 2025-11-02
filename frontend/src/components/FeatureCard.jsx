import React from 'react';
import { Zap, Brain, BookOpen, Globe, Smartphone } from 'lucide-react';
import '../styles/FeatureCard.css';

const iconMap = {
  'fa-bolt': Zap,
  'fa-brain': Brain,
  'fa-graduation-cap': BookOpen,
  'fa-globe': Globe,
  'fa-mobile-alt': Smartphone,
};

function FeatureCard({ icon, title, description }) {
  const IconComponent = iconMap[icon] || Zap;
  
  return (
    <div className="feature-card">
      <div className="feature-icon">
        <IconComponent size={32} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default FeatureCard;
