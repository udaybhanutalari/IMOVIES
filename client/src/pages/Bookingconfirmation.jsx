
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  CheckCircle,
  Ticket,
  Home,
  Calendar,
  MapPin,
  Clock,
  Armchair,
  Film
} from "lucide-react";

function BookingConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state;

  const [movie, setMovie] = useState(null);

  useEffect(() => {
    if (!booking?.movieId) return;

    const fetchMovie = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/movies/${booking.movieId}`
        );

        if (!response.ok) return;

        const result = await response.json();

        if (result.success && result.data) {
          setMovie(result.data);
        }
      } catch (error) {
        console.error("Error fetching movie:", error);
      }
    };

    fetchMovie();
  }, [booking?.movieId]);

  const getPosterUrl = (poster) => {
    if (!poster) return "/placeholder-poster.png";

    if (poster.startsWith("http")) return poster;

    if (poster.startsWith("/uploads/")) {
      return `http://localhost:5000${poster}`;
    }

    return poster.startsWith("/") ? poster : `/${poster}`;
  };

  if (!booking) {
    return (
      <div className="confirmation-page">
        <div className="confirmation-card">
          <h2>Booking details not found</h2>
          <p>Please complete your booking first.</p>

          <button
            className="hero-btn"
            onClick={() => navigate("/")}
          >
            <Home size={18} />
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const seats = Array.isArray(booking.selectedSeats)
    ? booking.selectedSeats
    : [];

  return (
    <div className="confirmation-page">

      <div className="confirmation-card">

        {/* SUCCESS HEADER */}

        <div className="confirmation-success">
          <CheckCircle size={68} className="success-icon" />

          <p className="section-tag">IMOVIES EXPERIENCE</p>

          <h1>Booking Confirmed!</h1>

          <p className="confirmation-message">
            Your tickets have been successfully booked.
          </p>
        </div>

        {/* MOVIE INFORMATION */}

        {movie && (
          <div className="confirmation-movie">

            <img
              src={getPosterUrl(movie.poster)}
              alt={movie.title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/placeholder-poster.png";
              }}
            />

            <div className="confirmation-movie-info">
              <span className="confirmation-label">
                YOUR MOVIE
              </span>

              <h2>{movie.title}</h2>

              <p>
                <Film size={15} />
                {movie.language}
              </p>

              <p>
                <Clock size={15} />
                {movie.duration}
              </p>
            </div>

          </div>
        )}

        {/* BOOKING ID */}

        <div className="confirmation-booking-id">
          <div>
            <span>BOOKING ID</span>
            <h3>{booking.bookingId || "Not Available"}</h3>
          </div>

          <Ticket size={28} />
        </div>

        {/* TICKET DETAILS */}

        <div className="ticket-details">

          <h3 className="ticket-details-heading">
            Booking Details
          </h3>

          <div className="ticket-detail-row">
            <div>
              <MapPin size={17} />
              <span>City</span>
            </div>

            <strong>{booking.city}</strong>
          </div>

          <div className="ticket-detail-row">
            <div>
              <Calendar size={17} />
              <span>Date</span>
            </div>

            <strong>{booking.date}</strong>
          </div>

          <div className="ticket-detail-row">
            <div>
              <Film size={17} />
              <span>Theatre & Show</span>
            </div>

            <strong>{booking.theatreShow}</strong>
          </div>

          <div className="ticket-detail-row">
            <div>
              <Armchair size={17} />
              <span>Selected Seats</span>
            </div>

            <strong>
              {seats.length > 0 ? seats.join(", ") : "Not Available"}
            </strong>
          </div>

          <div className="ticket-detail-row total-row">
            <span>Total Amount</span>
            <strong>₹{booking.totalAmount ?? 0}</strong>
          </div>

        </div>

        {/* CONFIRMATION NOTE */}

        <div className="confirmation-note">
          <Ticket size={20} />

          <p>
            Please keep your booking ID for future reference.
          </p>
        </div>

        {/* HOME BUTTON */}

        <button
          className="hero-btn confirmation-home-btn"
          onClick={() => navigate("/")}
        >
          <Home size={18} />
          Back to Home
        </button>

      </div>

    </div>
  );
}

export default BookingConfirmation;
