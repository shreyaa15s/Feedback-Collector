import React from "react";

/**
 * Single feedback list item.
 * @param {Object} props - Component props.
 * @param {Object} props.feedbackItem - Single feedback object.
 * @param {Function} props.onDeleteClick - Delete click handler.
 * @returns {JSX.Element}
 */
const FeedbackItem = ({ feedbackItem, onDeleteClick }) => {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div>
            <h5 className="mb-1">{feedbackItem.name}</h5>
            <p className="mb-1 text-muted">{feedbackItem.email}</p>
          </div>
          <button className="btn btn-outline-danger btn-sm" onClick={() => onDeleteClick(feedbackItem)}>
            Delete
          </button>
        </div>
        <p className="mb-2">{feedbackItem.message}</p>
        <small className="text-secondary">
          {new Date(feedbackItem.createdAt).toLocaleString()}
        </small>
      </div>
    </div>
  );
};

export default FeedbackItem;
