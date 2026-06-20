import React from 'react';
import { useAuth } from '../context/AuthContext';
import './TablePage.css';
import './Profile.css';

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="table-page">
      <div className="page-header">
        <div>
          <h2>My Profile</h2>
          <p className="page-sub">Your hostel account information</p>
        </div>
      </div>

      <div className="profile-layout">
        <div className="profile-left card">
          <div className="profile-avatar">{user?.name?.[0]}</div>
          <h3 className="profile-name">{user?.name}</h3>
          <div className="profile-roll">{user?.rollNo}</div>
          <div className="profile-tag">B.Tech Student</div>
          <div className="profile-hostel">{user?.hostel}</div>
        </div>

        <div className="profile-right">
          <div className="card">
            <h3 className="card-title">Personal Information</h3>
            <div className="info-grid">
              <div className="info-item"><span>Full Name</span><strong>{user?.name}</strong></div>
              <div className="info-item"><span>Roll Number</span><strong>{user?.rollNo}</strong></div>
              <div className="info-item"><span>Room Allotted</span><strong>{user?.room}</strong></div>
              <div className="info-item"><span>Hostel Block</span><strong>{user?.hostel}</strong></div>
              <div className="info-item"><span>Join Date</span><strong>{user?.joinDate}</strong></div>
              <div className="info-item"><span>Fee Status</span>
                <span className={`badge badge-${user?.fees === 'Paid' ? 'success' : 'warning'}`}>{user?.fees}</span>
              </div>
            </div>
          </div>

          <div className="card" style={{ marginTop: 16 }}>
            <h3 className="card-title">Hostel Rules & Reminders</h3>
            <ul className="rules-list">
              <li>🕙 Hostel gate closes at <strong>10:00 PM</strong> daily.</li>
              <li>📵 No visitors allowed in rooms after <strong>8:00 PM</strong>.</li>
              <li>💧 Please conserve water and electricity.</li>
              <li>🧹 Keep common areas clean and tidy.</li>
              <li>📅 Hostel fees due by <strong>September 30, 2025</strong>.</li>
              <li>🚫 No electrical appliances (heaters, irons) without permission.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
