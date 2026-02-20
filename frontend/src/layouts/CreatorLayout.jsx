import { useState } from "react";
import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";
import "../styles/CreatorLayout.css";

// ─── Nav Items ────────────────────────────────────────────
const NAV_ITEMS = [
  {
    label: "Dashboard",
    path: "/creator",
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
    label: "My Content",
    path: "/creator/my-content",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
  },
  {
    label: "Upload Content",
    path: "/creator/upload",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </svg>
    ),
  },
  {
    label: "Earnings",
    path: "/creator/earnings",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    disabled: true, // Read-only for now
  },
];

const CreatorLayout = () => {
  const { user, firebaseUser } = useAuthContext();
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  // Get current page title
  const getPageTitle = () => {
    for (const item of NAV_ITEMS) {
      if (item.exact && location.pathname === item.path) return item.label;
      if (!item.exact && location.pathname.startsWith(item.path)) return item.label;
    }
    return "Dashboard";
  };

  // Check if nav item is active
  const isActive = (item) => {
    if (item.exact) return location.pathname === item.path;
    return location.pathname.startsWith(item.path);
  };

  // Get user initials for avatar
  const getInitials = () => {
    if (!user?.email) return "C";
    return user.email.charAt(0).toUpperCase();
  };

  return (
    <div className="creator-shell">

      {/* ── HEADER ── */}
      <header className="creator-header">
        <div className="creator-header-left">
          {/* Mobile toggle */}
          <button
            className="creator-menu-toggle"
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
          <NavLink to="/creator" className="creator-logo">
            <span className="creator-logo-mark">S</span>
            <span className="creator-logo-text">anaa</span>
            <span className="creator-logo-badge">Creator</span>
          </NavLink>

          {/* Page title */}
          <div className="creator-page-title">
            <span className="creator-divider">/</span>
            <h1>{getPageTitle()}</h1>
          </div>
        </div>

        {/* Avatar + Dropdown */}
        <div className="creator-header-right">
          <div className="creator-avatar-wrapper">
            <button
              className="creator-avatar-btn"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <div className="creator-avatar">{getInitials()}</div>
              <div className="creator-user-info">
                <span className="creator-user-email">{user?.email}</span>
                <span className="creator-user-role">Creator</span>
              </div>
              <svg
                width="14" height="14" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2"
                className={`creator-chevron ${dropdownOpen ? "open" : ""}`}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {dropdownOpen && (
              <>
                <div
                  className="creator-dropdown-overlay"
                  onClick={() => setDropdownOpen(false)}
                />
                <div className="creator-dropdown">
                  <div className="creator-dropdown-header">
                    <p className="creator-dropdown-email">{user?.email}</p>
                    <p className="creator-dropdown-role">Creator</p>
                  </div>
                  <div className="creator-dropdown-divider" />
                  <button
                    className="creator-dropdown-item creator-dropdown-logout"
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

      <div className="creator-body">

        {/* ── SIDEBAR ── */}
        {sidebarOpen && (
          <div
            className="creator-sidebar-overlay"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <aside className={`creator-sidebar ${sidebarOpen ? "open" : ""}`}>
          <nav className="creator-nav">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);

              // Disabled item (Earnings)
              if (item.disabled) {
                return (
                  <div key={item.path} className="creator-nav-item disabled">
                    <span className="creator-nav-icon">{item.icon}</span>
                    <span className="creator-nav-label">{item.label}</span>
                    <span className="creator-nav-soon">Soon</span>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.exact}
                  className={`creator-nav-item ${active ? "active" : ""}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span className="creator-nav-icon">{item.icon}</span>
                  <span className="creator-nav-label">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Sidebar footer */}
          <div className="creator-sidebar-footer">
            <p className="creator-sidebar-version">Sanaa Platform v0.1</p>
            <p className="creator-sidebar-env">Development</p>
          </div>
        </aside>

        {/* ── MAIN CONTENT ── */}
        <main className="creator-main">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default CreatorLayout;