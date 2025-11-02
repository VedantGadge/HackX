import React, { useState } from 'react';
import { 
  Rocket, 
  BookOpen, 
  Zap, 
  Brain, 
  Globe, 
  Smartphone,
  Play,
  Square,
  Settings,
  Video,
  MessageSquare,
  Wand2,
  Volume2
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FeatureCard from '../components/FeatureCard';
import Swiper from '../components/Swiper';
import '../styles/Home.css';

function Home() {
  const [demoMode, setDemoMode] = useState(0);

  const scrollToDemo = () => {
    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="home-page">
      <Navbar />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Transform Communication with
              <span className="gradient-text"> AI Sign Language</span>
            </h1>
            <p className="hero-subtitle">
              Break barriers with real-time AI-powered sign language translation. 
              Seamlessly convert between sign language and speech in both directions.
            </p>
            <div className="hero-actions">
              <button className="primary-button" onClick={scrollToDemo}>
                <Rocket size={18} />
                Launch Demo
              </button>
              <button className="secondary-button" onClick={() => window.location.href = '/learn'}>
                <BookOpen size={18} />
                Learn Sign Language
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="demo-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Try Our AI Translator</h2>
            <p className="section-subtitle">Swipe between modes to explore both translation directions</p>
          </div>

          <Swiper>
            <div className="demo-slide">
              <h3 className="slide-label">
                <MessageSquare size={24} style={{ display: 'inline-block', marginRight: '8px' }} />
                Sign Language to Speech/Text
              </h3>
              <div className="demo-container">
                <div className="demo-left">
                  <div className="camera-section">
                    <div className="camera-header">
                      <h3>Live Camera Feed</h3>
                      <div className="status-indicator">
                        <div className="status-dot"></div>
                        <span>Ready</span>
                      </div>
                    </div>
                    <div id="camera-feed" className="camera-feed">
                      <video id="videoElement" autoPlay muted playsInline></video>
                      <canvas id="canvasOverlay"></canvas>
                      <div className="camera-overlay">
                        <div className="detection-frame"></div>
                      </div>
                      <div className="camera-placeholder" id="cameraPlaceholder">
                        <i className="fas fa-video"></i>
                        <p>Click to start camera</p>
                      </div>
                    </div>
                    <div className="camera-controls">
                      <button id="cameraButton" className="control-button primary">
                        <Play size={16} />
                        Start Camera
                      </button>
                      <button id="stopCamera" className="control-button secondary">
                        <Square size={16} />
                        Stop
                      </button>
                      <button id="processButton" className="control-button accent">
                        <Settings size={16} />
                        Process
                      </button>
                    </div>
                  </div>

                    <div className="translation-card">
                    <div className="card-header">
                      <h3>Audio Output</h3>
                      <button className="audio-button" id="play-audio">
                        <Volume2 size={20} />
                      </button>
                    </div>
                    <div className="translation-display">
                      <div className="audio-visualizer">
                        {[20, 35, 50, 30, 45, 25, 40, 55, 35, 28].map((height, i) => (
                          <div key={i} className="waveform-bar" style={{ height: `${height}px` }}></div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="demo-right">
                  <div className="results-section">
                    <div className="prediction-card">
                      <div className="card-header">
                        <h3>Detected Sign</h3>
                      </div>
                      <div className="prediction-display">
                        <div id="detectedText" className="predicted-text">
                          Click "Start Camera" to begin detection
                        </div>
                        <div className="confidence-section">
                          <div className="confidence-label">
                            <span>Confidence</span>
                            <span id="confidence-value">--</span>
                          </div>
                          <div className="confidence-bar">
                            <div id="confidence-fill" className="confidence-fill" style={{ width: '0%' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="refine-output">
                      <div id="sentenceOutput" className="sentence-output">
                        LLM-generated sentence will appear here.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="demo-slide">
              <h3 className="slide-label">
                <Video size={24} style={{ display: 'inline-block', marginRight: '8px' }} />
                Speech/Text to Sign Language Video
              </h3>
              <div className="demo-container" style={{ display: 'flex', justifyContent: 'center' }}>
                <div style={{ width: '100%', maxWidth: '900px' }}>
                  <div className="translation-card">
                    <div className="card-header">
                      <h3><MessageSquare size={18} style={{ marginRight: '8px', display: 'inline-block' }} />Text to Sign Language</h3>
                    </div>
                    <div className="translation-display">
                      <div className="input-group">
                        <label htmlFor="glossTokensInput">Enter your sentence:</label>
                        <textarea 
                          id="glossTokensInput" 
                          className="text-input" 
                          placeholder="Type your English sentence here..."
                          rows="2"
                        ></textarea>
                      </div>
                      <div className="button-group">
                        <button className="control-button accent">
                          <Video size={16} /> Generate Video
                        </button>
                        <button className="control-button secondary">
                          <Wand2 size={16} /> Try Sample
                        </button>
                      </div>
                      <div className="video-container">
                      <div className="video-placeholder">
                        <Video size={56} />
                        <p>Your sign language video will appear here</p>
                      </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Swiper>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Powerful Features</h2>
            <p className="section-subtitle">Everything you need for seamless sign language communication</p>
          </div>
          <div className="features-grid">
            <FeatureCard 
              icon="fa-bolt" 
              title="Real-time Processing" 
              description="Instant sign language detection with millisecond response times"
            />
            <FeatureCard 
              icon="fa-brain" 
              title="Advanced AI" 
              description="State-of-the-art machine learning models for accurate recognition"
            />
            <FeatureCard 
              icon="fa-graduation-cap" 
              title="Interactive Learning" 
              description="Learn sign language with video tutorials and practice exercises"
            />
            <FeatureCard 
              icon="fa-globe" 
              title="Multi-language" 
              description="Support for multiple spoken languages and sign language variants"
            />
            <FeatureCard 
              icon="fa-mobile-alt" 
              title="Cross-platform" 
              description="Works seamlessly across all devices and operating systems"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
