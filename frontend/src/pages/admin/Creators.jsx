import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchAllCreators, approveCreator } from "../../services/adminService";
import "../../styles/Creators.css";

// ─── Status Badge ────────────────────────────────────────
const StatusBadge = ({ isApproved }) => {
  return isApproved ? (
    <span className="creators-badge creators-badge-approved">Approved</span>
  ) : (
    <span className="creators-badge creators-badge-pending">Pending</span>
  );
};

// ─── Main Component ──────────────────────────────────────
const Creators = () => {
  const navigate = useNavigate();
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [approvingId, setApprovingId] = useState(null);
  const [approveModal, setApproveModal] = useState(null);

  // Load all creators
  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        setLoading(true);
        setError("");
        const data = await fetchAllCreators();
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

  // Filter creators
  const filteredCreators = creators.filter((c) => {
    if (filter === "ALL") return true;
    if (filter === "APPROVED") return c.isApproved;
    if (filter === "PENDING") return !c.isApproved;
    return true;
  });

  // Count by status
  const counts = {
    ALL: creators.length,
    APPROVED: creators.filter((c) => c.isApproved).length,
    PENDING: creators.filter((c) => !c.isApproved).length,
  };

  const handleApprove = async (creator) => {
    setApprovingId(creator.id);
    try {
      await approveCreator(creator.id);
      setCreators((prev) =>
        prev.map((c) => (c.id === creator.id ? { ...c, isApproved: true } : c))
      );
      setApproveModal(null);
    } catch (err) {
      alert("Failed to approve creator: " + err.message);
    } finally {
      setApprovingId(null);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-KE", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="creators-page">

      {/* ── Header ── */}
      <div className="creators-header">
        <div>
          <h2 className="creators-title">Creators</h2>
          <p className="creators-subtitle">
            Manage creator accounts and approvals
          </p>
        </div>
        <div className="creators-stats">
          <span className="creators-stat">
            {creators.length} {creators.length === 1 ? "Creator" : "Creators"}
          </span>
        </div>
      </div>

      {/* ── Filters ── */}
      <div className="creators-filters">
        {["ALL", "APPROVED", "PENDING"].map((statusFilter) => (
          <button
            key={statusFilter}
            className={`creators-filter-btn ${filter === statusFilter ? "active" : ""}`}
            onClick={() => setFilter(statusFilter)}
          >
            {statusFilter === "ALL" ? "All Creators" : statusFilter.charAt(0) + statusFilter.slice(1).toLowerCase()}
            <span className="creators-filter-count">{counts[statusFilter]}</span>
          </button>
        ))}
      </div>

      {/* ── Error ── */}
      {error && (
        <div className="creators-error">
          ⚠️ Could not load creators — backend may be offline
        </div>
      )}

      {/* ── Table ── */}
      {loading ? (
        <div className="creators-table-card">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="creators-row-skeleton" />
          ))}
        </div>
      ) : filteredCreators.length === 0 ? (
        <div className="creators-empty">
          <p>
            {filter === "ALL"
              ? "No creators found"
              : `No ${filter.toLowerCase()} creators found`}
          </p>
        </div>
      ) : (
        <div className="creators-table-card">
          <div className="creators-table-scroll">
            <table className="creators-table">
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Applied</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCreators.map((creator) => (
                  <tr key={creator.id}>
                    <td className="td-email">
                      {creator.user?.email || creator.email || "—"}
                    </td>
                    <td>
                      <StatusBadge isApproved={creator.isApproved} />
                    </td>
                    <td className="td-date">{formatDate(creator.createdAt)}</td>
                    <td>
                      {!creator.isApproved && (
                        <button
                          className="creators-btn-approve"
                          onClick={() => setApproveModal(creator)}
                        >
                          Approve
                        </button>
                      )}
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
        <div className="creators-modal-overlay" onClick={() => setApproveModal(null)}>
          <div className="creators-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="creators-modal-header">
              <h3>Approve Creator</h3>
              <button
                className="creators-modal-close"
                onClick={() => setApproveModal(null)}
              >
                ✕
              </button>
            </div>
            <div className="creators-modal-body">
              <div className="creators-detail-row">
                <span className="creators-detail-label">Email</span>
                <span className="creators-detail-value">
                  {approveModal.user?.email || approveModal.email || "—"}
                </span>
              </div>
              <div className="creators-detail-row">
                <span className="creators-detail-label">Applied</span>
                <span className="creators-detail-value">
                  {formatDate(approveModal.createdAt)}
                </span>
              </div>
              <p className="creators-confirm-text">
                Are you sure you want to approve this creator? They will be able
                to upload and submit content immediately.
              </p>
            </div>
            <div className="creators-modal-footer">
              <button
                className="creators-btn-cancel"
                onClick={() => setApproveModal(null)}
              >
                Cancel
              </button>
              <button
                className="creators-btn-confirm"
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

export default Creators;