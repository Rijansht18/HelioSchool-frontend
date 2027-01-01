import { NavLink } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const navItems = [
  { to: "/admin", label: "Dashboard", icon: "bi-speedometer2" },
  { to: "/admin/hero-slides", label: "Hero Slides", icon: "bi-images" },
  { to: "/admin/contacts", label: "Contacts", icon: "bi-inbox" },
  { to: "/admin/admissions", label: "Admissions", icon: "bi-person-check" },
  { to: "/admin/team", label: "Team", icon: "bi-people" },
  { to: "/admin/events", label: "Events", icon: "bi-calendar-event" },
  { to: "/admin/calendar", label: "Calendar", icon: "bi-calendar3" },
  { to: "/admin/careers", label: "Careers", icon: "bi-briefcase" },
  { to: "/admin/gallery", label: "Gallery", icon: "bi-images" },
  { to: "/admin/news", label: "News", icon: "bi-newspaper" },
  { to: "/admin/facilities", label: "Facilities", icon: "bi-building" },
  { to: "/admin/programs", label: "Programs", icon: "bi-journal-text" },
  { to: "/admin/faqs", label: "FAQs", icon: "bi-question-circle" },
  { to: "/admin/notifications", label: "Notifications", icon: "bi-bell" },
];

export default function Sidebar() {
  const { logout, user } = useAuth();

  return (
    <>
      <style>{`
        .sidebar-nav-link {
          transition: all 0.2s ease;
        }
        .sidebar-nav-link:not(.active):hover {
          background-color: var(--bs-gray-100) !important;
          color: var(--bs-dark) !important;
        }
      `}</style>
      <aside
        className="bg-white border-end d-flex flex-column vh-100"
        style={{ width: "256px" }}
      >
        {/* Logo Section */}
        <div className="p-4 border-bottom">
          <div className="fs-3 fw-bold text-primary">Helio Admin</div>
        </div>

        {/* Navigation Group */}
        <nav className="flex-grow-1 py-3 overflow-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/admin"}
              className={({ isActive }) =>
                `sidebar-nav-link d-flex align-items-center gap-3 px-3 py-2 rounded text-decoration-none mb-1 ${
                  isActive ? "bg-primary text-white" : "text-muted"
                }`
              }
              style={{
                marginLeft: "8px",
                marginRight: "8px",
              }}
            >
              <i className={`bi ${item.icon}`} style={{ fontSize: "20px" }}></i>
              <span className="fs-6 fw-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Logout Section */}
        <div className="p-3 border-top">
          <button
            className="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-center gap-2"
            onClick={logout}
            type="button"
          >
            <i className="bi bi-box-arrow-right"></i>
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}