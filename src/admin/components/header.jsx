import { useAuth } from "../auth/AuthContext";
import NotificationDropdown from "./NotificationDropdown";

export default function Header({ pageTitle = "Dashboard" }) {
  const { user, logout } = useAuth();

  return (
    <header
      className="d-flex align-items-center justify-content-between px-4 border-bottom bg-white"
      style={{ height: "64px" }}
    >
      {/* Page Title */}
      <div>
        <h1 className="fs-5 fw-semibold mb-0 text-dark">{pageTitle}</h1>
      </div>

      {/* Actions */}
      <div className="d-flex align-items-center gap-3">
        {/* Notifications */}
        <NotificationDropdown />

        {/* User Badge */}
        <div className="d-flex align-items-center gap-2 bg-light rounded-pill px-3 py-2">
          <i className="bi bi-person-circle text-muted" style={{ fontSize: "24px" }}></i>
          <span className="text-dark fw-medium">{user?.fullName || "Admin"}</span>
        </div>

        {/* Logout Button */}
        <button
          className="btn btn-outline-secondary btn-sm d-flex align-items-center gap-2"
          onClick={() => logout()}
          type="button"
        >
          <i className="bi bi-box-arrow-right"></i>
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
}

