
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft, CalendarDays, Users, Star } from "lucide-react";
import API from "../api";

import "./Booking.css";

function Booking() {
  const { state } = useLocation();
  const navigate = useNavigate();
const [loading, setLoading] = useState(false);
  if (!state || !state.property) {
    return (
      <div className="booking-page">
        <h2>No booking details found.</h2>
        <button onClick={() => navigate("/")}>
          Go to Home
        </button>
      </div>
    );
  }

  const {
    property,
    checkIn,
    checkOut,
    guests,
    nights,
    totalPrice
  } = state;

  async function confirmBooking() {
  try {
    setLoading(true);

    const response = await API.post("/bookings", {
      property,
      checkIn,
      checkOut,
      guests,
      nights,
      totalPrice
    });

    alert("Booking confirmed successfully!");
    navigate("/");

  } catch (error) {
    console.error("Booking error:", error);

    alert(
      error.response?.data?.message ||
      "Booking failed. Please try again."
    );

  } finally {
    setLoading(false);
  }
}

  return (
    <div className="booking-page">

      <button
        className="booking-back"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={18} />
        Back
      </button>

      <h1>Confirm your reservation</h1>

      <div className="booking-page-layout">

        <div className="booking-form-section">

          <h2>Your trip</h2>

          <div className="trip-detail">
            <div>
              <h3>Dates</h3>
              <p>
                <CalendarDays size={16} />
                {checkIn} – {checkOut}
              </p>
            </div>
          </div>

          <div className="trip-detail">
            <div>
              <h3>Guests</h3>
              <p>
                <Users size={16} />
                {guests} guests
              </p>
            </div>
          </div>

          <hr />

          <h2>Payment details</h2>

          <p className="payment-note">
            This is a demo booking. No actual payment
            will be collected.
          </p>

          <button
  className="confirm-booking-button"
  onClick={confirmBooking}
  disabled={loading}
>
  {loading ? "Confirming..." : "Confirm booking"}
</button>

        </div>

        <div className="booking-property-card">

          <img
            src={property.image}
            alt={property.title}
          />

          <div className="booking-property-info">

            <h3>{property.title}</h3>

            <p>{property.location}</p>

            <p>
              <Star size={15} fill="black" />
              {property.rating}
            </p>

            <hr />

            <h3>Price details</h3>

            <p>
              ₹{property.price.toLocaleString("en-IN")}
              {" "}× {nights} nights
            </p>

            <hr />

            <div className="booking-total">
              <strong>Total price</strong>
              <strong>
                ₹{totalPrice.toLocaleString("en-IN")}
              </strong>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Booking;
