import React from 'react';
import { useAuth } from '../context/AuthContext';
import { roomsData } from '../data/mockData';
import './TablePage.css';
import './Profile.css';

export default function MyRoom() {
  const { user } = useAuth();
  const roomNum = user?.room?.split('-')[0] + '-' + user?.room?.split('-')[1];
  const roomInfo = roomsData.find(r => r.number === user?.room) || roomsData[0];

  return (
    <div className="table-page">
      <div className="page-header">
        <div>
          <h2>My Room Details</h2>
          <p className="page-sub">{user?.hostel}</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card">
          <h3 className="card-title">Room Information</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              ['Room Number', user?.room],
              ['Block', roomInfo.block],
              ['Floor', `Floor ${roomInfo.floor}`],
              ['Room Type', roomInfo.type],
              ['Capacity', `${roomInfo.capacity} beds`],
              ['Occupants', `${roomInfo.occupied} / ${roomInfo.capacity}`],
              ['Status', roomInfo.status],
            ].map(([label, val]) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 14 }}>
                <span style={{ color: 'var(--text-muted)' }}>{label}</span>
                <strong>{val}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Room Amenities</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[
              ['🛏️', 'Beds', 'Provided'],
              ['📶', 'Wi-Fi', 'Available'],
              ['🚿', 'Bathroom', 'Attached'],
              ['🌀', 'Ceiling Fan', '2 Fans'],
              ['💡', 'Lights', 'LED Lights'],
              ['🔌', 'Power Points', '4 Sockets'],
              ['🪟', 'Windows', '2 Windows'],
              ['🗄️', 'Wardrobe', 'Individual'],
            ].map(([icon, name, val]) => (
              <div key={name} style={{ background: 'var(--bg)', padding: '12px', borderRadius: 8, textAlign: 'center' }}>
                <div style={{ fontSize: 24 }}>{icon}</div>
                <div style={{ fontSize: 12, fontWeight: 600, marginTop: 4 }}>{name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
