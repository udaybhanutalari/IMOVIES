
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Smartphone,
  CreditCard,
  Landmark,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state;

  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!booking) {
    return (
      <div className="payment-page">
        <div className="payment-container">
          <h2>Payment details not found</h2>
          <button
            className="hero-btn"
            onClick={() => navigate("/")}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const handlePayment = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("imoviesToken");

      if (!token) {
        navigate("/login", {
          state: { from: location }
        });
        return;
      }

      // Demo payment: no real money is charged.
      const bookingId = `IM${Date.now()}`;

      const bookingData = {
        ...booking,
        bookingId,
        paymentMethod
      };

      const response = await fetch(
        "http://localhost:5000/api/bookings",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(bookingData)
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Booking failed. Please try again."
        );
      }

      // Backend generates paymentId and paymentStatus.
      navigate("/confirmation", {
        state: result.data
      });

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payment-page">
      <div className="payment-container">

        <button
          className="back-link"
          onClick={() => navigate(-1)}
          disabled={loading}
        >
          <ArrowLeft size={18} />
          Back to Seats
        </button>

        <div className="payment-heading">
          <p className="section-tag">IMOVIES SECURE CHECKOUT</p>
          <h1>Complete Your Payment</h1>
          <p>Choose your preferred payment method.</p>
        </div>

        <div className="payment-content">

          <div className="payment-method-section">

            <h2>Payment Methods</h2>

            <button
              className={`payment-method ${
                paymentMethod === "UPI" ? "active" : ""
              }`}
              onClick={() => setPaymentMethod("UPI")}
              disabled={loading}
            >
              <Smartphone size={24} />
              <div>
                <strong>UPI</strong>
                <span>Google Pay, PhonePe, Paytm</span>
              </div>
              <span className="payment-radio">
                {paymentMethod === "UPI" && "✓"}
              </span>
            </button>

            <button
              className={`payment-method ${
                paymentMethod === "CARD" ? "active" : ""
              }`}
              onClick={() => setPaymentMethod("CARD")}
              disabled={loading}
            >
              <CreditCard size={24} />
              <div>
                <strong>Credit / Debit Card</strong>
                <span>Visa, Mastercard, RuPay</span>
              </div>
              <span className="payment-radio">
                {paymentMethod === "CARD" && "✓"}
              </span>
            </button>

            <button
              className={`payment-method ${
                paymentMethod === "NET_BANKING" ? "active" : ""
              }`}
              onClick={() => setPaymentMethod("NET_BANKING")}
              disabled={loading}
            >
              <Landmark size={24} />
              <div>
                <strong>Net Banking</strong>
                <span>All major banks</span>
              </div>
              <span className="payment-radio">
                {paymentMethod === "NET_BANKING" && "✓"}
              </span>
            </button>

            <div className="demo-payment-note">
              <ShieldCheck size={20} />
              <div>
                <strong>Demo Payment Mode</strong>
                <p>
                  This is a simulated payment for your college
                  project. No real money will be deducted.
                </p>
              </div>
            </div>

          </div>

          <div className="payment-summary">

            <h2>Booking Summary</h2>

            <div className="payment-movie">
              <strong>{booking.movieTitle}</strong>
              <span>{booking.city}</span>
              <span>{booking.date}</span>
              <span>{booking.theatreShow}</span>
            </div>

            <div className="payment-seats">
              <span>Selected Seats</span>
              <strong>{booking.selectedSeats.join(", ")}</strong>
            </div>

            <div className="payment-total">
              <span>Total Amount</span>
              <h2>₹{booking.totalAmount}</h2>
            </div>

            {error && (
              <p className="error-message">{error}</p>
            )}

            <button
              className="hero-btn payment-btn"
              onClick={handlePayment}
              disabled={loading}
            >
              {loading ? (
                "Processing..."
              ) : (
                <>
                  <CheckCircle2 size={19} />
                  Pay ₹{booking.totalAmount}
                </>
              )}
            </button>

            <p className="payment-footer">
              <ShieldCheck size={15} />
              Secure Demo Checkout
            </p>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Payment;
