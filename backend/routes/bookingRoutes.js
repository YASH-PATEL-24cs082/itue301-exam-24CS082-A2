const express = require('express');
const router = express.Router();
const authGuard = require('../middleware/authGuard');
const {
  createBooking,
  getMyBookings,
  updateBookingStatus
} = require('../controllers/bookingController');

// All booking routes require authorization
router.use(authGuard);

// POST /api/v1/bookings
router.post('/', createBooking);

// GET /api/v1/bookings/my
router.get('/my', getMyBookings);

// PATCH /api/v1/bookings/:id/status
router.patch('/:id/status', updateBookingStatus);

module.exports = router;
