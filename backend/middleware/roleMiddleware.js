// Authorization Middleware
function authorizeRoles(...allowedRoles) {
  // Return Middleware
  return (req, res, next) => {
    // Check user role
    if (!allowedRoles.includes(req.user.role)) {
      // Send 403 Forbidden Response
      return res.status(403).json({
        message: "Access Forbidden",
      });
    }

    // Pass Control to Next Middleware or Route Handler
    next();
  };
}

// Export Authorization Middleware
module.exports = authorizeRoles;
