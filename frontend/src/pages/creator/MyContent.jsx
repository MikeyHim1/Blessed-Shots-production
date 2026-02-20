import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { listMyContent, submitContentForReview, deleteDraftContent } from "../../services/contentService";
import { CONTENT_STATUS } from "../../utils/constants";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import Modal from "../../components/common/Modal";
import "../../styles/MyContent.css";

const MyContent = () => {
  const navigate = useNavigate();
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submittingId, setSubmittingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    loadMyContent();
  }, []);

  const loadMyContent = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await listMyContent();
      setContent(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitForReview = async (id) => {
    if (!confirm("Submit this content for review? You won't be able to edit it after submission.")) {
      return;
    }

    setSubmittingId(id);
    try {
      await submitContentForReview(id);
      // Update local state
      setContent((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status: CONTENT_STATUS.PENDING_REVIEW } : item
        )
      );
    } catch (err) {
      alert(`Failed to submit: ${err.message}`);
    } finally {
      setSubmittingId(null);
    }
  };

  const handleDelete = async (id, title) => {
    if (!confirm(`Are you sure you want to delete "${title}"? This action cannot be undone.`)) {
      return;
    }

    setDeletingId(id);
    try {
      await deleteDraftContent(id);
      // Remove from local state
      setContent((prev) => prev.filter((item) => item.id !== id));
      // Close modal if deleting current selected item
      if (selectedItem?.id === id) {
        setSelectedItem(null);
      }
    } catch (err) {
      alert(`Failed to delete: ${err.message}`);
    } finally {
      setDeletingId(null);
    }
  };

  const handleEdit = (item) => {
    navigate(`/creator/upload/${item.id}`);
  };

  const handleViewDetails = (item) => {
    setSelectedItem(item);
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case CONTENT_STATUS.DRAFT:
        return "status-badge status-draft";
      case CONTENT_STATUS.PENDING_REVIEW:
        return "status-badge status-pending";
      case CONTENT_STATUS.PUBLISHED:
        return "status-badge status-published";
      case CONTENT_STATUS.REJECTED:
        return "status-badge status-rejected";
      case CONTENT_STATUS.ARCHIVED:
        return "status-badge status-archived";
      default:
        return "status-badge";
    }
  };

  const canEdit = (status) => {
    return status === CONTENT_STATUS.DRAFT || status === CONTENT_STATUS.REJECTED;
  };

  const canSubmit = (status) => {
    return status === CONTENT_STATUS.DRAFT;
  };

  const canDelete = (status) => {
    return status === CONTENT_STATUS.DRAFT || status === CONTENT_STATUS.REJECTED;
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatPrice = (priceKES) => {
    return priceKES ? `KES ${priceKES.toLocaleString()}` : "Free";
  };

  if (loading) {
    return (
      <div className="my-content-loading">
        <Loader />
        <p>Loading your content...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="my-content-error">
        <h2>Error Loading Content</h2>
        <p>{error}</p>
        <Button onClick={loadMyContent}>Retry</Button>
      </div>
    );
  }

  return (
    <div className="my-content-container">
      <div className="my-content-header">
        <div>
          <h1>My Content</h1>
          <p className="my-content-subtitle">
            {content.length} {content.length === 1 ? "item" : "items"}
          </p>
        </div>
        <Button onClick={() => navigate("/creator/upload")} variant="primary">
          + Upload New Content
        </Button>
      </div>

      {content.length === 0 ? (
        <div className="my-content-empty">
          <p>You haven't created any content yet.</p>
          <Button onClick={() => navigate("/creator/upload")} variant="primary">
            Upload Your First Content
          </Button>
        </div>
      ) : (
        <div className="my-content-table-wrapper">
          <table className="my-content-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Type</th>
                <th>Price</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {content.map((item) => (
                <tr key={item.id}>
                  <td className="content-title">
                    <button
                      className="title-link"
                      onClick={() => handleViewDetails(item)}
                    >
                      {item.title}
                    </button>
                  </td>
                  <td>
                    <span className={`type-badge type-${item.type.toLowerCase()}`}>
                      {item.type}
                    </span>
                  </td>
                  <td>{formatPrice(item.priceKES)}</td>
                  <td>
                    <span className={getStatusBadgeClass(item.status)}>
                      {item.status.replace(/_/g, " ")}
                    </span>
                  </td>
                  <td className="content-date">{formatDate(item.createdAt)}</td>
                  <td>
                    <div className="action-buttons">
                      {canEdit(item.status) && (
                        <Button
                          onClick={() => handleEdit(item)}
                          size="small"
                          variant="secondary"
                        >
                          Edit
                        </Button>
                      )}
                      {canSubmit(item.status) && (
                        <Button
                          onClick={() => handleSubmitForReview(item.id)}
                          size="small"
                          variant="primary"
                          disabled={submittingId === item.id}
                        >
                          {submittingId === item.id ? "Submitting..." : "Submit"}
                        </Button>
                      )}
                      {canDelete(item.status) && (
                        <Button
                          onClick={() => handleDelete(item.id, item.title)}
                          size="small"
                          variant="danger"
                          disabled={deletingId === item.id}
                        >
                          {deletingId === item.id ? "Deleting..." : "Delete"}
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Details Modal */}
      {selectedItem && (
        <Modal isOpen={!!selectedItem} onClose={closeModal} title="Content Details">
          <div className="content-details-modal">
            <h2>{selectedItem.title}</h2>
            
            <div className="detail-grid">
              <div className="detail-item">
                <span className="detail-label">Slug:</span>
                <span className="detail-value">{selectedItem.slug}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Type:</span>
                <span className="detail-value">{selectedItem.type}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Access:</span>
                <span className="detail-value">{selectedItem.access}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Price:</span>
                <span className="detail-value">{formatPrice(selectedItem.priceKES)}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Status:</span>
                <span className={getStatusBadgeClass(selectedItem.status)}>
                  {selectedItem.status.replace(/_/g, " ")}
                </span>
              </div>
            </div>

            {selectedItem.description && (
              <div className="detail-description">
                <h3>Description</h3>
                <p>{selectedItem.description}</p>
              </div>
            )}

            {selectedItem.vimeoId && (
              <div className="detail-video">
                <h3>Video Preview</h3>
                <div className="vimeo-embed">
                  <iframe
                    src={`https://player.vimeo.com/video/${selectedItem.vimeoId}`}
                    width="100%"
                    height="360"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    title={selectedItem.title}
                  />
                </div>
              </div>
            )}

            <div className="modal-actions">
              {canEdit(selectedItem.status) && (
                <Button onClick={() => handleEdit(selectedItem)} variant="secondary">
                  Edit Content
                </Button>
              )}
              {canSubmit(selectedItem.status) && (
                <Button
                  onClick={() => {
                    closeModal();
                    handleSubmitForReview(selectedItem.id);
                  }}
                  variant="success"
                >
                  Submit for Review
                </Button>
              )}
              {canDelete(selectedItem.status) && (
                <Button
                  onClick={() => {
                    closeModal();
                    handleDelete(selectedItem.id, selectedItem.title);
                  }}
                  variant="danger"
                >
                  Delete
                </Button>
              )}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default MyContent;