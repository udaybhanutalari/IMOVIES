
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function MyBookings() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem("imoviesToken");

        const response = await fetch(
          "http://localhost:5000/api/bookings",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Failed to fetch bookings"
          );
        }

        setBookings(result.data);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  // Cancel booking
  const handleCancelBooking = async (bookingId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    try {
      setCancellingId(bookingId);
      setError("");

      const token = localStorage.getItem("imoviesToken");

      const response = await fetch(
        `http://localhost:5000/api/bookings/${bookingId}/cancel`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to cancel booking"
        );
      }

      setBookings((prevBookings) =>
        prevBookings.map((booking) =>
          booking.bookingId === bookingId
            ? { ...booking, status: "Cancelled" }
            : booking
        )
      );

      alert("Your booking has been cancelled successfully!");

    } catch (error) {
      setError(error.message);
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) {
    return (
      <div className="my-bookings-page">
        <h2>Loading your bookings...</h2>
      </div>
    );
  }

  return (
    <div className="my-bookings-page">

      <button
        className="back-link"
        onClick={() => navigate("/")}
      >
        ← Back to Home
      </button>

      <div className="bookings-heading">
        <p className="section-tag">YOUR MOVIE JOURNEY</p>
        <h1>My Bookings</h1>
        <p>View all your movie ticket bookings here.</p>
      </div>

      {error && (
        <p className="error-message">{error}</p>
      )}

      {!error && bookings.length === 0 && (
        <div className="no-bookings">
          <h2>No Bookings Yet</h2>
          <p>You haven't booked any movie tickets yet.</p>

          <button
            className="hero-btn"
            onClick={() => navigate("/")}
          >
            Explore Movies
          </button>
        </div>
      )}

      <div className="bookings-list">
        {bookings.map((booking) => (
          <div className="booking-card" key={booking._id}>

            <div className="booking-poster">
              <img
                src={
                  booking.movie?.poster ||
                  "/placeholder-poster.png"
                }
                alt={booking.movieTitle}
              />
            </div>

            <div className="booking-details">

              <div className="booking-title-row">
                <h2>{booking.movieTitle}</h2>

                <span className={`booking-status ${
                  booking.status === "Confirmed"
                    ? "confirmed"
                    : "cancelled"
                }`}>
                  {booking.status}
                </span>
              </div>

              <p>
                <strong>Booking ID:</strong> {booking.bookingId}
              </p>

              <p>
                <strong>Theatre & Show:</strong> {booking.theatreShow}
              </p>

              <p>
                <strong>City:</strong> {booking.city}
              </p>

              <p>
                <strong>Date:</strong> {booking.date}
              </p>

              <p>
                <strong>Seats:</strong>{" "}
                {booking.selectedSeats.join(", ")}
              </p>

              <div className="booking-total">
                <span>Total Amount</span>
                <h2>₹{booking.totalAmount}</h2>
              </div>

              {/* Booking Actions */}
              <div className="booking-actions">

                <button
                  className="view-ticket-btn"
                  onClick={() =>
                    navigate(`/booking/${booking.bookingId}`)
                  }
                >
                  View Ticket
                </button>

                {booking.status === "Confirmed" && (
                  <button
                    className="cancel-booking-btn"
                    onClick={() =>
                      handleCancelBooking(booking.bookingId)
                    }
                    disabled={cancellingId !== null}
                  >
                    {cancellingId === booking.bookingId
                      ? "Cancelling..."
                      : "Cancel Booking"}
                  </button>
                )}

              </div>

            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default MyBookings;
