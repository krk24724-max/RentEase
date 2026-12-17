// Import useState and useEffect Hooks
import { useState, useEffect } from "react";

// Import Admin Products CSS
import "./AdminProducts.css";

// Import API Instance
import API from "../services/api";

// Create Admin Products Component
function AdminProducts() {
  // Store Existing Products
  const [products, setProducts] = useState([]);

  // Store Product Form Data
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "electronics",
    pricePerDay: "",
  });

  // Store Product Image
  const [image, setImage] = useState(null);

  // Store Editing Product ID
  const [editingProductId, setEditingProductId] = useState(null);

  // Store Product Selected for Deletion
  const [productToDelete, setProductToDelete] = useState(null);

  // Store Product Success Message
  const [successMessage, setSuccessMessage] = useState("");

  // Fetch Existing Products
  async function fetchProducts() {
    try {
      // Send API Request
      const response = await API.get("/products");

      // Store Products in State
      setProducts(response.data.products);
    } catch (error) {
      // Handle API Error
      alert(error.response?.data?.message || error.message);
    }
  }

  // Fetch Products When Page Loads
  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle Product Form Changes
  function handleChange(e) {
    // Get Input Name and Value
    const { name, value } = e.target;

    // Update Form Data
    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  // Handle Product Image Selection
  function handleImageChange(e) {
    // Get Selected Image File
    const selectedFile = e.target.files[0];

    // Store Selected Image
    if (selectedFile) {
      setImage(selectedFile);
    }
  }

  // Handle Product Form Submission
  async function handleSubmit(e) {
    // Store Form Element
    const form = e.currentTarget;

    // Prevent Page Reload
    e.preventDefault();

    try {
      // Create FormData Object
      const productData = new FormData();

      // Add Product Details
      productData.append("name", formData.name);
      productData.append("description", formData.description);
      productData.append("category", formData.category);
      productData.append("pricePerDay", formData.pricePerDay);

      // Add Product Image
      if (image) {
        productData.append("image", image);
      }

      // Send Product Data to Backend
      const response = editingProductId
        ? await API.put(`/products/${editingProductId}`, productData)
        : await API.post("/products", productData);

      // Refresh Products List
      await fetchProducts();

      // Store Product Success Message
      setSuccessMessage(response.data.message);

      // Hide Success Message After 3 Seconds
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);

      // Reset Form Data
      setFormData({
        name: "",
        description: "",
        category: "electronics",
        pricePerDay: "",
      });

      // Reset Image
      setImage(null);

      // Reset Editing Product ID
      setEditingProductId(null);

      // Reset Form Inputs
      form.reset();
    } catch (error) {
      // Show Product Save Error
      alert(error.response?.data?.message || error.message);
    }
  }

  // Open Product Deletion Modal
  function handleDeleteProduct(productId) {
    setProductToDelete(productId);
  }

  // Confirm Product Deletion
  async function confirmDeleteProduct() {
    try {
      // Send Delete Request to Backend
      const response = await API.delete(`/products/${productToDelete}`);

      // Store Product Success Message
      setSuccessMessage(response.data.message);

      // Hide Success Message After 3 Seconds
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);

      // Refresh Products List
      await fetchProducts();

      // Close Confirmation Modal
      setProductToDelete(null);
    } catch (error) {
      // Handle Delete Error
      alert(error.response?.data?.message || error.message);
    }
  }

  // Close Edit Product Modal
  function closeEditModal() {
    // Close Edit Modal
    setEditingProductId(null);

    // Reset Form Data
    setFormData({
      name: "",
      description: "",
      category: "electronics",
      pricePerDay: "",
    });

    // Reset Selected Image
    setImage(null);
  }

  // Handle Product Editing
  function handleEditProduct(product) {
    // Store Existing Product Details
    setFormData({
      name: product.name,
      description: product.description,
      category: product.category,
      pricePerDay: product.pricePerDay,
    });

    // Store Editing Product ID
    setEditingProductId(product._id);

    // Reset Selected Image
    setImage(null);
  }

  return (
    <div className="admin-products">
      <h1>Manage Products</h1>
      <p>Admin can manage all rental products here.</p>

      {/* Display Product Success Message */}
      {successMessage && (
        <div className="product-success-message" role="status">
          {successMessage}
        </div>
      )}

      {/* Add Product Form and Edit Product Modal */}
      <div
        className={editingProductId ? "edit-modal-overlay" : ""}
        onClick={editingProductId ? closeEditModal : undefined}
      >
        <form
          className={`admin-product-form ${
            editingProductId ? "edit-product-modal" : ""
          }`}
          onSubmit={handleSubmit}
          onClick={(e) => e.stopPropagation()}
        >
          <h2>{editingProductId ? "Edit Product" : "Add New Product"}</h2>

          {/* Product Name */}
          <label htmlFor="name">Product Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          {/* Product Description */}
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          {/* Product Category */}
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="electronics">Electronics</option>
            <option value="cameras">Cameras</option>
            <option value="furniture">Furniture</option>
            <option value="appliances">Appliances</option>
          </select>

          {/* Rental Price */}
          <label htmlFor="pricePerDay">Price Per Day</label>
          <input
            type="number"
            id="pricePerDay"
            name="pricePerDay"
            value={formData.pricePerDay}
            onChange={handleChange}
            min="1"
            required
          />

          {/* Product Image */}
          <label htmlFor="image">Product Image</label>
          <input
            type="file"
            id="image"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleImageChange}
          />

          {/* Update or Add Product Button */}
          <button type="submit">
            {editingProductId ? "Update Product" : "Add Product"}
          </button>

          {/* Cancel Update Button */}
          {editingProductId && (
            <button
              type="button"
              className="cancel-update-btn"
              onClick={closeEditModal}
            >
              Cancel Update
            </button>
          )}
        </form>
      </div>

      {/* Display Existing Products */}
      <div className="admin-products-list">
        <h2>All Products</h2>

        {products.length === 0 ? (
          <p>No products available.</p>
        ) : (
          products.map((product) => (
            <div key={product._id} className="admin-product-card">
              {/* Display Product Image */}
              {product.image && (
                <img
                  src={`http://localhost:5000/${product.image.replace(/\\/g, "/")}`}
                  alt={product.name}
                  width="150"
                />
              )}

              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p>Category: {product.category}</p>
              <p>Price Per Day: ₹{product.pricePerDay}</p>

              {/* Edit Product Button */}
              <button
                type="button"
                className="edit-product-btn"
                onClick={() => handleEditProduct(product)}
              >
                Edit Product
              </button>

              {/* Delete Product Button */}
              <button
                type="button"
                className="delete-product-btn"
                onClick={() => handleDeleteProduct(product._id)}
              >
                Delete Product
              </button>
            </div>
          ))
        )}
      </div>

      {/* Product Deletion Confirmation Modal */}
      {productToDelete && (
        <div
          className="delete-modal-overlay"
          onClick={() => setProductToDelete(null)}
        >
          <div className="delete-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Delete Product?</h2>

            <p>Are you sure you want to delete this product?</p>

            {/* Modal Action Buttons */}
            <div className="delete-modal-actions">
              <button
                type="button"
                className="delete-modal-no"
                onClick={() => setProductToDelete(null)}
              >
                No, Go Back
              </button>

              <button
                type="button"
                className="delete-modal-yes"
                onClick={confirmDeleteProduct}
              >
                Yes, Delete Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Export Admin Products
export default AdminProducts;
