const express = require("express");
const router = express.Router();
const multer = require("multer");
const { uploadResume, getResumeSuggestions } = require("../controllers/resumeController");

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== "application/pdf") {
      return cb(new Error("Only PDF files are allowed"));
    }

    cb(null, true);
  },
});

function handleUpload(req, res, next) {
  upload.single("resume")(req, res, (err) => {
    if (!err) {
      return next();
    }

    if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({ error: "File size must be less than 5MB" });
    }

    return res.status(400).json({ error: err.message || "Invalid file upload" });
  });
}

// Resume upload route wired to controller
router.post("/upload", handleUpload, uploadResume);

// AI-powered resume suggestions
router.post("/suggestions", getResumeSuggestions);

module.exports = router;
