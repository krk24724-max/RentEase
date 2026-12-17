// Import Product Model
const Product = require("../models/Product");

// Import File System Module
const fs = require("fs");

// Add Product Controller
async function addProduct(req, res) {
  try {
    const { name, description, category, pricePerDay } = req.body;

    // Create Product in MongoDB
    const product = await Product.create({
      name,
      description,
      category,
      pricePerDay,
      image: req.file ? req.file.path : "",
      createdBy: req.user._id,
    });

    // Send Successful Response
    res.status(201).json({
      message: "Product Added Successfully",
      product: product,
    });
  } catch (error) {
    // Handle Error
    res.status(500).json({
      message: error.message,
    });
  }
}

// Get All Products Controller
async function getAllProducts(req, res) {
  try {
    // Get search, category, availability, sorting and page from URL
    const { search, category, isAvailable, sort, page } = req.query;

    // Create empty filter object
    const filter = {};

    // Set current page and product per page
    const currentPage = Number(page) || 1;
    const limit = 5;

    // Calculate products to skip
    const skip = (currentPage - 1) * limit;

    // Check if search exists
    if (search) {
      // Search product by name
      filter.name = {
        $regex: search, // Match search text
        $options: "i", // Ignore uppercase/lowercase
      };
    }

    // Check if category exists
    if (category) {
      // Filter Products by category
      filter.category = category;
    }

    // Check if availability exists
    if (isAvailable !== undefined) {
      // Filter products by availability
      filter.isAvailable = isAvailable === "true";
    }

    // Set sorting order
    const sortOrder = sort === "lowToHigh" ? 1 : -1;

    // Fetch and Sort Products
    const products = await Product.find(filter)
      .sort({
        pricePerDay: sortOrder,
      })
      .skip(skip)
      .limit(limit);

    // Count Total Matching Products
    const totalProducts = await Product.countDocuments(filter);

    // Calculate Total Pages
    const totalPages = Math.ceil(totalProducts / limit);

    // Send Successful Response
    res.status(200).json({
      message: "Products Fetched Successfully",
      currentPage: currentPage,
      totalPages: totalPages,
      totalProducts: totalProducts,
      products: products,
    });
  } catch (error) {
    // Handle Error
    res.status(500).json({
      message: error.message,
    });
  }
}

// Get Single Product Controller
async function getSingleProduct(req, res) {
  try {
    // Get Product ID from URL
    const product = await Product.findById(req.params.id);

    // Check if Product Exists
    if (!product) {
      return res.status(404).json({
        message: "Product Not Found",
      });
    }

    res.status(200).json({
      message: "Product Found",
      product: product,
    });
  } catch (error) {
    // Handle Error
    res.status(500).json({
      message: error.message,
    });
  }
}

// Update Product Controller
async function updateProduct(req, res) {
  try {
    // Receive Product ID from URL
    const productID = req.params.id;

    // Find Existing Product
    const existingProduct = await Product.findById(productID);

    // Check if Product Exists
    if (!existingProduct) {
      return res.status(404).json({
        message: "Product Not Found",
      });
    }

    // Receive Updated Data from Request Body
    const updatedData = req.body;

    // Store Old Image Path
    const oldImage = existingProduct.image;

    // Check if New Image is Uploaded
    if (req.file) {
      // Save New Image Path
      updatedData.image = req.file.path;
    }

    // Update Product in MongoDB
    const updatedProduct = await Product.findByIdAndUpdate(
      productID,
      updatedData,
      { returnDocument: "after", runValidators: true },
    );

    // Check if Product Exists
    if (!updatedProduct) {
      return res.status(404).json({
        message: "Product Not Found",
      });
    }

    // Delete Old Image After Successful Update
    if (req.file && oldImage) {
      fs.unlink(oldImage, (error) => {
        if (error) {
          console.log("Old Image Delete Error:", error.message);
        }
      });
    }

    // Send Successful Response
    res.status(200).json({
      message: "Product Updated Successfully",
      product: updatedProduct,
    });
  } catch (error) {
    // Handle Error
    res.status(500).json({
      message: error.message,
    });
  }
}

// Delete Product Controller
async function deleteProduct(req, res) {
  try {
    // Get Product ID from URL
    const { id } = req.params;

    // Delete Product from MongoDB
    const deletedProduct = await Product.findByIdAndDelete(id);

    // Check if Product Exists
    if (!deletedProduct) {
      return res.status(404).json({
        message: "Product Not Found",
      });
    }

    // Send Successful Response
    res.status(200).json({
      message: "Product Deleted Successfully",
      product: deletedProduct,
    });
  } catch (error) {
    // Handle Error
    res.status(500).json({
      message: error.message,
    });
  }
}

// Export Product Controller
module.exports = {
  addProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
};
