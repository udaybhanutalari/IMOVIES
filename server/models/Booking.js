
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      required: true,
      unique: true
    },

    // Registered user
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    movie: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Movie",
      required: true
    },

    movieTitle: {
      type: String,
      required: true
    },

    city: {
      type: String,
      required: true
    },

    date: {
      type: String,
      required: true
    },

    theatreShow: {
      type: String,
      required: true
    },

    selectedSeats: {
      type: [String],
      required: true
    },

    totalAmount: {
      type: Number,
      required: true
    },

    // Payment Details
    paymentId: {
      type: String,
      required: true
    },

    paymentMethod: {
      type: String,
      enum: ["UPI", "CARD", "NET_BANKING"],
      required: true
    },

    paymentStatus: {
      type: String,
      enum: ["SUCCESS", "FAILED"],
      default: "SUCCESS"
    },

    // Booking Status
    status: {
      type: String,
      enum: ["Confirmed", "Cancelled"],
      default: "Confirmed"
    }
  },
  {
    timestamps: true
  }
);

const Booking = mongoose.model("Booking", bookingSchema);

module.exports = Booking;
