import { useState, useEffect } from "react";
import Dialog from "../../components/Common/Dialog";
import useEventStore from "../stores/eventStore";
import { useAuth } from "../auth/AuthContext";
import { API_BASE_URL } from "../../utils/hostURL";

const BASE_URL = `${API_BASE_URL}`;

export default function Events() {
  const { user } = useAuth();
  const {
    events,
    loading,
    error,
    fetchEvents,
    createEvent,
    updateEvent,
    deleteEvent,
  } = useEventStore();
  const [showModal, setShowModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    time: "",
    location: "",
    category: "Academic",
    description: "",
    image: null,
    imagePreview: null,
  });
  const [imageError, setImageError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchEvents({ page: 1, limit: 100 });
  }, [fetchEvents]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        setImageError("Please select a valid image file");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setImageError("Image size must be less than 5MB");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          image: file,
          imagePreview: reader.result,
        });
        setImageError("");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAdd = () => {
    setFormData({
      title: "",
      date: "",
      time: "",
      location: "",
      category: "Academic",
      description: "",
      image: null,
      imagePreview: null,
    });
    setImageError("");
    setSelectedEvent(null);
    setShowModal(true);
  };

  const handleEdit = (event) => {
    setSelectedEvent(event);
    const eventDate = event.date
      ? new Date(event.date).toISOString().split("T")[0]
      : "";
    setFormData({
      title: event.title || "",
      date: eventDate,
      time: event.time || "",
      location: event.location || "",
      category: event.category || "Academic",
      description: event.description || "",
      image: null,
      imagePreview: event.bannerImage
        ? `${BASE_URL}${event.bannerImage}`
        : null,
    });
    setImageError("");
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      try {
        await deleteEvent(id);
      } catch (error) {
        alert(error.response?.data?.error || "Failed to delete event");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const eventData = {
        title: formData.title,
        date: formData.date,
        time: formData.time,
        location: formData.location,
        category: formData.category,
        description: formData.description,
      };

      if (selectedEvent) {
        await updateEvent(selectedEvent._id, eventData, formData.image);
      } else {
        await createEvent(eventData, formData.image);
      }

      setShowModal(false);
      setSelectedEvent(null);
      setFormData({
        title: "",
        date: "",
        time: "",
        location: "",
        category: "Academic",
        description: "",
        image: null,
        imagePreview: null,
      });
      setImageError("");
    } catch (error) {
      console.error("Error saving event:", error);
      alert(error.response?.data?.error || "Failed to save event");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      date: "",
      time: "",
      location: "",
      category: "Academic",
      description: "",
      image: null,
      imagePreview: null,
    });
    setImageError("");
    setSelectedEvent(null);
  };

  const getCategoryBadgeClass = (category) => {
    switch (category) {
      case "Academic":
        return "badge bg-primary-subtle text-primary";
      case "Sports":
        return "badge bg-success-subtle text-success";
      case "Cultural":
        return "badge bg-info-subtle text-info";
      case "Social":
        return "badge bg-warning-subtle text-warning";
      default:
        return "badge bg-secondary-subtle text-secondary";
    }
  };

  return (
    <>
      <style>{`
        .event-card {
          transition: border-color 0.2s ease;
        }
        .event-card:hover {
          border-color: var(--bs-primary) !important;
        }
        .event-description {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
      <div className="p-4">
        {/* Page Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="fs-2 fw-bold mb-1">Events</h1>
            <p className="text-muted mb-0">
              Keep the school calendar organized
            </p>
          </div>
          {(user?.role === "admin" || user?.role === "superuser") && (
            <button className="btn btn-primary" onClick={handleAdd}>
              <i className="bi bi-plus-circle me-2"></i>
              Create Event
            </button>
          )}
        </div>

        {/* Error State */}
        {error && (
          <div className="alert alert-danger" role="alert">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
          </div>
        )}

        {/* Loading State */}
        {loading && events.length === 0 && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && events.length === 0 && (
          <div className="text-center py-5">
            <i className="bi bi-calendar-event fs-1 text-muted mb-3"></i>
            <h5>No events found</h5>
            <p className="text-muted">
              Get started by creating your first event
            </p>
            {(user?.role === "admin" || user?.role === "superuser") && (
              <button className="btn btn-primary" onClick={handleAdd}>
                <i className="bi bi-plus-circle me-2"></i>
                Create Event
              </button>
            )}
          </div>
        )}

        {/* Events Grid */}
        {!loading && events.length > 0 && (
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {events.map((event) => {
              const eventDate = event.date
                ? new Date(event.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })
                : "";

              return (
                <div key={event._id} className="col">
                  <div className="card border event-card position-relative">
                    {event.bannerImage && (
                      <img
                        src={`${BASE_URL}${event.bannerImage}`}
                        alt={event.title}
                        className="card-img-top"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                    )}
                    <div className="card-body p-4">
                      <div className="d-flex align-items-start justify-content-between mb-3">
                        <h5 className="fs-5 fw-bold mb-0 flex-grow-1">
                          {event.title}
                        </h5>
                        <span
                          className={getCategoryBadgeClass(
                            event.category || "Academic",
                          )}
                        >
                          {event.category || "Academic"}
                        </span>
                      </div>

                      <div className="d-flex align-items-center gap-2 mb-2">
                        <i className="bi bi-calendar3 fs-5 text-muted"></i>
                        <span className="fs-6 text-muted">{eventDate}</span>
                      </div>

                      {event.time && (
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <i className="bi bi-clock fs-5 text-muted"></i>
                          <span className="fs-6 text-muted">{event.time}</span>
                        </div>
                      )}

                      {event.location && (
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <i className="bi bi-geo-alt fs-5 text-muted"></i>
                          <span className="fs-6 text-muted">
                            {event.location}
                          </span>
                        </div>
                      )}

                      {event.description && (
                        <p className="fs-6 text-muted event-description mb-3">
                          {event.description}
                        </p>
                      )}

                      {(user?.role === "admin" ||
                        user?.role === "superuser") && (
                        <div className="d-flex gap-2 mt-3">
                          <button
                            className="btn btn-outline-secondary btn-sm flex-grow-1"
                            onClick={() => handleEdit(event)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(event._id)}
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Add/Edit Event Dialog */}
        <Dialog
          isOpen={showModal}
          onClose={() => {
            setShowModal(false);
            resetForm();
          }}
          title={selectedEvent ? "Edit Event" : "Create Event"}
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
                form="event-form"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                    ></span>
                    {selectedEvent ? "Saving..." : "Creating..."}
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-circle me-2"></i>
                    {selectedEvent ? "Save Changes" : "Create Event"}
                  </>
                )}
              </button>
            </>
          }
        >
          <form id="event-form" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Title *</label>
              <input
                type="text"
                className="form-control"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
                placeholder="Enter event title"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Date *</label>
              <input
                type="date"
                className="form-control"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Time</label>
              <input
                type="time"
                className="form-control"
                value={formData.time}
                onChange={(e) =>
                  setFormData({ ...formData, time: e.target.value })
                }
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Location</label>
              <input
                type="text"
                className="form-control"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
                placeholder="Enter event location"
              />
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
                <option value="Academic">Academic</option>
                <option value="Sports">Sports</option>
                <option value="Cultural">Cultural</option>
                <option value="Social">Social</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                rows="3"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Enter event description"
              ></textarea>
            </div>
            <div className="mb-3">
              <label className="form-label">Event Banner Image</label>
              <input
                type="file"
                className={`form-control ${imageError ? "is-invalid" : ""}`}
                accept="image/*"
                onChange={handleImageChange}
              />
              {imageError && (
                <div className="invalid-feedback">{imageError}</div>
              )}
              <small className="text-muted">
                Supported formats: JPG, PNG, GIF, WebP. Max size: 5MB
              </small>
              {formData.imagePreview && (
                <div className="mt-3">
                  <img
                    src={formData.imagePreview}
                    alt="Preview"
                    className="img-fluid rounded"
                    style={{ maxHeight: "200px", maxWidth: "100%" }}
                  />
                </div>
              )}
            </div>
          </form>
        </Dialog>
      </div>
    </>
  );
}
