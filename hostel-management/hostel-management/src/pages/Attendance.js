import React, { useState } from 'react';
import { attendanceData as initial } from '../data/mockData';
import './TablePage.css';

export default function Attendance() {
  const [attendance, setAttendance] = useState(initial);

  const updateStatus = (id, status) => {
    setAttendance(attendance.map(a => a.id === id ? { ...a, status } : a));
  };

  const statusColor = { Present: 'success', Absent: 'danger', 'On Leave': 'warning' };

  const present = attendance.filter(a => a.status === 'Present').length;
  const absent  = attendance.filter(a => a.status === 'Absent').length;
  const onLeave = attendance.filter(a => a.status === 'On Leave').length;

  return (
    <div className="table-page">
      <div className="page-header">
        <div>
          <h2>Attendance Management</h2>
          <p className="page-sub">Date: 2025-11-15 (Today's Record)</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Present', count: present, color: '#28a745' },
          { label: 'Absent',  count: absent,  color: '#dc3545' },
          { label: 'On Leave',count: onLeave, color: '#ffc107' },
        ].map(item => (
          <div key={item.label} className="card" style={{ flex: 1, borderTop: `4px solid ${item.color}`, padding: '16px 20px' }}>
            <div style={{ fontSize: '28px', fontFamily: 'Poppins, sans-serif', fontWeight: 700, color: item.color }}>{item.count}</div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{item.label}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Roll No</th>
                <th>Name</th>
                <th>Room</th>
                <th>Check-In</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map((a, i) => (
                <tr key={a.id}>
                  <td>{i + 1}</td>
                  <td><code>{a.rollNo}</code></td>
                  <td><strong>{a.name}</strong></td>
                  <td>{a.room}</td>
                  <td>{a.checkIn}</td>
                  <td><span className={`badge badge-${statusColor[a.status]}`}>{a.status}</span></td>
                  <td>
                    <select
                      value={a.status}
                      onChange={e => updateStatus(a.id, e.target.value)}
                      style={{ fontSize: '12px', padding: '4px 8px', borderRadius: '6px', border: '1px solid var(--border)' }}
                    >
                      <option>Present</option>
                      <option>Absent</option>
                      <option>On Leave</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
