import React from "react";
import FeedbackItem from "./FeedbackItem";

/**
 * Feedback list renderer.
 * @param {Object} props - Component props.
 * @param {Array} props.feedbackList - Filtered feedback list.
 * @param {boolean} props.isLoading - Loading status.
 * @param {Function} props.onDeleteClick - Delete click handler.
 * @returns {JSX.Element}
 */
const FeedbackList = ({ feedbackList, isLoading, onDeleteClick }) => {
  if (isLoading) {
    return (
      <div className="text-center py-4">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-2 mb-0">Loading feedback...</p>
      </div>
    );
  }

  if (!feedbackList.length) {
    return (
      <div className="alert alert-info mb-0" role="alert">
        No feedback found.
      </div>
    );
  }

  return (
    <div>
      {feedbackList.map((feedbackItem) => (
        <FeedbackItem
          key={feedbackItem._id}
          feedbackItem={feedbackItem}
          onDeleteClick={onDeleteClick}
        />
      ))}
    </div>
  );
};

export default FeedbackList;
