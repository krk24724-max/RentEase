// Import Navigate from React Router
import { Navigate } from "react-router-dom";

// Import useContext Hook
import { useContext } from "react";

// Import AuthContext
import { AuthContext } from "../context/AuthContext";

// Create Protected Route Component
function ProtectedRoute({ children, adminOnly = false }){
  // Access Logged-in User
  const { user, loading } = useContext(AuthContext);

  // Check Authentication Loading
  if (loading) {
    return <p>Loading...</p>;
  }

  // Check User Login Status
  if (!user) {
    return <Navigate to="/login" />;
  }

  // Check Admin Authorization
  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/" />;
  }

  // Show Protected Page
  return children;
}

// Export ProtectedRoute
export default ProtectedRoute;