
import { Link } from "react-router-dom";
import { Star, Clock } from "lucide-react";

function MovieCard({ movie }) {

  // Handle poster image paths
  const getPosterUrl = (poster) => {
    if (!poster) {
      return "/placeholder-poster.png";
    }

    // Already a complete URL
    if (poster.startsWith("http")) {
      return poster;
    }

    // Admin-uploaded posters
    if (poster.startsWith("/uploads/")) {
      return `http://localhost:5000${poster}`;
    }

    // Original posters stored in client/public
    return poster.startsWith("/")
      ? poster
      : `/${poster}`;
  };

  const posterUrl = getPosterUrl(movie.poster);

  return (
    <div className="movie-card">

      <Link to={`/movie/${movie._id}`}>
        <img
          src={posterUrl}
          alt={movie.title}
          className="movie-poster"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/placeholder-poster.png";
          }}
        />
      </Link>

      <div className="movie-info">

        <h3>{movie.title}</h3>

        <div className="movie-meta">
          <span>
            {Array.isArray(movie.genre)
              ? movie.genre.join(" • ")
              : movie.genre}
          </span>

          <span>{movie.language}</span>
        </div>

        <div className="movie-meta">
          <span>
            <Clock size={13} />
            {" "}{movie.duration}
          </span>
        </div>

        <div className="movie-bottom">

          <span className="rating">
            <Star size={15} fill="currentColor" />
            {movie.rating}
          </span>

          <Link
            to={`/movie/${movie._id}`}
            className="book-btn"
          >
            Book Now
          </Link>

        </div>
      </div>
    </div>
  );
}

export default MovieCard;
