import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchAllContent } from "../../services/adminService";
import "../../styles/AllContent.css";

// ─── Status Badge ────────────────────────────────────────
const StatusBadge = ({ status }) => {
  const map = {
    DRAFT: { label: "Draft", cls: "status-draft" },
    PENDING_REVIEW: { label: "Pending Review", cls: "status-pending" },
    PUBLISHED: { label: "Published", cls: "status-published" },
    REJECTED: { label: "Rejected", cls: "status-rejected" },
    ARCHIVED: { label: "Archived", cls: "status-archived" },
  };
  const { label, cls } = map[status] || { label: status, cls: "" };
  return <span className={`allcontent-badge ${cls}`}>{label}</span>;
};

// ─── Main Component ──────────────────────────────────────
const AllContent = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("ALL");

  // Load all content
  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        setLoading(true);
        setError("");
        const data = await fetchAllContent();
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

  // Filter items
  const filteredItems = items.filter((item) => {
    if (filter === "ALL") return true;
    return item.status === filter;
  });

  // Count by status
  const counts = {
    ALL: items.length,
    DRAFT: items.filter((i) => i.status === "DRAFT").length,
    PENDING_REVIEW: items.filter((i) => i.status === "PENDING_REVIEW").length,
    PUBLISHED: items.filter((i) => i.status === "PUBLISHED").length,
    REJECTED: items.filter((i) => i.status === "REJECTED").length,
    ARCHIVED: items.filter((i) => i.status === "ARCHIVED").length,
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
    <div className="allcontent-page">

      {/* ── Header ── */}
      <div className="allcontent-header">
        <div>
          <h2 className="allcontent-title">All Content</h2>
          <p className="allcontent-subtitle">
            View and manage all content across the platform
          </p>
        </div>
        <div className="allcontent-stats">
          <span className="allcontent-stat">
            {items.length} {items.length === 1 ? "Item" : "Items"}
          </span>
        </div>
      </div>

      {/* ── Filters ── */}
      <div className="allcontent-filters">
        {["ALL", "PUBLISHED", "PENDING_REVIEW", "DRAFT", "REJECTED", "ARCHIVED"].map((statusFilter) => (
          <button
            key={statusFilter}
            className={`allcontent-filter-btn ${filter === statusFilter ? "active" : ""}`}
            onClick={() => setFilter(statusFilter)}
          >
            {statusFilter === "ALL" ? "All" : statusFilter === "PENDING_REVIEW" ? "Pending" : statusFilter.charAt(0) + statusFilter.slice(1).toLowerCase()}
            <span className="allcontent-filter-count">{counts[statusFilter]}</span>
          </button>
        ))}
      </div>

      {/* ── Error ── */}
      {error && (
        <div className="allcontent-error">
          ⚠️ Could not load content — backend may be offline
        </div>
      )}

      {/* ── Table ── */}
      {loading ? (
        <div className="allcontent-table-card">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="allcontent-row-skeleton" />
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="allcontent-empty">
          <p>
            {filter === "ALL" 
              ? "No content found" 
              : `No ${filter.toLowerCase().replace("_", " ")} content found`}
          </p>
        </div>
      ) : (
        <div className="allcontent-table-card">
          <div className="allcontent-table-scroll">
            <table className="allcontent-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Creator</th>
                  <th>Type</th>
                  <th>Access</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item) => (
                  <tr key={item.id}>
                    <td className="td-title">{item.title}</td>
                    <td className="td-email">
                      {item.creator?.email || "—"}
                    </td>
                    <td>
                      <span className={`allcontent-type-badge type-${item.type}`}>
                        {item.type?.toUpperCase() || "—"}
                      </span>
                    </td>
                    <td>
                      <span className={`allcontent-access-badge access-${item.access?.toLowerCase()}`}>
                        {item.access || "—"}
                      </span>
                    </td>
                    <td className="td-price">
                      {item.access === "FREE" ? (
                        <span className="allcontent-price-free">Free</span>
                      ) : (
                        `KES ${item.priceKES}`
                      )}
                    </td>
                    <td>
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="td-date">{formatDate(item.createdAt)}</td>
                    <td>
                      {item.status === "PENDING_REVIEW" ? (
                        <button
                          className="allcontent-btn-action"
                          onClick={() => navigate("/admin/moderation")}
                        >
                          Review
                        </button>
                      ) : (
                        <button
                          className="allcontent-btn-view"
                          onClick={() => navigate(`/catalogue/${item.slug}`)}
                        >
                          View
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

    </div>
  );
};

export default AllContent;