// src/contexts/NotificationContext.jsx - UPDATED
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { io } from "socket.io-client";
import axios from "axios";
import { useAuth } from "../auth/AuthContext";

const NotificationContext = createContext();

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotifications must be used within NotificationProvider",
    );
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const { user, token, logout } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [socket, setSocket] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState("disconnected");
  const [stats, setStats] = useState({
    total: 0,
    unread: 0,
    todayCount: 0,
    expiredCount: 0,
    read: 0,
    byType: [],
  });

  // Debug: Log auth state changes
  useEffect(() => {
    console.log("🔐 Auth State Changed:", {
      hasUser: !!user,
      hasToken: !!token,
      userEmail: user?.email,
    });
  }, [user, token]);

  // 1. WebSocket Connection Management
  useEffect(() => {
    console.log("🔄 WebSocket Effect Running:", { token, user });

    if (!token || !user) {
      console.log("⏸️ Skipping WebSocket: No token or user");
      if (socket) {
        console.log("🔌 Disconnecting existing socket");
        socket.disconnect();
        setSocket(null);
        setConnectionStatus("disconnected");
      }
      return;
    }

    console.log("🔌 Initializing WebSocket with token...");

    const newSocket = io("https://api.denishshrestha01.com.np", {
      auth: { token },
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    setSocket(newSocket);
    setConnectionStatus("connecting");

    // Event Handlers
    newSocket.on("connect", () => {
      console.log("✅ WebSocket Connected! ID:", newSocket.id);
      setConnectionStatus("connected");
    });

    newSocket.on("connect_error", (error) => {
      console.error("❌ WebSocket Connection Error:", error.message);
      setConnectionStatus("error");
    });

    newSocket.on("new-notification", (notification) => {
      console.log("📨 NEW NOTIFICATION:", notification.title);
      // Add user-specific isRead property
      const notificationWithStatus = {
        ...notification,
        isReadByUser: false, // New notifications are always unread for current user
      };

      setNotifications((prev) => [notificationWithStatus, ...prev]);
      setUnreadCount((prev) => prev + 1);

      // Update stats properly
      setStats((prev) => ({
        ...prev,
        total: (prev.total || 0) + 1,
        unread: (prev.unread || 0) + 1,
        unreadByUser: (prev.unreadByUser || 0) + 1,
        todayCount: (prev.todayCount || 0) + 1,
      }));

      // Browser Notification
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification(notification.title, {
          body: notification.message,
          icon: "/favicon.ico",
        });
      }
    });

    newSocket.on("notification-read", ({ notificationId, userId }) => {
      // Only update if it's for the current user
      if (userId === user?._id) {
        console.log("📌 Marked as read for current user:", notificationId);
        setNotifications((prev) =>
          prev.map((notif) =>
            notif._id === notificationId
              ? { ...notif, isReadByUser: true }
              : notif,
          ),
        );
        setUnreadCount((prev) => Math.max(0, prev - 1));
        setStats((prev) => ({
          ...prev,
          unread: Math.max(0, prev.unread - 1),
          read: prev.read + 1,
        }));
      }
    });

    newSocket.on("all-notifications-read", ({ userId }) => {
      // Only update if it's for the current user
      if (userId === user?._id) {
        console.log("📌 All notifications marked as read for current user");
        setNotifications((prev) =>
          prev.map((notif) => ({ ...notif, isReadByUser: true })),
        );
        setUnreadCount(0);
        setStats((prev) => ({
          ...prev,
          unread: 0,
          read: prev.total,
        }));
      }
    });

    newSocket.on("disconnect", (reason) => {
      console.log("🔌 WebSocket Disconnected:", reason);
      setConnectionStatus("disconnected");
    });

    // Cleanup
    return () => {
      console.log("🧹 Cleaning up WebSocket");
      if (newSocket) {
        newSocket.disconnect();
      }
    };
  }, [token, user]);

  // 2. Fetch Initial Notifications
  const fetchNotifications = useCallback(async () => {
    if (!token) {
      console.log("⏸️ Cannot fetch: No token");
      return;
    }

    console.log("📡 Fetching notifications...");
    setIsLoading(true);

    try {
      const [notificationsRes, statsRes] = await Promise.all([
        axios.get(
          "https://api.denishshrestha01.com.np/api/admin/notifications",
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          },
        ),
        axios.get(
          "https://api.denishshrestha01.com.np/api/admin/notifications/stats",
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          },
        ),
      ]);

      console.log("📦 Notifications API Response:", notificationsRes.data);
      console.log("📊 Stats API Response:", statsRes.data);

      if (notificationsRes.data.success) {
        const notificationsData =
          notificationsRes.data.data.notifications ||
          notificationsRes.data.data ||
          [];

        console.log("🔍 Processed notifications:", {
          count: notificationsData.length,
          firstNotification: notificationsData[0],
          dataStructure: notificationsRes.data.data,
        });

        // Check for isReadByUser property
        const notificationsWithReadStatus = notificationsData.map((notif) => {
          // Check if isReadByUser exists, otherwise use isRead or calculate from readBy
          const isReadByUser =
            notif.isReadByUser !== undefined
              ? notif.isReadByUser
              : notif.readBy &&
                notif.readBy.some((read) => read.user === user?._id);

          return {
            ...notif,
            isReadByUser,
            isRead: isReadByUser, // For backward compatibility
          };
        });

        setNotifications(notificationsWithReadStatus);

        // Calculate unread count
        const unreadCount = notificationsWithReadStatus.filter(
          (notif) => !notif.isReadByUser,
        ).length;
        setUnreadCount(unreadCount);
        console.log("✅ Unread count calculated:", unreadCount);
      }

      if (statsRes.data.success) {
        const statsData = statsRes.data.data;
        console.log("📈 Stats data received:", statsData);

        // Ensure stats has all required fields
        const processedStats = {
          total: statsData.total || 0,
          unread: statsData.unreadByUser || statsData.unread || 0,
          readByUser: statsData.readByUser || statsData.read || 0,
          unreadByUser: statsData.unreadByUser || statsData.unread || 0,
          todayCount: statsData.todayCount || 0,
          expiredCount: statsData.expiredCount || 0,
          read: statsData.readByUser || statsData.read || 0,
          byType: statsData.byType || [],
        };

        setStats(processedStats);
        console.log("📊 Processed stats:", processedStats);
      }
    } catch (error) {
      console.error("❌ Fetch error:", error.response?.data || error.message);
      if (error.response?.status === 401) {
        console.log("🔒 Unauthorized - triggering logout");
        logout();
      }
    } finally {
      setIsLoading(false);
    }
  }, [token, logout, user?._id]);

  // 3. Mark as Read
  const markAsRead = async (notificationId) => {
    if (!token) return;

    try {
      await axios.put(
        `https://api.denishshrestha01.com.np/api/admin/notifications/${notificationId}/read`,
        {},
        { headers: { Authorization: `Bearer ${token}` } },
      );

      setNotifications((prev) =>
        prev.map((notif) =>
          notif._id === notificationId
            ? { ...notif, isReadByUser: true, isRead: true }
            : notif,
        ),
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));

      // Update stats when marking as read
      setStats((prev) => ({
        ...prev,
        unread: Math.max(0, (prev.unread || 0) - 1),
        unreadByUser: Math.max(0, (prev.unreadByUser || 0) - 1),
        read: (prev.read || 0) + 1,
        readByUser: (prev.readByUser || 0) + 1,
      }));
    } catch (error) {
      console.error("Error marking as read:", error);
    }
  };
  // 4. Mark all as read
  const markAllAsRead = async () => {
    if (!token) return;

    try {
      await axios.put(
        `https://api.denishshrestha01.com.np/api/admin/notifications/mark-all-read`,
        {},
        { headers: { Authorization: `Bearer ${token}` } },
      );

      setNotifications((prev) =>
        prev.map((notif) => ({ ...notif, isReadByUser: true, isRead: true })),
      );
      setUnreadCount(0);

      // Update stats when marking all as read
      setStats((prev) => ({
        ...prev,
        unread: 0,
        unreadByUser: 0,
        read: prev.total || 0,
        readByUser: prev.total || 0,
      }));
    } catch (error) {
      console.error("Error marking all as read:", error);
    }
  };

  // 5. Load data when authenticated
  useEffect(() => {
    console.log("📊 Auth Check:", { hasToken: !!token, hasUser: !!user });

    if (token && user) {
      console.log("👤 Loading notifications for user:", user.email);
      fetchNotifications();
    } else {
      console.log("👤 No auth, resetting state");
      setNotifications([]);
      setUnreadCount(0);
      setStats({
        total: 0,
        unread: 0,
        todayCount: 0,
        expiredCount: 0,
        read: 0,
        byType: [],
      });
    }
  }, [token, user, fetchNotifications]);

  // 6. Provide context value
  const value = {
    notifications,
    unreadCount,
    isLoading,
    socket,
    connectionStatus,
    stats,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};
