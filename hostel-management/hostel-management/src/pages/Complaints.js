import React, { useState } from 'react';
import { complaintsData as initial } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import './TablePage.css';

export default function Complaints() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [complaints, setComplaints] = useState(initial);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ category: '', subject: '', priority: 'Medium' });
  const [filter, setFilter] = useState('All');

  const myComplaints = isAdmin ? complaints : complaints.filter(c => c.rollNo === user?.rollNo);
  const filtered = filter === 'All' ? myComplaints : myComplaints.filter(c => c.status === filter);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newC = {
      id: Date.now(),
      rollNo: user.rollNo,
      name: user.name,
      room: user.room,
      ...form,
      date: new Date().toISOString().split('T')[0],
      status: 'Pending',
    };
    setComplaints([...complaints, newC]);
    setForm({ category: '', subject: '', priority: 'Medium' });
    setShowForm(false);
  };

  const updateStatus = (id, status) => {
    setComplaints(complaints.map(c => c.id === id ? { ...c, status } : c));
  };

  const statusColor = { Resolved: 'success', Pending: 'danger', 'In Progress': 'warning' };
  const priorityColor = { High: 'danger', Medium: 'warning', Low: 'success' };

  return (
    <div className="table-page">
      <div className="page-header">
        <div>
          <h2>Complaint Management</h2>
          <p className="page-sub">{filtered.length} complaint(s) found</p>
        </div>
        {!isAdmin && (
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? '✕ Cancel' : '+ Raise Complaint'}
          </button>
        )}
      </div>

      {showForm && (
        <div className="card form-card">
          <h3 className="card-title">Submit New Complaint</h3>
          <form onSubmit={handleSubmit} className="form-grid">
            <div className="form-group">
              <label>Category</label>
              <select required value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                <option value="">Select Category</option>
                <option>Maintenance</option>
                <option>Electrical</option>
                <option>Cleanliness</option>
                <option>Security</option>
                <option>Food</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Priority</label>
              <select value={form.priority} onChange={e => setForm({...form, priority: e.target.value})}>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
            <div className="form-group" style={{ gridColumn: '1/-1' }}>
              <label>Subject / Description</label>
              <textarea required rows={3} placeholder="Describe your complaint..." value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} style={{ resize: 'vertical' }} />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">Submit Complaint</button>
            </div>
          </form>
        </div>
      )}

      <div className="filter-row">
        {['All', 'Pending', 'In Progress', 'Resolved'].map(f => (
          <button key={f} className={`filter-btn${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                {isAdmin && <><th>Roll No</th><th>Name</th><th>Room</th></>}
                <th>Category</th>
                <th>Subject</th>
                <th>Priority</th>
                <th>Date</th>
                <th>Status</th>
                {isAdmin && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => (
                <tr key={c.id}>
                  <td>{i + 1}</td>
                  {isAdmin && <><td><code>{c.rollNo}</code></td><td>{c.name}</td><td>{c.room}</td></>}
                  <td><span className="complaint-cat">{c.category}</span></td>
                  <td style={{ maxWidth: 220 }}>{c.subject}</td>
                  <td><span className={`badge badge-${priorityColor[c.priority]}`}>{c.priority}</span></td>
                  <td>{c.date}</td>
                  <td><span className={`badge badge-${statusColor[c.status]}`}>{c.status}</span></td>
                  {isAdmin && (
                    <td>
                      <select
                        value={c.status}
                        onChange={e => updateStatus(c.id, e.target.value)}
                        style={{ fontSize: '12px', padding: '4px 8px', borderRadius: '6px', border: '1px solid var(--border)' }}
                      >
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Resolved</option>
                      </select>
                    </td>
                  )}
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={10} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No complaints found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
