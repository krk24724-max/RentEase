// Import Login CSS
import "./Login.css";

// Import useContext Hook
import { useContext } from "react";

// Import AuthContext
import { AuthContext } from "../context/AuthContext";

// Import useState Hook
import { useState } from "react";

// Import API Instance
import API from "../services/api";

// Create Login Component
function Login() {
  // Store Login Form Data
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Store Login Success Message
  const [successMessage, setSuccessMessage] = useState("");

  // Access Authentication Context
  const { setUser } = useContext(AuthContext);

  // Handle Login Form Submit
  async function handleLogin(e) {
    e.preventDefault();

    try {
      // Send Login Data to Backend
      const response = await API.post("/auth/login", formData);

      // Save JWT Token
      localStorage.setItem("token", response.data.token);

      // Update User Information
      setUser(response.data.user);

      // Show Success Message
      setSuccessMessage("Login Successful! Welcome to RentEase.");

      // Hide Message After 3 Seconds
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (error) {
      // Show Error Message
      alert(error.response?.data?.message || "Login Failed. Please Try Again.");
    }
  }

  return (
    <div className="login">
      <h1>Login to RentEase</h1>
      <p>Welcome back! Please login to continue.</p>

      {/* Login Success Popup */}
      {successMessage && (
        <div className="auth-success-overlay">
          <div className="auth-success-popup">
            <div className="auth-success-icon">✓</div>
            <h2>Login Successful!</h2>
            <p>{successMessage}</p>
          </div>
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleLogin}>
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
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

// Export Login Component
export default Login;
