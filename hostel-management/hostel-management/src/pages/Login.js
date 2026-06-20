import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

export default function Login() {
  const [rollNo, setRollNo] = useState('');
  const [password, setPassword] = useState('');
  const { login, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = login(rollNo, password);
    if (ok) navigate('/dashboard');
  };

  const demoLogin = (roll, pass) => {
    const ok = login(roll, pass);
    if (ok) navigate('/dashboard');
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-brand">
          <div className="login-logo">KLH</div>
          <h1>Hostel &amp; Dormitory<br />Management System</h1>
          <p>Koneru Lakshmaiah Education Foundation<br />Hyderabad Campus</p>
        </div>
        <div className="login-features">
          <div className="login-feature">🏠 Room Allocation</div>
          <div className="login-feature">💰 Fee Management</div>
          <div className="login-feature">📋 Complaint Tracking</div>
          <div className="login-feature">📅 Attendance Records</div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <h2>Welcome Back</h2>
          <p className="login-sub">Sign in to continue to Hostel MS</p>

          {error && <div className="login-error">⚠️ {error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Roll Number / Admin ID</label>
              <input
                type="text"
                placeholder="e.g. 2520030013"
                value={rollNo}
                onChange={e => setRollNo(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary login-btn">
              Sign In →
            </button>
          </form>

          <div className="login-demo">
            <p>Demo Credentials:</p>
            <div className="demo-btns">
              <button className="demo-btn" onClick={() => demoLogin('2520030013', 'student123')}>
                👩‍🎓 Student Login
              </button>
              <button className="demo-btn admin" onClick={() => demoLogin('admin001', 'admin123')}>
                🔑 Admin Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
