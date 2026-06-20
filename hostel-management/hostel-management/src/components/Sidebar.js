import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

const adminLinks = [
  { to: '/dashboard',   label: 'Dashboard',    icon: '📊' },
  { to: '/students',    label: 'Students',     icon: '🎓' },
  { to: '/rooms',       label: 'Room Alloc.',  icon: '🏠' },
  { to: '/fees',        label: 'Fees',         icon: '💰' },
  { to: '/complaints',  label: 'Complaints',   icon: '📋' },
  { to: '/attendance',  label: 'Attendance',   icon: '📅' },
];

const studentLinks = [
  { to: '/dashboard',  label: 'Dashboard',    icon: '📊' },
  { to: '/my-room',    label: 'My Room',      icon: '🏠' },
  { to: '/my-fees',    label: 'My Fees',      icon: '💰' },
  { to: '/complaints', label: 'Complaints',   icon: '📋' },
  { to: '/profile',    label: 'My Profile',   icon: '👤' },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const links = user?.role === 'admin' ? adminLinks : studentLinks;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">KLH</div>
        <div>
          <div className="sidebar-title">Hostel MS</div>
          <div className="sidebar-sub">KL Deemed University</div>
        </div>
      </div>

      <div className="sidebar-user">
        <div className="sidebar-avatar">{user?.name?.[0]}</div>
        <div>
          <div className="sidebar-user-name">{user?.name}</div>
          <div className="sidebar-role">{user?.role === 'admin' ? 'Warden / Admin' : `Roll: ${user?.rollNo}`}</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => 'sidebar-link' + (isActive ? ' active' : '')}
          >
            <span className="sidebar-icon">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <button className="sidebar-logout" onClick={handleLogout}>
        🚪 Logout
      </button>
    </aside>
  );
}
