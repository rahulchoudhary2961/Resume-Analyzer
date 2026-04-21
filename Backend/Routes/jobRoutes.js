const express = require("express");
const router = express.Router();
const { createJob, getAllJobs, getJobMatch } = require("../controllers/jobController");

// Job routes wired to controller methods
router.post("/create", createJob);
router.get("/all", getAllJobs);

// AI-powered job matching
router.post("/match", getJobMatch);

module.exports = router;