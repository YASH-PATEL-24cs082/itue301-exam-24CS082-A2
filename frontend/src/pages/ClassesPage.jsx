import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import TrainerCard from '../components/TrainerCard';
import { AuthContext } from '../context/AuthContext';

const ClassesPage = () => {
  // Task 4 States: trainers, loading, error
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Client-side search state
  const [searchQuery, setSearchQuery] = useState('');

  // Task 2 Form States: trainerId, className, date, timeSlot
  const [selectedTrainerId, setSelectedTrainerId] = useState('');
  const [className, setClassName] = useState('CrossFit Power Hour');
  const [date, setDate] = useState('2026-08-25');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('09:00 AM - 10:00 AM');

  const [bookingSuccess, setBookingSuccess] = useState('');
  const [bookingError, setBookingError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { token } = useContext(AuthContext);

  // Task 4: Fetch trainers on component mount using useEffect
  useEffect(() => {
    const fetchTrainers = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get('http://localhost:5000/api/v1/trainers');
        if (response.data.success) {
          setTrainers(response.data.data);
          if (response.data.data.length > 0) {
            setSelectedTrainerId(response.data.data[0]._id);
          }
        }
      } catch (err) {
        console.error('API request error:', err);
        setError('Failed to fetch trainers from server. Showing fallback data for demonstration.');
        // Fallback trainer dataset for UI preview if server is disconnected
        const fallbackTrainers = [
          { _id: '65f1a2b3c4d5e6f7a8b9c001', name: 'Alex Rivera', specialization: 'CrossFit & HIIT', available: true },
          { _id: '65f1a2b3c4d5e6f7a8b9c002', name: 'Elena Rostova', specialization: 'Yoga & Pilates', available: true },
          { _id: '65f1a2b3c4d5e6f7a8b9c003', name: 'Marcus Vance', specialization: 'Heavy Weightlifting', available: false },
          { _id: '65f1a2b3c4d5e6f7a8b9c004', name: 'Sarah Chen', specialization: 'Cardio & Endurance', available: true }
        ];
        setTrainers(fallbackTrainers);
        setSelectedTrainerId(fallbackTrainers[0]._id);
      } finally {
        setLoading(false);
      }
    };

    fetchTrainers();
  }, []);

  // Task 4: Client-side filter by specialization using .filter()
  const filteredTrainers = trainers.filter((trainer) =>
    trainer.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
    trainer.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Selected trainer details derived for dynamic state display
  const currentSelectedTrainerObj = trainers.find(t => t._id === selectedTrainerId);

  // Form submission (Task 5: POST /api/v1/bookings)
  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingSuccess('');
    setBookingError('');
    setSubmitting(true);

    try {
      const response = await axios.post(
        'http://localhost:5000/api/v1/bookings',
        {
          trainerId: selectedTrainerId,
          className,
          date,
          timeSlot: selectedTimeSlot
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      if (response.data.success) {
        setBookingSuccess(`Booking created successfully! Class ID: ${response.data.data._id}`);
      }
    } catch (err) {
      console.error('Booking creation error:', err);
      const errMsg = err.response?.data?.errors?.join(', ') || err.response?.data?.message || 'Failed to submit booking.';
      setBookingError(errMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <h1 className="page-title">Available Trainer-Led Classes</h1>

      {/* Task 4: Client-side search input */}
      <div className="search-container">
        <input
          type="text"
          className="form-control search-input"
          placeholder="🔍 Search trainers by specialization..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Task 4: Render Loading State */}
      {loading && (
        <div className="loading-box">
          <p>⌛ Loading trainers schedule...</p>
        </div>
      )}

      {/* Task 4: Render Error State */}
      {error && <div className="error-alert">{error}</div>}

      {/* Task 4 & Task 1: Render Trainer Cards Grid */}
      {!loading && (
        <div className="trainers-grid">
          {filteredTrainers.map((trainer) => (
            <TrainerCard
              key={trainer._id}
              name={trainer.name}
              specialization={trainer.specialization}
              available={trainer.available}
            />
          ))}
        </div>
      )}

      {/* Task 2: Class Booking Form */}
      <div className="booking-section">
        <h2 style={{ marginBottom: '1rem' }}>Reserve a Trainer Class</h2>

        {bookingSuccess && <div className="success-alert">{bookingSuccess}</div>}
        {bookingError && <div className="error-alert">{bookingError}</div>}

        {/* Dynamic preview of useState values */}
        <div className="preview-box">
          <p>
            <strong>Live Form Selection:</strong> Trainer:{' '}
            <span>{currentSelectedTrainerObj ? currentSelectedTrainerObj.name : 'None'}</span> | Time Slot:{' '}
            <span>{selectedTimeSlot}</span> | Date: <span>{date}</span>
          </p>
        </div>

        <form onSubmit={handleBookingSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            <div className="form-group">
              <label htmlFor="trainer-select">Select Trainer</label>
              <select
                id="trainer-select"
                className="form-control"
                value={selectedTrainerId}
                onChange={(e) => setSelectedTrainerId(e.target.value)}
                required
              >
                {trainers.map((trainer) => (
                  <option key={trainer._id} value={trainer._id}>
                    {trainer.name} ({trainer.specialization}) {trainer.available ? '' : '[Fully Booked]'}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="class-name">Class Name</label>
              <input
                id="class-name"
                type="text"
                className="form-control"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="booking-date">Date</label>
              <input
                id="booking-date"
                type="date"
                className="form-control"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="timeslot-select">Time Slot</label>
              <select
                id="timeslot-select"
                className="form-control"
                value={selectedTimeSlot}
                onChange={(e) => setSelectedTimeSlot(e.target.value)}
                required
              >
                <option value="07:00 AM - 08:00 AM">07:00 AM - 08:00 AM</option>
                <option value="09:00 AM - 10:00 AM">09:00 AM - 10:00 AM</option>
                <option value="05:00 PM - 06:00 PM">05:00 PM - 06:00 PM</option>
                <option value="07:00 PM - 08:00 PM">07:00 PM - 08:00 PM</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }} disabled={submitting}>
            {submitting ? 'Submitting Reservation...' : 'Confirm Class Booking'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ClassesPage;
