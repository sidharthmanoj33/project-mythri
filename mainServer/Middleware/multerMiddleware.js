const multer = require("multer");
const path = require("path");

// Storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    console.log("Uploading file to: uploads/");
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueFilename = file.fieldname + "-" + Date.now() + path.extname(file.originalname);
    console.log("Generated filename:", uniqueFilename);
    cb(null, uniqueFilename);
  },
});

// File filter
const fileFilter = (req, file, cb) => {
  console.log("Received file type:", file.mimetype);

  const allowedTypes = ["image/jpeg", "image/png"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Invalid file type. Only JPEG, PNG are allowed."), false);
  }
};

// Initialize multer
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max size
});

module.exports = upload;
