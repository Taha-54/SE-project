const bookingService = require('../services/bookingService');

async function create(req, res, next) {
  try {
    const booking = await bookingService.createBooking(req.user.id, req.body);
    res.status(201).json(booking);
  } catch (err) {
    if (err.message === 'Room not found' || err.message === 'Room is not available') {
      return res.status(400).json({ error: err.message });
    }
    next(err);
  }
}

async function myBookings(req, res, next) {
  try {
    const bookings = await bookingService.getBookingsByUser(req.user.id);
    res.json(bookings);
  } catch (err) {
    next(err);
  }
}

async function confirm(req, res, next) {
  try {
    const booking = await bookingService.confirmBooking(
      req.params.id,
      req.user.id
    );
    res.json(booking);
  } catch (err) {
    if (err.message === 'Booking not found' || err.message === 'Not authorized') {
      return res.status(400).json({ error: err.message });
    }
    next(err);
  }
}

module.exports = { create, myBookings, confirm };
