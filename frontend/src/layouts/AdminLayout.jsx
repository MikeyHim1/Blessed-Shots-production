import { useState } from "react";
import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";
import "../styles/AdminLayout.css";

// Nav items with sub-items
const NAV_ITEMS = [
  {
    label: "Dashboard",
    path: "/admin",
    exact: true,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    label: "Users",
    path: "/admin/users",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    label: "Creators",
    path: "/admin/creators",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    subItems: [
      { label: "Pending Approvals", path: "/admin/creators/pending" },
    ],
  },
  {
    label: "Content",
    path: "/admin/content",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
    subItems: [
      { label: "Pending Review", path: "/admin/moderation" },
      { label: "All Content", path: "/admin/content" },
    ],
  },
  {
    label: "Transactions",
    path: "/admin/transactions",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
];

const AdminLayout = () => {
  const { user, firebaseUser } = useAuthContext();
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  // Get current page title from nav items
  const getPageTitle = () => {
    for (const item of NAV_ITEMS) {
      if (item.subItems) {
        for (const sub of item.subItems) {
          if (location.pathname === sub.path) return sub.label;
        }
      }
      if (location.pathname === item.path) return item.label;
    }
    return "Dashboard";
  };

  // Check if parent nav item is active
  const isParentActive = (item) => {
    if (item.exact) {
      return location.pathname === item.path;
    }
    if (item.subItems) {
      return item.subItems.some((sub) => location.pathname === sub.path) ||
        location.pathname.startsWith(item.path);
    }
    return location.pathname.startsWith(item.path);
  };

  // Get user initials for avatar
  const getInitials = () => {
    if (!user?.email) return "A";
    return user.email.charAt(0).toUpperCase();
  };

  return (
    <div className="admin-shell">
      {/* ── HEADER ── */}
      <header className="admin-header">
        <div className="admin-header-left">
          {/* Mobile menu button */}
          <button
            className="admin-menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          {/* Logo */}
          <NavLink to="/admin" className="admin-logo">
            <span className="admin-logo-mark">S</span>
            <span className="admin-logo-text">anaa</span>
            <span className="admin-logo-badge">Admin</span>
          </NavLink>

          {/* Page title */}
          <div className="admin-page-title">
            <span className="admin-divider">/</span>
            <h1>{getPageTitle()}</h1>
          </div>
        </div>

        {/* Admin avatar + dropdown */}
        <div className="admin-header-right">
          <div className="admin-avatar-wrapper">
            <button
              className="admin-avatar-btn"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <div className="admin-avatar">
                {getInitials()}
              </div>
              <div className="admin-user-info">
                <span className="admin-user-email">{user?.email}</span>
                <span className="admin-user-role">Administrator</span>
              </div>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className={`admin-chevron ${dropdownOpen ? "open" : ""}`}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {/* Dropdown menu */}
            {dropdownOpen && (
              <>
                <div
                  className="admin-dropdown-overlay"
                  onClick={() => setDropdownOpen(false)}
                />
                <div className="admin-dropdown">
                  <div className="admin-dropdown-header">
                    <p className="admin-dropdown-email">{user?.email}</p>
                    <p className="admin-dropdown-role">Administrator</p>
                  </div>
                  <div className="admin-dropdown-divider" />
                  <button
                    className="admin-dropdown-item admin-dropdown-logout"
                    onClick={handleLogout}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                      <polyline points="16 17 21 12 16 7" />
                      <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    Logout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="admin-body">
        {/* ── SIDEBAR ── */}
        <>
          {/* Mobile overlay */}
          {sidebarOpen && (
            <div
              className="admin-sidebar-overlay"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          <aside className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}>
            <nav className="admin-nav">
              {NAV_ITEMS.map((item) => {
                const active = isParentActive(item);
                return (
                  <div key={item.path} className="admin-nav-group">
                    <NavLink
                      to={item.path}
                      end={item.exact}
                      className={`admin-nav-item ${active ? "active" : ""}`}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <span className="admin-nav-icon">{item.icon}</span>
                      <span className="admin-nav-label">{item.label}</span>
                      {item.subItems && (
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className={`admin-nav-arrow ${active ? "open" : ""}`}
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      )}
                    </NavLink>

                    {/* Sub-items - visible when parent is active */}
                    {item.subItems && active && (
                      <div className="admin-sub-nav">
                        {item.subItems.map((sub) => (
                          <NavLink
                            key={sub.path}
                            to={sub.path}
                            className={({ isActive }) =>
                              `admin-sub-item ${isActive ? "active" : ""}`
                            }
                            onClick={() => setSidebarOpen(false)}
                          >
                            <span className="admin-sub-dot" />
                            {sub.label}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Sidebar footer */}
            <div className="admin-sidebar-footer">
              <p className="admin-sidebar-version">Sanaa Platform v0.1</p>
              <p className="admin-sidebar-env">Development</p>
            </div>
          </aside>
        </>

        {/* ── MAIN CONTENT ── */}
        <main className="admin-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;