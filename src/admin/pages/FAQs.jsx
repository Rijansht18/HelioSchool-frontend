import { useState, useEffect } from "react";
import Dialog from "../../components/Common/Dialog";
import useFAQStore from "../stores/faqStore";
import { useAuth } from "../auth/AuthContext";

export default function FAQs() {
  const { user } = useAuth();
  const { faqs, loading, error, fetchFAQs, createFAQ, updateFAQ, deleteFAQ } = useFAQStore();
  const [showModal, setShowModal] = useState(false);
  const [selectedFaq, setSelectedFaq] = useState(null);
  const [formData, setFormData] = useState({
    question: "",
    answer: "",
    category: "General",
    status: "active",
    order: 0,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    fetchFAQs({ page: 1, limit: 100 });
  }, [fetchFAQs]);

  const handleAdd = () => {
    setFormData({
      question: "",
      answer: "",
      category: "General",
      status: "active",
      order: 0,
    });
    setSelectedFaq(null);
    setShowModal(true);
  };

  const handleEdit = (faq) => {
    setSelectedFaq(faq);
    setFormData({
      question: faq.question || "",
      answer: faq.answer || "",
      category: faq.category || "General",
      status: faq.status || "active",
      order: faq.order || 0,
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this FAQ?")) {
      try {
        await deleteFAQ(id);
      } catch (error) {
        alert(error.response?.data?.error || "Failed to delete FAQ");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (selectedFaq) {
        await updateFAQ(selectedFaq._id, formData);
      } else {
        await createFAQ(formData);
      }

      setShowModal(false);
      setSelectedFaq(null);
      setFormData({
        question: "",
        answer: "",
        category: "General",
        status: "active",
        order: 0,
      });
    } catch (error) {
      console.error("Error saving FAQ:", error);
      alert(error.response?.data?.error || "Failed to save FAQ");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      question: "",
      answer: "",
      category: "General",
      status: "active",
      order: 0,
    });
    setSelectedFaq(null);
  };

  const getCategoryBadgeClass = (category) => {
    switch (category) {
      case "Admissions":
        return "badge bg-warning-subtle text-warning";
      case "Academics":
        return "badge bg-primary-subtle text-primary";
      case "Facilities":
        return "badge bg-success-subtle text-success";
      case "Fees":
        return "badge bg-info-subtle text-info";
      default:
        return "badge bg-secondary-subtle text-secondary";
    }
  };

  // Filter FAQs
  const filteredFAQs = faqs.filter((faq) => {
    const matchesCategory = filterCategory === "all" || faq.category === filterCategory;
    const matchesStatus = filterStatus === "all" || faq.status === filterStatus;
    return matchesCategory && matchesStatus;
  });

  return (
    <>
      <style>{`
        .faq-card {
          transition: border-color 0.2s ease;
        }
        .faq-card:hover {
          border-color: var(--bs-primary) !important;
        }
      `}</style>
      <div className="p-4">
        {/* Page Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="fs-2 fw-bold mb-1">FAQs</h1>
            <p className="text-muted mb-0">Manage frequently asked questions</p>
          </div>
          {(user?.role === "admin" || user?.role === "superuser") && (
            <button className="btn btn-primary" onClick={handleAdd}>
              <i className="bi bi-plus-circle me-2"></i>
              Add FAQ
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="card border shadow-sm mb-4">
          <div className="card-body">
            <div className="row g-3 align-items-end">
              <div className="col-md-4">
                <label className="form-label fw-semibold">Filter by Category</label>
                <select
                  className="form-select"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                >
                  <option value="all">All Categories</option>
                  <option value="General">General</option>
                  <option value="Admissions">Admissions</option>
                  <option value="Academics">Academics</option>
                  <option value="Fees">Fees</option>
                  <option value="Facilities">Facilities</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label fw-semibold">Filter by Status</label>
                <select
                  className="form-select"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="all">All Statuses</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div className="col-md-4">
                <button
                  className="btn btn-outline-secondary w-100"
                  onClick={() => {
                    setFilterCategory("all");
                    setFilterStatus("all");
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
        {loading && faqs.length === 0 && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredFAQs.length === 0 && (
          <div className="text-center py-5">
            <i className="bi bi-question-circle fs-1 text-muted mb-3"></i>
            <h5>No FAQs found</h5>
            <p className="text-muted">
              {filterCategory !== "all" || filterStatus !== "all"
                ? "Try adjusting your filters"
                : "Get started by adding your first FAQ"}
            </p>
            {filterCategory === "all" && filterStatus === "all" && (user?.role === "admin" || user?.role === "superuser") && (
              <button className="btn btn-primary" onClick={handleAdd}>
                <i className="bi bi-plus-circle me-2"></i>
                Add FAQ
              </button>
            )}
          </div>
        )}

        {/* FAQs List */}
        {!loading && filteredFAQs.length > 0 && (
          <div className="d-grid gap-3">
            {filteredFAQs.map((faq) => (
              <div key={faq._id} className="card border faq-card position-relative">
                <span className={getCategoryBadgeClass(faq.category) + " position-absolute top-0 end-0 m-3"}>
                  {faq.category}
                </span>
                <div className="card-body p-4">
                  <div className="d-flex align-items-start justify-content-between mb-2">
                    <h5 className="fs-5 fw-semibold mb-0 flex-grow-1 me-3">{faq.question}</h5>
                    <span className={`badge ${faq.status === "active" ? "bg-success" : "bg-secondary"}`}>
                      {faq.status}
                    </span>
                  </div>
                  <p className="text-muted mt-2 mb-3">{faq.answer}</p>
                  {(user?.role === "admin" || user?.role === "superuser") && (
                    <div className="d-flex gap-2 justify-content-end">
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => handleEdit(faq)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(faq._id)}
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add/Edit FAQ Dialog */}
        <Dialog
          isOpen={showModal}
          onClose={() => {
            setShowModal(false);
            resetForm();
          }}
          title={selectedFaq ? "Edit FAQ" : "Add FAQ"}
          footer={
            <>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                form="faq-form"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    {selectedFaq ? "Saving..." : "Creating..."}
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-circle me-2"></i>
                    {selectedFaq ? "Save Changes" : "Add FAQ"}
                  </>
                )}
              </button>
            </>
          }
        >
          <form id="faq-form" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Question *</label>
              <input
                type="text"
                className="form-control"
                value={formData.question}
                onChange={(e) =>
                  setFormData({ ...formData, question: e.target.value })
                }
                required
                placeholder="Enter question"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Answer *</label>
              <textarea
                className="form-control"
                rows="4"
                value={formData.answer}
                onChange={(e) =>
                  setFormData({ ...formData, answer: e.target.value })
                }
                required
                placeholder="Enter answer"
              ></textarea>
            </div>
            <div className="mb-3">
              <label className="form-label">Category</label>
              <select
                className="form-select"
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
              >
                <option value="General">General</option>
                <option value="Admissions">Admissions</option>
                <option value="Academics">Academics</option>
                <option value="Fees">Fees</option>
                <option value="Facilities">Facilities</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Status</label>
              <select
                className="form-select"
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Order</label>
              <input
                type="number"
                className="form-control"
                value={formData.order}
                onChange={(e) =>
                  setFormData({ ...formData, order: parseInt(e.target.value) || 0 })
                }
                placeholder="Display order (lower numbers appear first)"
              />
              <small className="text-muted">Lower numbers appear first in the list</small>
            </div>
          </form>
        </Dialog>
      </div>
    </>
  );
}
