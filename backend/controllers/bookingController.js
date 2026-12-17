// Import Booking Model
const Booking = require("../models/Booking");

// Import Product Model
const Product = require("../models/Product");

// Create Booking Controller
async function createBooking(req, res) {
  try {
    const { product, startDate, endDate } = req.body;
    const user = req.user._id;

    // Find Product in Database
    const existingProduct = await Product.findById(product);

    // Check Product Exists
    if (!existingProduct) {
      return res.status(404).json({
        message: "Product Not Found",
      });
    }

    // Check Product Availability
    if (!existingProduct.isAvailable) {
      return res.status(400).json({
        message: "Product is Not Available for Booking",
      });
    }

    // Convert Dates into JavaScript Date Objects
    const bookingStartDate = new Date(startDate);
    const bookingEndDate = new Date(endDate);

    // Get Current Date
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Validate Booking Dates
    if (
      isNaN(bookingStartDate.getTime()) ||
      isNaN(bookingEndDate.getTime()) ||
      bookingStartDate < today ||
      bookingEndDate <= bookingStartDate
    ) {
      return res.status(400).json({
        message: "Invalid Booking Dates",
      });
    }

    // Check Existing Booking
    const existingBooking = await Booking.findOne({
      product: existingProduct._id,
      startDate: { $lte: bookingEndDate },
      endDate: { $gte: bookingStartDate },
      status: { $nin: ["cancelled", "rejected"] },
    });

    // Reject Overlapping Booking
    if (existingBooking) {
      return res.status(400).json({
        message: "Product is Already Booked for These Dates",
      });
    }

    // Calculate Rental Days
    // 1. Time Difference
    const timeDifference =
      bookingEndDate.getTime() - bookingStartDate.getTime();

    // 2. Convert milliseconds into days
    const rentalDays = timeDifference / (1000 * 60 * 60 * 24) + 1;

    // Total Price Calculation
    const totalPrice = rentalDays * existingProduct.pricePerDay;

    // Create Booking in Database
    const booking = await Booking.create({
      product: existingProduct._id,
      user,
      startDate: bookingStartDate,
      endDate: bookingEndDate,
      totalPrice,
    });

    // Send Successful Response
    res.status(201).json({
      message: "Booking Created Successfully",
      booking,
    });
  } catch (error) {
    // Handle Error
    res.status(500).json({
      message: error.message,
    });
  }
}

// Customer - Get My Bookings Controller
async function getMyBookings(req, res) {
  try {
    const bookings = await Booking.find({
      user: req.user._id,
    }).populate("product", "name category pricePerDay image");

    res.status(200).json({
      message: "My Bookings Fetched Successfully",
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

// Admin Only - Get All Bookings Controller
async function getAllBookings(req, res) {
  try {
    const bookings = await Booking.find()
      .populate("product", "name category pricePerDay")
      .populate("user", "name email");

    res.status(200).json({
      message: "All Bookings Fetched Successfully",
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

// Customer - Cancel Booking Controller
async function cancelBooking(req, res) {
  try {
    const bookingID = req.params.id;
    const userID = req.user._id;

    const booking = await Booking.findOneAndUpdate(
      {
        _id: bookingID,
        user: userID,
        status: { $nin: ["cancelled", "rejected"] },
      },
      {
        status: "cancelled",
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!booking) {
      return res.status(404).json({
        message: "Booking Not Found",
      });
    }

    res.status(200).json({
      message: "Booking Cancelled Successfully",
      booking,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

// Admin Only - Confirm Booking Controller
async function confirmBooking(req, res) {
  try {
    // 1. Receive ID from URL
    const bookingID = req.params.id;

    // 2. Update Booking in Database
    const confirmedBooking = await Booking.findOneAndUpdate(
      {
        _id: bookingID,
        status: "pending",
      },
      {
        status: "confirmed",
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    // 3. Check If Booking Exists
    if (!confirmedBooking) {
      return res.status(404).json({
        message: "Booking Not Found",
      });
    }

    // 4. Send Successful Response
    res.status(200).json({
      message: "Booking Confirmed Successfully",
      booking: confirmedBooking,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

// Admin Only - Reject Booking Controller
async function rejectBooking(req, res) {
  try {
    // 1. Receive ID from URL
    const bookingID = req.params.id;

    // 2. Update Booking Status
    const rejectedBooking = await Booking.findOneAndUpdate(
      {
        _id: bookingID,
        status: "pending",
      },
      {
        status: "rejected",
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    // 3. Check If Booking Exists
    if (!rejectedBooking) {
      return res.status(404).json({
        message: "Booking Not Found",
      });
    }

    // 4. Send Successful Response
    res.status(200).json({
      message: "Booking Rejected Successfully",
      booking: rejectedBooking,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

// Export Booking Controller
module.exports = {
  createBooking,
  getMyBookings,
  getAllBookings,
  cancelBooking,
  confirmBooking,
  rejectBooking,
};
