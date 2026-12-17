// Import JWT Library
const jwt = require("jsonwebtoken");

// Import User Model
const User = require("../models/User");

// Authentication Middleware
async function authMiddleware(req, res, next) {
  // Receive Token from Authorization Header
  const authHeader = req.headers.authorization;

  // Check if Authorization Header Exists
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Access Denied, No Token Provided",
    });
  }

  // Extract Token from Authorization Header
  const token = authHeader.split(" ")[1];

  try {
    // Verify JWT Token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find User from MongoDB
    const user = await User.findById(decoded.id);

    // Check if User Exists
    if (!user) {
      return res.status(401).json({
        message: "User Not Found",
      });
    }

    // Store User Details in Request Object
    req.user = user;

    // Pass Control to Next Middleware or Route Handler
    next();
  } catch (error) {
    // Invalid Token Handle karna
    return res.status(401).json({
      message: "Invalid or Expired Token",
    });
  }
}

// TODO: Test Protected Routes in Postman
// TODO: Implement Authorization Middleware (Customer/Admin Role Check)
// TODO: Test Customer and Admin Access

// Export Authentication Middleware
module.exports = authMiddleware;
