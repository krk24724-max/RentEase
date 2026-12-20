// Import Mongoose Library
const mongoose = require("mongoose");

// Product Schema
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["electronics", "cameras", "furniture", "appliances"],
    },
    pricePerDay: {
      type: Number,
      required: true,
      min: 1,
    },

    // Product Image Path
    image: {
      type: String,
      required: false,
    },

    // Product Availability
    isAvailable: {
      type: Boolean,
      default: true,
    },

    // Soft Delete Status
    isDeleted: {
      type: Boolean,
      default: false,
    },

    // Product Created By
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

// Create and Export Product Model
module.exports = mongoose.model("Product", productSchema);
