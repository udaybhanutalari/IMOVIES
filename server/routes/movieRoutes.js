
const express = require("express");
const router = express.Router();

const {
  getAllMovies,
  getMovieById,
  searchMovies,
  filterMoviesByGenre,
  addMovie,
  addMultipleMovies,
  updateMovie,
  deleteMovie
} = require("../controllers/moviesController");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Public routes
router.get("/", getAllMovies);
router.get("/search", searchMovies);
router.get("/filter", filterMoviesByGenre);
router.get("/:id", getMovieById);

// Admin-only poster upload route
router.post(
  "/upload",
  protect,
  admin,
  upload.single("poster"),
  (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Please select a poster image."
        });
      }

      const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

      res.status(200).json({
        success: true,
        message: "Poster uploaded successfully!",
        imageUrl
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

// Admin-only movie management routes
router.post("/", protect, admin, addMovie);
router.post("/bulk", protect, admin, addMultipleMovies);
router.put("/:id", protect, admin, updateMovie);
router.delete("/:id", protect, admin, deleteMovie);

module.exports = router;