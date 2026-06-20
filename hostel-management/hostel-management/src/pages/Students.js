import React, { useState } from 'react';
import { studentsData as initial } from '../data/mockData';
import './TablePage.css';

export default function Students() {
  const [students, setStudents] = useState(initial);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ rollNo: '', name: '', room: '', hostel: '', course: '', year: '', phone: '', fees: 'Pending', joinDate: '' });

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.rollNo.includes(search) ||
    s.room.includes(search)
  );

  const handleAdd = (e) => {
    e.preventDefault();
    setStudents([...students, { ...form, id: Date.now(), year: Number(form.year) }]);
    setForm({ rollNo: '', name: '', room: '', hostel: '', course: '', year: '', phone: '', fees: 'Pending', joinDate: '' });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Remove this student record?')) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  return (
    <div className="table-page">
      <div className="page-header">
        <div>
          <h2>Student Management</h2>
          <p className="page-sub">{filtered.length} student(s) registered</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ Add Student'}
        </button>
      </div>

      {showForm && (
        <div className="card form-card">
          <h3 className="card-title">Register New Student</h3>
          <form onSubmit={handleAdd} className="form-grid">
            <div className="form-group">
              <label>Roll Number</label>
              <input required placeholder="e.g. 2520030100" value={form.rollNo} onChange={e => setForm({...form, rollNo: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Full Name</label>
              <input required placeholder="e.g. A.Priya" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Room Number</label>
              <input required placeholder="e.g. 103-A" value={form.room} onChange={e => setForm({...form, room: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Hostel Block</label>
              <input required placeholder="e.g. Girls Block-A" value={form.hostel} onChange={e => setForm({...form, hostel: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Course</label>
              <select value={form.course} onChange={e => setForm({...form, course: e.target.value})} required>
                <option value="">Select</option>
                <option>B.Tech CSE</option>
                <option>B.Tech ECE</option>
                <option>B.Tech IT</option>
                <option>B.Tech EEE</option>
                <option>B.Tech MECH</option>
              </select>
            </div>
            <div className="form-group">
              <label>Year</label>
              <select value={form.year} onChange={e => setForm({...form, year: e.target.value})} required>
                <option value="">Select</option>
                <option>1</option><option>2</option><option>3</option><option>4</option>
              </select>
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input placeholder="10-digit mobile" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Join Date</label>
              <input type="date" value={form.joinDate} onChange={e => setForm({...form, joinDate: e.target.value})} required />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">Register Student</button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <div className="table-toolbar">
          <input
            className="search-input"
            placeholder="🔍 Search by name, roll no, room..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Room</th>
                <th>Hostel</th>
                <th>Course</th>
                <th>Year</th>
                <th>Phone</th>
                <th>Fees</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id}>
                  <td><code>{s.rollNo}</code></td>
                  <td><strong>{s.name}</strong></td>
                  <td>{s.room}</td>
                  <td>{s.hostel}</td>
                  <td>{s.course}</td>
                  <td>Year {s.year}</td>
                  <td>{s.phone}</td>
                  <td><span className={`badge badge-${s.fees === 'Paid' ? 'success' : 'warning'}`}>{s.fees}</span></td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(s.id)}>Remove</button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={9} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
