import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Classroom.css';

function Classroom() {
  const [selectedRole, setSelectedRole] = useState(null);
  const [teacherName, setTeacherName] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const selectRole = (role) => {
    setSelectedRole(role);
    setErrors({});
  };

  const startTeaching = () => {
    if (!teacherName.trim()) {
      setErrors({ teacher: 'Please enter your name' });
      return;
    }
    const generatedCode = Math.random().toString(36).substr(2, 6).toUpperCase();
    navigate(`/teacher?room_id=${generatedCode}`);
  };

  const joinClass = () => {
    if (!roomCode.trim() || roomCode.length !== 6) {
      setErrors({ student: 'Room code must be 6 characters' });
      return;
    }
    navigate(`/student?room_id=${roomCode.toUpperCase()}`);
  };

  return (
    <div className="classroom-page">
      <div className="container">
        <div className="header">
          <div className="logo">🧠✨</div>
          <h1>Intellify</h1>
          <p className="subtitle">Real-time Sign Language Learning</p>
          <p className="tagline">Transform speech into visual sign language instantly</p>
        </div>

        <div className="roles-container">
          <div 
            className={`role-card ${selectedRole === 'teacher' ? 'active' : ''}`}
            onClick={() => selectRole('teacher')}
          >
            <span className="role-icon">🎤</span>
            <h2>Teacher</h2>
            <p>Create and lead interactive classes</p>
          </div>

          <div 
            className={`role-card ${selectedRole === 'student' ? 'active' : ''}`}
            onClick={() => selectRole('student')}
          >
            <span className="role-icon">👨‍🎓</span>
            <h2>Student</h2>
            <p>Join and learn with real-time translation</p>
          </div>
        </div>

        {selectedRole === 'teacher' && (
          <div className="form-container active">
            <h3><i className="fas fa-chalkboard-user"></i> Start Your Class</h3>
            {errors.teacher && <div className="error show">{errors.teacher}</div>}
            <input 
              type="text" 
              value={teacherName}
              onChange={(e) => setTeacherName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && startTeaching()}
              placeholder="Enter your name" 
            />
            <button onClick={startTeaching}>
              <i className="fas fa-play"></i> Start Teaching
            </button>
          </div>
        )}

        {selectedRole === 'student' && (
          <div className="form-container active">
            <h3><i className="fas fa-door-open"></i> Join a Class</h3>
            {errors.student && <div className="error show">{errors.student}</div>}
            <input 
              type="text" 
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
              onKeyPress={(e) => e.key === 'Enter' && joinClass()}
              maxLength="6"
              placeholder="Enter room code" 
              style={{ textTransform: 'uppercase', letterSpacing: '2px' }}
            />
            <button onClick={joinClass}>
              <i className="fas fa-sign-in-alt"></i> Join Class
            </button>
          </div>
        )}

        <p className="info-text">
          <i className="fas fa-lock"></i>Secure  •  <i className="fas fa-bolt"></i>Real-time  •  <i className="fas fa-mobile-alt"></i>Works Everywhere
        </p>
      </div>
    </div>
  );
}

export default Classroom;
