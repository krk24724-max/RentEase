// Import Login CSS
import "./Login.css";

// Import useContext and useState Hook
import { useContext, useState } from "react";

// Import AuthContext
import { AuthContext } from "../context/AuthContext";

// Import API Instance
import API from "../services/api";

// Import useNavigate
import { useNavigate } from "react-router-dom";

// Create Login Component
function Login() {
  // Store Login Form Data
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Store Login Error Message
  const [errorMessage, setErrorMessage] = useState("");

  // Store Login Loading State
  const [loading, setLoading] = useState(false);

  // Access Authentication Context
  const { setUser } = useContext(AuthContext);

  // Access Navigation Function
  const navigate = useNavigate();

  // Handle Login Form Submit
  async function handleLogin(e) {
    e.preventDefault();

    setLoading(true);
    setErrorMessage("");

    try {
      // Send Login Data to Backend
      const response = await API.post("/auth/login", formData);

      // Save JWT Token
      localStorage.setItem("token", response.data.token);

      // Update User Information
      setUser(response.data.user);

      // Navigate to Home Page
      navigate("/");
    } catch (error) {
      // Show Error Message
      setErrorMessage(
        error.response?.data?.message || "Login Failed. Please Try Again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login">
      <h1>Login to RentEase</h1>
      <p>Welcome back! Please login to continue.</p>

      {/* Login Form */}
      <form onSubmit={handleLogin}>
        {/* Login Error Message */}
        {errorMessage && <p className="auth-error">{errorMessage}</p>}

        {/* Email Field */}
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            placeholder="Enter Your Email"
            value={formData.email}
            required
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
            }}
          />
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter Your Password"
            value={formData.password}
            required
            onChange={(e) => {
              setFormData({ ...formData, password: e.target.value });
            }}
          />
        </div>

        {/* Login Button */}
        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

// Export Login Component
export default Login;
