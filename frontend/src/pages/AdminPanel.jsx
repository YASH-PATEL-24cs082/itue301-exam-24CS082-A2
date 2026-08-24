import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const AdminPanel = () => {
  const [allBookings, setAllBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useContext(AuthContext);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/api/v1/bookings/my', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setAllBookings(response.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/v1/bookings/${bookingId}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchBookings();
    } catch (err) {
      alert('Status update failed: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="container">
      <h1 className="page-title">⚙️ FitZone Admin Roster Management</h1>

      <div className="preview-box" style={{ marginBottom: '2rem' }}>
        <p>⚡ <em>Notice: This AdminPanel module was lazy-loaded on demand using React.lazy() and Suspense.</em></p>
      </div>

      {loading ? (
        <div className="loading-box">Loading roster records...</div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', background: 'var(--bg-card)', borderRadius: '8px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left', background: '#0f172a' }}>
                <th style={{ padding: '1rem' }}>Class</th>
                <th style={{ padding: '1rem' }}>Member</th>
                <th style={{ padding: '1rem' }}>Trainer</th>
                <th style={{ padding: '1rem' }}>Date & Slot</th>
                <th style={{ padding: '1rem' }}>Status</th>
                <th style={{ padding: '1rem' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {allBookings.map((b) => (
                <tr key={b._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem' }}>{b.className}</td>
                  <td style={{ padding: '1rem' }}>{b.memberId?.name}</td>
                  <td style={{ padding: '1rem' }}>{b.trainerId?.name}</td>
                  <td style={{ padding: '1rem' }}>{b.date} ({b.timeSlot})</td>
                  <td style={{ padding: '1rem' }}>
                    <span className={`status-tag ${b.status}`}>{b.status}</span>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <select
                      className="form-control"
                      value={b.status}
                      onChange={(e) => handleStatusChange(b._id, e.target.value)}
                      style={{ padding: '0.3rem 0.5rem', width: 'auto' }}
                    >
                      <option value="booked">booked</option>
                      <option value="attended">attended</option>
                      <option value="cancelled">cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
