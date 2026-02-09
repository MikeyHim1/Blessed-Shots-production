import { useState, useEffect } from "react";
import { fetchPendingContext, setContentStatus } from "../../services/adminService";
import Loader from "../../components/common/Loader";
import Modal from "../../components/common/Modal";
import Button from "../../components/common/Button";
import "../../styles/ContentModeration.css";

const ContentModeration = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  // Fetch pending content on mount
  useEffect(() => {
    loadPendingContent();
  }, []);

  const loadPendingContent = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchPendingContext();
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReview = (item) => {
    setSelectedItem(item);
  };

  const handleApprove = async () => {
    if (!selectedItem) return;
    
    setActionLoading(true);
    try {
      await setContentStatus(selectedItem.id, "PUBLISHED");
      // Remove from pending list
      setItems((prev) => prev.filter((item) => item.id !== selectedItem.id));
      setSelectedItem(null);
    } catch (err) {
      alert(`Failed to approve: ${err.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async () => {
    if (!selectedItem) return;

    setActionLoading(true);
    try {
      await setContentStatus(selectedItem.id, "REJECTED");
      // Remove from pending list
      setItems((prev) => prev.filter((item) => item.id !== selectedItem.id));
      setSelectedItem(null);
    } catch (err) {
      alert(`Failed to reject: ${err.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  const closeModal = () => {
    if (!actionLoading) {
      setSelectedItem(null);
    }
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
      <div className="moderation-loading">
        <Loader />
        <p>Loading pending content...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="moderation-error">
        <h2>Error Loading Content</h2>
        <p>{error}</p>
        <Button onClick={loadPendingContent}>Retry</Button>
      </div>
    );
  }

  return (
    <div className="moderation-container">
      <div className="moderation-header">
        <h1>Content Moderation</h1>
        <p className="moderation-subtitle">
          {items.length} {items.length === 1 ? "item" : "items"} awaiting review
        </p>
      </div>

      {items.length === 0 ? (
        <div className="moderation-empty">
          <p>✓ No pending content to review</p>
        </div>
      ) : (
        <div className="moderation-table-wrapper">
          <table className="moderation-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Creator</th>
                <th>Type</th>
                <th>Price</th>
                <th>Submitted</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="moderation-title">{item.title}</td>
                  <td>{item.creator?.email || "Unknown"}</td>
                  <td>
                    <span className={`type-badge type-${item.type.toLowerCase()}`}>
                      {item.type}
                    </span>
                  </td>
                  <td>{formatPrice(item.priceKES)}</td>
                  <td className="moderation-date">{formatDate(item.createdAt)}</td>
                  <td>
                    <Button onClick={() => handleReview(item)} variant="primary">
                      Review
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Moderation Modal */}
      {selectedItem && (
        <Modal isOpen={!!selectedItem} onClose={closeModal} title="Review Content">
          <div className="moderation-modal">
            <div className="modal-content-info">
              <h2>{selectedItem.title}</h2>
              <p className="modal-creator">By: {selectedItem.creator?.email}</p>
              
              <div className="modal-details">
                <div className="detail-row">
                  <span className="detail-label">Type:</span>
                  <span className="detail-value">{selectedItem.type}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Access:</span>
                  <span className="detail-value">{selectedItem.access}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Price:</span>
                  <span className="detail-value">{formatPrice(selectedItem.priceKES)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Submitted:</span>
                  <span className="detail-value">{formatDate(selectedItem.createdAt)}</span>
                </div>
              </div>

              {/* Video Preview */}
              {selectedItem.vimeoId && (
                <div className="modal-video-preview">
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

              {selectedItem.videoUrl && !selectedItem.vimeoId && (
                <div className="modal-video-preview">
                  <h3>Video URL</h3>
                  <a 
                    href={selectedItem.videoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="video-url-link"
                  >
                    {selectedItem.videoUrl}
                  </a>
                </div>
              )}
            </div>

            <div className="modal-actions">
              <Button
                onClick={handleReject}
                disabled={actionLoading}
                variant="danger"
                className="modal-action-btn"
              >
                {actionLoading ? "Processing..." : "Reject"}
              </Button>
              <Button
                onClick={handleApprove}
                disabled={actionLoading}
                variant="success"
                className="modal-action-btn"
              >
                {actionLoading ? "Processing..." : "Approve & Publish"}
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ContentModeration;