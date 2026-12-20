// Product Management APIs

// Import Express Module
const express = require("express");

// Import Product Controllers
const {
  addProduct,
  getAllProducts,
  getArchivedProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
  restoreProduct,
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

// Admin Only - Get Archived Products Route
router.get(
  "/archived",
  authMiddleware,
  authorizeRoles("admin"),
  getArchivedProducts,
);

// Get All Active Products Route
router.get("/", getAllProducts);

// Get Single Active Product Route
router.get("/:id", getSingleProduct);

// Admin Only - Update Product with Image Route
router.put(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  upload.single("image"),
  updateProduct,
);

// Admin Only - Archive Product Route
router.delete("/:id", authMiddleware, authorizeRoles("admin"), deleteProduct);

// Admin Only - Restore Archived Product Route
router.patch(
  "/:id/restore",
  authMiddleware,
  authorizeRoles("admin"),
  restoreProduct,
);

// Export Product Router
module.exports = router;
