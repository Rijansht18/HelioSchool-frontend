import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Dialog from "../../components/Common/Dialog";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.denishshrestha01.com.np";

export default function Calendar() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    nepaliDate: "",
    eventType: "Event",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const token = localStorage.getItem("helioschool_token");
      const response = await fetch(`${API_BASE_URL}/api/admin/calendar`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (data.success) {
        setEvents(data.data || []);
      }
    } catch (error) {
      console.error("Failed to load events:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingEvent(null);
    setFormData({
      title: "",
      description: "",
      date: "",
      nepaliDate: "",
      eventType: "Event",
    });
    setShowModal(true);
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      description: event.description || "",
      date: new Date(event.date).toISOString().split("T")[0],
      nepaliDate: event.nepaliDate,
      eventType: event.eventType,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const token = localStorage.getItem("helioschool_token");
      const url = editingEvent
        ? `${API_BASE_URL}/api/admin/calendar/${editingEvent._id}`
        : `${API_BASE_URL}/api/admin/calendar`;

      const response = await fetch(url, {
        method: editingEvent ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (data.success) {
        setShowModal(false);
        toast.success(
          editingEvent
            ? "Event updated successfully!"
            : "Event added successfully!",
        );
        await loadEvents();
      } else {
        toast.error(data.error || "Failed to save event");
      }
    } catch (error) {
      console.error("Failed to save event:", error);
      toast.error("Failed to save event");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, title) => {
    toast(
      ({ closeToast }) => (
        <div>
          <p>
            Are you sure you want to delete <strong>{title}</strong>?
          </p>
          <div className="d-flex gap-2 mt-2">
            <button
              className="btn btn-danger btn-sm"
              onClick={async () => {
                try {
                  const token = localStorage.getItem("helioschool_token");
                  const response = await fetch(
                    `${API_BASE_URL}/api/admin/calendar/${id}`,
                    {
                      method: "DELETE",
                      headers: {
                        Authorization: `Bearer ${token}`,
                      },
                    },
                  );

                  const data = await response.json();
                  if (data.success) {
                    toast.success(`${title} deleted successfully`);
                    await loadEvents();
                  } else {
                    toast.error(data.error || "Failed to delete event");
                  }
                } catch (error) {
                  console.error("Failed to delete event:", error);
                  toast.error("Failed to delete event");
                }
                closeToast();
              }}
            >
              Delete
            </button>
            <button className="btn btn-secondary btn-sm" onClick={closeToast}>
              Cancel
            </button>
          </div>
        </div>
      ),
      {
        position: "top-center",
        autoClose: false,
        closeOnClick: false,
        draggable: false,
        closeButton: false,
      },
    );
  };

  const getEventTypeColor = (type) => {
    switch (type) {
      case "Holiday":
        return "danger";
      case "Exam":
        return "warning";
      case "Event":
        return "primary";
      case "Meeting":
        return "info";
      default:
        return "secondary";
    }
  };

  if (loading) {
    return (
      <div className="p-4 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading calendar...</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="fs-2 fw-bold mb-1">School Calendar</h1>
          <p className="text-muted mb-0">Manage school events and holidays</p>
        </div>
        <button className="btn btn-primary" onClick={handleAdd}>
          <i className="bi bi-plus-circle me-2"></i>
          Add Event
        </button>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-body">
              {events.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-calendar-event fs-1 text-muted mb-3"></i>
                  <h5>No events found</h5>
                  <p className="text-muted">Add your first school event</p>
                  <button className="btn btn-primary" onClick={handleAdd}>
                    <i className="bi bi-plus-circle me-2"></i>
                    Add Event
                  </button>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Date</th>
                        <th>Nepali Date</th>
                        <th>Type</th>
                        <th>Description</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {events.map((event) => (
                        <tr key={event._id}>
                          <td className="fw-semibold">{event.title}</td>
                          <td>{new Date(event.date).toLocaleDateString()}</td>
                          <td>{event.nepaliDate}</td>
                          <td>
                            <span
                              className={`badge bg-${getEventTypeColor(
                                event.eventType,
                              )}`}
                            >
                              {event.eventType}
                            </span>
                          </td>
                          <td>
                            <div style={{ maxWidth: "200px" }}>
                              {event.description || "-"}
                            </div>
                          </td>
                          <td>
                            <div className="btn-group btn-group-sm">
                              <button
                                className="btn btn-outline-primary"
                                onClick={() => handleEdit(event)}
                              >
                                <i className="bi bi-pencil"></i>
                              </button>
                              <button
                                className="btn btn-outline-danger"
                                onClick={() =>
                                  handleDelete(event._id, event.title)
                                }
                              >
                                <i className="bi bi-trash"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Dialog
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingEvent ? "Edit Event" : "Add Event"}
        footer={
          <>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowModal(false)}
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              form="event-form"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Saving...
                </>
              ) : (
                <>
                  <i className="bi bi-check-circle me-2"></i>
                  {editingEvent ? "Update" : "Add"} Event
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

          <div className="row">
            <div className="col-md-6">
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
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Nepali Date *</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.nepaliDate}
                  onChange={(e) =>
                    setFormData({ ...formData, nepaliDate: e.target.value })
                  }
                  required
                  placeholder="e.g., २०८१ चैत्र १५"
                />
              </div>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Event Type *</label>
            <select
              className="form-select"
              value={formData.eventType}
              onChange={(e) =>
                setFormData({ ...formData, eventType: e.target.value })
              }
              required
            >
              <option value="Event">Event</option>
              <option value="Holiday">Holiday</option>
              <option value="Exam">Exam</option>
              <option value="Meeting">Meeting</option>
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
            />
          </div>
        </form>
      </Dialog>
    </div>
  );
}
