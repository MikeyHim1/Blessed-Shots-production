import { useEffect, useState } from "react";
import { fetchPendingCreators, approveCreator } from "../../services/adminService";
import "../../styles/PendingCreators.css";

// ─── Main Component ──────────────────────────────────────
const PendingCreators = () => {
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [approvingId, setApprovingId] = useState(null);
  const [approveModal, setApproveModal] = useState(null);

  // Load pending creators
  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        setLoading(true);
        setError("");
        const data = await fetchPendingCreators();
        if (alive) setCreators(data);
      } catch (err) {
        if (alive) setError(err.message);
      } finally {
        if (alive) setLoading(false);
      }
    }
    load();
    return () => { alive = false; };
  }, []);

  // Handle approve
  const handleApprove = async (creator) => {
    setApprovingId(creator.id);
    try {
      await approveCreator(creator.id);
      setCreators((prev) => prev.filter((c) => c.id !== creator.id));
      setApproveModal(null);
    } catch (err) {
      alert("Failed to approve creator: " + err.message);
    } finally {
      setApprovingId(null);
    }
  };

  // Format date
  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-KE", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="pending-creators-page">

      {/* ── Header ── */}
      <div className="pending-creators-header">
        <div>
          <h2 className="pending-creators-title">Pending Creator Approvals</h2>
          <p className="pending-creators-subtitle">
            Review and approve creator applications
          </p>
        </div>
        <div className="pending-creators-stats">
          {creators.length > 0 && (
            <span className="pending-creators-badge">
              {creators.length} Pending
            </span>
          )}
        </div>
      </div>

      {/* ── Error ── */}
      {error && (
        <div className="pending-creators-error">
          ⚠️ Could not load pending creators — backend may be offline
        </div>
      )}

      {/* ── Table ── */}
      {loading ? (
        <div className="pending-creators-table-card">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="pending-creators-row-skeleton" />
          ))}
        </div>
      ) : creators.length === 0 ? (
        <div className="pending-creators-empty">
          <div className="pending-creators-empty-icon">✅</div>
          <p className="pending-creators-empty-title">All caught up!</p>
          <p className="pending-creators-empty-sub">
            No pending creator approvals at the moment.
          </p>
        </div>
      ) : (
        <div className="pending-creators-table-card">
          <div className="pending-creators-table-scroll">
            <table className="pending-creators-table">
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Applied</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {creators.map((creator) => (
                  <tr key={creator.id}>
                    <td className="td-email">
                      {creator.user?.email || creator.email || "—"}
                    </td>
                    <td className="td-date">{formatDate(creator.createdAt)}</td>
                    <td>
                      <button
                        className="pending-creators-btn-approve"
                        onClick={() => setApproveModal(creator)}
                      >
                        Approve
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Approve Modal ── */}
      {approveModal && (
        <div className="pending-creators-modal-overlay" onClick={() => setApproveModal(null)}>
          <div className="pending-creators-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="pending-creators-modal-header">
              <h3>Approve Creator</h3>
              <button
                className="pending-creators-modal-close"
                onClick={() => setApproveModal(null)}
              >
                ✕
              </button>
            </div>
            <div className="pending-creators-modal-body">
              <div className="pending-creators-detail-row">
                <span className="pending-creators-detail-label">Email</span>
                <span className="pending-creators-detail-value">
                  {approveModal.user?.email || approveModal.email || "—"}
                </span>
              </div>
              <div className="pending-creators-detail-row">
                <span className="pending-creators-detail-label">Applied</span>
                <span className="pending-creators-detail-value">
                  {formatDate(approveModal.createdAt)}
                </span>
              </div>
              <p className="pending-creators-confirm-text">
                Are you sure you want to approve this creator? They will be able
                to upload and submit content immediately.
              </p>
            </div>
            <div className="pending-creators-modal-footer">
              <button
                className="pending-creators-btn-cancel"
                onClick={() => setApproveModal(null)}
              >
                Cancel
              </button>
              <button
                className="pending-creators-btn-confirm"
                onClick={() => handleApprove(approveModal)}
                disabled={approvingId === approveModal.id}
              >
                {approvingId === approveModal.id
                  ? "Approving..."
                  : "Approve Creator"}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default PendingCreators;