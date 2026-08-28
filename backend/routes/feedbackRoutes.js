const express = require("express");
const router = express.Router();
const {addFeedback, getFeedbacks,} = require("../controllers/feedbackController");

// Create Feedback
router.post("/feedback", addFeedback);

// Get Feedbacks
router.get("/feedback", getFeedbacks);

module.exports = router;