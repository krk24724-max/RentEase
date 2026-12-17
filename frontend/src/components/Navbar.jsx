// Import Navbar CSS
import "./Navbar.css";

// Import Link from React Router
import { Link } from "react-router-dom";

// Import useContext Hook
import { useContext } from "react";

// Import AuthContext
import { AuthContext } from "../context/AuthContext";

// Create Navbar Component
function Navbar() {
  // Access Authentication Context
  const { user, setUser } = useContext(AuthContext);

  return (
    <nav>
      <h2>RentEase</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup" className="signup-btn">
              Signup
            </Link>
          </>
        ) : (
          <>
            <Link to="/my-bookings">My Bookings</Link>
            {/* Show Admin Dashboard Link Only for Admin */}
            {user.role === "admin" && <Link to="/admin">Admin Dashboard</Link>}
            <p>Welcome, {user.name}</p>
            <button
              type="button"
              className="logout-btn"
              onClick={() => {
                setUser(null);
                localStorage.removeItem("token");
              }}
            >
              ↪ Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

// Export Navbar Component
export default Navbar;
