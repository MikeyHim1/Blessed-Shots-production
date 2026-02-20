import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchKPIs, fetchPendingCreators, fetchPendingContent, approveCreator} from "../../services/adminService";
import "../../styles/AdminDashboard.css";

// ─── KPI Card ────────────────────────────────────────────
const KpiCard = ({ label, value, icon, loading }) => (
  <div className="kpi-card">
    <div className="kpi-icon">{icon}</div>
    <div className="kpi-body">
      {loading ? (
        <div className="kpi-skeleton" />
      ) : (
        <p className="kpi-value">{value ?? "—"}</p>
      )}
      <p className="kpi-label">{label}</p>
    </div>
  </div>
);

// ─── Revenue Card ─────────────────────────────────────────
const RevenueCard = ({ label, value, loading }) => (
  <div className="revenue-card">
    <p className="revenue-label">{label}</p>
    {loading ? (
      <div className="revenue-skeleton" />
    ) : (
      <p className="revenue-value">
        KES {value != null ? Number(value).toLocaleString() : "—"}
      </p>
    )}
  </div>
);

// ─── Main Component ───────────────────────────────────────
const AdminDashboard = () => {
  const navigate = useNavigate();

  // KPI state
  const [kpis, setKpis] = useState(null);
  const [kpiLoading, setKpiLoading] = useState(true);
  const [kpiError, setKpiError] = useState("");

  // Pending creators state
  const [pendingCreators, setPendingCreators] = useState([]);
  const [creatorsLoading, setCreatorsLoading] = useState(true);

  // Pending content state
  const [pendingContent, setPendingContent] = useState([]);
  const [contentLoading, setContentLoading] = useState(true);

  // Action states
  const [approvingId, setApprovingId] = useState(null);
  const [approveModal, setApproveModal] = useState(null); // creator to approve

  // ── Load all data ────────────────────────────────────────
  useEffect(() => {
    let alive = true;

    async function loadKPIs() {
      try {
        setKpiLoading(true);
        const data = await fetchKPIs();
        if (alive) setKpis(data);
      } catch (err) {
        if (alive) setKpiError(err.message);
      } finally {
        if (alive) setKpiLoading(false);
      }
    }

    async function loadPendingCreators() {
      try {
        setCreatorsLoading(true);
        const data = await fetchPendingCreators();
        if (alive) setPendingCreators(data);
      } catch (err) {
        if (alive) setPendingCreators([]);
      } finally {
        if (alive) setCreatorsLoading(false);
      }
    }

    async function loadPendingContent() {
      try {
        setContentLoading(true);
        const data = await fetchPendingContent();
        if (alive) setPendingContent(data);
      } catch (err) {
        if (alive) setPendingContent([]);
      } finally {
        if (alive) setContentLoading(false);
      }
    }

    loadKPIs();
    loadPendingCreators();
    loadPendingContent();

    return () => { alive = false; };
  }, []);

  // ── Approve Creator ──────────────────────────────────────
  const handleApproveCreator = async (creator) => {
    setApprovingId(creator.id);
    try {
      await approveCreator(creator.id);
      setPendingCreators((prev) => prev.filter((c) => c.id !== creator.id));
      setApproveModal(null);
      // Refresh KPIs
      const data = await fetchKPIs();
      setKpis(data);
    } catch (err) {
      alert("Failed to approve creator: " + err.message);
    } finally {
      setApprovingId(null);
    }
  };

  // ── Format date ─────────────────────────────────────────
  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-KE", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // ── Format currency ──────────────────────────────────────
  const formatKES = (amount) => {
    if (amount == null) return "—";
    return `KES ${Number(amount).toLocaleString()}`;
  };

  return (
    <div className="admin-dashboard">

      {/* ── Section 1: KPI Cards ── */}
      <section className="dashboard-section">
        <h2 className="section-title">Overview</h2>
        {kpiError && (
          <div className="dashboard-error">
            ⚠️ Could not load KPIs — backend may be offline
          </div>
        )}
        <div className="kpi-grid">
          <KpiCard
            label="Total Users"
            value={kpis?.totalUsers}
            loading={kpiLoading}
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            }
          />
          <KpiCard
            label="Total Creators"
            value={kpis?.totalCreators}
            loading={kpiLoading}
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            }
          />
          <KpiCard
            label="Total Content"
            value={kpis?.totalContent}
            loading={kpiLoading}
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
              </svg>
            }
          />
          <KpiCard
            label="Total Transactions"
            value={kpis?.totalTransactions}
            loading={kpiLoading}
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            }
          />
        </div>
      </section>

      {/* ── Section 2: Revenue Summary ── */}
      <section className="dashboard-section">
        <h2 className="section-title">Revenue Summary</h2>
        <div className="revenue-grid">
          <RevenueCard
            label="Gross Revenue"
            value={kpis?.grossRevenue}
            loading={kpiLoading}
          />
          <RevenueCard
            label="Platform Earnings"
            value={kpis?.platformEarnings}
            loading={kpiLoading}
          />
          <RevenueCard
            label="Creator Earnings"
            value={kpis?.creatorEarnings}
            loading={kpiLoading}
          />
        </div>
      </section>

      {/* ── Section 3: Pending Actions ── */}
      <section className="dashboard-section">
        <h2 className="section-title">Pending Actions</h2>
        <div className="pending-grid">

          {/* Pending Creators Table */}
          <div className="pending-table-card">
            <div className="pending-table-header">
              <h3 className="pending-table-title">
                Pending Creators
                {pendingCreators.length > 0 && (
                  <span className="pending-badge">{pendingCreators.length}</span>
                )}
              </h3>
            </div>

            {creatorsLoading ? (
              <div className="table-loading">Loading...</div>
            ) : pendingCreators.length === 0 ? (
              <div className="table-empty">
                <p>✅ No pending creator approvals</p>
              </div>
            ) : (
              <div className="table-scroll">
                <table className="pending-table">
                  <thead>
                    <tr>
                      <th>Email</th>
                      <th>Applied</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingCreators.map((creator) => (
                      <tr key={creator.id}>
                        <td className="td-email">
                          {creator.user?.email || creator.email || "—"}
                        </td>
                        <td className="td-date">
                          {formatDate(creator.createdAt)}
                        </td>
                        <td>
                          <span className="status-badge status-pending">
                            Pending
                          </span>
                        </td>
                        <td>
                          <button
                            className="btn-approve"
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
            )}
          </div>

          {/* Pending Content Table */}
          <div className="pending-table-card">
            <div className="pending-table-header">
              <h3 className="pending-table-title">
                Pending Content
                {pendingContent.length > 0 && (
                  <span className="pending-badge">{pendingContent.length}</span>
                )}
              </h3>
            </div>

            {contentLoading ? (
              <div className="table-loading">Loading...</div>
            ) : pendingContent.length === 0 ? (
              <div className="table-empty">
                <p>✅ No pending content reviews</p>
              </div>
            ) : (
              <div className="table-scroll">
                <table className="pending-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Creator</th>
                      <th>Type</th>
                      <th>Price</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingContent.map((item) => (
                      <tr key={item.id}>
                        <td className="td-title">{item.title}</td>
                        <td className="td-email">
                          {item.creator?.email || "—"}
                        </td>
                        <td>
                          <span className={`type-badge type-${item.type}`}>
                            {item.type?.toUpperCase() || "—"}
                          </span>
                        </td>
                        <td className="td-price">
                          {item.access === "FREE"
                            ? "Free"
                            : `KES ${item.priceKES}`}
                        </td>
                        <td>
                          <button
                            className="btn-review"
                            onClick={() => navigate("/admin/moderation")}
                          >
                            Review
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* ── Approve Creator Modal ── */}
      {approveModal && (
        <div className="modal-overlay" onClick={() => setApproveModal(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Approve Creator</h3>
              <button
                className="modal-close"
                onClick={() => setApproveModal(null)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <div className="modal-info-row">
                <span className="modal-info-label">Email</span>
                <span className="modal-info-value">
                  {approveModal.user?.email || approveModal.email || "—"}
                </span>
              </div>
              <div className="modal-info-row">
                <span className="modal-info-label">Applied</span>
                <span className="modal-info-value">
                  {formatDate(approveModal.createdAt)}
                </span>
              </div>
              <p className="modal-confirm-text">
                Are you sure you want to approve this creator? They will be able
                to upload and submit content immediately.
              </p>
            </div>
            <div className="modal-footer">
              <button
                className="btn-cancel"
                onClick={() => setApproveModal(null)}
              >
                Cancel
              </button>
              <button
                className="btn-approve-confirm"
                onClick={() => handleApproveCreator(approveModal)}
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

export default AdminDashboard;