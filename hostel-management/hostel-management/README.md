# 🏠 KLH Hostel & Dormitory Management System

**Course:** Front End Development Frameworks and UI Engineering (25CS1201E)  
**University:** Koneru Lakshmaiah Education Foundation  
**Team Lead:** J.Nanditha (2520030013)  
**Team Member:** K.Srithika (2520030361)

---

## 📦 Project Setup

### Prerequisites
Make sure you have the following installed:
- **Node.js** (v16 or above) — https://nodejs.org/
- **npm** (comes with Node.js)

### Steps to Run

1. **Extract** this zip folder anywhere on your computer.

2. **Open terminal / command prompt** inside the `hostel-management` folder.

3. **Install dependencies:**
   ```
   npm install
   ```

4. **Start the development server:**
   ```
   npm start
   ```

5. **Open your browser** and go to: `http://localhost:3000`

---

## 🔑 Demo Login Credentials

| Role    | Roll Number  | Password    |
|---------|-------------|-------------|
| Admin   | admin001     | admin123    |
| Student | 2520030013  | student123  |
| Student | 2520030361  | student123  |

---

## 📋 Modules

| Module | Developer |
|--------|-----------|
| Student Registration & Login | J.Nanditha (2520030013) |
| Room Allocation Management   | K.Srithika (2520030361) |
| Fee & Payment Management     | J.Nanditha (2520030013) |
| Complaint & Attendance Mgmt  | K.Srithika (2520030361) |

---

## 🛠️ Tech Stack

- **Frontend:** React.js (with React Router DOM)
- **Styling:** Pure CSS (no frameworks)
- **State Management:** React Hooks (useState, useContext)
- **Routing:** React Router v6

---

## 📂 Project Structure

```
src/
├── components/
│   ├── Layout.js / Layout.css
│   └── Sidebar.js / Sidebar.css
├── context/
│   └── AuthContext.js          ← Login state management
├── data/
│   └── mockData.js             ← Demo data (students, rooms, fees, etc.)
├── pages/
│   ├── Login.js / Login.css
│   ├── Dashboard.js / Dashboard.css
│   ├── Students.js
│   ├── Rooms.js
│   ├── Fees.js / Fees.css
│   ├── Complaints.js
│   ├── Attendance.js
│   ├── Profile.js / Profile.css
│   └── MyRoom.js
├── App.js                      ← Routes
├── index.js                    ← Entry point
└── index.css                   ← Global styles
```

---

## ✅ Features

- Role-based login (Admin & Student)
- Admin: View all students, manage rooms, fees, complaints, attendance
- Student: View own room, fees, submit complaints, view profile
- Add/remove students (admin)
- Raise and track complaints (students)
- Update complaint status (admin)
- Update attendance status (admin)
- Fully responsive UI

---

*Project submitted for 25CS1201E — Term III, 2025-26*
