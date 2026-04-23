import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "http://localhost:5000/api/feedback";

/**
 * Sends feedback data to backend API.
 * @param {Object} formData - User input data.
 * @returns {Promise<Object>} Created feedback.
 */
export const submitFeedback = async (formData) => {
  const response = await axios.post(API_BASE_URL, formData);
  return response.data;
};

/**
 * Fetches all feedback from backend API.
 * @returns {Promise<Array>} Feedback list.
 */
export const fetchFeedbackList = async () => {
  const response = await axios.get(API_BASE_URL);
  return response.data;
};

/**
 * Deletes feedback by id.
 * @param {string} feedbackId - Unique feedback id.
 * @returns {Promise<Object>} API response.
 */
export const removeFeedback = async (feedbackId) => {
  const response = await axios.delete(`${API_BASE_URL}/${feedbackId}`);
  return response.data;
};
