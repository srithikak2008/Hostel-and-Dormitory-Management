import React, { useState } from 'react';
import { feesData as initial } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import './TablePage.css';
import './Fees.css';

export default function Fees() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [fees] = useState(initial);

  const myFee = fees.find(f => f.rollNo === user?.rollNo);
  const data = isAdmin ? fees : (myFee ? [myFee] : []);

  const totalCollected = fees.reduce((a, f) => a + f.paid, 0);
  const totalPending = fees.reduce((a, f) => a + f.balance, 0);

  return (
    <div className="table-page">
      <div className="page-header">
        <div>
          <h2>{isAdmin ? 'Fee & Payment Management' : 'My Fee Details'}</h2>
          <p className="page-sub">Academic Year 2025-26</p>
        </div>
      </div>

      {isAdmin && (
        <div className="fees-summary">
          <div className="fee-sum-card green">
            <div className="fee-sum-label">Total Collected</div>
            <div className="fee-sum-value">₹{totalCollected.toLocaleString('en-IN')}</div>
          </div>
          <div className="fee-sum-card red">
            <div className="fee-sum-label">Total Outstanding</div>
            <div className="fee-sum-value">₹{totalPending.toLocaleString('en-IN')}</div>
          </div>
          <div className="fee-sum-card blue">
            <div className="fee-sum-label">Students Cleared</div>
            <div className="fee-sum-value">{fees.filter(f => f.status === 'Paid').length} / {fees.length}</div>
          </div>
        </div>
      )}

      {!isAdmin && myFee && (
        <div className="my-fee-card card">
          <div className="my-fee-header">
            <div>
              <div className="my-fee-name">{myFee.name}</div>
              <div className="my-fee-roll">{myFee.rollNo}</div>
            </div>
            <span className={`badge badge-${myFee.status === 'Paid' ? 'success' : 'warning'}`} style={{ fontSize: '14px', padding: '6px 16px' }}>{myFee.status}</span>
          </div>
          <div className="my-fee-bars">
            <div className="my-fee-stat"><span>Total Fee</span><strong>₹{myFee.amount.toLocaleString('en-IN')}</strong></div>
            <div className="my-fee-stat"><span>Amount Paid</span><strong style={{ color: 'var(--success)' }}>₹{myFee.paid.toLocaleString('en-IN')}</strong></div>
            <div className="my-fee-stat"><span>Balance</span><strong style={{ color: myFee.balance > 0 ? 'var(--danger)' : 'var(--success)' }}>₹{myFee.balance.toLocaleString('en-IN')}</strong></div>
            <div className="my-fee-stat"><span>Due Date</span><strong>{myFee.dueDate}</strong></div>
            <div className="my-fee-stat"><span>Receipt No</span><strong>{myFee.receiptNo}</strong></div>
            <div className="my-fee-stat"><span>Last Paid</span><strong>{myFee.paidDate}</strong></div>
          </div>
          <div className="fee-progress-bar">
            <div className="fee-progress-fill" style={{ width: ((myFee.paid / myFee.amount) * 100) + '%' }} />
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: 6 }}>{Math.round((myFee.paid / myFee.amount) * 100)}% paid</div>
        </div>
      )}

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {isAdmin && <><th>Roll No</th><th>Name</th></>}
                <th>Total Fee</th>
                <th>Paid</th>
                <th>Balance</th>
                <th>Status</th>
                <th>Due Date</th>
                <th>Receipt No</th>
              </tr>
            </thead>
            <tbody>
              {data.map(f => (
                <tr key={f.id}>
                  {isAdmin && <><td><code>{f.rollNo}</code></td><td><strong>{f.name}</strong></td></>}
                  <td>₹{f.amount.toLocaleString('en-IN')}</td>
                  <td style={{ color: 'var(--success)', fontWeight: 600 }}>₹{f.paid.toLocaleString('en-IN')}</td>
                  <td style={{ color: f.balance > 0 ? 'var(--danger)' : 'inherit', fontWeight: 600 }}>₹{f.balance.toLocaleString('en-IN')}</td>
                  <td><span className={`badge badge-${f.status === 'Paid' ? 'success' : 'warning'}`}>{f.status}</span></td>
                  <td>{f.dueDate}</td>
                  <td><code>{f.receiptNo}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
