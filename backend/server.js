// Import dotenv package
require("dotenv").config();

// Import express module
const express = require("express");

// Import CORS Package
const cors = require("cors");

// Import Database file
const connectDB = require("./config/database");

// Import Auth Router file
const authRoutes = require("./routes/authRoutes");

// Import Product Routes
const productRoutes = require("./routes/productRoutes");

// Import Booking Routes
const bookingRoutes = require("./routes/bookingRoutes");

// Create Express Application
const app = express();

// Enable CORS
app.use(cors());

// Register Middleware
app.use(express.json());

// Make Uploaded Images Accessible
app.use("/uploads", express.static("uploads"));

// Register Auth API Routes
app.use("/api/auth", authRoutes);

// Register Product API Routes
app.use("/api/products", productRoutes);

// Register Booking API Routes
app.use("/api/bookings", bookingRoutes);

// Handle Multer and Other Errors
app.use((error, req, res, next) => {
  // Set Default Status Code
  let statusCode = 500;

  // Check File Size Error
  if (error.code === "LIMIT_FILE_SIZE") {
    statusCode = 413;
  }

  // Check Invalid Image Error
  else if (error.message === "Only Image Files are Allowed") {
    statusCode = 400;
  }

  // Send Error Response
  res.status(statusCode).json({
    message: error.message,
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  // Home Route
  app.get("/", (req, res) => {
    res.send("Welcome to RentEase");
  });

  // Start Server
  app.listen(PORT, () => {
    console.log(`RentEase server running on port ${PORT}`);
  });
};

startServer();
