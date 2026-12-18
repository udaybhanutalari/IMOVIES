
const crypto = require("crypto");
const Booking = require("../models/Booking");

// Create a new booking after demo payment
const createBooking = async (req, res) => {
  try {

    // Allow only normal users to book tickets
    if (!req.user || req.user.role !== "customer") {
      return res.status(403).json({
        success: false,
        message: "Only normal users can book tickets"
      });
    }

    const {
      bookingId,
      movieId,
      movieTitle,
      city,
      date,
      theatreShow,
      selectedSeats,
      totalAmount,
      paymentMethod
    } = req.body;

    if (
      !bookingId ||
      !movieId ||
      !movieTitle ||
      !city ||
      !date ||
      !theatreShow ||
      !Array.isArray(selectedSeats) ||
      selectedSeats.length === 0 ||
      totalAmount == null ||
      !paymentMethod
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all booking and payment details"
      });
    }

    const validMethods = ["UPI", "CARD", "NET_BANKING"];

    if (!validMethods.includes(paymentMethod)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment method"
      });
    }

    const paymentId = `DEMO-${crypto.randomUUID()}`;

    const booking = await Booking.create({
      bookingId,
      user: req.user.id,
      movie: movieId,
      movieTitle,
      city,
      date,
      theatreShow,
      selectedSeats,
      totalAmount,
      paymentId,
      paymentMethod,
      paymentStatus: "SUCCESS",
      status: "Confirmed"
    });

    res.status(201).json({
      success: true,
      message: "Demo payment successful. Booking confirmed!",
      data: booking
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get bookings of logged-in user
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user.id
    })
      .populate("movie", "title poster")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get booking by ID
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      bookingId: req.params.id,
      user: req.user.id
    }).populate("movie", "title poster");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    res.status(200).json({
      success: true,
      data: booking
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Cancel booking
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      bookingId: req.params.id,
      user: req.user.id
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    if (booking.status === "Cancelled") {
      return res.status(400).json({
        success: false,
        message: "This booking is already cancelled"
      });
    }

    booking.status = "Cancelled";
    await booking.save();

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      data: booking
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createBooking,
  getAllBookings,
  getBookingById,
  cancelBooking
};
