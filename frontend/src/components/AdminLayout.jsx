import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/admin/dashboard", label: "Dashboard", icon: "📊" },
  { to: "/admin/books", label: "Manage Books", icon: "📚" },
  { to: "/admin/students", label: "Manage Students", icon: "🎓" },
  { to: "/admin/bookings", label: "Manage Bookings", icon: "🗓️" },
  { to: "/admin/announcements", label: "Announcements", icon: "📢" },
  { to: "/admin/reports", label: "Reports", icon: "📈" },
];

export default function AdminLayout({ children, title }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <span className="logo-mark">📖</span> Admin Library
        </div>
        <nav className="sidebar-nav">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}
            >
              <span className="icon">{l.icon}</span> {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button className="sidebar-link" style={{ width: "100%", border: "none", background: "none" }} onClick={handleLogout}>
            <span className="icon">🚪</span> Logout
          </button>
        </div>
      </aside>
      <div className="main-area">
        <div className="topbar">
          <div className="topbar-title">{title}</div>
          <div className="topbar-user">
            <span className="avatar-circle">AD</span>
            {user?.fullName || "Admin"}
          </div>
        </div>
        <div className="page-content">{children}</div>
      </div>
    </div>
  );
}
