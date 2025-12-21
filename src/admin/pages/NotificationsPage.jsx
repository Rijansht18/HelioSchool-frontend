// src/pages/admin/NotificationsPage.jsx - UPDATED
import React, { useState } from "react";
import { useNotifications } from "../contexts/NotificationContext";

const NotificationsPage = () => {
  const {
    notifications,
    unreadCount,
    stats,
    isLoading,
    fetchNotifications,
    markAllAsRead,
    markAsRead,
  } = useNotifications();

  const [filter, setFilter] = useState("all");

  // Filter notifications based on user's read status
  const filteredNotifications = notifications.filter((notif) => {
    if (filter === "all") return true;
    if (filter === "unread") return !notif.isReadByUser;
    if (filter === "today") {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const notificationDate = new Date(notif.createdAt);
      return notificationDate >= today;
    }
    return notif.type === filter;
  });

  const getTypeIcon = (type) => {
    switch (type) {
      case "contact":
        return <i className="bi bi-envelope-fill text-info"></i>;
      case "testimonial":
        return <i className="bi bi-star-fill text-warning"></i>;
      case "admission":
        return <i className="bi bi-mortarboard-fill text-success"></i>;
      default:
        return <i className="bi bi-bell-fill text-primary"></i>;
    }
  };

  const getTypeBadgeClass = (type) => {
    switch (type) {
      case "contact":
        return "bg-info";
      case "testimonial":
        return "bg-warning";
      case "admission":
        return "bg-success";
      default:
        return "bg-primary";
    }
  };

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMinutes / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMinutes < 1) return "Just now";
    if (diffMinutes < 60) return `${diffMinutes} ${diffMinutes === 1 ? 'min' : 'mins'} ago`;
    if (diffHours < 24) return `${diffHours} ${diffHours === 1 ? 'hour' : 'hours'} ago`;
    if (diffDays < 7) return `${diffDays} ${diffDays === 1 ? 'day' : 'days'} ago`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  if (isLoading) {
    return (
      <div className="p-4">
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading notifications...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{`
        .notification-item {
          transition: all 0.3s ease;
          border-left: 4px solid transparent;
        }
        .notification-item:hover {
          background-color: #f8f9fa !important;
          border-left-color: var(--bs-primary);
        }
        .notification-item.unread {
          background-color: #f0f8ff;
          border-left-color: #0d6efd;
        }
        .stat-card {
          transition: all 0.3s ease;
        }
        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
        }
      `}</style>
      <div className="p-4">
        {/* Page Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="fs-2 fw-bold mb-1">Notifications</h1>
            <p className="text-muted mb-0">
              Manage and view all form submission notifications
            </p>
          </div>
          <div className="d-flex gap-2">
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="btn btn-primary"
              >
                <i className="bi bi-check-all me-2"></i>
                Mark All as Read
              </button>
            )}
            <button
              onClick={fetchNotifications}
              className="btn btn-outline-secondary"
            >
              <i className="bi bi-arrow-clockwise me-2"></i>
              Refresh
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="row row-cols-1 row-cols-md-4 g-3 mb-4">
          <div className="col">
            <div className="card border shadow-sm stat-card h-100">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="bg-primary bg-opacity-10 rounded p-3 me-3">
                    <i className="bi bi-bell text-primary fs-4"></i>
                  </div>
                  <div>
                    <p className="text-muted mb-1 small">Total</p>
                    <h3 className="mb-0 fw-bold">{stats.total || 0}</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="card border shadow-sm stat-card h-100">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="bg-danger bg-opacity-10 rounded p-3 me-3">
                    <i className="bi bi-exclamation-circle text-danger fs-4"></i>
                  </div>
                  <div>
                    <p className="text-muted mb-1 small">Unread</p>
                    <h3 className="mb-0 fw-bold text-danger">
                      {stats.unreadByUser || stats.unread || 0}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="card border shadow-sm stat-card h-100">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="bg-success bg-opacity-10 rounded p-3 me-3">
                    <i className="bi bi-check-circle text-success fs-4"></i>
                  </div>
                  <div>
                    <p className="text-muted mb-1 small">Read</p>
                    <h3 className="mb-0 fw-bold text-success">
                      {stats.readByUser || stats.read || 0}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="card border shadow-sm stat-card h-100">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="bg-info bg-opacity-10 rounded p-3 me-3">
                    <i className="bi bi-calendar-day text-info fs-4"></i>
                  </div>
                  <div>
                    <p className="text-muted mb-1 small">Today</p>
                    <h3 className="mb-0 fw-bold text-info">
                      {stats.todayCount || 0}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="card border shadow-sm mb-4">
          <div className="card-body">
            <div className="row g-3 align-items-end">
              <div className="col-md-6">
                <label className="form-label fw-semibold mb-2">Filter Notifications</label>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="form-select"
                >
                  <option value="all">All Notifications</option>
                  <option value="unread">Unread Only</option>
                  <option value="today">Today's Notifications</option>
                  <option value="contact">Contact Forms</option>
                  <option value="testimonial">Testimonials</option>
                  <option value="admission">Admissions</option>
                </select>
              </div>
              <div className="col-md-6">
                <div className="text-end">
                  <span className="badge bg-primary fs-6 px-3 py-2">
                    {filteredNotifications.length} {filteredNotifications.length === 1 ? 'notification' : 'notifications'} found
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Type Distribution */}
        {stats.byType && stats.byType.length > 0 && (
          <div className="card border shadow-sm mb-4">
            <div className="card-header bg-white border-bottom">
              <h5 className="mb-0 fw-semibold">
                <i className="bi bi-pie-chart me-2"></i>
                Distribution by Type
              </h5>
            </div>
            <div className="card-body">
              <div className="row g-3">
                {stats.byType.map((type) => (
                  <div key={type.type} className="col-md-4 col-6">
                    <div className="card border h-100">
                      <div className="card-body text-center">
                        <div className="mb-2">
                          {getTypeIcon(type.type)}
                        </div>
                        <div className="fw-semibold text-capitalize mb-1">
                          {type.type} Forms
                        </div>
                        <div className="text-muted small">
                          {type.total} total
                        </div>
                        <div className="text-danger small fw-semibold">
                          {type.unreadByUser || 0} unread
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Notifications List */}
        <div className="card border shadow-sm">
          <div className="card-header bg-white border-bottom d-flex justify-content-between align-items-center">
            <h5 className="mb-0 fw-semibold">
              <i className="bi bi-list-ul me-2"></i>
              Notifications List
            </h5>
            <span className="badge bg-primary">
              {filteredNotifications.length}
            </span>
          </div>
          <div className="card-body p-0">
            {filteredNotifications.length === 0 ? (
              <div className="text-center py-5">
                <i className="bi bi-bell-slash fs-1 text-muted mb-3"></i>
                <h5 className="mb-2">No notifications found</h5>
                <p className="text-muted">
                  {filter === "all"
                    ? "You don't have any notifications yet."
                    : `No ${filter} notifications found.`}
                </p>
              </div>
            ) : (
              <div className="list-group list-group-flush">
                {filteredNotifications.map((notification) => {
                  const isUnread = !notification.isReadByUser;
                  return (
                    <div
                      key={notification._id}
                      className={`list-group-item notification-item ${isUnread ? 'unread' : ''}`}
                    >
                      <div className="d-flex align-items-start gap-3">
                        <div className="flex-shrink-0 mt-1">
                          <div className="bg-light rounded-circle p-2">
                            <span className="fs-4">
                              {getTypeIcon(notification.type)}
                            </span>
                          </div>
                        </div>
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <div>
                              <h6 className="mb-1 fw-semibold">
                                {notification.title}
                              </h6>
                              <p className="text-muted mb-2 small">
                                {notification.message}
                              </p>
                            </div>
                            <div className="d-flex gap-2 align-items-start">
                              {isUnread && (
                                <span className="badge bg-danger">New</span>
                              )}
                              <span className={`badge ${getTypeBadgeClass(notification.type)}`}>
                                {notification.type}
                              </span>
                            </div>
                          </div>
                          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                            <small className="text-muted">
                              <i className="bi bi-clock me-1"></i>
                              {formatTimeAgo(notification.createdAt)}
                            </small>
                            <div className="d-flex gap-2">
                              {isUnread && (
                                <button
                                  onClick={() => markAsRead(notification._id)}
                                  className="btn btn-sm btn-outline-primary"
                                >
                                  <i className="bi bi-check me-1"></i>
                                  Mark as Read
                                </button>
                              )}
                              {notification.actionUrl && (
                                <a
                                  href={notification.actionUrl}
                                  className="btn btn-sm btn-primary"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <i className="bi bi-eye me-1"></i>
                                  View Form
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default NotificationsPage;
