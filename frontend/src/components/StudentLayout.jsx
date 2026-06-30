import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: "📊" },
  { to: "/book-seat", label: "Book Seat", icon: "🪑" },
  { to: "/my-bookings", label: "My Bookings", icon: "🗓️" },
  { to: "/books", label: "Books", icon: "📚" },
  { to: "/digital-library", label: "Digital Library", icon: "💻" },
  { to: "/payments", label: "Payments", icon: "💳" },
  { to: "/announcements", label: "Announcements", icon: "📢" },
  { to: "/rules", label: "Library Rules", icon: "🛡️" },
  { to: "/contact", label: "Contact Us", icon: "✉️" },
  { to: "/profile", label: "Profile", icon: "👤" },
];

export default function StudentLayout({ children, title }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const initials = (user?.fullName || "S")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <span className="logo-mark">📖</span> Student Library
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
            <span className="avatar-circle">{initials}</span>
            {user?.fullName}
          </div>
        </div>
        <div className="page-content">{children}</div>
      </div>
    </div>
  );
}
