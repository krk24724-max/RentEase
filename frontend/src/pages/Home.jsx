// Import Home Page CSS
import "./Home.css";

// Import Link from React Router
import { Link } from "react-router-dom";

// Create Home Component
function Home() {
  return (
    <>
      <div className="home">
        <h1>Rent Anything, Anytime</h1>
        <p>Find and rent your favorite products at affordable prices.</p>
        <Link to="/products" className="explore-btn">
          Explore Products
        </Link>
      </div>
      {/* Product Categories Section */}
      <section className="categories-section">
        {/* Categories Heading */}
        <h2>Browse by Category</h2>

        {/* Categories Description */}
        <p>Explore products from different categories.</p>
        {/* Categories Container */}
        <div className="categories-container">
          {/* Electronics Category */}
          <Link to="/products?category=electronics" className="category-card">
            <h3>
              <span className="category-icon">🔌</span>
              Electronics
            </h3>
          </Link>

          {/* Cameras Category */}
          <Link to="/products?category=cameras" className="category-card">
            <h3>
              <span className="category-icon">📷</span>
              Cameras
            </h3>
          </Link>

          {/* Furniture Category */}
          <Link to="/products?category=furniture" className="category-card">
            <h3>
              <span className="category-icon">🪑</span>
              Furniture
            </h3>
          </Link>

          {/* Appliances Category */}
          <Link to="/products?category=appliances" className="category-card">
            <h3>
              <span className="category-icon">🏠</span>
              Appliances
            </h3>
          </Link>
        </div>
      </section>
      {/* Why Choose RentEase Section */}
      <section className="why-choose-section">
        {/* Section Heading */}
        <h2>Why Choose RentEase?</h2>

        {/* Benefits Container */}
        <div className="benefits-container">
          {/* Affordable Rentals */}
          <div className="benefit-card">
            <span>💰</span>
            <h3>Affordable Rentals</h3>
            <p>Rent your favorite products at budget-friendly prices.</p>
          </div>

          {/* Easy Booking */}
          <div className="benefit-card">
            <span>📅</span>
            <h3>Easy Booking</h3>
            <p>Book products easily for your preferred dates.</p>
          </div>

          {/* Secure Access */}
          <div className="benefit-card">
            <span>🔒</span>
            <h3>Secure Access</h3>
            <p>Secure login and role-based access for users.</p>
          </div>
        </div>
      </section>
    </>
  );
}

// Export Home Component
export default Home;
