import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useNotifications } from "../contexts/NotificationContext";
import useDashboardStore from "../stores/dashboardStore";

export default function Dashboard() {
  const navigate = useNavigate();
  const { notifications, unreadCount } = useNotifications();
  const { stats, recentActivity, loading, error, fetchStats, fetchRecentActivity } = useDashboardStore();

  useEffect(() => {
    fetchStats();
    fetchRecentActivity(10);
  }, [fetchStats, fetchRecentActivity]);

  // Format time ago
  const getTimeAgo = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
    return date.toLocaleDateString();
  };

  // Get activity icon and color
  const getActivityConfig = (type) => {
    const configs = {
      admission: { icon: 'bi-person-check', color: 'success' },
      team: { icon: 'bi-people', color: 'info' },
      event: { icon: 'bi-calendar-event', color: 'warning' },
    };
    return configs[type] || { icon: 'bi-circle', color: 'secondary' };
  };

  // Stats data with navigation paths
  const statsCards = stats?.counts ? [
    { label: "Contacts", value: stats.counts.contacts || 0, icon: "bi-inbox", color: "primary", path: "/admin/contacts" },
    { label: "Admissions", value: stats.counts.admissions || 0, icon: "bi-person-check", color: "success", path: "/admin/admissions" },
    { label: "Team", value: stats.counts.team || 0, icon: "bi-people", color: "info", path: "/admin/team" },
    { label: "Events", value: stats.counts.events || 0, icon: "bi-calendar-event", color: "warning", path: "/admin/events" },
    { label: "News", value: stats.counts.news || 0, icon: "bi-newspaper", color: "danger", path: "/admin/news" },
    { label: "Programs", value: stats.counts.programs || 0, icon: "bi-book", color: "primary", path: "/admin/programs" },
    { label: "Facilities", value: stats.counts.facilities || 0, icon: "bi-building", color: "secondary", path: "/admin/facilities" },
    { label: "FAQs", value: stats.counts.faqs || 0, icon: "bi-question-circle", color: "info", path: "/admin/faqs" },
    { label: "Careers", value: stats.counts.careers || 0, icon: "bi-briefcase", color: "success", path: "/admin/careers" },
    { label: "Job Applications", value: stats.counts.careerApplications || 0, icon: "bi-file-person", color: "warning", path: "/admin/careers?tab=applications" },
    { label: "General CVs", value: stats.counts.generalApplications || 0, icon: "bi-envelope", color: "info", path: "/admin/careers?tab=general" },
  ] : [];

  // Quick actions
  const quickActions = [
    { label: "Add New Contact", icon: "bi-person-plus", action: () => navigate("/admin/contacts") },
    { label: "Create Event", icon: "bi-calendar-plus", action: () => navigate("/admin/events") },
    { label: "Add Team Member", icon: "bi-person-add", action: () => navigate("/admin/team") },
    { label: "Add News", icon: "bi-newspaper", action: () => navigate("/admin/news/add") },
    { label: "View Gallery", icon: "bi-images", action: () => navigate("/admin/gallery") },
    { label: "View Notifications", icon: "bi-bell", action: () => navigate("/admin/notifications") },
  ];

  // Get recent notifications (last 5)
  const recentNotifications = notifications.slice(0, 5);

  return (
    <>
      <style>{`
        .dashboard-stat-card {
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .dashboard-stat-card:hover {
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
          transform: translateY(-2px);
        }
        .dashboard-stat-card:active {
          transform: translateY(0);
        }
      `}</style>
      <div className="p-4">
        {/* Page Header */}
        <div className="mb-4">
          <h1 className="fs-2 fw-bold mb-1">Dashboard</h1>
          <p className="text-muted mb-0">
            {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="alert alert-danger" role="alert">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
            <button
              className="btn btn-sm btn-outline-danger ms-3"
              onClick={() => {
                fetchStats();
                fetchRecentActivity(10);
              }}
            >
              Retry
            </button>
          </div>
        )}

        {/* Stats Cards Row */}
        {!loading && !error && (
          <div className="row row-cols-1 row-cols-md-3 row-cols-lg-4 row-cols-xl-6 g-3 mb-4">
            {statsCards.map((stat) => (
              <div key={stat.label} className="col">
                <div 
                  className="card border h-100 dashboard-stat-card"
                  onClick={() => stat.path && navigate(stat.path)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      stat.path && navigate(stat.path);
                    }
                  }}
                >
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-start">
                      <div className="d-flex flex-column">
                        <div
                          className={`rounded-circle bg-${stat.color}-subtle d-flex align-items-center justify-content-center mb-3`}
                          style={{ height: "48px", width: "48px" }}
                        >
                          <i className={`bi ${stat.icon} text-${stat.color}`} style={{ fontSize: "24px" }}></i>
                        </div>
                        <div className="fs-3 fw-bold">{stat.value}</div>
                        <div className="fs-6 text-muted">{stat.label}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Three-Column Layout */}
        <div className="row row-cols-1 row-cols-lg-3 g-4">
          {/* Recent Activity - Left Column */}
          <div className="col-lg-6">
            <div className="card border shadow-sm">
              <div className="card-header bg-white border-bottom d-flex justify-content-between align-items-center">
                <h5 className="mb-0 fw-semibold">Recent Activity</h5>
                <button
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => fetchRecentActivity(10)}
                >
                  <i className="bi bi-arrow-clockwise"></i>
                </button>
              </div>
              <div className="card-body">
                {loading ? (
                  <div className="text-center py-3">
                    <div className="spinner-border spinner-border-sm text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                ) : recentActivity.length === 0 ? (
                  <div className="text-center py-3">
                    <i className="bi bi-inbox fs-3 text-muted mb-2"></i>
                    <p className="text-muted mb-0 small">No recent activity</p>
                  </div>
                ) : (
                  recentActivity.map((activity, index) => {
                    const config = getActivityConfig(activity.type);
                    return (
                      <div key={index} className={`mb-3 ps-3 border-start border-4 border-${config.color} py-2`}>
                        <div className="d-flex align-items-start gap-2">
                          <i className={`bi ${config.icon} text-${config.color} mt-1`}></i>
                          <div className="flex-grow-1">
                            <div className="fw-bold mb-1">{activity.title}</div>
                            <div className="text-muted mb-1">{activity.description}</div>
                            <div className="fs-6 text-muted">{getTimeAgo(activity.timestamp)}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* Notifications Preview - Middle Column */}
          <div className="col-lg-3">
            <div className="card border shadow-sm">
              <div className="card-header bg-white border-bottom d-flex justify-content-between align-items-center">
                <h5 className="mb-0 fw-semibold">Notifications</h5>
                {unreadCount > 0 && (
                  <span className="badge bg-danger">{unreadCount}</span>
                )}
              </div>
              <div className="card-body">
                {recentNotifications.length === 0 ? (
                  <div className="text-center py-3">
                    <i className="bi bi-bell-slash fs-3 text-muted mb-2"></i>
                    <p className="text-muted mb-0 small">No recent notifications</p>
                  </div>
                ) : (
                  <>
                    {recentNotifications.map((notification) => (
                      <div 
                        key={notification._id} 
                        className={`mb-2 p-2 rounded ${!notification.isReadByUser ? 'bg-light' : ''}`}
                        style={{ cursor: 'pointer' }}
                        onClick={() => navigate("/admin/notifications")}
                      >
                        <div className="d-flex align-items-start gap-2">
                          <span className="fs-6">
                            {notification.type === "contact" && "📧"}
                            {notification.type === "admission" && "🎓"}
                          </span>
                          <div className="flex-grow-1">
                            <div className="fw-medium small mb-1">{notification.title}</div>
                            <div className="text-muted small" style={{ 
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden'
                            }}>
                              {notification.message}
                            </div>
                          </div>
                          {!notification.isReadByUser && (
                            <span className="badge bg-danger" style={{ fontSize: '0.6rem' }}>New</span>
                          )}
                        </div>
                      </div>
                    ))}
                    <button
                      className="btn btn-outline-primary btn-sm w-100 mt-2"
                      onClick={() => navigate("/admin/notifications")}
                    >
                      See All Notifications
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Quick Actions - Right Column */}
          <div className="col-lg-3">
            <div className="card border shadow-sm">
              <div className="card-header bg-white border-bottom">
                <h5 className="mb-0 fw-semibold">Quick Actions</h5>
              </div>
              <div className="card-body">
                <div className="d-grid gap-2">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      type="button"
                      className="btn btn-outline-secondary d-flex align-items-center gap-2"
                      onClick={action.action}
                    >
                      <i className={`bi ${action.icon}`}></i>
                      <span>{action.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
