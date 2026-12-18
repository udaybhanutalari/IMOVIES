
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function BookingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const token = localStorage.getItem("imoviesToken");

        const response = await fetch(
          `http://localhost:5000/api/bookings/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Unable to load booking details"
          );
        }

        setBooking(result.data);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [id]);

  if (loading) {
    return (
      <div className="booking-details-page">
        <h2>Loading your ticket...</h2>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="booking-details-page">
        <h2>{error || "Booking not found"}</h2>
        <button onClick={() => navigate("/my-bookings")}>
          Back to My Bookings
        </button>
      </div>
    );
  }

  return (
    <div className="booking-details-page">

      <button
        className="back-link"
        onClick={() => navigate("/my-bookings")}
      >
        ← Back to My Bookings
      </button>

      <div className="digital-ticket">

        <div className="ticket-heading">
          <h1>iMOVIES</h1>
          <p>YOUR DIGITAL MOVIE TICKET</p>
        </div>

        <div className="ticket-movie">
          <img
            src={
              booking.movie?.poster ||
              "/placeholder-poster.png"
            }
            alt={booking.movieTitle}
          />

          <div>
            <h2>{booking.movieTitle}</h2>

            <span className={`booking-status ${
              booking.status === "Confirmed"
                ? "confirmed"
                : "cancelled"
            }`}>
              {booking.status}
            </span>
          </div>
        </div>

        <div className="ticket-divider"></div>

        <div className="ticket-info">

          <div>
            <span>BOOKING ID</span>
            <strong>{booking.bookingId}</strong>
          </div>

          <div>
            <span>THEATRE & SHOW</span>
            <strong>{booking.theatreShow}</strong>
          </div>

          <div>
            <span>CITY</span>
            <strong>{booking.city}</strong>
          </div>

          <div>
            <span>DATE</span>
            <strong>{booking.date}</strong>
          </div>

          <div>
            <span>SEATS</span>
            <strong>{booking.selectedSeats.join(", ")}</strong>
          </div>

          <div>
            <span>TOTAL AMOUNT</span>
            <strong>₹{booking.totalAmount}</strong>
          </div>

        </div>

        <div className="ticket-divider"></div>

        <div className="ticket-footer">
          <h3>Enjoy Your Movie!</h3>
          <p>Thank you for booking with iMOVIES.</p>
        </div>

      </div>

    </div>
  );
}

export default BookingDetails;
