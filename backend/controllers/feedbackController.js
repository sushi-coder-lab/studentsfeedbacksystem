const Feedback = require("../models/Feedback");
// Add Feedback

const addFeedback = async (req, res) => {
  try {
    const feedback = new Feedback({
      name: req.body.name,
      rating: req.body.rating,
      comment: req.body.comment,
    });

    await feedback.save();
    res.status(201).json({
      message: "Feedback Added",
      feedback,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Feedbacks

const getFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find();
    res.json(feedbacks);           //res.status(200).json(feedbacks);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {addFeedback, getFeedbacks,};