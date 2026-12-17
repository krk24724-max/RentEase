// Import Link from React Router
import { Link } from "react-router-dom";

// Import Admin Dashboard CSS
import "./AdminDashboard.css";

// Import useState and useEffect Hooks
import { useState, useEffect } from "react";

// Import API Instance
import API from "../services/api";

// Create Admin Dashboard Component
function AdminDashboard() {
  // Store Dashboard Statistics
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalBookings: 0,
    pendingBookings: 0,
    confirmedBookings: 0,
  });

  // Store Loading State
  const [isLoading, setIsLoading] = useState(true);

  // Store Error Message
  const [error, setError] = useState("");

  // Fetch Dashboard Statistics
  useEffect(() => {
    // Create Function to Fetch Statistics
    async function fetchDashboardStats() {
      try {
        // Start Loading
        setIsLoading(true);

        // Clear Previous Error
        setError("");

        // Fetch Products and Bookings
        const [productsResponse, bookingsResponse] = await Promise.all([
          API.get("/products"),
          API.get("/bookings"),
        ]);

        // Store All Bookings
        const allBookings = bookingsResponse.data.bookings;

        // Store Dashboard Statistics
        setStats({
          totalProducts: productsResponse.data.totalProducts,
          totalBookings: allBookings.length,
          pendingBookings: allBookings.filter(
            (booking) => booking.status === "pending",
          ).length,
          confirmedBookings: allBookings.filter(
            (booking) => booking.status === "confirmed",
          ).length,
        });
      } catch (error) {
        // Store API Error
        setError(
          error.response?.data?.message ||
            "Failed to Fetch Dashboard Statistics",
        );
      } finally {
        // Stop Loading
        setIsLoading(false);
      }
    }

    // Call Fetch Function
    fetchDashboardStats();
  }, []);

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <p>Welcome to RentEase Admin Panel</p>

      {/* Show Loading Message */}
      {isLoading ? (
        <p>Loading Dashboard Statistics...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        /* Dashboard Statistics Cards */
        <div className="dashboard-stats">
          {/* Total Products */}
          <div className="stat-card">
            <h3>Total Products</h3>
            <p>{stats.totalProducts}</p>
          </div>

          {/* Total Bookings */}
          <div className="stat-card">
            <h3>Total Bookings</h3>
            <p>{stats.totalBookings}</p>
          </div>

          {/* Pending Bookings */}
          <div className="stat-card">
            <h3>Pending Bookings</h3>
            <p>{stats.pendingBookings}</p>
          </div>

          {/* Confirmed Bookings */}
          <div className="stat-card">
            <h3>Confirmed Bookings</h3>
            <p>{stats.confirmedBookings}</p>
          </div>
        </div>
      )}

      {/* Admin Navigation Cards */}
      <div className="admin-dashboard-links">
        {/* Manage Products */}
        <Link to="/admin/products" className="admin-dashboard-card">
          <h2>Manage Products</h2>
          <p>Add, edit and delete rental products.</p>
        </Link>

        {/* Manage Bookings */}
        <Link to="/admin/bookings" className="admin-dashboard-card">
          <h2>Manage Bookings</h2>
          <p>View, confirm and reject customer bookings.</p>
        </Link>
      </div>
    </div>
  );
}

// Export Admin Dashboard
export default AdminDashboard;
