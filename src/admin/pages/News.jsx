import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllNews, deleteNews } from "../services/newsApi";
import { useAuth } from "../auth/AuthContext";

export default function News() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [newsList, setNewsList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    pages: 0,
  });

  // Fetch news articles
  const fetchNews = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const params = {
        page: pagination.page,
        limit: pagination.limit,
      };

      if (statusFilter !== "all") {
        params.status = statusFilter;
      }

      if (searchTerm) {
        params.search = searchTerm;
      }

      const response = await getAllNews(params);
      setNewsList(response.data || []);
      setPagination(response.pagination || pagination);
    } catch (err) {
      console.error("Error fetching news:", err);
      setError(
        err.response?.data?.error || "Failed to load news articles. Please try again."
      );
      setNewsList([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, [pagination.page, statusFilter]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (pagination.page === 1) {
        fetchNews();
      } else {
        setPagination({ ...pagination, page: 1 });
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleAdd = () => {
    navigate("/admin/news/add");
  };

  const handleEdit = (article) => {
    navigate(`/admin/news/edit/${article._id}`);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this article?")) {
      return;
    }

    try {
      await deleteNews(id);
      // Refresh the list
      fetchNews();
    } catch (err) {
      console.error("Error deleting news:", err);
      alert(err.response?.data?.error || "Failed to delete article. Please try again.");
    }
  };

  const getStatusBadge = (status) => {
    if (status === "published") {
      return "badge bg-success";
    }
    if (status === "archived") {
      return "badge bg-secondary";
    }
    return "badge bg-warning text-dark";
  };

  // Filter news (client-side for instant feedback)
  const filteredNews = newsList.filter((article) => {
    const matchesSearch =
      article.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.author?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  // Calculate stats
  const totalNews = pagination.total || newsList.length;
  const publishedNews = newsList.filter((n) => n.status === "published").length;
  const draftNews = newsList.filter((n) => n.status === "draft").length;

  return (
    <>
      <style>{`
        .news-excerpt {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .news-card {
          transition: all 0.3s ease;
          border-left: 4px solid transparent;
        }
        .news-card:hover {
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
          border-left-color: var(--bs-primary);
          transform: translateX(4px);
        }
        .stat-card {
          transition: all 0.3s ease;
          cursor: pointer;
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
            <h1 className="fs-2 fw-bold mb-1">News Management</h1>
            <p className="text-muted mb-0">Create, edit, and manage news articles</p>
          </div>
          {(user?.role === "admin" || user?.role === "superuser") && (
            <button className="btn btn-primary" onClick={handleAdd}>
              <i className="bi bi-plus-circle me-2"></i>
              Add News Article
            </button>
          )}
        </div>

        {/* Stats Cards */}
        <div className="row row-cols-1 row-cols-md-3 g-3 mb-4">
          <div className="col">
            <div
              className="card border shadow-sm stat-card h-100"
              onClick={() => setStatusFilter("all")}
              style={{ cursor: "pointer" }}
            >
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="bg-primary bg-opacity-10 rounded p-3 me-3">
                    <i className="bi bi-newspaper text-primary fs-4"></i>
                  </div>
                  <div>
                    <p className="text-muted mb-1 small">Total Articles</p>
                    <h3 className="mb-0 fw-bold">{totalNews}</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div
              className="card border shadow-sm stat-card h-100"
              onClick={() => setStatusFilter("published")}
              style={{ cursor: "pointer" }}
            >
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="bg-success bg-opacity-10 rounded p-3 me-3">
                    <i className="bi bi-check-circle text-success fs-4"></i>
                  </div>
                  <div>
                    <p className="text-muted mb-1 small">Published</p>
                    <h3 className="mb-0 fw-bold text-success">{publishedNews}</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div
              className="card border shadow-sm stat-card h-100"
              onClick={() => setStatusFilter("draft")}
              style={{ cursor: "pointer" }}
            >
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="bg-secondary bg-opacity-10 rounded p-3 me-3">
                    <i className="bi bi-file-earmark text-secondary fs-4"></i>
                  </div>
                  <div>
                    <p className="text-muted mb-1 small">Drafts</p>
                    <h3 className="mb-0 fw-bold text-secondary">{draftNews}</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="card border shadow-sm mb-4">
          <div className="card-body">
            <div className="row g-3 align-items-end">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Search Articles</label>
                <div className="input-group">
                  <span className="input-group-text bg-white">
                    <i className="bi bi-search"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search by title, excerpt, or author..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-md-4">
                <label className="form-label fw-semibold">Filter by Status</label>
                <select
                  className="form-select"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Statuses</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div className="col-md-2">
                <button
                  className="btn btn-outline-secondary w-100"
                  onClick={() => {
                    setSearchTerm("");
                    setStatusFilter("all");
                    setPagination({ ...pagination, page: 1 });
                  }}
                >
                  <i className="bi bi-arrow-clockwise me-1"></i>
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Loading news articles...</p>
          </div>
        )}

        {/* Error State */}
        {!isLoading && error && (
          <div className="alert alert-danger" role="alert">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
            <button
              className="btn btn-sm btn-outline-danger ms-3"
              onClick={fetchNews}
            >
              <i className="bi bi-arrow-clockwise me-1"></i>
              Retry
            </button>
          </div>
        )}

        {/* News List */}
        {!isLoading && !error && filteredNews.length === 0 && (
          <div className="card border shadow-sm">
            <div className="card-body text-center py-5">
              <i className="bi bi-newspaper fs-1 text-muted mb-3"></i>
              <h5 className="mb-2">No articles found</h5>
              <p className="text-muted mb-4">
                {searchTerm || statusFilter !== "all"
                  ? "Try adjusting your search or filter criteria"
                  : "Get started by creating your first news article"}
              </p>
              {!searchTerm && statusFilter === "all" && (user?.role === "admin" || user?.role === "superuser") && (
                <button className="btn btn-primary" onClick={handleAdd}>
                  <i className="bi bi-plus-circle me-2"></i>
                  Create First Article
                </button>
              )}
            </div>
          </div>
        )}

        {!isLoading && !error && filteredNews.length > 0 && (
          <>
            <div className="d-grid gap-3">
              {filteredNews.map((article) => (
                <div key={article._id} className="card border shadow-sm news-card">
                  <div className="card-body p-4">
                    <div className="row align-items-start">
                      <div className="col-lg-9">
                        <div className="d-flex align-items-start justify-content-between mb-2">
                          <h4
                            className="fs-4 fw-bold mb-0 me-3"
                            style={{ lineHeight: "1.3" }}
                          >
                            {article.title}
                          </h4>
                          <span className={getStatusBadge(article.status)}>
                            {article.status}
                          </span>
                        </div>

                        <div className="d-flex align-items-center gap-3 mb-2 flex-wrap">
                          <span className="text-muted small">
                            <i className="bi bi-person me-1"></i>
                            {article.author}
                          </span>
                          <span className="text-muted small">
                            <i className="bi bi-calendar3 me-1"></i>
                            {new Date(article.createdAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>
                          <span className="badge bg-primary-subtle text-primary">
                            <i className="bi bi-tag me-1"></i>
                            News
                          </span>
                        </div>

                        <p className="text-muted news-excerpt mb-0">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="col-lg-3 mt-3 mt-lg-0">
                        <div className="d-flex gap-2 justify-content-lg-end">
                          <button
                            className="btn btn-outline-primary btn-sm"
                            onClick={() => handleEdit(article)}
                            title="Edit Article"
                          >
                            <i className="bi bi-pencil me-1"></i>
                            Edit
                          </button>
                          {(user?.role === "admin" || user?.role === "superuser") && (
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDelete(article._id)}
                              title="Delete Article"
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="d-flex justify-content-center mt-4">
                <nav>
                  <ul className="pagination">
                    <li className={`page-item ${pagination.page === 1 ? "disabled" : ""}`}>
                      <button
                        className="page-link"
                        onClick={() =>
                          setPagination({ ...pagination, page: pagination.page - 1 })
                        }
                        disabled={pagination.page === 1}
                      >
                        Previous
                      </button>
                    </li>
                    {Array.from({ length: pagination.pages }, (_, i) => i + 1)
                      .filter(
                        (page) =>
                          page === 1 ||
                          page === pagination.pages ||
                          Math.abs(page - pagination.page) <= 2
                      )
                      .map((page, index, array) => (
                        <React.Fragment key={page}>
                          {index > 0 && array[index - 1] !== page - 1 && (
                            <li className="page-item disabled">
                              <span className="page-link">...</span>
                            </li>
                          )}
                          <li
                            className={`page-item ${
                              page === pagination.page ? "active" : ""
                            }`}
                          >
                            <button
                              className="page-link"
                              onClick={() => setPagination({ ...pagination, page })}
                            >
                              {page}
                            </button>
                          </li>
                        </React.Fragment>
                      ))}
                    <li
                      className={`page-item ${
                        pagination.page === pagination.pages ? "disabled" : ""
                      }`}
                    >
                      <button
                        className="page-link"
                        onClick={() =>
                          setPagination({ ...pagination, page: pagination.page + 1 })
                        }
                        disabled={pagination.page === pagination.pages}
                      >
                        Next
                      </button>
                    </li>
                  </ul>
                </nav>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
