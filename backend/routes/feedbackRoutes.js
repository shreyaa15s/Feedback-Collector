const express = require("express");
const { createFeedback, getAllFeedback, deleteFeedback } = require("../controllers/feedbackController");

const router = express.Router();

router.post("/", createFeedback);
router.get("/", getAllFeedback);
router.delete("/:id", deleteFeedback);

module.exports = router;
