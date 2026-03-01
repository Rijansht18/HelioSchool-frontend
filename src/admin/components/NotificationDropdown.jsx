import { useState, useEffect } from "react";
import { toast } from "react-toastify";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.denishshrestha01.com.np";

export default function NotificationDropdown() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    loadNotifications();

    // Handle click outside to close dropdown
    const handleClickOutside = (event) => {
      if (showDropdown && !event.target.closest(".dropdown")) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    // Set up real-time notifications if socket.io is available
    if (window.io) {
      const socket = window.io();
      socket.on("new-notification", (notification) => {
        setNotifications((prev) => [notification, ...prev.slice(0, 9)]);
        setUnreadCount((prev) => prev + 1);
        toast.info(
          `New ${notification.type.replace("_", " ")}: ${notification.title}`,
        );
      });

      return () => {
        socket.disconnect();
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);

  const loadNotifications = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("helioschool_token");
      const response = await fetch(
        `${API_BASE_URL}/api/admin/notifications?limit=10`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setNotifications(data.data || []);
          setUnreadCount(data.unreadCount || 0);
        }
      }
    } catch (error) {
      console.error("Failed to load notifications:", error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (notificationId) => {
    try {
      const token = localStorage.getItem("helioschool_token");
      const response = await fetch(
        `${API_BASE_URL}/api/admin/notifications/${notificationId}/read`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response.ok) {
        setNotifications((prev) =>
          prev.map((notif) =>
            notif.id === notificationId ? { ...notif, isRead: true } : notif,
          ),
        );
        setUnreadCount((prev) => Math.max(0, prev - 1));
      }
    } catch (error) {
      console.error("Failed to mark notification as read:", error);
    }
  };

  const markAllAsRead = async () => {
    try {
      const token = localStorage.getItem("helioschool_token");
      const response = await fetch(
        `${API_BASE_URL}/api/admin/notifications/mark-all-read`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response.ok) {
        setNotifications((prev) =>
          prev.map((notif) => ({ ...notif, isRead: true })),
        );
        setUnreadCount(0);
        toast.success("All notifications marked as read");
      }
    } catch (error) {
      console.error("Failed to mark all as read:", error);
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "career_application":
        return "bi-briefcase";
      case "general_application":
        return "bi-file-person";
      case "contact":
        return "bi-envelope";
      case "testimonial":
        return "bi-star";
      case "admission":
        return "bi-person-plus";
      case "faq":
        return "bi-question-circle";
      default:
        return "bi-bell";
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case "career_application":
        return "text-primary";
      case "general_application":
        return "text-info";
      case "contact":
        return "text-success";
      case "testimonial":
        return "text-warning";
      case "admission":
        return "text-danger";
      case "faq":
        return "text-secondary";
      default:
        return "text-muted";
    }
  };

  return (
    <div className="dropdown">
      <button
        className="btn btn-outline-secondary position-relative"
        type="button"
        onClick={() => setShowDropdown(!showDropdown)}
      >
        <i className="bi bi-bell"></i>
        {unreadCount > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {showDropdown && (
        <div
          className="dropdown-menu dropdown-menu-end show"
          style={{ width: "350px", maxHeight: "400px", overflowY: "auto" }}
        >
          <div className="dropdown-header d-flex justify-content-between align-items-center">
            <span>Notifications</span>
            {unreadCount > 0 && (
              <button
                className="btn btn-sm btn-link p-0"
                onClick={markAllAsRead}
              >
                Mark all read
              </button>
            )}
          </div>

          {loading ? (
            <div className="text-center p-3">
              <div className="spinner-border spinner-border-sm" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : notifications.length === 0 ? (
            <div className="dropdown-item-text text-center text-muted py-3">
              <i className="bi bi-bell-slash fs-4 d-block mb-2"></i>
              No notifications
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`dropdown-item ${
                  !notification.isRead ? "bg-light" : ""
                }`}
                style={{ cursor: "pointer", whiteSpace: "normal" }}
                onClick={() => {
                  if (!notification.isRead) {
                    markAsRead(notification.id);
                  }
                  if (notification.actionUrl) {
                    window.location.href = notification.actionUrl;
                  }
                  setShowDropdown(false);
                }}
              >
                <div className="d-flex">
                  <div className="flex-shrink-0 me-2">
                    <i
                      className={`${getNotificationIcon(
                        notification.type,
                      )} ${getNotificationColor(notification.type)}`}
                    ></i>
                  </div>
                  <div className="flex-grow-1">
                    <div className="fw-semibold">{notification.title}</div>
                    <div className="small text-muted">
                      {notification.message}
                    </div>
                    <div className="small text-muted">
                      {new Date(notification.createdAt).toLocaleDateString(
                        "en-US",
                        {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        },
                      )}
                    </div>
                  </div>
                  {!notification.isRead && (
                    <div className="flex-shrink-0">
                      <span className="badge bg-primary rounded-pill">New</span>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}

          <div className="dropdown-divider"></div>
          <div className="dropdown-item text-center">
            <button
              className="btn btn-sm btn-outline-primary"
              onClick={() => {
                window.location.href = "/admin/notifications";
                setShowDropdown(false);
              }}
            >
              View All Notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
