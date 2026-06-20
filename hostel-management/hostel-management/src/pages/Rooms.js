import React, { useState } from 'react';
import { roomsData as initial } from '../data/mockData';
import './TablePage.css';

export default function Rooms() {
  const [rooms] = useState(initial);
  const [filter, setFilter] = useState('All');

  const filters = ['All', 'Available', 'Full'];
  const filtered = filter === 'All' ? rooms : rooms.filter(r => r.status === filter);

  return (
    <div className="table-page">
      <div className="page-header">
        <div>
          <h2>Room Allocation</h2>
          <p className="page-sub">{rooms.filter(r => r.status === 'Available').length} rooms available out of {rooms.length}</p>
        </div>
      </div>

      <div className="filter-row">
        {filters.map(f => (
          <button key={f} className={`filter-btn${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>
            {f === 'All' ? '🏨 All Rooms' : f === 'Available' ? '✅ Available' : '🔴 Full'}
          </button>
        ))}
      </div>

      <div className="rooms-grid">
        {filtered.map(room => {
          const pct = (room.occupied / room.capacity) * 100;
          return (
            <div key={room.id} className={`room-card ${room.status === 'Available' ? 'available' : 'full'}`}>
              <div className="room-number">Room {room.number}</div>
              <div className="room-block">{room.block} · Floor {room.floor}</div>
              <div className="room-detail"><span>Type</span><strong>{room.type}</strong></div>
              <div className="room-detail"><span>Capacity</span><strong>{room.capacity} beds</strong></div>
              <div className="room-detail"><span>Occupied</span><strong>{room.occupied}</strong></div>
              <div className="room-detail"><span>Status</span>
                <span className={`badge badge-${room.status === 'Available' ? 'success' : 'danger'}`}>{room.status}</span>
              </div>
              <div className="occupancy-bar">
                <div className={`occupancy-fill${pct === 100 ? ' high' : ''}`} style={{ width: pct + '%' }} />
              </div>
              <small style={{ color: 'var(--text-muted)', fontSize: '11px' }}>{room.occupied}/{room.capacity} occupied</small>
            </div>
          );
        })}
      </div>
    </div>
  );
}
