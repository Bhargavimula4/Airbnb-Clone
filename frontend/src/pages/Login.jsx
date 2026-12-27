
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";
import "../Auth.css";
function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e) {
  e.preventDefault();

  try {
    const response = await API.post("/users/login", {
      email,
      password
    });

    localStorage.setItem(
      "loggedInUser",
      JSON.stringify(response.data.user)
    );
localStorage.setItem("token", response.data.token);
window.dispatchEvent(new Event("favorites-updated"));
    alert(response.data.message);
    navigate("/");
  } catch (error) {
    alert(
      error.response?.data?.error || "Login failed. Please try again."
    );
  }
}

  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleLogin}>
        <h2>Welcome back</h2>
        <p>Login to your Airbnb account</p>

        <input
  type="email"
  name="email"
  placeholder="Email address"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
/>

        <input
  type="password"
  name="password"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  required
/>

        <button type="submit">Login</button>

        <p>
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
