import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { token, member } = useContext(AuthContext);

  useEffect(() => {
    const fetchMyBookings = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get('http://localhost:5000/api/v1/bookings/my', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (response.data.success) {
          setBookings(response.data.data);
        }
      } catch (err) {
        console.error('Fetch bookings error:', err);
        setError('Could not fetch bookings from server. Showing sample reservation.');
        setBookings([
          {
            _id: '65f1b2c3d4e5f6a7b8c9d0e1',
            className: 'CrossFit Power Hour',
            date: '2026-08-25',
            timeSlot: '09:00 AM - 10:00 AM',
            status: 'booked',
            memberId: { name: member?.name || 'John Doe', email: member?.email || 'john@example.com' },
            trainerId: { name: 'Alex Rivera', specialization: 'CrossFit & HIIT' }
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchMyBookings();
    }
  }, [token, member]);

  return (
    <div className="container">
      <h1 className="page-title">My Reserved Class Bookings</h1>

      {loading && (
        <div className="loading-box">
          <p>⌛ Loading your reservations...</p>
        </div>
      )}

      {error && <div className="error-alert">{error}</div>}

      {!loading && bookings.length === 0 && (
        <div className="preview-box">
          <p>No class bookings found. Head to the Classes page to reserve your spot!</p>
        </div>
      )}

      {!loading && bookings.length > 0 && (
        <div className="bookings-grid">
          {bookings.map((booking) => (
            <div key={booking._id} className="booking-card">
              <div className="booking-header">
                <h3>{booking.className}</h3>
                <span className={`status-tag ${booking.status}`}>{booking.status}</span>
              </div>
              <p><strong>Trainer:</strong> {booking.trainerId?.name || 'N/A'} ({booking.trainerId?.specialization})</p>
              <p><strong>Member:</strong> {booking.memberId?.name || 'N/A'} ({booking.memberId?.email})</p>
              <p><strong>Date:</strong> {booking.date}</p>
              <p><strong>Time Slot:</strong> {booking.timeSlot}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookingsPage;
