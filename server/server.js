
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));

// Connect MongoDB
connectDB();

// Movie routes
const movieRoutes = require("./routes/movieRoutes");
app.use("/api/movies", movieRoutes);

const bookingRoutes = require("./routes/bookingRoutes");
app.use("/api/bookings", bookingRoutes);

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const adminRoutes = require("./routes/adminRoutes");
app.use("/api/admin", adminRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to IMovies Backend API!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`IMovies server running on port ${PORT}`);
});
