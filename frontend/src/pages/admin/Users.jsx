import { useEffect, useState } from "react";
import { fetchUsers, updateUserRole } from "../../services/adminService";
import "../../styles/Users.css";

// ─── Role Badge ──────────────────────────────────────────
const RoleBadge = ({ role }) => {
  const map = {
    ADMIN: { label: "Admin", cls: "role-badge-admin" },
    CREATOR: { label: "Creator", cls: "role-badge-creator" },
    VIEWER: { label: "Viewer", cls: "role-badge-viewer" },
  };
  const { label, cls } = map[role] || { label: role, cls: "" };
  return <span className={`role-badge ${cls}`}>{label}</span>;
};

// ─── Role Dropdown ───────────────────────────────────────
const RoleDropdown = ({ user, onRoleChange, disabled }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const roles = ["ADMIN", "CREATOR", "VIEWER"];

  const handleSelect = async (newRole) => {
    if (newRole === user.role) {
      setIsOpen(false);
      return;
    }
    
    setLoading(true);
    try {
      await onRoleChange(user.id, newRole);
      setIsOpen(false);
    } catch (err) {
      // Error handled by parent
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="role-dropdown-wrapper">
      <button
        className="role-dropdown-btn"
        onClick={() => setIsOpen(!isOpen)}
        disabled={disabled || loading}
      >
        <RoleBadge role={user.role} />
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {isOpen && (
        <>
          <div className="role-dropdown-overlay" onClick={() => setIsOpen(false)} />
          <div className="role-dropdown-menu">
            {roles.map((role) => (
              <button
                key={role}
                className={`role-dropdown-item ${role === user.role ? "active" : ""}`}
                onClick={() => handleSelect(role)}
                disabled={loading}
              >
                <RoleBadge role={role} />
                {role === user.role && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// ─── Main Component ──────────────────────────────────────
const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [detailsModal, setDetailsModal] = useState(null);
  const [toast, setToast] = useState(null);

  // Load users
  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        setLoading(true);
        setError("");
        const data = await fetchUsers();
        if (alive) setUsers(data);
      } catch (err) {
        if (alive) setError(err.message);
      } finally {
        if (alive) setLoading(false);
      }
    }
    load();
    return () => { alive = false; };
  }, []);

  // Filter users
  const filteredUsers = users.filter((u) => {
    if (filter === "ALL") return true;
    return u.role === filter;
  });

  // Count by role
  const counts = {
    ALL: users.length,
    ADMIN: users.filter((u) => u.role === "ADMIN").length,
    CREATOR: users.filter((u) => u.role === "CREATOR").length,
    VIEWER: users.filter((u) => u.role === "VIEWER").length,
  };

  // Handle role change
  const handleRoleChange = async (userId, newRole) => {
    try {
      await updateUserRole(userId, newRole);
      
      // Update local state
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
      );

      // Show success toast
      showToast(`✅ Role updated to ${newRole}`, "success");
    } catch (err) {
      showToast(`❌ Failed to update role: ${err.message}`, "error");
    }
  };

  // Show toast
  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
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

  // View details
  const handleViewDetails = (user) => {
    setDetailsModal(user);
  };

  return (
    <div className="users-page">

      {/* ── Header ── */}
      <div className="users-header">
        <div>
          <h2 className="users-title">User Management</h2>
          <p className="users-subtitle">
            Manage user roles and permissions across the platform
          </p>
        </div>
        <div className="users-stats">
          <span className="users-stat">
            {users.length} {users.length === 1 ? "User" : "Users"}
          </span>
        </div>
      </div>

      {/* ── Filters ── */}
      <div className="users-filters">
        {["ALL", "ADMIN", "CREATOR", "VIEWER"].map((roleFilter) => (
          <button
            key={roleFilter}
            className={`filter-btn ${filter === roleFilter ? "active" : ""}`}
            onClick={() => setFilter(roleFilter)}
          >
            {roleFilter === "ALL" ? "All Users" : roleFilter}
            <span className="filter-count">{counts[roleFilter]}</span>
          </button>
        ))}
      </div>

      {/* ── Error ── */}
      {error && (
        <div className="users-error">
          ⚠️ Could not load users — backend may be offline
        </div>
      )}

      {/* ── Table ── */}
      {loading ? (
        <div className="users-table-card">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="users-row-skeleton" />
          ))}
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="users-empty">
          <p>No {filter === "ALL" ? "" : filter.toLowerCase()} users found</p>
        </div>
      ) : (
        <div className="users-table-card">
          <div className="users-table-scroll">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td className="td-email">{user.email}</td>
                    <td>
                      <RoleDropdown
                        user={user}
                        onRoleChange={handleRoleChange}
                      />
                    </td>
                    <td className="td-date">{formatDate(user.createdAt)}</td>
                    <td>
                      <button
                        className="users-btn-details"
                        onClick={() => handleViewDetails(user)}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Details Modal ── */}
      {detailsModal && (
        <div className="users-modal-overlay" onClick={() => setDetailsModal(null)}>
          <div className="users-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="users-modal-header">
              <h3>User Details</h3>
              <button
                className="users-modal-close"
                onClick={() => setDetailsModal(null)}
              >
                ✕
              </button>
            </div>
            <div className="users-modal-body">
              <div className="users-detail-row">
                <span className="users-detail-label">Email</span>
                <span className="users-detail-value">{detailsModal.email}</span>
              </div>
              <div className="users-detail-row">
                <span className="users-detail-label">Role</span>
                <RoleBadge role={detailsModal.role} />
              </div>
              <div className="users-detail-row">
                <span className="users-detail-label">User ID</span>
                <span className="users-detail-value users-detail-mono">
                  {detailsModal.id}
                </span>
              </div>
              <div className="users-detail-row">
                <span className="users-detail-label">Firebase UID</span>
                <span className="users-detail-value users-detail-mono">
                  {detailsModal.firebaseUid}
                </span>
              </div>
              <div className="users-detail-row">
                <span className="users-detail-label">Joined</span>
                <span className="users-detail-value">
                  {formatDate(detailsModal.createdAt)}
                </span>
              </div>
            </div>
            <div className="users-modal-footer">
              <button
                className="users-btn-close"
                onClick={() => setDetailsModal(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Toast Notification ── */}
      {toast && (
        <div className={`users-toast users-toast-${toast.type}`}>
          {toast.message}
        </div>
      )}

    </div>
  );
};

export default Users;