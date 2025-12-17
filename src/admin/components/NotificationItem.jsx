// src/components/NotificationItem.jsx
import React from "react";
import { useNotifications } from "../contexts/NotificationContext";

const NotificationItem = ({ notification }) => {
  const { markAsRead } = useNotifications();

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Get notification icon and color
  const getNotificationConfig = (type) => {
    switch (type) {
      case "contact":
        return {
          icon: "📧",
          color: "bg-blue-100 text-blue-800",
          label: "Contact",
        };
      case "testimonial":
        return {
          icon: "⭐",
          color: "bg-yellow-100 text-yellow-800",
          label: "Testimonial",
        };
      case "admission":
        return {
          icon: "🎓",
          color: "bg-green-100 text-green-800",
          label: "Admission",
        };
      default:
        return {
          icon: "🔔",
          color: "bg-gray-100 text-gray-800",
          label: "General",
        };
    }
  };

  const config = getNotificationConfig(notification.type);

  // Handle mark as read
  const handleMarkAsRead = (e) => {
    e.stopPropagation();
    markAsRead(notification._id);
  };

  // Handle view details
  const handleViewDetails = () => {
    if (notification.actionUrl) {
      window.location.href = notification.actionUrl;
    }
  };

  return (
    <tr
      className={`hover:bg-gray-50 ${!notification.isRead ? "bg-blue-50" : ""}`}
    >
      <td className="px-6 py-4">
        <div className="flex items-start">
          <div className="text-2xl mr-3">{config.icon}</div>
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-sm font-semibold text-gray-900">
                  {notification.title}
                </h4>
                <p className="text-sm text-gray-600 mt-1">
                  {notification.message}
                </p>
              </div>
            </div>
          </div>
        </div>
      </td>

      <td className="px-6 py-4">
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}
        >
          {config.label}
        </span>
      </td>

      <td className="px-6 py-4">
        {notification.isRead ? (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <svg
              className="w-3 h-3 mr-1"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            Read
          </span>
        ) : (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <svg
              className="w-3 h-3 mr-1"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <circle cx="10" cy="10" r="8" />
            </svg>
            Unread
          </span>
        )}
      </td>

      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {formatDate(notification.createdAt)}
      </td>

      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
        <div className="flex items-center space-x-3">
          {!notification.isRead && (
            <button
              onClick={handleMarkAsRead}
              className="text-blue-600 hover:text-blue-900 text-sm font-medium"
            >
              Mark as Read
            </button>
          )}

          {notification.actionUrl && (
            <button
              onClick={handleViewDetails}
              className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
            >
              View Form
            </button>
          )}
        </div>
      </td>
    </tr>
  );
};

export default NotificationItem;
