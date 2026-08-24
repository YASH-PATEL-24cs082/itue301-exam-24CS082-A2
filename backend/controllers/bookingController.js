const ClassBooking = require('../models/ClassBooking');

// POST /api/v1/bookings (Protected)
const createBooking = async (req, res, next) => {
  try {
    const { trainerId, className, date, timeSlot } = req.body;
    const memberId = req.member.id;

    const booking = await ClassBooking.create({
      memberId,
      trainerId,
      className,
      date,
      timeSlot,
      status: 'booked'
    });

    res.status(201).json({
      success: true,
      message: 'Class booking created successfully',
      data: booking
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/v1/bookings/my (Protected)
const getMyBookings = async (req, res, next) => {
  try {
    const memberId = req.member.id;

    const bookings = await ClassBooking.find({ memberId })
      .populate('memberId', 'name email')
      .populate('trainerId', 'name specialization');

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/v1/bookings/:id/status (Protected)
const updateBookingStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['booked', 'attended', 'cancelled'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Status must be booked, attended, or cancelled.'
      });
    }

    const booking = await ClassBooking.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    )
      .populate('memberId', 'name email')
      .populate('trainerId', 'name specialization');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Booking status updated successfully',
      data: booking
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  updateBookingStatus
};
