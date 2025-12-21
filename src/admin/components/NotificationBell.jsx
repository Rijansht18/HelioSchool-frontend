// src/components/NotificationBell.jsx - UPDATED
import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useNotifications } from "../contexts/NotificationContext";

const NotificationBell = () => {
  const { notifications, unreadCount, markAsRead } = useNotifications();
  const [showDropdown, setShowDropdown] = useState(false);
  const [persistedNotifications, setPersistedNotifications] = useState([]);
  const [persistedUnreadCount, setPersistedUnreadCount] = useState(0);
  const dropdownRef = useRef(null);
  const bellRef = useRef(null);

  // Persist data to localStorage
  useEffect(() => {
    if (notifications.length > 0) {
      localStorage.setItem('helio_notifications', JSON.stringify(notifications));
      localStorage.setItem('helio_unread_count', unreadCount.toString());
      setPersistedNotifications(notifications);
      setPersistedUnreadCount(unreadCount);
    }
  }, [notifications, unreadCount]);

  // Load persisted data on mount
  useEffect(() => {
    const savedNotifications = localStorage.getItem('helio_notifications');
    const savedUnreadCount = localStorage.getItem('helio_unread_count');
    
    if (savedNotifications) {
      try {
        setPersistedNotifications(JSON.parse(savedNotifications));
      } catch (e) {
        console.error("Error parsing saved notifications:", e);
      }
    }
    
    if (savedUnreadCount) {
      setPersistedUnreadCount(parseInt(savedUnreadCount));
    }
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        showDropdown &&
        dropdownRef.current &&
        bellRef.current &&
        !dropdownRef.current.contains(event.target) &&
        !bellRef.current.contains(event.target)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);

  // Use persisted data if available
  const displayNotifications = notifications.length > 0 ? notifications : persistedNotifications;
  const displayUnreadCount = unreadCount > 0 ? unreadCount : persistedUnreadCount;

  // Get today's notifications
  const getTodaysNotifications = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return displayNotifications.filter(notification => {
      const notificationDate = new Date(notification.createdAt);
      return notificationDate >= today;
    });
  };

  const todaysNotifications = getTodaysNotifications();

  const handleNotificationClick = (notification) => {
    if (!notification.isReadByUser) {
      markAsRead(notification._id);
    }
    setShowDropdown(false);
    
    // Navigate to notifications view
    window.location.href = "/admin/notifications";
  };

  const getIcon = (type) => {
    switch (type) {
      case "contact": return "📧";
      case "testimonial": return "⭐";
      case "admission": return "🎓";
      default: return "🔔";
    }
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    
    // Calculate minutes
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    
    if (diffMinutes < 1) {
      return "Just now";
    } else if (diffMinutes < 60) {
      return `${diffMinutes} ${diffMinutes === 1 ? 'min' : 'mins'} ago`;
    }
    
    // Calculate hours
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) {
      return `${diffHours} ${diffHours === 1 ? 'hour' : 'hours'} ago`;
    }
    
    // Calculate days
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays < 7) {
      return `${diffDays} ${diffDays === 1 ? 'day' : 'days'} ago`;
    }
    
    // For older notifications, show date
    return date.toLocaleDateString("en-US", { 
      month: "short", 
      day: "numeric" 
    });
  };

  // Highlight style for unread notifications
  const getNotificationStyle = (isUnread) => {
    return {
      backgroundColor: isUnread ? '#f0f8ff' : 'transparent', // Light blue for unread
      borderLeft: isUnread ? '4px solid #007bff' : 'none', // Blue left border for unread
    };
  };

  return (
    <div className="position-relative">
      {/* Bell Button with Badge */}
      <button
        ref={bellRef}
        className="btn btn-link text-muted position-relative p-2"
        onClick={() => setShowDropdown(!showDropdown)}
        aria-label="Notifications"
        type="button"
      >
        <i className="bi bi-bell" style={{ fontSize: "18px" }}></i>
        {displayUnreadCount > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {displayUnreadCount > 9 ? "9+" : displayUnreadCount}
            <span className="visually-hidden">unread notifications</span>
          </span>
        )}
      </button>

      {/* Dropdown */}
      {showDropdown && (
        <div
          ref={dropdownRef}
          className="dropdown-menu show position-absolute end-0 mt-2 p-0"
          style={{
            minWidth: "380px",
            maxWidth: "400px",
            zIndex: 1050,
          }}
        >
          {/* Header */}
          <div className="dropdown-header bg-light border-bottom px-3 py-3">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="mb-1 fw-bold">Notifications</h6>
                <small className="text-muted">
                  {todaysNotifications.length} today • {displayUnreadCount} unread
                </small>
              </div>
              <Link 
                to="/admin/notifications" 
                className="btn btn-sm btn-outline-primary"
                onClick={() => setShowDropdown(false)}
                style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}
              >
                See All
              </Link>
            </div>
          </div>

          {/* Notifications List - Scrollable Container */}
          <div 
            className="p-0"
            style={{
              maxHeight: "350px",
              overflowY: "auto",
              overflowX: "hidden",
            }}
          >
            {todaysNotifications.length === 0 ? (
              <div className="text-center py-4 text-muted">
                <div className="mb-2">
                  <i className="bi bi-bell text-muted" style={{ fontSize: "32px" }}></i>
                </div>
                <p className="mb-1">No notifications today</p>
                <small className="text-muted">
                  New form submissions will appear here
                </small>
              </div>
            ) : (
              <div>
                {todaysNotifications.slice(0, 8).map((notification) => {
                  const isUnread = !notification.isReadByUser;
                  return (
                    <div
                      key={notification._id}
                      className={`dropdown-item p-3 border-bottom ${isUnread ? 'fw-medium' : ''}`}
                      onClick={() => handleNotificationClick(notification)}
                      style={{
                        cursor: "pointer",
                        ...getNotificationStyle(isUnread),
                        borderBottom: '1px solid #f0f0f0',
                        transition: 'background-color 0.2s',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = isUnread ? '#e6f2ff' : '#f8f9fa'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = isUnread ? '#f0f8ff' : 'transparent'}
                    >
                      <div className="d-flex align-items-start">
                        <div className="me-3">
                          <span className="fs-4">
                            {getIcon(notification.type)}
                          </span>
                        </div>
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start">
                            <h6 
                              className="mb-1" 
                              style={{ 
                                fontSize: '0.9rem',
                                color: isUnread ? '#007bff' : '#212529'
                              }}
                            >
                              {notification.title}
                            </h6>
                            {isUnread && (
                              <span
                                className="badge bg-danger"
                                style={{ 
                                  fontSize: '0.65rem', 
                                  padding: '0.2rem 0.4rem' 
                                }}
                              >
                                New
                              </span>
                            )}
                          </div>
                          <p 
                            className="mb-1 small"
                            style={{ 
                              color: isUnread ? '#495057' : '#6c757d',
                              fontSize: '0.8rem'
                            }}
                          >
                            {notification.message}
                          </p>
                          <div className="d-flex justify-content-between align-items-center mt-2">
                            <span
                              className={`badge ${
                                notification.type === "contact"
                                  ? "bg-info"
                                  : notification.type === "testimonial"
                                  ? "bg-warning"
                                  : "bg-success"
                              }`}
                              style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem' }}
                            >
                              {notification.type}
                            </span>
                            <small 
                              className="text-muted"
                              style={{ fontSize: '0.75rem' }}
                            >
                              {formatTime(notification.createdAt)}
                            </small>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Close button at bottom - only show when there are notifications */}
          {todaysNotifications.length > 0 && (
            <div className="border-top px-3 py-2 text-center bg-light">
              <button
                className="btn btn-sm btn-link text-muted"
                onClick={() => setShowDropdown(false)}
                style={{ fontSize: '0.8rem' }}
              >
                Close
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationBell;