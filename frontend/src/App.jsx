// Import Navbar Component
import Navbar from "./components/Navbar";

// Import Footer Component
import Footer from "./components/Footer";

// Import Home Page
import Home from "./pages/Home";

// Import Products Page
import Products from "./pages/Products";

// Import Login Page
import Login from "./pages/Login";

// Import Signup Page
import Signup from "./pages/Signup";

// Import Routes and Route from React Router
import { Routes, Route } from "react-router-dom";

// Import ProtectedRoute Component
import ProtectedRoute from "./components/ProtectedRoute";

// Import MyBookings Page
import MyBookings from "./pages/MyBookings";

// Import Admin Dashboard
import AdminDashboard from "./pages/AdminDashboard";

// Import Admin Products Page
import AdminProducts from "./pages/AdminProducts";

// Import Admin Bookings Page
import AdminBookings from "./pages/AdminBookings";

// Create App Component
function App() {
  return (
    <div>
      {/* Display Navbar on All Pages */}
      <Navbar />

      {/* Create Routes for Different Pages */}
      <Routes>
        {/* Home Route - Display Home Page */}
        <Route path="/" element={<Home />} />

        {/* Products Route - Display All Products */}
        <Route path="/products" element={<Products />} />

        {/* Login Route - Display Login Form */}
        <Route path="/login" element={<Login />} />

        {/* Signup Route - Display Signup Form */}
        <Route path="/signup" element={<Signup />} />

        {/* My Bookings Route - Only Logged-in Users Can Access */}
        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute>
              <MyBookings />
            </ProtectedRoute>
          }
        />

        {/* Admin Dashboard Route - Only Admin Can Access */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly={true}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin Products Route - Admin Can Manage Products */}
        <Route
          path="/admin/products"
          element={
            <ProtectedRoute adminOnly={true}>
              <AdminProducts />
            </ProtectedRoute>
          }
        />

        {/* Admin Bookings Route - Admin Can Manage Bookings */}
        <Route
          path="/admin/bookings"
          element={
            <ProtectedRoute adminOnly={true}>
              <AdminBookings />
            </ProtectedRoute>
          }
        />
      </Routes>

      {/* Display Footer on All Pages */}
      <Footer />
    </div>
  );
}

// Export App Component
export default App;
