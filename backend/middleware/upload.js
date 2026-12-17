// Import Multer Library
const multer = require("multer");

// Import Path Module
const path = require("path");

// Configure Storage
const storage = multer.diskStorage({
  // Decide Folder where Image will be Stored
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },

  // Decide Uploaded Image Filename
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

// Allow Only Image Files
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp/;

  const isValidExtension = allowedTypes.test(
    path.extname(file.originalname).toLowerCase(),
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
