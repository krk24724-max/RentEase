// Import Link from React Router
import { Link } from "react-router-dom";

// Import Footer CSS
import "./Footer.css";

// Create Footer Component
function Footer() {
  return (
    <footer className="footer">
      {/* Footer Main Content */}
      <div className="footer-container">
        {/* About RentEase */}
        <div className="footer-about">
          <h2>RentEase</h2>
          <p>
            Rent your favorite products at affordable prices. Enjoy renting with
            RentEase!
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
        </div>

        {/* Product Categories */}
        <div className="footer-categories">
          <h3>Categories</h3>
          <p>Electronics</p>
          <p>Cameras</p>
          <p>Furniture</p>
          <p>Appliances</p>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} RentEase. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

// Export Footer Component
export default Footer;
