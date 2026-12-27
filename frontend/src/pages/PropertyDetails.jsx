import { useEffect } from "react";
import API from "../api";
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  ArrowLeft,
  Star,
  Wifi,
  Car,
  Waves,
  Utensils,
  CalendarDays,
  Users
} from "lucide-react";



function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
const [property, setProperty] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
  API.get(`/properties/${id}`)
    .then((response) => {
      setProperty(response.data);
    })
    .catch((error) => {
      console.error("Property fetch error:", error);
      setProperty(null);
    })
    .finally(() => {
      setLoading(false);
    });
}, [id]);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

 if (loading) {
  return <h2>Loading property...</h2>;
}

if (!property) {
  return <h2>Property not found</h2>;
}
  if (!property) {
    return <h2>Property not found</h2>;
  }

  let nights = 0;

  if (checkIn && checkOut) {
    const start = new Date(checkIn);
    const end = new Date(checkOut);

    nights = Math.round(
      (end - start) / (1000 * 60 * 60 * 24)
    );
  }

  const totalPrice = nights > 0
    ? nights * property.price
    : 0;

 function handleBooking() {
  if (!checkIn || !checkOut) {
    alert("Please select check-in and check-out dates.");
    return;
  }

  if (nights <= 0) {
    alert("Check-out must be after check-in.");
    return;
  }

  navigate("/booking", {
    state: {
      property,
      checkIn,
      checkOut,
      guests,
      nights,
      totalPrice
    }
  });
}

  return (
    <div className="details-page">

      <button
        className="back-button"
        onClick={() => navigate("/")}
      >
        <ArrowLeft size={18} />
        Back to home
      </button>

      <h1>{property.title}</h1>

      <p className="details-location">
        <Star size={16} fill="black" />
        {property.rating} · {property.location}
      </p>

      <div className="details-image">
        <img
          src={property.image}
          alt={property.title}
        />
      </div>

      <div className="details-layout">

        <div className="details-content">

          <h2>Entire place hosted by Airbnb Host</h2>

          <p>4 guests · 2 bedrooms · 2 bathrooms</p>

          <hr />

          <h2>About this property</h2>

          <p>{property.description}</p>

          <hr />

          <h2>What this place offers</h2>

          <div className="amenities">

            <p><Wifi /> Free Wi-Fi</p>
            <p><Car /> Free parking</p>
            <p><Waves /> Swimming pool</p>
            <p><Utensils /> Kitchen</p>

          </div>

          <hr />

          <h2>Meet your host</h2>

          <p>Hosted by a friendly property owner.</p>

          <p>Enjoy a comfortable and memorable stay!</p>

        </div>

        <div className="booking-card">

          <h2>
            ₹{property.price.toLocaleString("en-IN")}
            <span> / night</span>
          </h2>

          
<div className="booking-inputs">

  <label>
    <CalendarDays size={16} />
    CHECK-IN
    <input
      type="date"
      name="checkIn"
      value={checkIn}
      min={new Date().toISOString().split("T")[0]}
      onChange={(e) => setCheckIn(e.target.value)}
    />
  </label>

  <label>
    <CalendarDays size={16} />
    CHECK-OUT
    <input
      type="date"
      name="checkOut"
      value={checkOut}
      min={checkIn || new Date().toISOString().split("T")[0]}
      onChange={(e) => setCheckOut(e.target.value)}
    />
  </label>

  <label>
    <Users size={16} />
    GUESTS

    <select
      name="guests"
      value={guests}
      onChange={(e) => setGuests(Number(e.target.value))}
    >
      <option value={1}>1 guest</option>
      <option value={2}>2 guests</option>
      <option value={3}>3 guests</option>
      <option value={4}>4 guests</option>
    </select>
  </label>

</div>


          {nights > 0 && (
            <div className="price-summary">

              <p>{nights} nights × ₹{property.price}</p>

              <h3>
                Total: ₹{totalPrice.toLocaleString("en-IN")}
              </h3>

            </div>
          )}

          <button
            className="reserve-button"
            onClick={handleBooking}
          >
            Reserve
          </button>

          <p className="booking-note">
            You won't be charged yet.
          </p>

        </div>

      </div>

    </div>
  );
}

export default PropertyDetails;