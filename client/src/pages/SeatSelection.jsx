
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Armchair,
  Ticket,
  CreditCard
} from "lucide-react";

function SeatSelection() {
  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state;

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!booking) {
    return (
      <div className="seat-page seat-error-page">
        <h2>Booking details not found</h2>
        <p>Please select a movie and show first.</p>
        <button
          className="hero-btn"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>
      </div>
    );
  }

  const rows = ["A", "B", "C", "D", "E", "F", "G", "H"];

  const bookedSeats = [
    "A3", "A4", "B6", "C2", "C7",
    "D5", "E4", "F8", "G3"
  ];

  const getSeatType = (row) => {
    if (["A", "B"].includes(row)) return "platinum";
    if (["C", "D"].includes(row)) return "gold";
    if (["E", "F", "G", "H"].includes(row)) return "silver";

    return "unknown";
  };

  const getPrice = (type) => {
    switch (type) {
      case "platinum":
        return 300;
      case "gold":
        return 220;
      case "silver":
        return 150;
      default:
        return 0;
    }
  };

  const toggleSeat = (seatId) => {
    if (bookedSeats.includes(seatId) || loading) return;

    setSelectedSeats((previous) =>
      previous.includes(seatId)
        ? previous.filter((seat) => seat !== seatId)
        : [...previous, seatId]
    );

    setError("");
  };

  const totalAmount = selectedSeats.reduce((total, seatId) => {
    const row = seatId.charAt(0);
    return total + getPrice(getSeatType(row));
  }, 0);

  const handleProceedToPayment = () => {
    if (selectedSeats.length === 0) {
      setError("Please select at least one seat.");
      return;
    }

    const token = localStorage.getItem("imoviesToken");

    if (!token) {
      navigate("/login", {
        state: { from: location }
      });
      return;
    }

    const paymentData = {
      movieId: booking.movieId,
      movieTitle: booking.movieTitle,
      city: booking.city,
      date: booking.date,
      theatreShow: booking.theatreShow,
      selectedSeats,
      totalAmount
    };

    navigate("/payment", {
      state: paymentData
    });
  };

  return (
    <div className="seat-page">

      <div className="seat-container">

        <button
          className="back-link"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={18} />
          Back to Shows
        </button>

        <div className="seat-heading">
          <p className="section-tag">IMOVIES EXPERIENCE</p>
          <h1>Choose Your Seats</h1>
          <h2>{booking.movieTitle}</h2>

          <div className="seat-booking-details">
            <span>{booking.city}</span>
            <span>{booking.date}</span>
            <span>{booking.theatreShow}</span>
          </div>
        </div>

        <div className="screen-container">
          <div className="cinema-screen"></div>
          <p>SCREEN THIS WAY</p>
        </div>

        <div className="seat-layout">
          {rows.map((row) => (
            <div className="seat-row" key={row}>

              <span className="row-label">{row}</span>

              {Array.from({ length: 10 }, (_, index) => {
                const seatId = `${row}${index + 1}`;
                const type = getSeatType(row);
                const isBooked = bookedSeats.includes(seatId);
                const isSelected = selectedSeats.includes(seatId);

                return (
                  <button
                    key={seatId}
                    disabled={isBooked || loading}
                    className={`seat ${type} ${
                      isBooked ? "booked" : ""
                    } ${isSelected ? "selected" : ""}`}
                    onClick={() => toggleSeat(seatId)}
                    title={`${seatId} - ₹${getPrice(type)}`}
                    aria-label={`Seat ${seatId}, ${
                      isBooked
                        ? "booked"
                        : isSelected
                        ? "selected"
                        : "available"
                    }`}
                  >
                    {index + 1}
                  </button>
                );
              })}

              <span className="row-label">{row}</span>

            </div>
          ))}
        </div>

        <div className="seat-legend">
          <span>
            <i className="legend-box available"></i>
            Available
          </span>

          <span>
            <i className="legend-box selected"></i>
            Selected
          </span>

          <span>
            <i className="legend-box booked"></i>
            Booked
          </span>
        </div>

        <div className="price-legend">
          <div>
            <span className="price-dot platinum-dot"></span>
            <p>Platinum</p>
            <strong>₹300</strong>
          </div>

          <div>
            <span className="price-dot gold-dot"></span>
            <p>Gold</p>
            <strong>₹220</strong>
          </div>

          <div>
            <span className="price-dot silver-dot"></span>
            <p>Silver</p>
            <strong>₹150</strong>
          </div>
        </div>

        <div className="seat-summary">

          <div className="summary-seats">
            <div className="summary-title">
              <Armchair size={19} />
              <strong>Selected Seats</strong>
            </div>

            <p>
              {selectedSeats.length > 0
                ? selectedSeats.join(", ")
                : "No seats selected"}
            </p>

            <span>{selectedSeats.length} Seat(s)</span>
          </div>

          <div className="summary-total">
            <strong>Total Amount</strong>
            <h2>₹{totalAmount}</h2>
          </div>

        </div>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <div className="seat-confirm-section">
          <button
            className="hero-btn seat-confirm-btn"
            disabled={selectedSeats.length === 0 || loading}
            onClick={handleProceedToPayment}
          >
            <CreditCard size={18} />
            Proceed to Payment
            <Ticket size={18} />
          </button>
        </div>

      </div>
    </div>
  );
}

export default SeatSelection;
