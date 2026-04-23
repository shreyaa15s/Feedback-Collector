/**
 * Validates if provided email format is correct.
 * @param {string} email - Email string.
 * @returns {boolean} Validation result.
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Converts date string into input-friendly YYYY-MM-DD format.
 * @param {string} dateString - Date value.
 * @returns {string} Formatted date string.
 */
export const formatDateForInput = (dateString) => {
  const date = new Date(dateString);
  return date.toISOString().split("T")[0];
};

/**
 * Filters feedback by search term and date.
 * @param {Array} feedbackList - Original feedback list.
 * @param {string} searchText - Search keyword for name or message.
 * @param {string} filterDate - Selected date.
 * @returns {Array} Filtered feedback list.
 */
export const filterFeedbackData = (feedbackList, searchText, filterDate) => {
  return feedbackList.filter((item) => {
    const normalizedSearch = searchText.toLowerCase().trim();
    const matchesSearch =
      item.name.toLowerCase().includes(normalizedSearch) ||
      item.message.toLowerCase().includes(normalizedSearch);

    const matchesDate = filterDate ? formatDateForInput(item.createdAt) === filterDate : true;

    return matchesSearch && matchesDate;
  });
};
