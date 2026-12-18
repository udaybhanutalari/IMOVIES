
import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

import MovieCard from "../components/MovieCard";

function Home() {
  const navigate = useNavigate();

  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("imoviesUser")) || null;
    } catch {
      return null;
    }
  });

  // Fetch all movies from backend
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:5000/api/movies"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch movies");
        }

        const result = await response.json();

        console.log("Movies received by frontend:", result.data);
        console.log("Total movies received:", result.data?.length);

        if (!Array.isArray(result.data)) {
          throw new Error("Invalid movie data received from server");
        }

        setMovies(result.data);

      } catch (err) {
        console.error("Movie Fetch Error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("imoviesToken");
    localStorage.removeItem("imoviesUser");
    setUser(null);
    navigate("/");
  };

  // Search and genre filtering
  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = (movie.title || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const movieGenres = Array.isArray(movie.genre)
      ? movie.genre
      : [movie.genre || ""];

    const matchesGenre =
      genre === "All" ||
      movieGenres.some(
        (item) => item.toLowerCase() === genre.toLowerCase()
      );

    return matchesSearch && matchesGenre;
  });

  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">
          i<span className="red">MOVIES</span>
        </h2>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="#movies">Movies</a>
          <a href="#about">About</a>
        </div>

        {/* Navbar Search Bar */}
        <div className="navbar-search">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Navbar Actions */}
        <div className="nav-actions">
          {user ? (
            <>
              <span className="user-name">
                Hi, {user.name}
              </span>

              {user.role === "admin" && (
                <button
                  className="login-btn"
                  onClick={() => navigate("/admin")}
                >
                  Admin Dashboard
                </button>
              )}

              <button
                className="login-btn"
                onClick={() => navigate("/my-bookings")}
              >
                My Bookings
              </button>

              <button
                className="login-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <button
              className="login-btn"
              onClick={() => navigate("/login")}
            >
              Sign In
            </button>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">WELCOME TO IMOVIES</p>

          <h1>
            Movies Are Better
            <br />
            <span>On The Big Screen.</span>
          </h1>

          <p>
            Discover your favourite movies,
            choose your seats and book your
            tickets with just a few clicks.
          </p>

          <a href="#movies" className="hero-btn">
            Explore Movies
          </a>
        </div>
      </section>

      {/* Movies Section */}
      <section className="movies-section" id="movies">

        <div className="section-heading">
          <div>
            <p className="section-tag">
              EXPLORE OUR COLLECTION
            </p>
            <h2>Popular Movies</h2>
          </div>
        </div>

        {/* Genre Filter */}
        <div className="movie-controls">
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            <option value="All">All Genres</option>
            <option value="Action">Action</option>
            <option value="Sci-Fi">Sci-Fi</option>
            <option value="Drama">Drama</option>
            <option value="Adventure">Adventure</option>
            <option value="Thriller">Thriller</option>
            <option value="Fantasy">Fantasy</option>
            <option value="Romance">Romance</option>
            <option value="Comedy">Comedy</option>
          </select>
        </div>

        {/* Movie Grid */}
        <div className="movie-grid">

          {loading ? (
            <p>Loading movies...</p>

          ) : error ? (
            <p className="no-results">
              Error: {error}
            </p>

          ) : filteredMovies.length > 0 ? (
            filteredMovies.map((movie) => (
              <MovieCard
                key={movie._id}
                movie={movie}
              />
            ))

          ) : (
            <p className="no-results">
              No movies found!
            </p>
          )}

        </div>
      </section>
    </div>
  );
}

export default Home;
