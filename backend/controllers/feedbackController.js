const {
  createFeedbackEntry,
  getFeedbackEntries,
  deleteFeedbackEntry
} = require("../services/feedbackService");

/**
 * Creates a new feedback entry.
 * @param {import("express").Request} req - Express request object.
 * @param {import("express").Response} res - Express response object.
 * @returns {Promise<void>}
 */
const createFeedback = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const feedback = await createFeedbackEntry({ name, email, message });
    return res.status(201).json(feedback);
  } catch (error) {
    return res.status(500).json({ message: "Failed to create feedback.", error: error.message });
  }
};

/**
 * Returns all feedback entries.
 * @param {import("express").Request} req - Express request object.
 * @param {import("express").Response} res - Express response object.
 * @returns {Promise<void>}
 */
const getAllFeedback = async (req, res) => {
  try {
    const feedbackList = await getFeedbackEntries();
    return res.status(200).json(feedbackList);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch feedback.", error: error.message });
  }
};

/**
 * Deletes one feedback entry by id.
 * @param {import("express").Request} req - Express request object.
 * @param {import("express").Response} res - Express response object.
 * @returns {Promise<void>}
 */
const deleteFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedFeedback = await deleteFeedbackEntry(id);

    if (!deletedFeedback) {
      return res.status(404).json({ message: "Feedback not found." });
    }

    return res.status(200).json({ message: "Feedback deleted successfully." });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete feedback.", error: error.message });
  }
};

module.exports = {
  createFeedback,
  getAllFeedback,
  deleteFeedback
};
