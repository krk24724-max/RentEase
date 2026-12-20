// Import Product Model
const Product = require("../models/Product");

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
      product,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

// Get All Active Products Controller
async function getAllProducts(req, res) {
  try {
    const { search, category, isAvailable, sort, page } = req.query;

    // Exclude Archived Products
    const filter = {
      isDeleted: { $ne: true },
    };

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
      .sort({ pricePerDay: sortOrder })
      .skip(skip)
      .limit(limit);

    const totalProducts = await Product.countDocuments(filter);
    const totalPages = Math.ceil(totalProducts / limit);

    res.status(200).json({
      message: "Products Fetched Successfully",
      currentPage,
      totalPages,
      totalProducts,
      products,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

// Get Archived Products Controller (Admin Only)
async function getArchivedProducts(req, res) {
  try {
    const products = await Product.find({
      isDeleted: true,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      message: "Archived Products Fetched Successfully",
      products,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

// Get Single Active Product Controller
async function getSingleProduct(req, res) {
  try {
    const productID = req.params.id;

    if (!/^[0-9a-fA-F]{24}$/.test(productID)) {
      return res.status(400).json({
        message: "Invalid Product ID",
      });
    }

    const product = await Product.findOne({
      _id: productID,
      isDeleted: { $ne: true },
    });

    if (!product) {
      return res.status(404).json({
        message: "Product Not Found",
      });
    }

    res.status(200).json({
      message: "Product Found",
      product,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

// Update Active Product Controller
async function updateProduct(req, res) {
  try {
    const productID = req.params.id;

    if (!/^[0-9a-fA-F]{24}$/.test(productID)) {
      return res.status(400).json({
        message: "Invalid Product ID",
      });
    }

    const existingProduct = await Product.findOne({
      _id: productID,
      isDeleted: { $ne: true },
    });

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

// Archive Product Controller (Soft Delete)
async function deleteProduct(req, res) {
  try {
    const { id } = req.params;

    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return res.status(400).json({
        message: "Invalid Product ID",
      });
    }

    const existingProduct = await Product.findOne({
      _id: id,
      isDeleted: { $ne: true },
    });

    if (!existingProduct) {
      return res.status(404).json({
        message: "Product Not Found",
      });
    }

    // Preserve Booking History
    const archivedProduct = await Product.findByIdAndUpdate(
      id,
      { isDeleted: true },
      { returnDocument: "after" },
    );

    res.status(200).json({
      message: "Product Archived Successfully",
      product: archivedProduct,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

// Restore Archived Product Controller
async function restoreProduct(req, res) {
  try {
    const { id } = req.params;

    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return res.status(400).json({
        message: "Invalid Product ID",
      });
    }

    const restoredProduct = await Product.findOneAndUpdate(
      {
        _id: id,
        isDeleted: true,
      },
      {
        isDeleted: false,
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!restoredProduct) {
      return res.status(404).json({
        message: "Archived Product Not Found",
      });
    }

    res.status(200).json({
      message: "Product Restored Successfully",
      product: restoredProduct,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

// Export Product Controllers
module.exports = {
  addProduct,
  getAllProducts,
  getArchivedProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
  restoreProduct,
};
