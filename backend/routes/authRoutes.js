// Import express module
const express = require("express");

// Import Signup and Login Controller
const { signup, login } = require("../controllers/authController");

// Import Authentication Middleware
const authMiddleware = require("../middleware/authMiddleware");

// Import Authorization Middleware
const authorizeRoles = require("../middleware/roleMiddleware");

// Create Router Object
const router = express.Router();

// Signup API Route
router.post("/signup", signup);

// Login API Route
router.post("/login", login);

// Protected Profile Route
router.get("/profile", authMiddleware, (req, res) => {
  res.status(200).json({
    message: "Profile Access Successful",
    user: req.user,
  });
});

// Admin Only Route
router.get("/admin", authMiddleware, authorizeRoles("admin"), (req, res) => {
  res.status(200).json({
    message: "Welcome Admin",
  });
});

// Export Router
module.exports = router;
