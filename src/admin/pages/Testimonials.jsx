import { useState, useEffect } from "react";
import Dialog from "../../components/Common/Dialog";
import useTestimonialStore from "../stores/testimonialStore";
import { useAuth } from "../auth/AuthContext";

export default function Testimonials() {
  const { user } = useAuth();
  const { testimonials, loading, error, fetchTestimonials, approveTestimonial, rejectTestimonial, publishTestimonial, deleteTestimonial } = useTestimonialStore();
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterRating, setFilterRating] = useState("all");

  useEffect(() => {
    fetchTestimonials({ page: 1, limit: 100 });
  }, [fetchTestimonials]);

  const handleApprove = async (id) => {
    if (window.confirm("Are you sure you want to approve this testimonial?")) {
      try {
        await approveTestimonial(id);
      } catch (error) {
        alert(error.response?.data?.error || "Failed to approve testimonial");
      }
    }
  };

  const handleReject = (testimonial) => {
    setSelectedTestimonial(testimonial);
    setRejectionReason("");
    setShowRejectModal(true);
  };

  const handleRejectConfirm = async () => {
    if (!rejectionReason.trim()) {
      alert("Please provide a rejection reason");
      return;
    }

    try {
      await rejectTestimonial(selectedTestimonial._id, rejectionReason);
      setShowRejectModal(false);
      setSelectedTestimonial(null);
      setRejectionReason("");
    } catch (error) {
      alert(error.response?.data?.error || "Failed to reject testimonial");
    }
  };

  const handlePublish = async (id) => {
    if (window.confirm("Are you sure you want to publish this testimonial?")) {
      try {
        await publishTestimonial(id);
      } catch (error) {
        alert(error.response?.data?.error || "Failed to publish testimonial");
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this testimonial?")) {
      try {
        await deleteTestimonial(id);
      } catch (error) {
        alert(error.response?.data?.error || "Failed to delete testimonial");
      }
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`bi ${i < rating ? "bi-star-fill text-warning" : "bi-star text-muted"}`}
        style={{ fontSize: "20px" }}
      ></i>
    ));
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return "badge bg-warning";
      case "approved":
        return "badge bg-info";
      case "published":
        return "badge bg-success";
      case "rejected":
        return "badge bg-danger";
      default:
        return "badge bg-secondary";
    }
  };

  // Filter testimonials
  const filteredTestimonials = testimonials.filter((testimonial) => {
    const matchesStatus = filterStatus === "all" || testimonial.status === filterStatus;
    const matchesRating = filterRating === "all" || testimonial.rating === parseInt(filterRating);
    return matchesStatus && matchesRating;
  });

  return (
    <>
      <div className="p-4">
        {/* Page Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="fs-2 fw-bold mb-1">Testimonials</h1>
            <p className="text-muted mb-0">Review and approve parent feedback</p>
          </div>
        </div>

        {/* Filters */}
        <div className="card border shadow-sm mb-4">
          <div className="card-body">
            <div className="row g-3 align-items-end">
              <div className="col-md-4">
                <label className="form-label fw-semibold">Filter by Status</label>
                <select
                  className="form-select"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="published">Published</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label fw-semibold">Filter by Rating</label>
                <select
                  className="form-select"
                  value={filterRating}
                  onChange={(e) => setFilterRating(e.target.value)}
                >
                  <option value="all">All Ratings</option>
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                  <option value="2">2 Stars</option>
                  <option value="1">1 Star</option>
                </select>
              </div>
              <div className="col-md-4">
                <button
                  className="btn btn-outline-secondary w-100"
                  onClick={() => {
                    setFilterStatus("all");
                    setFilterRating("all");
                  }}
                >
                  <i className="bi bi-arrow-clockwise me-1"></i>
                  Reset Filters
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="alert alert-danger" role="alert">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
          </div>
        )}

        {/* Loading State */}
        {loading && testimonials.length === 0 && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredTestimonials.length === 0 && (
          <div className="text-center py-5">
            <i className="bi bi-star fs-1 text-muted mb-3"></i>
            <h5>No testimonials found</h5>
            <p className="text-muted">
              {filterStatus !== "all" || filterRating !== "all"
                ? "Try adjusting your filters"
                : "No testimonials have been submitted yet"}
            </p>
          </div>
        )}

        {/* Testimonials Grid */}
        {!loading && filteredTestimonials.length > 0 && (
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {filteredTestimonials.map((testimonial) => (
              <div key={testimonial._id} className="col">
                <div className="card border">
                  <div className="card-body p-4">
                    <div className="d-flex align-items-start justify-content-between mb-3">
                      <div className="fs-1 text-primary-subtle">
                        <i className="bi bi-quote"></i>
                      </div>
                      <span className={getStatusBadge(testimonial.status)}>
                        {testimonial.status}
                      </span>
                    </div>
                    
                    <div className="d-flex gap-1 mb-3">
                      {renderStars(testimonial.rating)}
                    </div>
                    
                    <p className="text-muted fst-italic mb-3">{testimonial.testimonial}</p>
                    
                    <div className="mb-3">
                      <div className="fw-semibold mb-1">{testimonial.fullName}</div>
                      <div className="text-muted small">
                        {testimonial.relationship} of {testimonial.childName} ({testimonial.grade})
                      </div>
                    </div>

                    {testimonial.rejectionReason && (
                      <div className="alert alert-danger py-2 mb-3">
                        <small>
                          <strong>Rejection Reason:</strong> {testimonial.rejectionReason}
                        </small>
                      </div>
                    )}
                    
                    {(user?.role === "admin" || user?.role === "superuser") && (
                      <div className="d-flex gap-2 mt-3 flex-wrap">
                        {testimonial.status === "pending" && (
                          <>
                            <button
                              className="btn btn-success btn-sm flex-grow-1"
                              onClick={() => handleApprove(testimonial._id)}
                            >
                              Approve
                            </button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleReject(testimonial)}
                            >
                              Reject
                            </button>
                          </>
                        )}
                        {testimonial.status === "approved" && (
                          <button
                            className="btn btn-primary btn-sm flex-grow-1"
                            onClick={() => handlePublish(testimonial._id)}
                          >
                            Publish
                          </button>
                        )}
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(testimonial._id)}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Reject Testimonial Dialog */}
        <Dialog
          isOpen={showRejectModal}
          onClose={() => {
            setShowRejectModal(false);
            setSelectedTestimonial(null);
            setRejectionReason("");
          }}
          title="Reject Testimonial"
          footer={
            <>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowRejectModal(false);
                  setSelectedTestimonial(null);
                  setRejectionReason("");
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleRejectConfirm}
              >
                <i className="bi bi-x-circle me-2"></i>
                Reject Testimonial
              </button>
            </>
          }
        >
          <div>
            <p className="mb-3">
              <strong>Testimonial:</strong> {selectedTestimonial?.testimonial}
            </p>
            <div className="mb-3">
              <label className="form-label">Rejection Reason *</label>
              <textarea
                className="form-control"
                rows="3"
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                required
                placeholder="Enter reason for rejection"
              ></textarea>
              <small className="text-muted">This reason will be visible to the parent</small>
            </div>
          </div>
        </Dialog>
      </div>
    </>
  );
}
