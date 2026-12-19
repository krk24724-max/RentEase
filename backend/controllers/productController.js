// Import Product Model
const Product = require("../models/Product");

// Import Booking Model
const Booking = require("../models/Booking");

// Import Cloudinary Configuration
const cloudinary = require("../config/cloudinary");

// Get Cloudinary Public ID from Image URL
function getCloudinaryPublicId(imageUrl) {
  if (!imageUrl || !imageUrl.includes("res.cloudinary.com")) {
    return null;
  }

  const uploadedPath = imageUrl.split("/upload/")[1];

  if (!uploadedPath) {
    return null;
  }

  // Remove Version Number
  const pathWithoutVersion = uploadedPath.replace(/^v\d+\//, "");

  // Remove File Extension
  return pathWithoutVersion.replace(/\.[^/.]+$/, "");
}

// Add Product Controller
async function addProduct(req, res) {
  try {
    const { name, description, category, pricePerDay } = req.body;

    const product = await Product.create({
      name,
      description,
      category,
      pricePerDay,
      image: req.file ? req.file.path : "",
      createdBy: req.user._id,
    });

    res.status(201).json({
      message: "Product Added Successfully",
      product: product,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

// Get All Products Controller
async function getAllProducts(req, res) {
  try {
    const { search, category, isAvailable, sort, page } = req.query;

    const filter = {};

    const requestedPage = Number(page);

    const currentPage =
      Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

    const limit = 5;
    const skip = (currentPage - 1) * limit;

    if (search) {
      filter.name = {
        $regex: search,
        $options: "i",
      };
    }

    if (category) {
      filter.category = category;
    }

    if (isAvailable !== undefined) {
      filter.isAvailable = isAvailable === "true";
    }

    const sortOrder = sort === "lowToHigh" ? 1 : -1;

    const products = await Product.find(filter)
      .sort({
        pricePerDay: sortOrder,
      })
      .skip(skip)
      .limit(limit);

    const totalProducts = await Product.countDocuments(filter);

    const totalPages = Math.ceil(totalProducts / limit);

    res.status(200).json({
      message: "Products Fetched Successfully",
      currentPage: currentPage,
      totalPages: totalPages,
      totalProducts: totalProducts,
      products: products,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

// Get Single Product Controller
async function getSingleProduct(req, res) {
  try {
    const productID = req.params.id;

    if (!/^[0-9a-fA-F]{24}$/.test(productID)) {
      return res.status(400).json({
        message: "Invalid Product ID",
      });
    }

    const product = await Product.findById(productID);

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
    res.status(500).json({
      message: error.message,
    });
  }
}

// Update Product Controller
async function updateProduct(req, res) {
  try {
    const productID = req.params.id;

    if (!/^[0-9a-fA-F]{24}$/.test(productID)) {
      return res.status(400).json({
        message: "Invalid Product ID",
      });
    }

    const existingProduct = await Product.findById(productID);

    if (!existingProduct) {
      return res.status(404).json({
        message: "Product Not Found",
      });
    }

    const updatedData = {
      name: req.body.name,
      description: req.body.description,
      category: req.body.category,
      pricePerDay: req.body.pricePerDay,
    };

    const oldImage = existingProduct.image;

    if (req.file) {
      updatedData.image = req.file.path;
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      productID,
      updatedData,
      { returnDocument: "after", runValidators: true },
    );

    if (!updatedProduct) {
      return res.status(404).json({
        message: "Product Not Found",
      });
    }

    // Delete Old Cloudinary Image
    if (req.file && oldImage) {
      const publicId = getCloudinaryPublicId(oldImage);

      if (publicId) {
        try {
          await cloudinary.uploader.destroy(publicId);
        } catch (error) {
          console.log("Old Cloudinary Image Delete Error:", error.message);
        }
      }
    }

    res.status(200).json({
      message: "Product Updated Successfully",
      product: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

// Delete Product Controller
async function deleteProduct(req, res) {
  try {
    const { id } = req.params;

    // Check Valid MongoDB ID
    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return res.status(400).json({
        message: "Invalid Product ID",
      });
    }

    // Check Whether Product Exists
    const existingProduct = await Product.findById(id);

    if (!existingProduct) {
      return res.status(404).json({
        message: "Product Not Found",
      });
    }

    // Check Whether Product Has Booking History
    const existingBooking = await Booking.exists({
      product: id,
    });

    // Prevent Deletion If Booking Exists
    if (existingBooking) {
      return res.status(400).json({
        message: "Cannot delete this product because booking history exists.",
      });
    }

    // Delete Product from MongoDB
    const deletedProduct = await Product.findByIdAndDelete(id);

    // Delete Product Image from Cloudinary
    if (deletedProduct.image) {
      const publicId = getCloudinaryPublicId(deletedProduct.image);

      if (publicId) {
        try {
          await cloudinary.uploader.destroy(publicId);
        } catch (error) {
          console.log("Cloudinary Image Delete Error:", error.message);
        }
      }
    }

    res.status(200).json({
      message: "Product Deleted Successfully",
      product: deletedProduct,
    });
  } catch (error) {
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
