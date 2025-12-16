import { Menu, Bell, LogOut, Search } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import "../../styles/Admin/admin.css";

const navItems = [
  { to: "/admin", label: "Dashboard", icon: "bi-speedometer" },
  { to: "/admin/contacts", label: "Contacts", icon: "bi-inbox" },
  { to: "/admin/testimonials", label: "Testimonials", icon: "bi-chat-quote" },
  { to: "/admin/events", label: "Events", icon: "bi-calendar-event" },
  { to: "/admin/admissions", label: "Admissions", icon: "bi-people" },
  { to: "/admin/team", label: "Team", icon: "bi-people-fill" },
  { to: "/admin/gallery", label: "Gallery", icon: "bi-images" },
  { to: "/admin/news", label: "News", icon: "bi-newspaper" },
  { to: "/admin/facilities", label: "Facilities", icon: "bi-building" },
  { to: "/admin/programs", label: "Programs", icon: "bi-journal" },
  { to: "/admin/faqs", label: "FAQs", icon: "bi-question-circle" },
];

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();

  return (
    <div className={`admin-shell ${collapsed ? "collapsed" : ""}`}>
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <div className="brand">
            <span className="brand-icon">H</span>
            <div className="brand-text">
              <div className="brand-name">Helio Admin</div>
              <div className="brand-sub">Control Center</div>
            </div>
          </div>
          <button
            className="icon-btn ghost"
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            aria-label="Toggle navigation"
          >
            <Menu size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/admin"}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <i className={`bi ${item.icon}`}></i>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-chip">
            <div className="avatar">{user?.name?.[0] || "A"}</div>
            <div>
              <div className="chip-name">{user?.name || "Admin"}</div>
              <div className="chip-role">Administrator</div>
            </div>
          </div>
          <button 
            className="btn btn-outline-secondary w-100 mt-2" 
            onClick={logout}
            type="button"
          >
            <LogOut size={16} className="me-2" />
            Logout
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="topbar-left">
            <h1 className="topbar-title">Admin Dashboard</h1>
            <p className="topbar-sub">Manage content and operations</p>
          </div>
          <div className="topbar-actions">
            <div className="topbar-search">
              <Search size={16} />
              <input type="search" placeholder="Search anything..." />
            </div>
            <button className="icon-btn">
              <Bell size={18} />
            </button>
            <div className="topbar-user">
              <div className="avatar">{user?.name?.[0] || "A"}</div>
              <div>
                <div className="chip-name">{user?.name || "Admin"}</div>
                <div className="chip-role">{user?.role || "Manager"}</div>
              </div>
            </div>
          </div>
        </header>
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

