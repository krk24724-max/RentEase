// Import useState and useEffect Hooks
import { useState, useEffect } from "react";

// Import API Instance
import API from "../services/api";

// Import Admin Bookings CSS
import "./AdminBookings.css";

// Create Admin Bookings Component
function AdminBookings() {
  // Store All Customer Bookings
  const [bookings, setBookings] = useState([]);

  // Store Loading State
  const [loading, setLoading] = useState(true);

  // Store Error Message
  const [errorMessage, setErrorMessage] = useState("");

  // Store Success Message
  const [successMessage, setSuccessMessage] = useState("");

  // Store Currently Updating Booking
  const [updatingBooking, setUpdatingBooking] = useState(null);

  // Fetch All Bookings from Backend
  async function fetchBookings() {
    try {
      // Clear Previous Error
      setErrorMessage("");

      // Send API Request
      const response = await API.get("/bookings");

      // Store All Bookings in State
      setBookings(response.data.bookings || []);
    } catch (error) {
      // Handle API Error
      setErrorMessage(error.response?.data?.message || error.message);
    } finally {
      // Stop Loading
      setLoading(false);
    }
  }

  // Handle Booking Confirmation
  async function handleConfirmBooking(bookingId) {
    try {
      // Store Updating Booking ID
      setUpdatingBooking(bookingId);

      // Clear Previous Messages
      setSuccessMessage("");
      setErrorMessage("");

      // Send Confirm Request to Backend
      const response = await API.patch(`/bookings/${bookingId}/confirm`);

      // Show Success Message
      setSuccessMessage(
        response.data.message || "Booking Confirmed Successfully!",
      );

      // Hide Success Message After 3 Seconds
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);

      // Refresh Bookings List
      await fetchBookings();
    } catch (error) {
      // Handle Confirmation Error
      setErrorMessage(error.response?.data?.message || error.message);
    } finally {
      // Stop Updating
      setUpdatingBooking(null);
    }
  }

  // Handle Booking Rejection
  async function handleRejectBooking(bookingId) {
    try {
      // Store Updating Booking ID
      setUpdatingBooking(bookingId);

      // Clear Previous Messages
      setSuccessMessage("");
      setErrorMessage("");

      // Send Reject Request to Backend
      const response = await API.patch(`/bookings/${bookingId}/reject`);

      // Show Success Message
      setSuccessMessage(
        response.data.message || "Booking Rejected Successfully!",
      );

      // Hide Success Message After 3 Seconds
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);

      // Refresh Bookings List
      await fetchBookings();
    } catch (error) {
      // Handle Rejection Error
      setErrorMessage(error.response?.data?.message || error.message);
    } finally {
      // Stop Updating
      setUpdatingBooking(null);
    }
  }

  // Fetch Bookings When Page Loads
  useEffect(() => {
    let isMounted = true;

    async function loadBookings() {
      try {
        // Clear Previous Error
        setErrorMessage("");

        // Fetch Bookings
        const response = await API.get("/bookings");

        // Update Bookings Only If Component Is Mounted
        if (isMounted) {
          setBookings(response.data.bookings || []);
        }
      } catch (error) {
        if (isMounted) {
          setErrorMessage(error.response?.data?.message || error.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadBookings();

    // Cleanup Effect
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="admin-bookings">
      <h1>All Customer Bookings</h1>

      {/* Success Notification */}
      {successMessage && (
        <div className="admin-booking-success" role="status">
          {successMessage}
        </div>
      )}

      {/* Error Message */}
      {errorMessage && (
        <div className="admin-booking-error" role="alert">
          {errorMessage}
        </div>
      )}

      {/* Loading Message */}
      {loading ? (
        <p>Loading Bookings...</p>
      ) : bookings.length === 0 ? (
        <p>No Bookings Available</p>
      ) : (
        // Display All Bookings
        bookings.map((booking) => (
          <div key={booking._id} className="admin-booking-card">
            <h3>{booking.product?.name || "Product Unavailable"}</h3>

            <p>Customer: {booking.user?.name || "Customer Unavailable"}</p>

            <p>Email: {booking.user?.email || "N/A"}</p>

            <p>
              Start Date: {new Date(booking.startDate).toLocaleDateString()}
            </p>

            <p>End Date: {new Date(booking.endDate).toLocaleDateString()}</p>

            <p>Total Price: &#8377;{booking.totalPrice}</p>

            <p>
              Status:{" "}
              <span className={`status-badge status-${booking.status}`}>
                {booking.status}
              </span>
            </p>

            {/* Show Action Buttons for Pending Bookings */}
            {booking.status === "pending" && (
              <div className="booking-actions">
                {/* Confirm Booking Button */}
                <button
                  type="button"
                  className="confirm-booking-btn"
                  disabled={updatingBooking === booking._id}
                  onClick={() => handleConfirmBooking(booking._id)}
                >
                  {updatingBooking === booking._id
                    ? "Please Wait..."
                    : "Confirm Booking"}
                </button>

                {/* Reject Booking Button */}
                <button
                  type="button"
                  className="reject-booking-btn"
                  disabled={updatingBooking === booking._id}
                  onClick={() => handleRejectBooking(booking._id)}
                >
                  {updatingBooking === booking._id
                    ? "Please Wait..."
                    : "Reject Booking"}
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

// Export Admin Bookings
export default AdminBookings;
