import React, { useState } from 'react';
import '../styles/Modal.css';

function VideoModal({ isOpen, title, videoUrl, onClose, onComplete }) {
  if (!isOpen) return null;

  return (
    <div className="video-modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div className="modal-body">
          <iframe 
            src={videoUrl}
            frameBorder="0"
            allowFullScreen
            title={title}
          ></iframe>
        </div>
        <div className="modal-footer">
          <button className="secondary-button" onClick={onClose}>Close</button>
          <button className="primary-button" onClick={onComplete}>Mark Complete</button>
        </div>
      </div>
    </div>
  );
}

export default VideoModal;
