
import { useNavigate } from "react-router-dom";
import { Heart, Star, ArrowLeft } from "lucide-react";

function Favorites({ favorites, toggleFavorite, properties }) {
  const navigate = useNavigate();

  const savedProperties = properties.filter((property) =>
    favorites.includes(property._id)
  );

  return (
    <div className="app favorites-page">

      <button onClick={() => navigate("/")}>
        <ArrowLeft size={18} />
        Back to home
      </button>

      <h2>My Favorites ❤️</h2>

      {savedProperties.length === 0 ? (
        <p className="empty-favorites">
          You haven't saved any properties yet. ❤️
        </p>
      ) : (
        <div className="property-grid">

          {savedProperties.map((property) => (
            <div className="property-card" key={property._id}>

              <div className="image-container">
                <img
                  src={property.image}
                  alt={property.title}
                />

                <button
                  className="favorite-button"
                  onClick={() => toggleFavorite(property._id)}
                >
                  <Heart
                    size={23}
                    fill="#ff385c"
                    color="white"
                  />
                </button>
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

                <p className="price">
                  ₹{property.price.toLocaleString("en-IN")} night
                </p>

              </div>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Favorites;
