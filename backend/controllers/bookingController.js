const Booking = require('../models/Booking');

// @desc    Create new booking
// @route   POST /api/bookings
const createBooking = async (req, res) => {
    const { listing, checkIn, checkOut, guests, totalPrice } = req.body;

    // Check for double booking
    const existingBooking = await Booking.findOne({
        listing,
        $or: [
            { checkIn: { $lt: checkOut, $gte: checkIn } },
            { checkOut: { $gt: checkIn, $lte: checkOut } }
        ],
        status: { $ne: 'Cancelled' }
    });

    if (existingBooking) {
        res.status(400);
        throw new Error('Dates are already booked');
    }

    const booking = new Booking({
        user: req.user._id,
        listing,
        checkIn,
        checkOut,
        guests,
        totalPrice,
        paymentId: 'mock_payment_' + Date.now() // Mock payment
    });

    const createdBooking = await booking.save();
    res.status(201).json(createdBooking);
};

// @desc    Get user bookings
// @route   GET /api/bookings/my-trips
const getMyBookings = async (req, res) => {
    const bookings = await Booking.find({ user: req.user._id }).populate('listing');
    res.json(bookings);
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
const cancelBooking = async (req, res) => {
    const booking = await Booking.findById(req.params.id);

    if (booking) {
        if (booking.user.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('Not authorized to cancel this booking');
        }
        booking.status = 'Cancelled';
        await booking.save();
        res.json({ message: 'Booking cancelled' });
    } else {
        res.status(404);
        throw new Error('Booking not found');
    }
};

module.exports = { createBooking, getMyBookings, cancelBooking };
