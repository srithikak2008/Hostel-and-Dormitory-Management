import React from 'react';
import { useAuth } from '../context/AuthContext';
import { studentsData, roomsData, feesData, complaintsData } from '../data/mockData';
import './Dashboard.css';

function StatCard({ icon, label, value, color, sub }) {
  return (
    <div className="stat-card" style={{ borderLeft: `4px solid ${color}` }}>
      <div className="stat-icon" style={{ background: color + '20', color }}>{icon}</div>
      <div>
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
        {sub && <div className="stat-sub">{sub}</div>}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const totalRooms = roomsData.length;
  const availableRooms = roomsData.filter(r => r.status === 'Available').length;
  const totalStudents = studentsData.length;
  const pendingFees = feesData.filter(f => f.status === 'Pending').length;
  const pendingComplaints = complaintsData.filter(c => c.status === 'Pending').length;
  const totalRevenue = feesData.reduce((acc, f) => acc + f.paid, 0);

  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <h2>Dashboard</h2>
          <p className="page-sub">{today}</p>
        </div>
        <div className="welcome-badge">
          Welcome, {user?.name?.split('.')[1] || user?.name} 👋
        </div>
      </div>

      {isAdmin ? (
        <>
          <div className="stats-grid">
            <StatCard icon="🎓" label="Total Students" value={totalStudents} color="#2563a8" sub="Registered residents" />
            <StatCard icon="🏠" label="Available Rooms" value={`${availableRooms}/${totalRooms}`} color="#28a745" sub="Rooms with vacancy" />
            <StatCard icon="💰" label="Fees Pending" value={pendingFees} color="#e8a020" sub="Students with due fees" />
            <StatCard icon="📋" label="Open Complaints" value={pendingComplaints} color="#dc3545" sub="Awaiting resolution" />
          </div>

          <div className="dashboard-grid">
            <div className="card">
              <h3 className="card-title">Recent Student Registrations</h3>
              <table>
                <thead>
                  <tr><th>Roll No</th><th>Name</th><th>Room</th><th>Fees</th></tr>
                </thead>
                <tbody>
                  {studentsData.slice(0, 5).map(s => (
                    <tr key={s.id}>
                      <td><code>{s.rollNo}</code></td>
                      <td>{s.name}</td>
                      <td>{s.room}</td>
                      <td><span className={`badge badge-${s.fees === 'Paid' ? 'success' : 'warning'}`}>{s.fees}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="card">
              <h3 className="card-title">Recent Complaints</h3>
              {complaintsData.slice(0, 5).map(c => (
                <div className="complaint-item" key={c.id}>
                  <div className="complaint-meta">
                    <span className="complaint-cat">{c.category}</span>
                    <span className={`badge badge-${c.status === 'Resolved' ? 'success' : c.status === 'Pending' ? 'danger' : 'warning'}`}>{c.status}</span>
                  </div>
                  <div className="complaint-subject">{c.subject}</div>
                  <div className="complaint-who">{c.name} · Room {c.room}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card revenue-card">
            <h3 className="card-title">Fee Collection Overview</h3>
            <div className="revenue-stats">
              <div className="rev-item">
                <div className="rev-label">Total Collected</div>
                <div className="rev-value success">₹{totalRevenue.toLocaleString('en-IN')}</div>
              </div>
              <div className="rev-item">
                <div className="rev-label">Outstanding</div>
                <div className="rev-value danger">₹{feesData.reduce((a, f) => a + f.balance, 0).toLocaleString('en-IN')}</div>
              </div>
              <div className="rev-item">
                <div className="rev-label">Students Cleared</div>
                <div className="rev-value">{feesData.filter(f => f.status === 'Paid').length} / {feesData.length}</div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Student Dashboard */}
          <div className="stats-grid">
            <StatCard icon="🏠" label="My Room" value={user?.room} color="#2563a8" sub={user?.hostel} />
            <StatCard icon="💰" label="Fee Status" value={user?.fees} color={user?.fees === 'Paid' ? '#28a745' : '#e8a020'} sub="Academic Year 2025-26" />
            <StatCard icon="📋" label="My Complaints" value={complaintsData.filter(c => c.rollNo === user?.rollNo).length} color="#dc3545" sub="Submitted complaints" />
            <StatCard icon="📅" label="Check-in Time" value="09:30 PM" color="#17a2b8" sub="Last recorded" />
          </div>

          <div className="dashboard-grid">
            <div className="card">
              <h3 className="card-title">My Profile Summary</h3>
              <div className="profile-summary">
                <div className="ps-row"><span>Name</span><strong>{user?.name}</strong></div>
                <div className="ps-row"><span>Roll Number</span><strong>{user?.rollNo}</strong></div>
                <div className="ps-row"><span>Room</span><strong>{user?.room}</strong></div>
                <div className="ps-row"><span>Hostel</span><strong>{user?.hostel}</strong></div>
                <div className="ps-row"><span>Join Date</span><strong>{user?.joinDate}</strong></div>
              </div>
            </div>

            <div className="card">
              <h3 className="card-title">My Complaints</h3>
              {complaintsData.filter(c => c.rollNo === user?.rollNo).length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>No complaints submitted yet.</p>
              ) : (
                complaintsData.filter(c => c.rollNo === user?.rollNo).map(c => (
                  <div className="complaint-item" key={c.id}>
                    <div className="complaint-meta">
                      <span className="complaint-cat">{c.category}</span>
                      <span className={`badge badge-${c.status === 'Resolved' ? 'success' : c.status === 'Pending' ? 'danger' : 'warning'}`}>{c.status}</span>
                    </div>
                    <div className="complaint-subject">{c.subject}</div>
                    <div className="complaint-who">{c.date}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
