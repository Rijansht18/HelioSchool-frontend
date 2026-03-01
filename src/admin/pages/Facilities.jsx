import { useState, useEffect } from "react";
import Dialog from "../../components/Common/Dialog";
import useFacilityStore from "../stores/facilityStore";
import { useAuth } from "../auth/AuthContext";
import { API_BASE_URL } from "../../utils/hostURL";

const BASE_URL = `${API_BASE_URL}`;

const facilityIcons = {
  Library: "bi-book",
  "Science Lab": "bi-flask",
  "Sports Complex": "bi-dumbbell",
  "Art Studio": "bi-brush",
  "Computer Lab": "bi-display",
  Cafeteria: "bi-utensils",
  Playground: "bi-people",
  "Music Room": "bi-music-note-beamed",
  "Swimming Pool": "bi-water",
  "Medical Room": "bi-heart-pulse",
  "Dance Studio": "bi-person-arms-up",
  "Basketball Court": "bi-circle",
  "Football Field": "bi-trophy",
  Auditorium: "bi-mic",
  Garden: "bi-flower1",
};

export default function Facilities() {
  const { user } = useAuth();
  const {
    facilities,
    loading,
    error,
    fetchFacilities,
    createFacility,
    updateFacility,
    deleteFacility,
  } = useFacilityStore();
  const [showModal, setShowModal] = useState(false);
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    icon: "bi-book",
    category: "Academic",
    image: null,
    imagePreview: null,
  });
  const [imageError, setImageError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchFacilities({ page: 1, limit: 100 });
  }, [fetchFacilities]);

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
      name: "",
      description: "",
      icon: "bi-book",
      category: "Academic",
      image: null,
      imagePreview: null,
    });
    setImageError("");
    setSelectedFacility(null);
    setShowModal(true);
  };

  const handleEdit = (facility) => {
    setSelectedFacility(facility);
    setFormData({
      name: facility.name || "",
      description: facility.description || "",
      icon: facility.icon || facilityIcons[facility.name] || "bi-book",
      category: facility.category || "Academic",
      image: null,
      imagePreview: facility.image
        ? `${BASE_URL}${facility.image}`
        : null,
    });
    setImageError("");
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this facility?")) {
      try {
        await deleteFacility(id);
      } catch (error) {
        alert(error.response?.data?.error || "Failed to delete facility");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const facilityData = {
        name: formData.name,
        description: formData.description,
        icon: formData.icon,
        category: formData.category,
      };

      if (selectedFacility) {
        await updateFacility(
          selectedFacility._id,
          facilityData,
          formData.image,
        );
      } else {
        await createFacility(facilityData, formData.image);
      }

      setShowModal(false);
      setSelectedFacility(null);
      setFormData({
        name: "",
        description: "",
        icon: "bi-book",
        category: "Academic",
        image: null,
        imagePreview: null,
      });
      setImageError("");
    } catch (error) {
      console.error("Error saving facility:", error);
      alert(error.response?.data?.error || "Failed to save facility");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      icon: "bi-book",
      category: "Academic",
      image: null,
      imagePreview: null,
    });
    setImageError("");
    setSelectedFacility(null);
  };

  return (
    <>
      <style>{`
        .facility-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border: 2px solid #e2e8f0;
        }
        .facility-card:hover {
          border-color: #3b82f6 !important;
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(59, 130, 246, 0.15);
        }
        .btn-primary {
          background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
          border: none;
          transition: all 0.3s ease;
        }
        .btn-primary:hover {
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
        }
        .btn-outline-secondary {
          border-color: #10b981;
          color: #10b981;
          transition: all 0.3s ease;
        }
        .btn-outline-secondary:hover {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          border-color: #10b981;
          color: white;
          transform: translateY(-1px);
        }
        .btn-danger {
          background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
          border: none;
          transition: all 0.3s ease;
        }
        .btn-danger:hover {
          background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
        }
        .facility-icon-container {
          background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
          transition: all 0.3s ease;
        }
        .facility-card:hover .facility-icon-container {
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          transform: scale(1.1);
        }
      `}</style>
      <div className="p-4">
        {/* Page Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="fs-2 fw-bold mb-1">Facilities</h1>
            <p className="text-muted mb-0">Manage school facilities</p>
          </div>
          {(user?.role === "admin" || user?.role === "superuser") && (
            <button className="btn btn-primary" onClick={handleAdd}>
              <i className="bi bi-plus-circle me-2"></i>
              Add Facility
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
        {loading && facilities.length === 0 && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && facilities.length === 0 && (
          <div className="text-center py-5">
            <i className="bi bi-building fs-1 text-muted mb-3"></i>
            <h5>No facilities found</h5>
            <p className="text-muted">
              Get started by adding your first facility
            </p>
            {(user?.role === "admin" || user?.role === "superuser") && (
              <button className="btn btn-primary" onClick={handleAdd}>
                <i className="bi bi-plus-circle me-2"></i>
                Add Facility
              </button>
            )}
          </div>
        )}

        {/* Facilities Grid */}
        {!loading && facilities.length > 0 && (
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
            {facilities.map((facility) => (
              <div key={facility._id} className="col">
                <div className="card border facility-card text-center">
                  {facility.image && (
                    <img
                      src={`${BASE_URL}${facility.image}`}
                      alt={facility.name}
                      className="card-img-top"
                      style={{ height: "150px", objectFit: "cover" }}
                    />
                  )}
                  <div className="card-body p-4">
                    <div
                      className="rounded-circle bg-primary-subtle d-flex align-items-center justify-content-center mx-auto mb-3 facility-icon-container"
                      style={{ height: "64px", width: "64px" }}
                    >
                      <i
                        className={`bi ${
                          facility.icon ||
                          facilityIcons[facility.name] ||
                          "bi-book"
                        } text-white`}
                        style={{ fontSize: "32px" }}
                      ></i>
                    </div>
                    <h5 className="card-title mb-2">{facility.name}</h5>
                    {facility.description && (
                      <p className="text-muted mb-3">{facility.description}</p>
                    )}
                    {(user?.role === "admin" || user?.role === "superuser") && (
                      <div className="d-flex gap-2 justify-content-center">
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => handleEdit(facility)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(facility._id)}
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

        {/* Add/Edit Facility Dialog */}
        <Dialog
          isOpen={showModal}
          onClose={() => {
            setShowModal(false);
            resetForm();
          }}
          title={selectedFacility ? "Edit Facility" : "Add Facility"}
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
                form="facility-form"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                    ></span>
                    {selectedFacility ? "Saving..." : "Creating..."}
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-circle me-2"></i>
                    {selectedFacility ? "Save Changes" : "Add Facility"}
                  </>
                )}
              </button>
            </>
          }
        >
          <form id="facility-form" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Name *</label>
              <input
                type="text"
                className="form-control"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                placeholder="Enter facility name"
              />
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
                placeholder="Enter facility description"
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
                <option value="Academic">Academic</option>
                <option value="Sports">Sports</option>
                <option value="Recreation">Recreation</option>
                <option value="Technology">Technology</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Icon</label>
              <select
                className="form-select"
                value={formData.icon}
                onChange={(e) =>
                  setFormData({ ...formData, icon: e.target.value })
                }
              >
                <option value="bi-book">📚 Book (Library)</option>
                <option value="bi-flask">🧪 Flask (Science Lab)</option>
                <option value="bi-dumbbell">🏋️ Dumbbell (Sports/Gym)</option>
                <option value="bi-brush">🎨 Brush (Art Studio)</option>
                <option value="bi-display">💻 Display (Computer Lab)</option>
                <option value="bi-utensils">🍽️ Utensils (Cafeteria)</option>
                <option value="bi-people">👥 People (Playground)</option>
                <option value="bi-music-note-beamed">
                  🎵 Music Note (Music Room)
                </option>
                <option value="bi-water">🏊 Water (Swimming Pool)</option>
                <option value="bi-heart-pulse">
                  ❤️ Heart Pulse (Medical Room)
                </option>
                <option value="bi-person-arms-up">
                  💃 Person Arms Up (Dance Studio)
                </option>
                <option value="bi-circle">🏀 Circle (Basketball Court)</option>
                <option value="bi-trophy">🏆 Trophy (Football Field)</option>
                <option value="bi-mic">🎤 Microphone (Auditorium)</option>
                <option value="bi-flower1">🌸 Flower (Garden)</option>
                <option value="bi-building">
                  🏢 Building (General Facility)
                </option>
                <option value="bi-house">🏠 House (Dormitory)</option>
                <option value="bi-camera">📷 Camera (Photography Lab)</option>
                <option value="bi-tools">🔧 Tools (Workshop)</option>
                <option value="bi-shield-check">🛡️ Shield (Security)</option>
                <option value="bi-bus-front">🚌 Bus (Transportation)</option>
                <option value="bi-wifi">📶 WiFi (IT Center)</option>
                <option value="bi-lightbulb">
                  💡 Lightbulb (Innovation Lab)
                </option>
                <option value="bi-tree">🌳 Tree (Outdoor Area)</option>
                <option value="bi-droplet">💧 Droplet (Water Facility)</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Facility Image</label>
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
