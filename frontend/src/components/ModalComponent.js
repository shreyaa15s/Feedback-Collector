import React from "react";

/**
 * Reusable confirmation modal.
 * @param {Object} props - Component props.
 * @param {boolean} props.isOpen - Controls modal visibility.
 * @param {string} props.title - Modal title.
 * @param {string} props.message - Modal message.
 * @param {Function} props.onConfirm - Confirm handler.
 * @param {Function} props.onClose - Close handler.
 * @returns {JSX.Element|null}
 */
const ModalComponent = ({ isOpen, title, message, onConfirm, onClose }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal d-block" tabIndex="-1" role="dialog" aria-modal="true">
      <div className="modal-dialog modal-dialog-centered" role="document">
        <div className="modal-content shadow">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <p className="mb-0">{message}</p>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="button" className="btn btn-danger" onClick={onConfirm}>
              Delete
            </button>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show"></div>
    </div>
  );
};

export default ModalComponent;
