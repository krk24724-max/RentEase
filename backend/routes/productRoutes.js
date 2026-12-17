// Product Management APIs

// Import Express Module
const express = require("express");

// Import Product Controllers
const {
  addProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

// Import Authentication Middleware
const authMiddleware = require("../middleware/authMiddleware");

// Import Authorization Middleware
const authorizeRoles = require("../middleware/roleMiddleware");

// Import Multer Upload Middleware
const upload = require("../middleware/upload");

// Create Router Object
const router = express.Router();

// Admin Only - Add Product with Image Route
router.post(
  "/",
  authMiddleware,
  authorizeRoles("admin"),
  upload.single("image"),
  addProduct,
);

// Get All Products Route
router.get("/", getAllProducts);

// Get Single Product Route
router.get("/:id", getSingleProduct);

// Admin Only - Update Product with Image Route
router.put(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  upload.single("image"),
  updateProduct,
);

// Admin Only - Delete Product Route
router.delete("/:id", authMiddleware, authorizeRoles("admin"), deleteProduct);

// Export Product Router
module.exports = router;
