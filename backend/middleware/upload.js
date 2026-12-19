// Import Multer Library
const multer = require("multer");

// Import Cloudinary Storage
const { CloudinaryStorage } = require("multer-storage-cloudinary");

// Import Cloudinary Configuration
const cloudinary = require("../config/cloudinary");

// Configure Cloudinary Storage
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "rentease/products",
    allowed_formats: ["jpeg", "jpg", "png", "webp"],
  },
});

// Allow Only Image Files
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp/;

  const isValidExtension = allowedTypes.test(
    require("path").extname(file.originalname).toLowerCase(),
  );

  const isValidMimeType = allowedTypes.test(file.mimetype);

  if (isValidExtension && isValidMimeType) {
    cb(null, true);
  } else {
    cb(new Error("Only Image Files are Allowed"));
  }
};

// Configure Multer
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,

  // Set Maximum File Size to 2MB
  limits: {
    fileSize: 2 * 1024 * 1024,
  },
});

// Export Upload Middleware
module.exports = upload;
