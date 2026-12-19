// Import Products CSS
import "./Products.css";

// Import useState and useEffect Hooks
import { useState, useEffect } from "react";

// Import useSearchParams from React Router
import { useSearchParams } from "react-router-dom";

// Import API Instance
import API, { getImageUrl } from "../services/api";

// Create Products Component
function Products() {
  // Store Products Data
  const [products, setProducts] = useState([]);

  // Get Category from URL
  const [searchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category");

  // Store Product Search Text
  const [searchTerm, setSearchTerm] = useState("");

  // Store Product Sorting Order
  const [sortOrder, setSortOrder] = useState("");

  // Store Current Page Number
  const [currentPage, setCurrentPage] = useState(1);

  // Store Total Number of Pages
  const [totalPages, setTotalPages] = useState(1);

  // Store Loading State
  const [isLoading, setIsLoading] = useState(true);

  // Store API Error Message
  const [error, setError] = useState("");

  // Store Selected Product
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Store Booking Start Date
  const [startDate, setStartDate] = useState("");

  // Store Booking End Date
  const [endDate, setEndDate] = useState("");

  // Get Today's Date
  const today = new Date().toISOString().split("T")[0];

  // Calculate Rental Days
  const rentalDays =
    startDate && endDate && endDate > startDate
      ? (new Date(endDate + "T00:00:00") - new Date(startDate + "T00:00:00")) /
          (1000 * 60 * 60 * 24) +
        1
      : 0;

  // Calculate Total Rental Price
  const totalPrice =
    selectedProduct && rentalDays > 0
      ? rentalDays * selectedProduct.pricePerDay
      : 0;

  // Fetch Products When Filters Change
  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        // Start Loading
        setIsLoading(true);

        // Clear Previous Error
        setError("");

        // Send Search, Category and Sorting Filters to Backend
        const response = await API.get("/products", {
          params: {
            category: selectedCategory || undefined,
            search: searchTerm || undefined,
            sort: sortOrder || undefined,
            page: currentPage,
          },
        });

        // Store Products in State
        if (isMounted) {
          setProducts(response.data.products);

          // Store Total Pages
          setTotalPages(response.data.totalPages);
        }
      } catch (error) {
        // Store API Error Message
        if (isMounted) {
          setError(error.response?.data?.message || "Failed to Fetch Products");
        }
      } finally {
        // Stop Loading
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, [selectedCategory, searchTerm, sortOrder, currentPage]);

  // Handle Booking Creation
  async function handleBooking(e) {
    // Prevent Page Reload
    e.preventDefault();

    // Validate Booking Dates
    if (endDate <= startDate) {
      alert("End Date must be after Start Date");
      return;
    }

    try {
      // Send Booking Data to Backend
      const response = await API.post("/bookings", {
        product: selectedProduct._id,
        startDate,
        endDate,
      });

      // Show Success Message
      alert(response.data.message);

      // Reset Booking Form
      setSelectedProduct(null);
      setStartDate("");
      setEndDate("");
    } catch (error) {
      // Show Booking Error
      alert(error.response?.data?.message || error.message);
    }
  }

  // Close Booking Modal
  function closeBookingForm() {
    setSelectedProduct(null);
    setStartDate("");
    setEndDate("");
  }

  return (
    <div className="products">
      <h1>Our Products</h1>
      <p>Explore products available for rent.</p>

      {/* Product Search and Sorting */}
      <div className="product-filters">
        {/* Search Products */}
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
        />

        {/* Sort Products by Price */}
        <select
          value={sortOrder}
          onChange={(e) => {
            setSortOrder(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">Default Sorting</option>
          <option value="lowToHigh">Price: Low to High</option>
          <option value="highToLow">Price: High to Low</option>
        </select>
      </div>

      {/* Show Loading Message */}
      {isLoading ? (
        <p className="loading-message">Loading products...</p>
      ) : error ? (
        /* Show Error Message */
        <p className="error-message">{error}</p>
      ) : products.length === 0 ? (
        /* Show Empty Products Message */
        <p className="empty-message">No products available.</p>
      ) : (
        /* Display Products */
        <div className="product-list">
          {products.map((product) => (
            <div key={product._id} className="product-card">
              {/* Display Product Image */}
              {product.image && (
                <img
                  src={getImageUrl(product.image)}
                  alt={product.name}
                  className="product-image"
                />
              )}

              <h2>{product.name}</h2>
              <p>{product.description}</p>
              <p>{product.pricePerDay} / day</p>

              <button onClick={() => setSelectedProduct(product)}>
                Book Now
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {!isLoading && !error && products.length > 0 && totalPages > 1 && (
        <div className="pagination">
          {/* Previous Page Button */}
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
          >
            Previous
          </button>

          {/* Page Number Buttons */}
          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (page) => (
              <button
                type="button"
                key={page}
                className={currentPage === page ? "active" : ""}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ),
          )}

          {/* Next Page Button */}
          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
          >
            Next
          </button>
        </div>
      )}

      {/* Show Booking Form */}
      {selectedProduct && (
        <div className="booking-modal-overlay" onClick={closeBookingForm}>
          <form
            className="booking-form"
            onSubmit={handleBooking}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              className="booking-modal-close"
              onClick={closeBookingForm}
            >
              &times;
            </button>
            <h2>Book {selectedProduct.name}</h2>

            {/* Start Date Input */}
            <label htmlFor="startDate">Start Date</label>
            <input
              type="date"
              id="startDate"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
              min={today}
            />

            {/* End Date Input */}
            <label htmlFor="endDate">End Date</label>
            <input
              type="date"
              id="endDate"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
              min={startDate || today}
            />

            {/* Display Price Per Day */}
            <p>Price Per Day: &#8377;{selectedProduct.pricePerDay}</p>

            {/* Display Rental Days */}
            <p>Rental Days: {rentalDays}</p>

            {/* Display Total Rental Price */}
            <p>Total Price: &#8377;{totalPrice}</p>

            {/* Booking Submit Button */}
            <button type="submit">Confirm Booking</button>
          </form>
        </div>
      )}
    </div>
  );
}

// Export Products Component
export default Products;
