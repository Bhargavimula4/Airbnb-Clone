
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowLeft, CalendarDays, Users, Star } from "lucide-react";
import API from "../api";

function BookingHistory() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  API.get("/bookings")
    .then((response) => {
      setBookings(response.data);
    })
    .catch((error) => {
      console.error("Booking history error:", error);
    })
    .finally(() => {
      setLoading(false);
    });
}, []);
if (loading) {
  return <h2>Loading bookings...</h2>;
}


  return (
    <div className="app favorites-page">

      <button onClick={() => navigate("/")}>
        <ArrowLeft size={18} />
        Back to home
      </button>

      <h2>My Bookings</h2>

      {bookings.length === 0 ? (

        <div className="empty-favorites">
          <CalendarDays size={45} />
          <p>No bookings yet.</p>

          <button onClick={() => navigate("/")}>
            Explore stays
          </button>
        </div>

      ) : (

        <div className="property-grid">

          {bookings.slice().reverse().map((booking) => (

<div className="property-card" key={booking._id}>
              <div className="image-container">
                <img
                  src={booking.property.image}
                  alt={booking.property.title}
                />
              </div>

              <div className="property-info">

                <h3>{booking.property.title}</h3>

                <p>{booking.property.location}</p>

                <p>
                  <Star size={14} fill="black" />
                  {booking.property.rating}
                </p>

                <hr />

                <p>
                  <CalendarDays size={16} />
                  Check-in: {booking.checkIn}
                </p>

                <p>
                  <CalendarDays size={16} />
                  Check-out: {booking.checkOut}
                </p>

                <p>
                  <Users size={16} />
                  {booking.guests} guests
                </p>

                <p>
                  {booking.nights} nights
                </p>

                <p className="price">
                  Total: ₹{Number(booking.totalPrice || 0).toLocaleString("en-IN")}
                </p>

                <p style={{ color: "green", fontWeight: "bold" }}>
                  Booking Confirmed ✓
                </p>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default BookingHistory;
