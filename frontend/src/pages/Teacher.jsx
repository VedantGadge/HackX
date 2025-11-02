import React, { useState, useEffect } from 'react';
import '../styles/Teacher.css';

function Teacher() {
  const [isRecording, setIsRecording] = useState(false);
  const [captions, setCaptions] = useState([]);
  const params = new URLSearchParams(window.location.search);
  const roomId = params.get('room_id') || 'ABC123';

  const toggleMicrophone = () => {
    setIsRecording(!isRecording);
  };

  const endSession = () => {
    if (window.confirm('End classroom session? All students will be disconnected.')) {
      window.location.href = '/classroom';
    }
  };

  return (
    <div className="teacher-page">
      <div className="dashboard">
        {/* Header */}
        <div className="header">
          <div className="header-title">
            <h1>Classroom Session</h1>
            <p>Real-time sign language broadcasting</p>
          </div>
          <div className="header-stats">
            <div className="stat">
              <div className="stat-label">ROOM CODE</div>
              <div className="stat-value">{roomId}</div>
            </div>
          </div>
          <button className="btn-end" onClick={endSession}>
            <i className="fas fa-power-off"></i> End Session
          </button>
        </div>

        {/* Microphone Section */}
        <div className="section">
          <h2>
            <i className="fas fa-microphone"></i>
            Recording
          </h2>

          <div className="mic-container">
            <button 
              className={`btn-mic ${isRecording ? 'recording' : ''}`}
              onClick={toggleMicrophone}
            >
              <i className={`fas ${isRecording ? 'fa-stop' : 'fa-microphone'}`}></i>
              {isRecording ? 'Stop Recording' : 'Start Recording'}
            </button>

            {isRecording && (
              <div className="recording-indicator">
                <span className="recording-dot"></span>
                <span>Recording audio...</span>
              </div>
            )}
          </div>
        </div>

        {/* Captions Section */}
        <div className="section">
          <h2>
            <i className="fas fa-closed-captioning"></i>
            Live Captions
          </h2>

          <div className="captions-box">
            <div id="captionDisplay" style={{ textAlign: 'center', color: '#94a3b8' }}>
              <p>Start recording to see captions...</p>
            </div>
          </div>

          <div className="history-list" id="captionHistory"></div>
        </div>

        {/* Status Section */}
        <div className="section">
          <h2>
            <i className="fas fa-chart-bar"></i>
            Processing Status
          </h2>

          <div className="status-grid">
            <div className="status-item">
              <span className="status-label">Transcription</span>
              <span className="status-badge badge-ready">✓ Ready</span>
            </div>
            <div className="status-item">
              <span className="status-label">Gloss Conversion</span>
              <span className="status-badge badge-ready">✓ Ready</span>
            </div>
            <div className="status-item">
              <span className="status-label">Video Generation</span>
              <span className="status-badge badge-ready">✓ Ready</span>
            </div>
            <div className="status-item">
              <span className="status-label">Broadcasting</span>
              <span className="status-badge badge-ready">✓ Ready</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Teacher;
