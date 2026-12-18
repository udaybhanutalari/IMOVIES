
const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    // 1. Basic Information
    title: {
      type: String,
      required: true
    },
    genre: {
      type: [String],
      required: true
    },
    language: {
      type: String,
      required: true
    },

    // 2. Movie Information
    rating: {
      type: Number,
      default: 0
    },
    duration: {
      type: String,
      required: true
    },
    releaseDate: {
      type: String,
      default: "TBA"
    },
    certificate: {
      type: String,
      default: "TBA"
    },

    // 3. Cast and Production
    director: {
      type: String,
      default: "TBA"
    },
    cast: {
      type: [String],
      default: []
    },
    production: {
      type: String,
      default: "TBA"
    },

    // 4. Booking Information
    price: {
      type: Number,
      required: true
    },
    poster: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

const Movie = mongoose.model("Movie", movieSchema);

module.exports = Movie;
