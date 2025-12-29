import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getPublishedNews, getNewsById } from "../services/newsApi";
import useNewsStore from "../stores/newsStore";
import "../styles/News.css";

const News = () => {
  const { filters, setFilters, selectedNews, setSelectedNews, clearSelectedNews } = useNewsStore();
  const [searchTerm, setSearchTerm] = useState(filters.search || "");

  // Fetch news with TanStack Query
  const {
    data: newsData,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["news", filters],
    queryFn: () => getPublishedNews(filters),
    staleTime: 1 * 60 * 1000, // 1 minute - shorter stale time to get updates faster
    refetchOnWindowFocus: true, // Refetch when user returns to the tab
    refetchInterval: 2 * 60 * 1000, // Refetch every 2 minutes to get latest updates
  });

  // Refetch news when component mounts or filters change
  useEffect(() => {
    refetch();
  }, [filters, refetch]);

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters({ search: searchTerm, page: 1 });
  };

  const handlePageChange = (newPage) => {
    setFilters({ page: newPage });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const truncateText = (text, maxLength = 150) => {
    if (!text) return "";
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  if (selectedNews) {
    return (
      <div className="news-detail-page">
        <div className="container py-5">
          <button
            className="btn btn-outline-primary mb-4"
            onClick={clearSelectedNews}
          >
            <i className="bi bi-arrow-left me-2"></i>Back to News
          </button>

          <article className="news-article">
            {selectedNews.featuredImage && (
              <div className="news-featured-image mb-4">
                <img
                  src={`http://localhost:5000${selectedNews.featuredImage}`}
                  alt={selectedNews.title}
                  className="img-fluid rounded"
                />
              </div>
            )}

            <header className="news-header mb-4">
              <h1 className="news-title">{selectedNews.title}</h1>
              <div className="news-meta d-flex flex-wrap gap-3 text-muted">
                {selectedNews.author && (
                  <span>
                    <i className="bi bi-person me-1"></i>
                    {selectedNews.author}
                  </span>
                )}
                {selectedNews.publishedAt && (
                  <span>
                    <i className="bi bi-calendar me-1"></i>
                    {formatDate(selectedNews.publishedAt)}
                  </span>
                )}
              </div>
            </header>

            {selectedNews.excerpt && (
              <div className="news-excerpt lead mb-4 text-muted">
                {selectedNews.excerpt}
              </div>
            )}

            <div
              className="news-content"
              dangerouslySetInnerHTML={{ __html: selectedNews.content }}
            />
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className="news-page">
      {/* Hero Section */}
      <section className="news-hero bg-primary text-white py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8 mx-auto text-center">
              <h1 className="display-4 fw-bold mb-3">School News & Updates</h1>
              <p className="lead mb-4">
                Stay informed with the latest news, announcements, and events
                from Helio School
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="news-search py-4 bg-light">
        <div className="container">
          <form onSubmit={handleSearch} className="row g-3">
            <div className="col-md-8">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  placeholder="Search news articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-4">
              <button
                type="submit"
                className="btn btn-primary btn-lg w-100"
              >
                <i className="bi bi-search me-2"></i>Search
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* News Grid */}
      <section className="news-content py-5">
        <div className="container">
          {isLoading && (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3 text-muted">Loading news articles...</p>
            </div>
          )}

          {isError && (
            <div className="alert alert-danger" role="alert">
              <i className="bi bi-exclamation-triangle me-2"></i>
              {error?.message || "Failed to load news articles. Please try again later."}
            </div>
          )}

          {newsData?.data && newsData.data.length === 0 && !isLoading && (
            <div className="text-center py-5">
              <i className="bi bi-inbox display-1 text-muted"></i>
              <h3 className="mt-3 text-muted">No news articles found</h3>
              <p className="text-muted">
                {filters.search
                  ? "Try adjusting your search terms"
                  : "Check back later for updates"}
              </p>
            </div>
          )}

          {newsData?.data && newsData.data.length > 0 && (
            <>
              <div className="row g-4 mb-5">
                {newsData.data.map((article) => (
                  <div key={article._id} className="col-md-6 col-lg-4">
                    <div className="news-card card h-100 shadow-sm border-0">
                      {article.featuredImage && (
                        <div className="news-card-image">
                          <img
                            src={`http://localhost:5000${article.featuredImage}`}
                            alt={article.title}
                            className="card-img-top"
                            style={{
                              height: "200px",
                              objectFit: "cover",
                            }}
                          />
                        </div>
                      )}
                      <div className="card-body d-flex flex-column">
                        <div className="news-card-meta mb-2">
                          <small className="text-muted">
                            <i className="bi bi-calendar me-1"></i>
                            {formatDate(article.publishedAt || article.createdAt)}
                          </small>
                        </div>
                        <h5 className="card-title news-card-title">
                          {article.title}
                        </h5>
                        {article.excerpt && (
                          <p className="card-text text-muted flex-grow-1">
                            {truncateText(article.excerpt, 120)}
                          </p>
                        )}
                        <button
                          className="btn btn-primary mt-auto align-self-start"
                          onClick={() => {
                            // Fetch full article details
                            getNewsById(article._id)
                              .then((response) => {
                                if (response.success && response.data) {
                                  setSelectedNews(response.data);
                                }
                              })
                              .catch((err) => {
                                console.error("Error fetching article:", err);
                              });
                          }}
                        >
                          Read More
                          <i className="bi bi-arrow-right ms-2"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {newsData.pagination && newsData.pagination.totalPages > 1 && (
                <nav aria-label="News pagination">
                  <ul className="pagination justify-content-center">
                    <li
                      className={`page-item ${
                        filters.page === 1 ? "disabled" : ""
                      }`}
                    >
                      <button
                        className="page-link"
                        onClick={() => handlePageChange(filters.page - 1)}
                        disabled={filters.page === 1}
                      >
                        <i className="bi bi-chevron-left"></i>
                      </button>
                    </li>

                    {Array.from(
                      { length: newsData.pagination.totalPages },
                      (_, i) => i + 1
                    )
                      .filter((page) => {
                        const current = filters.page;
                        return (
                          page === 1 ||
                          page === newsData.pagination.totalPages ||
                          (page >= current - 1 && page <= current + 1)
                        );
                      })
                      .map((page, index, array) => {
                        if (index > 0 && array[index - 1] !== page - 1) {
                          return (
                            <React.Fragment key={`ellipsis-${page}`}>
                              <li className="page-item disabled">
                                <span className="page-link">...</span>
                              </li>
                              <li
                                className={`page-item ${
                                  filters.page === page ? "active" : ""
                                }`}
                              >
                                <button
                                  className="page-link"
                                  onClick={() => handlePageChange(page)}
                                >
                                  {page}
                                </button>
                              </li>
                            </React.Fragment>
                          );
                        }
                        return (
                          <li
                            key={page}
                            className={`page-item ${
                              filters.page === page ? "active" : ""
                            }`}
                          >
                            <button
                              className="page-link"
                              onClick={() => handlePageChange(page)}
                            >
                              {page}
                            </button>
                          </li>
                        );
                      })}

                    <li
                      className={`page-item ${
                        filters.page === newsData.pagination.totalPages
                          ? "disabled"
                          : ""
                      }`}
                    >
                      <button
                        className="page-link"
                        onClick={() => handlePageChange(filters.page + 1)}
                        disabled={
                          filters.page === newsData.pagination.totalPages
                        }
                      >
                        <i className="bi bi-chevron-right"></i>
                      </button>
                    </li>
                  </ul>
                </nav>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default News;




