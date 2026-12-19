// Import User Model
const User = require("../models/User");

// Import bcryptjs library
const bcrypt = require("bcryptjs");

// Import JWT Library
const jwt = require("jsonwebtoken");

// Signup Controller - Handles User Registration Logic
async function signup(req, res) {
  try {
    // Signup Logic
    const { name, email, password } = req.body;

    // Password Hashing
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create User
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // Send Response
    res.status(201).json({
      message: "User Created Successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    // Duplicate Email Error
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email Already Exists",
      });
    }

    // Log Actual Error in Server Terminal
    console.error("Signup Error:", error);

    // Send Safe Error Message
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

// Login Controller - Handles User Login and Authentication
async function login(req, res) {
  try {
    // Receive User Data
    const { email, password } = req.body;

    // Find User from MongoDB and Include Password Field
    const user = await User.findOne({ email }).select("+password");

    // Check if User Exists
    if (!user) {
      return res.status(401).json({
        message: "Invalid Email or Password",
      });
    }

    // Password Verification
    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: "Invalid Email or Password",
      });
    }

    // Generate JWT Token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    // Send Successful Login Response
    res.status(200).json({
      message: "Login Successful",
      token: token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    // Log Actual Error in Server Terminal
    console.error("Login Error:", error);

    // Send Safe Error Message
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

// Export Controller
module.exports = { signup, login };
