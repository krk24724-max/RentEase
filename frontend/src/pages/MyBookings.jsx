// Import MyBookings CSS
import "./MyBookings.css";

// Import useState and useEffect
import { useState, useEffect } from "react";

// Import API Instance
import API, { getImageUrl } from "../services/api";

// Create MyBookings Component
function MyBookings() {
  // Store User Bookings
  const [bookings, setBookings] = useState([]);

  // Store Booking Selected for Cancellation
  const [bookingToCancel, setBookingToCancel] = useState(null);

  // Store Booking Success Message
  const [successMessage, setSuccessMessage] = useState("");

  // Store Booking Error Message
  const [errorMessage, setErrorMessage] = useState("");

  // Store Booking Loading State
  const [loading, setLoading] = useState(true);

  // Store Cancellation Loading State
  const [cancelling, setCancelling] = useState(false);

  // Fetch User Bookings When Page Loads
  useEffect(() => {
    async function fetchBookings() {
      try {
        // Send API Request
        const response = await API.get("/bookings/my-bookings");

        // Store Bookings in State
        setBookings(response.data.bookings);
      } catch (error) {
        // Handle API Error
        setErrorMessage(
          error.response?.data?.message || "Failed to Fetch Bookings.",
        );
      } finally {
        setLoading(false);
      }
    }

    fetchBookings();
  }, []);

  // Open Booking Cancellation Modal
  function handleCancelBooking(bookingId) {
    setErrorMessage("");
    setBookingToCancel(bookingId);
  }

  // Confirm Booking Cancellation
  async function confirmBookingCancellation() {
    setCancelling(true);
    setErrorMessage("");

    try {
      // Send Cancel Booking Request
      const response = await API.patch(`/bookings/${bookingToCancel}/cancel`);

      // Store Booking Success Message
      setSuccessMessage(
        response.data.message || "Booking Cancelled Successfully!",
      );

      // Hide Success Message After 5 Seconds
      setTimeout(() => {
        setSuccessMessage("");
      }, 5000);

      // Update Booking Status
      setBookings((previousBookings) =>
        previousBookings.map((booking) =>
          booking._id === bookingToCancel
            ? { ...booking, status: response.data.booking.status }
            : booking,
        ),
      );

      // Close Confirmation Modal
      setBookingToCancel(null);
    } catch (error) {
      // Handle Cancellation Error
      setErrorMessage(
        error.response?.data?.message || "Booking Cancellation Failed.",
      );
    } finally {
      setCancelling(false);
    }
  }

  return (
    <div className="my-bookings">
      <h1>My Bookings</h1>

      {/* Display Booking Success Message */}
      {successMessage && (
        <div className="booking-success-message" role="status">
          {successMessage}
        </div>
      )}

      {/* Display Booking Error Message */}
      {errorMessage && !bookingToCancel && (
        <p className="auth-error" role="alert">
          {errorMessage}
        </p>
      )}

      {/* Display User Bookings */}
      {loading ? (
        <p>Loading bookings...</p>
      ) : bookings.length === 0 ? (
        <p className="empty-bookings">No bookings found.</p>
      ) : (
        bookings.map((booking) => (
          <div key={booking._id} className="booking-card">
            {/* Display Product Image */}
            {booking.product && booking.product.image ? (
              <img
                src={getImageUrl(booking.product.image)}
                alt={booking.product.name}
                className="booking-product-image"
              />
            ) : (
              <div className="no-booking-image">No Image Available</div>
            )}

            {/* Booking Details Container */}
            <div className="booking-details">
              <h3>{booking.product?.name || "Product No Longer Available"}</h3>

              <p>Category: {booking.product?.category || "N/A"}</p>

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

              {booking.status !== "cancelled" &&
                booking.status !== "rejected" && (
                  <button onClick={() => handleCancelBooking(booking._id)}>
                    Cancel Booking
                  </button>
                )}
            </div>
          </div>
        ))
      )}

      {/* Booking Cancellation Confirmation Modal */}
      {bookingToCancel && (
        <div
          className="cancel-modal-overlay"
          onClick={() => {
            if (!cancelling) setBookingToCancel(null);
          }}
        >
          <div className="cancel-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Cancel Booking?</h2>

            <p>Are you sure you want to cancel this booking?</p>

            {/* Display Cancellation Error */}
            {errorMessage && (
              <p className="auth-error" role="alert">
                {errorMessage}
              </p>
            )}

            {/* Modal Action Buttons */}
            <div className="cancel-modal-actions">
              <button
                type="button"
                className="cancel-modal-no"
                disabled={cancelling}
                onClick={() => {
                  setErrorMessage("");
                  setBookingToCancel(null);
                }}
              >
                No, Go Back
              </button>

              <button
                type="button"
                className="cancel-modal-yes"
                disabled={cancelling}
                onClick={confirmBookingCancellation}
              >
                {cancelling ? "Cancelling..." : "Yes, Cancel Booking"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Export MyBookings
export default MyBookings;
