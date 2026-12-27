import API from "../api";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Auth.css";
function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSignup(e) {
  e.preventDefault();

  try {
    const response = await API.post("/users/register", {
      name,
      email,
      password
    });

    alert(response.data.message);
    navigate("/login");

  } catch (error) {
    alert(
      error.response?.data?.error || "Signup failed. Please try again."
    );
  }
}

  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleSignup}>
        <h2>Create account</h2>
        <p>Join Airbnb and discover amazing stays</p>

        <input
  type="text"
  name="name"
  placeholder="Full Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
  required
/>

       <input
  type="email"
  name="email"
  placeholder="Email Address"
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

        <button type="submit">Sign up</button>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;
