// Import express module
const express = require("express");

// Create Router Object
const router = express.Router();

// Import Booking Controller
const {
  createBooking,
  getMyBookings,
  getAllBookings,
  cancelBooking,
  confirmBooking,
  rejectBooking,
} = require("../controllers/bookingController");

// Import Authentication Middleware
const authMiddleware = require("../middleware/authMiddleware");

// Import Authorization Middleware
const authorizeRoles = require("../middleware/roleMiddleware");

// Create Booking Route
router.post("/", authMiddleware, createBooking);

// Create My Booking Route
router.get("/my-bookings", authMiddleware, getMyBookings);

// Admin Only - Get All Bookings
router.get("/", authMiddleware, authorizeRoles("admin"), getAllBookings);

// Customer - Cancel Booking Route
router.patch("/:id/cancel", authMiddleware, cancelBooking);

// Admin Only - Confirm Booking Route
router.patch(
  "/:id/confirm",
  authMiddleware,
  authorizeRoles("admin"),
  confirmBooking,
);

// Admin Only - Reject Booking Route
router.patch(
  "/:id/reject",
  authMiddleware,
  authorizeRoles("admin"),
  rejectBooking,
);

// Export Router
module.exports = router;