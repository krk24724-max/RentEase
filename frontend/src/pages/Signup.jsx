// Import Signup CSS
import "./Signup.css";

// Import useState Hook
import { useState } from "react";

// Import API Instance
import API from "../services/api";

// Import useNavigate
import { useNavigate } from "react-router-dom";

// Create Signup Component
function Signup() {
  // Store Signup Form Data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Store Signup Error Message
  const [errorMessage, setErrorMessage] = useState("");

  // Store Signup Loading State
  const [loading, setLoading] = useState(false);

  // Access Navigation Function
  const navigate = useNavigate();

  // Handle Signup Form Submit
  async function handleSignup(e) {
    // Prevent Page Reload
    e.preventDefault();

    setLoading(true);
    setErrorMessage("");

    try {
      // Send Signup Data to Backend
      await API.post("/auth/signup", formData);

      // Navigate to Login Page
      navigate("/login");
    } catch (error) {
      // Show Signup Error Message
      setErrorMessage(
        error.response?.data?.message || "Signup Failed. Please Try Again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="signup">
      <h1>Create Your Account</h1>
      <p>Join RentEase and start renting products.</p>

      {/* Signup Form */}
      <form onSubmit={handleSignup}>
        {/* Signup Error Message */}
        {errorMessage && <p className="auth-error">{errorMessage}</p>}

        {/* Name Field */}
        <div>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            placeholder="Enter Your Name"
            value={formData.name}
            required
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
            }}
          />
        </div>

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
            minLength={6}
            onChange={(e) => {
              setFormData({ ...formData, password: e.target.value });
            }}
          />
        </div>

        {/* Signup Button */}
        <button type="submit" disabled={loading}>
          {loading ? "Signing up..." : "Signup"}
        </button>
      </form>
    </div>
  );
}

// Export Signup Component
export default Signup;
