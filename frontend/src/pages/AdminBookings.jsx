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

  // Fetch All Bookings from Backend
  async function fetchBookings() {
    try {
      // Send API Request
      const response = await API.get("/bookings");

      // Store All Bookings in State
      setBookings(response.data.bookings);
    } catch (error) {
      // Handle API Error
      alert(error.response?.data?.message || error.message);
    }
  }

  // Handle Booking Confirmation
  async function handleConfirmBooking(bookingId) {
    try {
      // Send Confirm Request to Backend
      const response = await API.patch(`/bookings/${bookingId}/confirm`);

      // Show Success Message
      alert(response.data.message);

      // Refresh Bookings List
      await fetchBookings();
    } catch (error) {
      // Handle Confirmation Error
      alert(error.response?.data?.message || error.message);
    }
  }

  // Handle Booking Rejection
  async function handleRejectBooking(bookingId) {
    try {
      // Send Reject Request to Backend
      const response = await API.patch(`/bookings/${bookingId}/reject`);

      // Show Success Message
      alert(response.data.message);

      // Refresh Bookings List
      await fetchBookings();
    } catch (error) {
      // Handle Rejection Error
      alert(error.response?.data?.message || error.message);
    }
  }

  // Fetch Bookings When Page Loads
  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="admin-bookings">
      <h1>All Customer Bookings</h1>

      {/* Check Empty Bookings */}
      {bookings.length === 0 ? (
        <p>No Bookings Available</p>
      ) : (
        // Display All Bookings
        bookings.map((booking) => (
          <div key={booking._id} className="admin-booking-card">
            <h3>{booking.product?.name || "Product Unavailable"}</h3>
            <p>Customer: {booking.user?.name}</p>
            <p>Email: {booking.user?.email}</p>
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
                  onClick={() => handleConfirmBooking(booking._id)}
                >
                  Confirm Booking
                </button>

                {/* Reject Booking Button */}
                <button
                  type="button"
                  className="reject-booking-btn"
                  onClick={() => handleRejectBooking(booking._id)}
                >
                  Reject Booking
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
