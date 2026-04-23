import React, { useEffect, useMemo, useState } from "react";
import FeedbackForm from "../components/FeedbackForm";
import FeedbackList from "../components/FeedbackList";
import ModalComponent from "../components/ModalComponent";
import { fetchFeedbackList, removeFeedback, submitFeedback } from "../services/feedbackService";
import { filterFeedbackData } from "../utils/helpers";

/**
 * Home page containing form and feedback list.
 * @returns {JSX.Element}
 */
const Home = () => {
  const [feedbackData, setFeedbackData] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [selectedFeedback, setSelectedFeedback] = useState(null);

  /**
   * Loads feedback list from backend.
   * @returns {Promise<void>}
   */
  const loadFeedback = async () => {
    setIsLoading(true);
    try {
      const feedbackList = await fetchFeedbackList();
      setFeedbackData(feedbackList);
      setPageError("");
    } catch (error) {
      setPageError(error.response?.data?.message || "Failed to load feedback data.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadFeedback();
  }, []);

  /**
   * Sends new feedback and updates local list.
   * @param {Object} formData - User form data.
   * @returns {Promise<void>}
   */
  const handleSubmitFeedback = async (formData) => {
    const newFeedback = await submitFeedback(formData);
    // Place newest feedback at top for better UX.
    setFeedbackData((prevData) => [newFeedback, ...prevData]);
  };

  /**
   * Removes selected feedback from backend and state.
   * @returns {Promise<void>}
   */
  const confirmDeleteFeedback = async () => {
    if (!selectedFeedback) {
      return;
    }

    try {
      await removeFeedback(selectedFeedback._id);
      setFeedbackData((prevData) => prevData.filter((item) => item._id !== selectedFeedback._id));
      setPageError("");
    } catch (error) {
      setPageError(error.response?.data?.message || "Failed to delete feedback.");
    } finally {
      setSelectedFeedback(null);
    }
  };

  const filteredFeedback = useMemo(
    () => filterFeedbackData(feedbackData, searchKeyword, filterDate),
    [feedbackData, searchKeyword, filterDate]
  );

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <h1 className="mb-4 text-center">Feedback Collector</h1>

          {pageError && <div className="alert alert-danger">{pageError}</div>}

          <FeedbackForm onSubmitFeedback={handleSubmitFeedback} />

          <div className="card mb-3 shadow-sm">
            <div className="card-body">
              <h5 className="mb-3">Filters</h5>
              <div className="row g-3">
                <div className="col-md-8">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search by name or message"
                    value={searchKeyword}
                    onChange={(event) => setSearchKeyword(event.target.value)}
                  />
                </div>
                <div className="col-md-4">
                  <input
                    type="date"
                    className="form-control"
                    value={filterDate}
                    onChange={(event) => setFilterDate(event.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          <FeedbackList
            feedbackList={filteredFeedback}
            isLoading={isLoading}
            onDeleteClick={(feedbackItem) => setSelectedFeedback(feedbackItem)}
          />
        </div>
      </div>

      <ModalComponent
        isOpen={Boolean(selectedFeedback)}
        title="Confirm Deletion"
        message="Are you sure you want to delete this feedback?"
        onConfirm={confirmDeleteFeedback}
        onClose={() => setSelectedFeedback(null)}
      />
    </div>
  );
};

export default Home;
