
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { UserRound, Mail, LogOut, Home } from "lucide-react";
import API from "../api";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/users/profile")
      .then((response) => {
        setUser(response.data);
      })
      .catch((error) => {
        console.log("Profile error:", error);
        navigate("/login");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [navigate]);

  function handleLogout() {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("token");

    alert("Logged out successfully!");
    navigate("/login");
  }

  if (loading) {
    return <h2>Loading profile...</h2>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>My Profile</h2>
        <p>Manage your Airbnb account</p>

        <div style={{ margin: "25px 0", textAlign: "left" }}>
          <p><UserRound size={18} /> {user.name}</p>
          <p><Mail size={18} /> {user.email}</p>
        </div>

        <button onClick={() => navigate("/")}>
          <Home size={18} /> Back to Home
        </button>

        <button onClick={handleLogout}>
          <LogOut size={18} /> Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;
