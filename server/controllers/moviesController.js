
const mongoose = require("mongoose");
const Movie = require("../models/Movie");

// 1. Get all movies
const getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find();

    // Debug information
    console.log("--------------------------------");
    console.log("Total movies fetched:", movies.length);
    console.log("Database:", mongoose.connection.name);
    console.log("MongoDB Host:", mongoose.connection.host);
    console.log("Collection:", Movie.collection.name);
    console.log("--------------------------------");

    res.status(200).json({
      success: true,
      count: movies.length,
      data: movies
    });
  } catch (error) {
    console.error("Get All Movies Error:", error.message);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 2. Get movie by ID
const getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found"
      });
    }

    res.status(200).json({
      success: true,
      data: movie
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid movie ID"
    });
  }
};

// 3. Search movies
const searchMovies = async (req, res) => {
  try {
    const search = req.query.title;

    if (!search) {
      return res.status(400).json({
        success: false,
        message: "Please provide a movie title"
      });
    }

    const results = await Movie.find({
      title: { $regex: search, $options: "i" }
    });

    res.status(200).json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 4. Filter movies by genre
const filterMoviesByGenre = async (req, res) => {
  try {
    const genre = req.query.genre;

    if (!genre) {
      return res.status(400).json({
        success: false,
        message: "Please provide a genre"
      });
    }

    const results = await Movie.find({
      genre: { $regex: genre, $options: "i" }
    });

    res.status(200).json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 5. Add movie
const addMovie = async (req, res) => {
  try {
    const newMovie = await Movie.create(req.body);

    res.status(201).json({
      success: true,
      message: "Movie added successfully",
      data: newMovie
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// 6. Update movie
const updateMovie = async (req, res) => {
  try {
    const updatedMovie = await Movie.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedMovie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Movie updated successfully",
      data: updatedMovie
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// 7. Delete movie
const deleteMovie = async (req, res) => {
  try {
    const deletedMovie = await Movie.findByIdAndDelete(
      req.params.id
    );

    if (!deletedMovie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Movie deleted successfully",
      data: deletedMovie
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid movie ID"
    });
  }
};

// 8. Add multiple movies
const addMultipleMovies = async (req, res) => {
  try {
    if (!Array.isArray(req.body) || req.body.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide a non-empty array of movies"
      });
    }

    const movies = await Movie.insertMany(req.body);

    res.status(201).json({
      success: true,
      message: "Movies added successfully",
      count: movies.length,
      data: movies
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getAllMovies,
  getMovieById,
  searchMovies,
  filterMoviesByGenre,
  addMultipleMovies,
  addMovie,
  updateMovie,
  deleteMovie
};
