import React, { useState } from 'react';
import '../styles/Student.css';

function Student() {
  const [isConnected, setIsConnected] = useState(true);
  const params = new URLSearchParams(window.location.search);
  const roomId = params.get('room_id') || 'ABC123';

  const leaveClass = () => {
    if (window.confirm('Leave this classroom?')) {
      window.location.href = '/classroom';
    }
  };

  return (
    <div className="student-page">
      <div className="dashboard">
        {/* Header */}
        <div className="header">
          <div className="header-title">
            <h1>Learning Session</h1>
            <p>Real-time sign language translation</p>
          </div>
          <div className="connection-info">
            <div className="connection-status">
              <div className="status-dot"></div>
              <span>Connected to {roomId}</span>
            </div>
            <button className="btn-leave" onClick={leaveClass}>
              <i className="fas fa-sign-out-alt"></i> Leave
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="section">
          <h2>
            <i className="fas fa-video"></i>
            Sign Language Video Stream
          </h2>

          <div className="video-stream-container">
            <div className="video-placeholder">
              <i className="fas fa-video"></i>
              <p>Waiting for teacher to start broadcasting...</p>
              <small>You will see the sign language video stream here</small>
            </div>
          </div>
        </div>

        {/* Captions Section */}
        <div className="section">
          <h2>
            <i className="fas fa-closed-captioning"></i>
            Live Captions
          </h2>

          <div className="captions-display">
            <p>Captions will appear here as the teacher broadcasts</p>
          </div>
        </div>

        {/* Notes Section */}
        <div className="section">
          <h2>
            <i className="fas fa-sticky-note"></i>
            Your Notes
          </h2>

          <textarea 
            className="notes-area"
            placeholder="Take notes about what you're learning..."
            rows="4"
          ></textarea>
          <button className="btn-save-notes">
            <i className="fas fa-save"></i> Save Notes
          </button>
        </div>
      </div>
    </div>
  );
}

export default Student;
