const Feedback = require("../models/feedbackModel");

/**
 * Creates feedback in database.
 * @param {Object} payload - Feedback payload.
 * @param {string} payload.name - User name.
 * @param {string} payload.email - User email.
 * @param {string} payload.message - Feedback message.
 * @returns {Promise<Object>}
 */
const createFeedbackEntry = async (payload) => {
  return Feedback.create(payload);
};

/**
 * Returns sorted feedback list.
 * @returns {Promise<Array>}
 */
const getFeedbackEntries = async () => {
  return Feedback.find().sort({ createdAt: -1 });
};

/**
 * Deletes feedback by id.
 * @param {string} feedbackId - Feedback id.
 * @returns {Promise<Object|null>}
 */
const deleteFeedbackEntry = async (feedbackId) => {
  return Feedback.findByIdAndDelete(feedbackId);
};

module.exports = {
  createFeedbackEntry,
  getFeedbackEntries,
  deleteFeedbackEntry
};
