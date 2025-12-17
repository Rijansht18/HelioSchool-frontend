// src/pages/admin/NotificationsPage.jsx - UPDATED
import React, { useState, useEffect } from "react";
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

  if (isLoading) {
    return (
      <div className="container-fluid py-4">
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
    <div className="container-fluid py-4">
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 className="h2 mb-1">Notifications</h1>
              <p className="text-muted mb-0">
                Manage and view all form submission notifications
              </p>
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="btn btn-primary"
              >
                <i className="bi bi-check-all me-1"></i>
                Mark All as Read
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-3 col-6 mb-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="bg-primary bg-opacity-10 rounded p-3 me-3">
                  <i className="bi bi-bell text-primary fs-4"></i>
                </div>
                <div>
                  <p className="text-muted mb-1">Total</p>
                  <h3 className="mb-0">{stats.total}</h3>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3 col-6 mb-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="bg-danger bg-opacity-10 rounded p-3 me-3">
                  <i className="bi bi-exclamation-circle text-danger fs-4"></i>
                </div>
                <div>
                  <p className="text-muted mb-1">Unread</p>
                  <h3 className="mb-0">{stats.unreadByUser || stats.unread || 0}</h3>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3 col-6 mb-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="bg-success bg-opacity-10 rounded p-3 me-3">
                  <i className="bi bi-check-circle text-success fs-4"></i>
                </div>
                <div>
                  <p className="text-muted mb-1">Read</p>
                  <h3 className="mb-0">{stats.readByUser || stats.read || 0}</h3>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3 col-6 mb-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="bg-info bg-opacity-10 rounded p-3 me-3">
                  <i className="bi bi-calendar-day text-info fs-4"></i>
                </div>
                <div>
                  <p className="text-muted mb-1">Today</p>
                  <h3 className="mb-0">{stats.todayCount || 0}</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Type Distribution */}
      {stats.byType && stats.byType.length > 0 && (
        <div className="row mb-4">
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white border-0">
                <h5 className="mb-0">Distribution by Type</h5>
              </div>
              <div className="card-body">
                <div className="row">
                  {stats.byType.map((type) => (
                    <div key={type.type} className="col-md-4 col-6 mb-3">
                      <div className="d-flex align-items-center p-3 border rounded">
                        <div className="me-3">
                          <span className="fs-4">
                            {type.type === "contact" && "📧"}
                            {type.type === "testimonial" && "⭐"}
                            {type.type === "admission" && "🎓"}
                          </span>
                        </div>
                        <div>
                          <div className="text-capitalize fw-semibold">
                            {type.type} Forms
                          </div>
                          <div className="text-muted">
                            {type.total} total • {type.unreadByUser || 0} unread
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="d-flex flex-wrap gap-3 align-items-center">
                <div>
                  <label className="form-label mb-1">Filter by</label>
                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="form-select"
                    style={{ width: "200px" }}
                  >
                    <option value="all">All Notifications</option>
                    <option value="unread">Unread Only</option>
                    <option value="today">Today's</option>
                    <option value="contact">Contact Forms</option>
                    <option value="testimonial">Testimonials</option>
                    <option value="admission">Admissions</option>
                  </select>
                </div>
                <div className="ms-auto">
                  <button
                    onClick={fetchNotifications}
                    className="btn btn-outline-secondary"
                  >
                    <i className="bi bi-arrow-clockwise me-1"></i>
                    Refresh
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="row">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-0 d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Notifications</h5>
              <span className="badge bg-primary">
                {filteredNotifications.length} found
              </span>
            </div>
            <div className="card-body p-0">
              {filteredNotifications.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-bell-slash fs-1 text-muted mb-3"></i>
                  <h5>No notifications found</h5>
                  <p className="text-muted">
                    {filter === "all"
                      ? "You don't have any notifications yet."
                      : `No ${filter} notifications found.`}
                  </p>
                </div>
              ) : (
                <div className="list-group list-group-flush">
                  {filteredNotifications.map((notification) => (
                    <div
                      key={notification._id}
                      className={`list-group-item list-group-item-action ${
                        !notification.isReadByUser ? "bg-light" : ""
                      }`}
                    >
                      <div className="d-flex align-items-start">
                        <div className="me-3">
                          <span className="fs-3">
                            {notification.type === "contact" && "📧"}
                            {notification.type === "testimonial" && "⭐"}
                            {notification.type === "admission" && "🎓"}
                          </span>
                        </div>
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start mb-1">
                            <h6 className="mb-0 fw-semibold">
                              {notification.title}
                            </h6>
                            <div>
                              {!notification.isReadByUser ? (
                                <span className="badge bg-danger me-2">Unread</span>
                              ) : (
                                <span className="badge bg-success me-2">Read</span>
                              )}
                              <span className={`badge ${
                                notification.type === "contact"
                                  ? "bg-info"
                                  : notification.type === "testimonial"
                                  ? "bg-warning"
                                  : "bg-success"
                              }`}>
                                {notification.type}
                              </span>
                            </div>
                          </div>
                          <p className="text-muted mb-2">
                            {notification.message}
                          </p>
                          <div className="d-flex justify-content-between align-items-center">
                            <small className="text-muted">
                              {new Date(notification.createdAt).toLocaleString()}
                            </small>
                            <div>
                              {!notification.isReadByUser && (
                                <button
                                  onClick={() => markAsRead(notification._id)}
                                  className="btn btn-sm btn-outline-primary me-2"
                                >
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
                                  View Form
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;