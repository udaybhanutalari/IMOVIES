
import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Star,
  Clock,
  ArrowLeft
} from "lucide-react";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [user] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("imoviesUser")) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:5000/api/movies/${id}`
        );

        if (!response.ok) {
          throw new Error("Movie not found");
        }

        const result = await response.json();

        if (!result.success || !result.data) {
          throw new Error("Movie not found");
        }

        setMovie(result.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  const getPosterUrl = (poster) => {
    if (!poster) return "/placeholder-poster.png";

    if (poster.startsWith("http")) {
      return poster;
    }

    if (poster.startsWith("/uploads/")) {
      return `http://localhost:5000${poster}`;
    }

    return poster.startsWith("/") ? poster : `/${poster}`;
  };

  if (loading) {
    return (
      <div className="placeholder-page">
        Loading movie details...
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="placeholder-page">
        <h1>Movie Not Found</h1>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  const genres = Array.isArray(movie.genre)
    ? movie.genre
    : movie.genre
      ? [movie.genre]
      : [];

  const cast = Array.isArray(movie.cast)
    ? movie.cast.join(", ")
    : movie.cast || "Not Available";

  return (
    <div className="movie-details-page">

      <Link to="/" className="back-link">
        <ArrowLeft size={18} />
        Back to Movies
      </Link>

      <div className="details-container">

        <img
          src={getPosterUrl(movie.poster)}
          alt={movie.title}
          className="details-poster"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/placeholder-poster.png";
          }}
        />

        <div className="details-content">

          <p className="section-tag">
            NOW SHOWING
          </p>

          <h1>{movie.title}</h1>

          <div className="details-meta">
            <span>
              <Star size={17} />
              {movie.rating}
            </span>

            <span>
              <Clock size={17} />
              {movie.duration}
            </span>

            <span>{movie.language}</span>
          </div>

          <div className="genre-tags">
            {genres.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <h3>About the Movie</h3>

          <p className="details-description">
            {movie.description ||
              "Movie details and story information."}
          </p>

          <div className="movie-extra-info">

            <div>
              <strong>Genres</strong>
              <span>{genres.join(", ") || "Not Available"}</span>
            </div>

            <div>
              <strong>Director</strong>
              <span>{movie.director || "Not Available"}</span>
            </div>

            <div>
              <strong>Cast & Crew</strong>
              <span>{cast}</span>
            </div>

            <div>
              <strong>Release Date</strong>
              <span>{movie.releaseDate || "Not Available"}</span>
            </div>

            <div>
              <strong>Language</strong>
              <span>{movie.language || "Not Available"}</span>
            </div>

            <div>
              <strong>Duration</strong>
              <span>{movie.duration || "Not Available"}</span>
            </div>

            <div>
              <strong>Certificate</strong>
              <span>{movie.certificate || "Not Available"}</span>
            </div>

            <div>
              <strong>Production Company</strong>
              <span>{movie.production || "Not Available"}</span>
            </div>

            <div>
              <strong>Ticket Price</strong>
              <span>₹{movie.price}</span>
            </div>

          </div>

          {user?.role === "customer" && (
            <button
              className="hero-btn"
              onClick={() => navigate(`/shows/${movie._id}`)}
            >
              Book Tickets
            </button>
          )}

          {user?.role !== "customer" && (
            <p className="booking-restriction">
              Please login with a user account to book tickets.
            </p>
          )}

        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
