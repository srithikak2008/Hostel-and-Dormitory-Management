import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

// Demo users
const USERS = [
  { id: 1, rollNo: '2520030013', name: 'J.Nanditha', password: 'student123', role: 'student', room: '101-A', hostel: 'Girls Hostel Block-A', fees: 'Paid', joinDate: '2025-08-01' },
  { id: 2, rollNo: '2520030361', name: 'K.Srithika', password: 'student123', role: 'student', room: '204-B', hostel: 'Girls Hostel Block-B', fees: 'Pending', joinDate: '2025-08-01' },
  { id: 3, rollNo: 'admin001',   name: 'Dr. R. Sharma', password: 'admin123',   role: 'admin',   room: null,    hostel: null, fees: null, joinDate: null },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  const login = (rollNo, password) => {
    const found = USERS.find(u => u.rollNo === rollNo && u.password === password);
    if (found) {
      setUser(found);
      setError('');
      return true;
    }
    setError('Invalid Roll Number or Password.');
    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, error }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
