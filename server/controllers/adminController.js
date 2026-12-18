
const User = require("../models/User");
const Movie = require("../models/Movie");
const Booking = require("../models/Booking");

// Get admin dashboard statistics
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({
      role: "customer"
    });

    const totalMovies = await Movie.countDocuments();

    const totalBookings = await Booking.countDocuments();

    const confirmedBookings = await Booking.countDocuments({
      status: "Confirmed"
    });

    const cancelledBookings = await Booking.countDocuments({
      status: "Cancelled"
    });

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalMovies,
        totalBookings,
        confirmedBookings,
        cancelledBookings
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getDashboardStats
};
