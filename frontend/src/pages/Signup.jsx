// Import Signup CSS
import "./Signup.css";

// Import useState Hook
import { useState } from "react";

// Import API Instance
import API from "../services/api";

// Create Signup Component
function Signup() {
  // Store Signup Form Data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Store Signup Success Message
  const [successMessage, setSuccessMessage] = useState("");

  // Handle Signup Form Submit
  async function handleSignup(e) {
    // Prevent Page Reload
    e.preventDefault();

    try {
      // Send Signup Data to Backend
      await API.post("/auth/signup", formData);
      // Show Signup Success Message
      setSuccessMessage("Your account has been created successfully!");

      // Hide Message After 3 Seconds
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (error) {
      // Show Signup Error Message
      alert(
        error.response?.data?.message || "Signup Failed. Please Try Again.",
      );
    }
  }

  return (
    <div className="signup">
      <h1>Create Your Account</h1>
      <p>Join RentEase and start renting products.</p>

      {/* Signup Success Popup */}
      {successMessage && (
        <div className="auth-success-overlay">
          <div className="auth-success-popup">
            <div className="auth-success-icon">✓</div>
            <h2>Signup Successful!</h2>
            <p>{successMessage}</p>
          </div>
        </div>
      )}

      {/* Signup Form */}
      <form onSubmit={handleSignup}>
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
        <button type="submit">Signup</button>
      </form>
    </div>
  );
}

// Export Signup Component
export default Signup;
