export const studentsData = [
  { id: 1, rollNo: '2520030013', name: 'J.Nanditha',   room: '101-A', hostel: 'Girls Block-A', course: 'B.Tech CSE', year: 2, phone: '9876543210', fees: 'Paid',    joinDate: '2025-08-01' },
  { id: 2, rollNo: '2520030361', name: 'K.Srithika',   room: '204-B', hostel: 'Girls Block-B', course: 'B.Tech CSE', year: 2, phone: '9876543211', fees: 'Pending', joinDate: '2025-08-01' },
  { id: 3, rollNo: '2520030022', name: 'P.Ranjitha',   room: '105-A', hostel: 'Girls Block-A', course: 'B.Tech ECE', year: 2, phone: '9876543212', fees: 'Paid',    joinDate: '2025-08-01' },
  { id: 4, rollNo: '2520030045', name: 'S.Mounika',    room: '302-C', hostel: 'Girls Block-C', course: 'B.Tech IT',  year: 2, phone: '9876543213', fees: 'Paid',    joinDate: '2025-08-01' },
  { id: 5, rollNo: '2520030078', name: 'T.Lavanya',    room: '201-B', hostel: 'Girls Block-B', course: 'B.Tech CSE', year: 2, phone: '9876543214', fees: 'Pending', joinDate: '2025-08-01' },
  { id: 6, rollNo: '2520030099', name: 'V.Deepthi',    room: '401-D', hostel: 'Girls Block-D', course: 'B.Tech ECE', year: 2, phone: '9876543215', fees: 'Paid',    joinDate: '2025-08-01' },
];

export const roomsData = [
  { id: 1, number: '101-A', block: 'Girls Block-A', type: 'Double', capacity: 2, occupied: 2, status: 'Full',      floor: 1 },
  { id: 2, number: '102-A', block: 'Girls Block-A', type: 'Triple', capacity: 3, occupied: 1, status: 'Available', floor: 1 },
  { id: 3, number: '103-A', block: 'Girls Block-A', type: 'Single', capacity: 1, occupied: 0, status: 'Available', floor: 1 },
  { id: 4, number: '105-A', block: 'Girls Block-A', type: 'Double', capacity: 2, occupied: 2, status: 'Full',      floor: 1 },
  { id: 5, number: '201-B', block: 'Girls Block-B', type: 'Double', capacity: 2, occupied: 1, status: 'Available', floor: 2 },
  { id: 6, number: '204-B', block: 'Girls Block-B', type: 'Triple', capacity: 3, occupied: 3, status: 'Full',      floor: 2 },
  { id: 7, number: '302-C', block: 'Girls Block-C', type: 'Single', capacity: 1, occupied: 1, status: 'Full',      floor: 3 },
  { id: 8, number: '305-C', block: 'Girls Block-C', type: 'Double', capacity: 2, occupied: 0, status: 'Available', floor: 3 },
  { id: 9, number: '401-D', block: 'Girls Block-D', type: 'Triple', capacity: 3, occupied: 2, status: 'Available', floor: 4 },
];

export const feesData = [
  { id: 1, rollNo: '2520030013', name: 'J.Nanditha', amount: 45000, paid: 45000, balance: 0,     status: 'Paid',    dueDate: '2025-09-30', paidDate: '2025-08-20', receiptNo: 'REC-2025-001' },
  { id: 2, rollNo: '2520030361', name: 'K.Srithika', amount: 45000, paid: 20000, balance: 25000, status: 'Pending', dueDate: '2025-09-30', paidDate: '2025-08-15', receiptNo: 'REC-2025-002' },
  { id: 3, rollNo: '2520030022', name: 'P.Ranjitha', amount: 45000, paid: 45000, balance: 0,     status: 'Paid',    dueDate: '2025-09-30', paidDate: '2025-08-10', receiptNo: 'REC-2025-003' },
  { id: 4, rollNo: '2520030045', name: 'S.Mounika',  amount: 45000, paid: 45000, balance: 0,     status: 'Paid',    dueDate: '2025-09-30', paidDate: '2025-08-22', receiptNo: 'REC-2025-004' },
  { id: 5, rollNo: '2520030078', name: 'T.Lavanya',  amount: 45000, paid: 10000, balance: 35000, status: 'Pending', dueDate: '2025-09-30', paidDate: '2025-08-12', receiptNo: 'REC-2025-005' },
  { id: 6, rollNo: '2520030099', name: 'V.Deepthi',  amount: 45000, paid: 45000, balance: 0,     status: 'Paid',    dueDate: '2025-09-30', paidDate: '2025-08-18', receiptNo: 'REC-2025-006' },
];

export const complaintsData = [
  { id: 1, rollNo: '2520030013', name: 'J.Nanditha', room: '101-A', category: 'Maintenance', subject: 'Water tap leaking in bathroom', date: '2025-11-10', status: 'Resolved',  priority: 'High'   },
  { id: 2, rollNo: '2520030361', name: 'K.Srithika', room: '204-B', category: 'Electrical',  subject: 'Fan not working properly',       date: '2025-11-12', status: 'Pending',   priority: 'Medium' },
  { id: 3, rollNo: '2520030022', name: 'P.Ranjitha', room: '105-A', category: 'Cleanliness', subject: 'Common area needs cleaning',     date: '2025-11-08', status: 'In Progress',priority: 'Low'    },
  { id: 4, rollNo: '2520030045', name: 'S.Mounika',  room: '302-C', category: 'Security',    subject: 'Door lock issue in block entry', date: '2025-11-14', status: 'Pending',   priority: 'High'   },
  { id: 5, rollNo: '2520030078', name: 'T.Lavanya',  room: '201-B', category: 'Maintenance', subject: 'Window glass broken',            date: '2025-11-11', status: 'Resolved',  priority: 'Medium' },
];

export const attendanceData = [
  { id: 1, rollNo: '2520030013', name: 'J.Nanditha', room: '101-A', date: '2025-11-15', checkIn: '09:30 PM', checkOut: '—',       status: 'Present' },
  { id: 2, rollNo: '2520030361', name: 'K.Srithika', room: '204-B', date: '2025-11-15', checkIn: '10:00 PM', checkOut: '—',       status: 'Present' },
  { id: 3, rollNo: '2520030022', name: 'P.Ranjitha', room: '105-A', date: '2025-11-15', checkIn: '—',        checkOut: '—',       status: 'Absent'  },
  { id: 4, rollNo: '2520030045', name: 'S.Mounika',  room: '302-C', date: '2025-11-15', checkIn: '08:45 PM', checkOut: '—',       status: 'Present' },
  { id: 5, rollNo: '2520030078', name: 'T.Lavanya',  room: '201-B', date: '2025-11-15', checkIn: '—',        checkOut: '—',       status: 'On Leave'},
  { id: 6, rollNo: '2520030099', name: 'V.Deepthi',  room: '401-D', date: '2025-11-15', checkIn: '09:15 PM', checkOut: '—',       status: 'Present' },
];
