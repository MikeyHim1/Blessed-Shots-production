import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { listMyContent } from "../../services/contentService";
import "../../styles/CreatorDashboard.css";

// ─── Status Card ─────────────────────────────────────────
const StatusCard = ({ label, count, color, icon, loading, onClick }) => (
  <div
    className={`creator-status-card ${onClick ? "clickable" : ""}`}
    style={{ "--card-accent": color }}
    onClick={onClick}
  >
    <div className="status-card-icon" style={{ background: `${color}18`, color }}>
      {icon}
    </div>
    <div className="status-card-body">
      {loading ? (
        <div className="status-card-skeleton" />
      ) : (
        <p className="status-card-count">{count}</p>
      )}
      <p className="status-card-label">{label}</p>
    </div>
    {onClick && (
      <svg
        className="status-card-arrow"
        width="16" height="16" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
      >
        <polyline points="9 18 15 12 9 6" />
      </svg>
    )}
  </div>
);

// ─── Status Badge ─────────────────────────────────────────
const StatusBadge = ({ status }) => {
  const map = {
    DRAFT:          { label: "Draft",          cls: "badge-draft" },
    PENDING_REVIEW: { label: "Pending Review", cls: "badge-pending" },
    PUBLISHED:      { label: "Published",      cls: "badge-published" },
    REJECTED:       { label: "Rejected",       cls: "badge-rejected" },
    ARCHIVED:       { label: "Archived",       cls: "badge-archived" },
  };
  const { label, cls } = map[status] || { label: status, cls: "" };
  return <span className={`creator-badge ${cls}`}>{label}</span>;
};

// ─── Main Component ───────────────────────────────────────
const CreatorDashboard = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        setLoading(true);
        const data = await listMyContent();
        if (alive) setItems(data);
      } catch (err) {
        if (alive) setError(err.message);
      } finally {
        if (alive) setLoading(false);
      }
    }
    load();
    return () => { alive = false; };
  }, []);

  // ── Counts by status ─────────────────────────────────────
  const counts = {
    DRAFT:          items.filter((i) => i.status === "DRAFT").length,
    PENDING_REVIEW: items.filter((i) => i.status === "PENDING_REVIEW").length,
    PUBLISHED:      items.filter((i) => i.status === "PUBLISHED").length,
    REJECTED:       items.filter((i) => i.status === "REJECTED").length,
  };

  // ── Recent content (last 5) ──────────────────────────────
  const recentItems = [...items]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 5);

  // ── Format date ──────────────────────────────────────────
  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-KE", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="creator-dashboard">

      {/* ── Welcome ── */}
      <div className="creator-welcome">
        <h2 className="creator-welcome-title">Welcome back 👋</h2>
        <p className="creator-welcome-sub">
          Here's an overview of your content on Sanaa.
        </p>
      </div>

      {/* ── Section 1: Status Cards ── */}
      <section className="creator-section">
        <h3 className="creator-section-title">Content Overview</h3>
        <div className="creator-status-grid">
          <StatusCard
            label="Drafts"
            count={counts.DRAFT}
            color="#888888"
            loading={loading}
            onClick={() => navigate("/creator/my-content")}
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            }
          />
          <StatusCard
            label="Pending Review"
            count={counts.PENDING_REVIEW}
            color="#f59e0b"
            loading={loading}
            onClick={() => navigate("/creator/my-content")}
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            }
          />
          <StatusCard
            label="Published"
            count={counts.PUBLISHED}
            color="#10b981"
            loading={loading}
            onClick={() => navigate("/creator/my-content")}
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            }
          />
          <StatusCard
            label="Rejected"
            count={counts.REJECTED}
            color="#e63946"
            loading={loading}
            onClick={() => navigate("/creator/my-content")}
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </svg>
            }
          />
        </div>
      </section>

      {/* ── Section 2: Recent Content ── */}
      <section className="creator-section">
        <div className="creator-section-header">
          <h3 className="creator-section-title">Recent Content</h3>
          <button
            className="creator-view-all"
            onClick={() => navigate("/creator/my-content")}
          >
            View all →
          </button>
        </div>

        {error && (
          <div className="creator-error">
            ⚠️ Could not load content — backend may be offline
          </div>
        )}

        {loading ? (
          <div className="creator-table-card">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="creator-row-skeleton" />
            ))}
          </div>
        ) : recentItems.length === 0 ? (
          <div className="creator-empty">
            <div className="creator-empty-icon">🎬</div>
            <p className="creator-empty-title">No content yet</p>
            <p className="creator-empty-sub">
              Start by uploading your first video or audio file.
            </p>
            <button
              className="creator-empty-btn"
              onClick={() => navigate("/creator/upload")}
            >
              Upload Content
            </button>
          </div>
        ) : (
          <div className="creator-table-card">
            <div className="creator-table-scroll">
              <table className="creator-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Type</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Updated</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recentItems.map((item) => (
                    <tr key={item.id}>
                      <td className="td-title">{item.title}</td>
                      <td>
                        <span className={`type-badge type-${item.type}`}>
                          {item.type?.toUpperCase() || "—"}
                        </span>
                      </td>
                      <td className="td-price">
                        {item.access === "FREE"
                          ? <span className="price-free">Free</span>
                          : <span>KES {item.priceKES}</span>}
                      </td>
                      <td>
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="td-date">{formatDate(item.updatedAt)}</td>
                      <td>
                        {(item.status === "DRAFT" || item.status === "REJECTED") && (
                          <button
                            className="creator-btn-edit"
                            onClick={() => navigate(`/creator/upload/${item.id}`)}
                          >
                            Edit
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
      </section>

      {/* ── Quick Actions ── */}
      <section className="creator-section">
        <h3 className="creator-section-title">Quick Actions</h3>
        <div className="creator-actions-grid">
          <button
            className="creator-action-card"
            onClick={() => navigate("/creator/upload")}
          >
            <div className="creator-action-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>
            <p className="creator-action-label">Upload New Content</p>
            <p className="creator-action-sub">Add a video or audio file</p>
          </button>
          <button
            className="creator-action-card"
            onClick={() => navigate("/creator/my-content")}
          >
            <div className="creator-action-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
              </svg>
            </div>
            <p className="creator-action-label">Manage Content</p>
            <p className="creator-action-sub">Edit, submit or delete drafts</p>
          </button>
        </div>
      </section>

    </div>
  );
};

export default CreatorDashboard;