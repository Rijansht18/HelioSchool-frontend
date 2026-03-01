import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getPublishedNews, getNewsById } from "../services/newsApi";
import useNewsStore from "../stores/newsStore";
import "../styles/News/EditorialNews.css";
import { API_BASE_URL } from "../utils/hostURL";

const BASE_URL = `${API_BASE_URL}`;

const News = () => {
  const {
    filters,
    setFilters,
    selectedNews,
    setSelectedNews,
    clearSelectedNews,
  } = useNewsStore();
  const [searchTerm, setSearchTerm] = useState(filters.search || "");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Achievement", "Events", "Announcements"];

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
    staleTime: 1 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchInterval: 2 * 60 * 1000,
  });

  useEffect(() => {
    refetch();
  }, [filters, refetch]);

  const handleCategoryFilter = (category) => {
    setActiveCategory(category);
    setFilters({
      category: category === "All" ? "" : category,
      page: 1,
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters({ search: searchTerm, page: 1 });
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const truncateText = (text, maxLength = 150) => {
    if (!text) return "";
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  const featuredArticle = newsData?.data?.[0];
  const regularArticles = newsData?.data?.slice(1) || [];
  const trendingNews = newsData?.data?.slice(0, 5) || [];

  if (selectedNews) {
    return (
      <div className="editorial-news-page">
        <div className="news-detail-page">
          <div className="container" style={{ paddingTop: "120px" }}>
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
                    src={`${BASE_URL}${selectedNews.featuredImage}`}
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
      </div>
    );
  }

  return (
    <div className="editorial-news-page">
      {/* Featured Article Hero Section */}
      {featuredArticle && (
        <section className="featured-hero">
          <div className="featured-hero-image">
            <img
              src={
                featuredArticle.featuredImage
                  ? `${BASE_URL}${featuredArticle.featuredImage}`
                  : "/placeholder-news.jpg"
              }
              alt={featuredArticle.title}
            />
            <div className="featured-hero-overlay"></div>
          </div>
          <div className="featured-hero-content">
            <div className="container">
              <div className="featured-content-wrapper">
                <span className="featured-category">
                  {featuredArticle.category || "Featured"}
                </span>
                <h1 className="featured-title">{featuredArticle.title}</h1>
                <p className="featured-excerpt">{featuredArticle.excerpt}</p>
                <div className="featured-meta">
                  <span className="featured-date">
                    {formatDate(
                      featuredArticle.publishedAt || featuredArticle.createdAt,
                    )}
                  </span>
                  {featuredArticle.author && (
                    <span className="featured-author">
                      By {featuredArticle.author}
                    </span>
                  )}
                </div>
                <button
                  className="featured-read-btn"
                  onClick={() => {
                    getNewsById(featuredArticle._id)
                      .then((response) => {
                        if (response.success && response.data) {
                          setSelectedNews(response.data);
                        }
                      })
                      .catch((err) =>
                        console.error("Error fetching article:", err),
                      );
                  }}
                >
                  Read Full Story
                  <i className="bi bi-arrow-right"></i>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Content Area */}
      <div className="news-main-content">
        <div className="container">
          <div className="row">
            {/* Articles Section */}
            <div className="col-lg-8">
              {/* Category Filter */}
              <div className="category-filter">
                <h2 className="section-title">Latest News & Updates</h2>
                <div className="category-tabs">
                  {categories.map((category) => (
                    <button
                      key={category}
                      className={`category-tab ${
                        activeCategory === category ? "active" : ""
                      }`}
                      onClick={() => handleCategoryFilter(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Search Bar */}
              <div className="search-section">
                <form onSubmit={handleSearch} className="search-form">
                  <div className="search-input-group">
                    <i className="bi bi-search search-icon"></i>
                    <input
                      type="text"
                      className="search-input"
                      placeholder="Search articles..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button type="submit" className="search-btn">
                      Search
                    </button>
                  </div>
                </form>
              </div>

              {/* Articles Grid */}
              {isLoading && (
                <div className="loading-state">
                  <div className="spinner-border" role="status"></div>
                  <p>Loading articles...</p>
                </div>
              )}

              {isError && (
                <div className="error-state">
                  <i className="bi bi-exclamation-triangle"></i>
                  <p>{error?.message || "Failed to load articles"}</p>
                </div>
              )}

              {regularArticles.length > 0 && (
                <div className="articles-grid">
                  {regularArticles.map((article) => (
                    <article key={article._id} className="article-card">
                      {article.featuredImage && (
                        <div className="article-image">
                          <img
                            src={`${BASE_URL}${article.featuredImage}`}
                            alt={article.title}
                          />
                          <div className="article-date-badge">
                            <span className="date-day">
                              {new Date(
                                article.publishedAt || article.createdAt,
                              ).getDate()}
                            </span>
                            <span className="date-month">
                              {new Date(
                                article.publishedAt || article.createdAt,
                              ).toLocaleDateString("en-US", { month: "short" })}
                            </span>
                          </div>
                        </div>
                      )}
                      <div className="article-content">
                        <div className="article-meta">
                          <span className="article-category">
                            {article.category || "News"}
                          </span>
                          <span className="article-date">
                            {formatDate(
                              article.publishedAt || article.createdAt,
                            )}
                          </span>
                        </div>
                        <h3 className="article-title">{article.title}</h3>
                        <p className="article-excerpt">
                          {truncateText(article.excerpt, 120)}
                        </p>
                        <button
                          className="read-more-btn"
                          onClick={() => {
                            getNewsById(article._id)
                              .then((response) => {
                                if (response.success && response.data) {
                                  setSelectedNews(response.data);
                                }
                              })
                              .catch((err) =>
                                console.error("Error fetching article:", err),
                              );
                          }}
                        >
                          Read More
                          <i className="bi bi-arrow-right"></i>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {newsData?.data && newsData.data.length === 0 && !isLoading && (
                <div className="empty-state">
                  <i className="bi bi-inbox"></i>
                  <h3>No articles found</h3>
                  <p>
                    {filters.search
                      ? "Try adjusting your search terms"
                      : "Check back later for updates"}
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              <div className="news-sidebar">
                {/* Trending News */}
                <div className="sidebar-section">
                  <h3 className="sidebar-title">Trending News</h3>
                  <div className="trending-list">
                    {trendingNews.map((article, index) => (
                      <div key={article._id} className="trending-item">
                        <span className="trending-number">{index + 1}</span>
                        <div className="trending-content">
                          <h4 className="trending-title">{article.title}</h4>
                          <span className="trending-date">
                            {formatDate(
                              article.publishedAt || article.createdAt,
                            )}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Newsletter Signup */}
                <div className="sidebar-section">
                  <div className="newsletter-signup">
                    <h3 className="newsletter-title">Stay Updated</h3>
                    <p className="newsletter-description">
                      Subscribe to our newsletter for the latest school news and
                      updates.
                    </p>
                    <form className="newsletter-form">
                      <input
                        type="email"
                        className="newsletter-input"
                        placeholder="Enter your email"
                        required
                      />
                      <button type="submit" className="newsletter-btn">
                        Subscribe
                        <i className="bi bi-envelope"></i>
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default News;
