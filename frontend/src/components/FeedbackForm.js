import React, { useState } from "react";
import { isValidEmail } from "../utils/helpers";

const initialFormState = {
  name: "",
  email: "",
  message: ""
};

/**
 * Feedback form component.
 * @param {Object} props - Component props.
 * @param {Function} props.onSubmitFeedback - Submit feedback handler.
 * @returns {JSX.Element}
 */
const FeedbackForm = ({ onSubmitFeedback }) => {
  const [formData, setFormData] = useState(initialFormState);
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Handles input value updates for controlled form.
   * @param {React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>} event - Input change event.
   */
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  /**
   * Validates user inputs before submit.
   * @returns {boolean} Validation status.
   */
  const validateForm = () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormError("All fields are required.");
      return false;
    }

    if (!isValidEmail(formData.email)) {
      setFormError("Please enter a valid email address.");
      return false;
    }

    setFormError("");
    return true;
  };

  /**
   * Handles form submit and resets values on success.
   * @param {React.FormEvent<HTMLFormElement>} event - Form submit event.
   */
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmitFeedback(formData);
      // Reset form only after successful submission.
      setFormData(initialFormState);
    } catch (error) {
      setFormError(error.message || "Failed to submit feedback.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h4 className="card-title mb-3">Submit Feedback</h4>
        {formError && <div className="alert alert-danger py-2">{formError}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter your name"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea
              className="form-control"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Write your feedback"
              rows="4"
            />
          </div>

          <button type="submit" className="btn btn-primary w-100" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Feedback"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default FeedbackForm;
