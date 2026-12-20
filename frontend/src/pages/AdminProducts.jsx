// Import useState, useEffect and useCallback Hooks
import { useState, useEffect, useCallback } from "react";

// Import Admin Products CSS
import "./AdminProducts.css";

// Import API Instance
import API, { getImageUrl } from "../services/api";

// Create Admin Products Component
function AdminProducts() {
  // Store Active Products
  const [products, setProducts] = useState([]);

  // Store Archived Products
  const [archivedProducts, setArchivedProducts] = useState([]);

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

  // Store Product Selected for Archiving
  const [productToDelete, setProductToDelete] = useState(null);

  // Store Product Success Message
  const [successMessage, setSuccessMessage] = useState("");

  // Fetch Active and Archived Products
  const fetchProducts = useCallback(async () => {
    try {
      const [activeResponse, archivedResponse] = await Promise.all([
        API.get("/products"),
        API.get("/products/archived"),
      ]);

      setProducts(activeResponse.data.products);
      setArchivedProducts(archivedResponse.data.products);
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  }, []);

  // Fetch Products When Page Loads
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Handle Product Form Changes
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  // Handle Product Image Selection
  function handleImageChange(e) {
    const selectedFile = e.target.files[0];

    if (selectedFile) {
      setImage(selectedFile);
    }
  }

  // Handle Product Form Submission
  async function handleSubmit(e) {
    const form = e.currentTarget;
    e.preventDefault();

    try {
      const productData = new FormData();

      productData.append("name", formData.name);
      productData.append("description", formData.description);
      productData.append("category", formData.category);
      productData.append("pricePerDay", formData.pricePerDay);

      if (image) {
        productData.append("image", image);
      }

      const response = editingProductId
        ? await API.put(`/products/${editingProductId}`, productData)
        : await API.post("/products", productData);

      await fetchProducts();

      setSuccessMessage(response.data.message);

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);

      setFormData({
        name: "",
        description: "",
        category: "electronics",
        pricePerDay: "",
      });

      setImage(null);
      setEditingProductId(null);
      form.reset();
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  }

  // Open Product Archive Confirmation Modal
  function handleDeleteProduct(productId) {
    setProductToDelete(productId);
  }

  // Archive Product
  async function confirmDeleteProduct() {
    try {
      const response = await API.delete(`/products/${productToDelete}`);

      setSuccessMessage(response.data.message);

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);

      await fetchProducts();

      setProductToDelete(null);
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  }

  // Restore Archived Product
  async function handleRestoreProduct(productId) {
    try {
      const response = await API.patch(`/products/${productId}/restore`);

      setSuccessMessage(response.data.message);

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);

      await fetchProducts();
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  }

  // Close Edit Product Modal
  function closeEditModal() {
    setEditingProductId(null);

    setFormData({
      name: "",
      description: "",
      category: "electronics",
      pricePerDay: "",
    });

    setImage(null);
  }

  // Handle Product Editing
  function handleEditProduct(product) {
    setFormData({
      name: product.name,
      description: product.description,
      category: product.category,
      pricePerDay: product.pricePerDay,
    });

    setEditingProductId(product._id);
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

      {/* Display Active Products */}
      <div className="admin-products-list">
        <h2>All Products</h2>

        {products.length === 0 ? (
          <p>No active products available.</p>
        ) : (
          products.map((product) => (
            <div key={product._id} className="admin-product-card">
              {/* Display Product Image */}
              {product.image && (
                <img
                  src={getImageUrl(product.image)}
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

              {/* Archive Product Button */}
              <button
                type="button"
                className="delete-product-btn"
                onClick={() => handleDeleteProduct(product._id)}
              >
                Archive Product
              </button>
            </div>
          ))
        )}
      </div>

      {/* Display Archived Products */}
      <div className="admin-products-list">
        <h2>Archived Products</h2>

        {archivedProducts.length === 0 ? (
          <p>No archived products available.</p>
        ) : (
          archivedProducts.map((product) => (
            <div key={product._id} className="admin-product-card">
              {/* Display Archived Product Image */}
              {product.image && (
                <img
                  src={getImageUrl(product.image)}
                  alt={product.name}
                  width="150"
                />
              )}

              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p>Category: {product.category}</p>
              <p>Price Per Day: ₹{product.pricePerDay}</p>
              <p>Product Status: Archived</p>

              {/* Restore Product Button */}
              <button
                type="button"
                className="edit-product-btn"
                onClick={() => handleRestoreProduct(product._id)}
              >
                Restore Product
              </button>
            </div>
          ))
        )}
      </div>

      {/* Product Archive Confirmation Modal */}
      {productToDelete && (
        <div
          className="delete-modal-overlay"
          onClick={() => setProductToDelete(null)}
        >
          <div className="delete-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Archive Product?</h2>

            <p>
              Are you sure you want to archive this product? It will be hidden
              from customers, but its booking history will be preserved.
            </p>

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
                Yes, Archive Product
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
