import API from "./api";
import { useEffect } from "react";
import Profile from "./pages/Profile";
import BookingHistory from "./pages/BookingHistory";
import Favorites from "./pages/Favorites";
import Booking from "./pages/Booking";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate
} from "react-router-dom";
import PropertyDetails from "./pages/PropertyDetails";
import { useState } from "react";

import {
  Search,
  Heart,
  Star,
  Globe,
  Menu,
  UserRound,
  CalendarDays,
  SlidersHorizontal
} from "lucide-react";

import "./App.css";


const categories = [
  { name: "All", icon: "✨" },
  { name: "Amazing pools", icon: "🏊" },
  { name: "Beachfront", icon: "🏖️" },
  { name: "Cabins", icon: "🏡" },
  { name: "Amazing views", icon: "🏔️" }
];

function App({ favorites, toggleFavorite, properties }) {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [propertyType, setPropertyType] = useState("All");
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  const filteredProperties = properties.filter((property) => {
    const matchesSearch =
      property.location.toLowerCase().includes(search.toLowerCase()) ||
      property.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || property.category === category;

    const matchesPrice =
      property.price >= minPrice &&
      property.price <= maxPrice;

    const matchesType =
      propertyType === "All" ||
      property.title.toLowerCase().includes(propertyType.toLowerCase());

    return matchesSearch && matchesCategory && matchesPrice && matchesType;
  });

  return (
    <div className="app">

      {/* NAVIGATION BAR */}

      <header className="navbar">

        <div className="logo">
          <span>⌂</span> airbnb
        </div>

        <div className="search-bar">
          <input
  type="text"
  name="destination"
  placeholder="Where are you going?"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

          <div className="search-divider"></div>

          <span>Any week</span>

          <div className="search-divider"></div>

          <span>Add guests</span>

          <button className="search-button">
            <Search size={18} />
          </button>
        </div>

        
        <div className="nav-right">
          <span>Become a host</span>

          <button onClick={() => navigate("/favorites")}>
            <Heart size={20} />
            Favorites
          </button>

          <button onClick={() => navigate("/booking-history")}>
            <CalendarDays size={20} />
            My Bookings
          </button>

          <Globe size={20} />

          <button
            className="profile-button"
            onClick={() => {
              const user = localStorage.getItem("loggedInUser");

              if (user) {
                navigate("/profile");
              } else {
                navigate("/login");
              }
            }}
          >
            <Menu size={19} />
            <UserRound size={22} />
          </button>
        </div>
      </header>

      
      {/* CATEGORY SECTION */}

      <section className="categories">
        {categories.map((item) => (
          <button
            key={item.name}
            className={`category ${
              category === item.name ? "active" : ""
            }`}
            onClick={() => setCategory(item.name)}
          >
            <span className="category-icon">{item.icon}</span>
            <span>{item.name}</span>
          </button>
        ))}

        <button
          className="filter-button"
          onClick={() => setShowFilters(!showFilters)}
        >
          <SlidersHorizontal size={16} />
          Filters
        </button>
      </section>

      {/* FILTER SECTION */}


      {/* FILTER SECTION */}

      {showFilters && (
        <div className="filter-popup">

          <h2>Filters</h2>

          <hr />

          <h3>Price range per night</h3>

          <label>Minimum price (₹)</label>
          <input
  type="number"
  name="minPrice"
  value={minPrice}
  onChange={(e) => setMinPrice(Number(e.target.value))}
/>
          <input
  type="number"
  name="maxPrice"
  value={maxPrice}
  onChange={(e) => setMaxPrice(Number(e.target.value))}
/>

          <hr />

          <h3>Property type</h3>

          <select
  name="propertyType"
  value={propertyType}
  onChange={(e) => setPropertyType(e.target.value)}
>
            <option value="All">All types</option>
            <option value="Villa">Villa</option>
            <option value="Cabin">Cabin</option>
            <option value="Apartment">Apartment</option>
            <option value="Beach House">Beach House</option>
          </select>

          <button onClick={() => setShowFilters(false)}>
            Show properties
          </button>

        </div>
      )}

      {/* PROPERTY LISTINGS */}

      <main className="property-container">

        <h2>Explore stays</h2>

        <div className="property-grid">

          {filteredProperties.length > 0 ? (
            filteredProperties.map((property) => (

              <div
                className="property-card"
key={property._id}
                onClick={() => navigate(`/property/${property._id}`)}
              >

                <div className="image-container">

                  <img
                    src={property.image}
                    alt={property.title}
                  />

                  <button
                    className="favorite-button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(property._id);
                    }}
                  >
                    <Heart
                      size={23}
                      fill={
                        favorites.includes(property._id)
                          ? "#ff385c"
                          : "rgba(0,0,0,0.3)"
                      }
                      color="white"
                    />
                  </button>

                  <span className="guest-favorite">
                    Guest favorite
                  </span>

                </div>

                <div className="property-info">

                  <div className="property-heading">
                    <h3>{property.title}</h3>

                    <span>
                      <Star size={14} fill="black" />
                      {property.rating}
                    </span>
                  </div>

                  <p>{property.location}</p>

                  <p>Available for your next trip</p>

                  <p className="price">
                    ₹{property.price.toLocaleString("en-IN")}
                    <span> night</span>
                  </p>

                </div>

              </div>

            ))
          ) : (
            <p className="no-results">
              No properties found. Try another location.
            </p>
          )}

        </div>

      </main>

    </div>
  );
}


function MainApp() {
  const [properties, setProperties] = useState([]);
  const [favorites, setFavorites] = useState([]);

  // Fetch properties
  useEffect(() => {
    API.get("/properties")
      .then((response) => {
        setProperties(response.data);
      })
      .catch((error) => {
        console.log("API Error:", error);
      });
  }, []);

  // Fetch favorites
  useEffect(() => {
    async function fetchFavorites() {
      const token = localStorage.getItem("token");

      if (!token) {
        setFavorites([]);
        return;
      }

      try {
        const response = await API.get("/favorites");

        const favoriteIds = response.data
          .filter((favorite) => favorite.property)
          .map((favorite) => favorite.property._id);

        setFavorites(favoriteIds);
      } catch (error) {
        console.log("Favorites fetch error:", error);
      }
    }

    fetchFavorites();

    window.addEventListener("favorites-updated", fetchFavorites);

    return () => {
      window.removeEventListener("favorites-updated", fetchFavorites);
    };
  }, []);

  // Add or remove favorites
  async function toggleFavorite(id) {
    try {
      if (favorites.includes(id)) {
        await API.delete(`/favorites/${id}`);

        setFavorites((previous) =>
          previous.filter((item) => item !== id)
        );
      } else {
        await API.post("/favorites", {
          property: id
        });

        setFavorites((previous) => [...previous, id]);
      }
    } catch (error) {
      console.log("Favorites error:", error.response?.data || error);
      alert("Unable to update favorites. Please check your login.");
    }
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <App
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              properties={properties}
            />
          }
        />

        <Route
          path="/favorites"
          element={
            <Favorites
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              properties={properties}
            />
          }
        />

        <Route path="/booking-history" element={<BookingHistory />} />
        <Route path="/property/:id" element={<PropertyDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/booking" element={<Booking />} />
      </Routes>
    </BrowserRouter>
  );
}

export default MainApp;
