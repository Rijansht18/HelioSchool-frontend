import { useState, useEffect } from "react";
import Dialog from "../../components/Common/Dialog";
import useProgramStore from "../stores/programStore";
import { useAuth } from "../auth/AuthContext";
import { API_BASE_URL } from "../../utils/hostURL";

const BASE_URL = `${API_BASE_URL}`;

export default function Programs() {
  const { user } = useAuth();
  const {
    programs,
    loading,
    error,
    fetchPrograms,
    createProgram,
    updateProgram,
    deleteProgram,
  } = useProgramStore();
  const [showModal, setShowModal] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    duration: "",
    ageGroup: "",
    category: "Academic",
    description: "",
    image: null,
    imagePreview: null,
  });
  const [imageError, setImageError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchPrograms({ page: 1, limit: 100 });
  }, [fetchPrograms]);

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
      duration: "",
      ageGroup: "",
      category: "Academic",
      description: "",
      image: null,
      imagePreview: null,
    });
    setImageError("");
    setSelectedProgram(null);
    setShowModal(true);
  };

  const handleEdit = (program) => {
    setSelectedProgram(program);
    setFormData({
      name: program.name || "",
      duration: program.duration || "",
      ageGroup: program.ageGroup || "",
      category: program.category || "Academic",
      description: program.description || "",
      image: null,
      imagePreview: program.image
        ? `${BASE_URL}${program.image}`
        : null,
    });
    setImageError("");
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this program?")) {
      try {
        await deleteProgram(id);
      } catch (error) {
        alert(error.response?.data?.error || "Failed to delete program");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const programData = {
        name: formData.name,
        duration: formData.duration,
        ageGroup: formData.ageGroup,
        category: formData.category,
        description: formData.description,
      };

      if (selectedProgram) {
        await updateProgram(selectedProgram._id, programData, formData.image);
      } else {
        await createProgram(programData, formData.image);
      }

      setShowModal(false);
      setSelectedProgram(null);
      setFormData({
        name: "",
        duration: "",
        ageGroup: "",
        category: "Academic",
        description: "",
        image: null,
        imagePreview: null,
      });
      setImageError("");
    } catch (error) {
      console.error("Error saving program:", error);
      alert(error.response?.data?.error || "Failed to save program");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      duration: "",
      ageGroup: "",
      category: "Academic",
      description: "",
      image: null,
      imagePreview: null,
    });
    setImageError("");
    setSelectedProgram(null);
  };

  const getCategoryBadgeClass = (category) => {
    switch (category) {
      case "Academic":
        return "badge bg-primary-subtle text-primary";
      case "Sports":
        return "badge bg-success-subtle text-success";
      case "Arts":
        return "badge bg-info-subtle text-info";
      case "STEM":
        return "badge bg-warning-subtle text-warning";
      case "Language":
        return "badge bg-danger-subtle text-danger";
      default:
        return "badge bg-secondary-subtle text-secondary";
    }
  };

  return (
    <>
      <style>{`
        .program-card {
          transition: border-color 0.2s ease;
        }
        .program-card:hover {
          border-color: var(--bs-primary) !important;
        }
      `}</style>
      <div className="p-4">
        {/* Page Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="fs-2 fw-bold mb-1">Programs</h1>
            <p className="text-muted mb-0">Manage academic programs</p>
          </div>
          {(user?.role === "admin" || user?.role === "superuser") && (
            <button className="btn btn-primary" onClick={handleAdd}>
              <i className="bi bi-plus-circle me-2"></i>
              Add Program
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
        {loading && programs.length === 0 && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && programs.length === 0 && (
          <div className="text-center py-5">
            <i className="bi bi-book fs-1 text-muted mb-3"></i>
            <h5>No programs found</h5>
            <p className="text-muted">
              Get started by adding your first program
            </p>
            {(user?.role === "admin" || user?.role === "superuser") && (
              <button className="btn btn-primary" onClick={handleAdd}>
                <i className="bi bi-plus-circle me-2"></i>
                Add Program
              </button>
            )}
          </div>
        )}

        {/* Programs Grid */}
        {!loading && programs.length > 0 && (
          <div className="row row-cols-1 row-cols-md-2 g-4">
            {programs.map((program) => (
              <div key={program._id} className="col">
                <div className="card border program-card">
                  {program.image && (
                    <img
                      src={`${BASE_URL}${program.image}`}
                      alt={program.name}
                      className="card-img-top"
                      style={{ height: "150px", objectFit: "cover" }}
                    />
                  )}
                  <div className="card-body p-4">
                    <div className="d-flex align-items-start justify-content-between mb-3">
                      <span
                        className={
                          getCategoryBadgeClass(
                            program.category || "Academic",
                          ) + " px-3 py-1 rounded-pill fs-6"
                        }
                      >
                        {program.category || "Academic"}
                      </span>
                    </div>
                    <h4 className="fs-4 fw-semibold mb-3">{program.name}</h4>

                    {program.duration && (
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <i className="bi bi-clock fs-6 text-muted"></i>
                        <span className="fs-6 text-muted">
                          Duration: {program.duration}
                        </span>
                      </div>
                    )}

                    {program.ageGroup && (
                      <div className="d-flex align-items-center gap-2 mb-3">
                        <i className="bi bi-people fs-6 text-muted"></i>
                        <span className="fs-6 text-muted">
                          Age Group: {program.ageGroup}
                        </span>
                      </div>
                    )}

                    {program.description && (
                      <p className="text-muted mb-3">{program.description}</p>
                    )}

                    {(user?.role === "admin" || user?.role === "superuser") && (
                      <div className="d-flex gap-2 mt-3">
                        <button
                          className="btn btn-outline-secondary btn-sm flex-grow-1"
                          onClick={() => handleEdit(program)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(program._id)}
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

        {/* Add/Edit Program Dialog */}
        <Dialog
          isOpen={showModal}
          onClose={() => {
            setShowModal(false);
            resetForm();
          }}
          title={selectedProgram ? "Edit Program" : "Add Program"}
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
                form="program-form"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                    ></span>
                    {selectedProgram ? "Saving..." : "Creating..."}
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-circle me-2"></i>
                    {selectedProgram ? "Save Changes" : "Add Program"}
                  </>
                )}
              </button>
            </>
          }
        >
          <form id="program-form" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Program Name *</label>
              <input
                type="text"
                className="form-control"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                placeholder="Enter program name"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Duration</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g., 1 year"
                value={formData.duration}
                onChange={(e) =>
                  setFormData({ ...formData, duration: e.target.value })
                }
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Age Group</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g., Age 2+"
                value={formData.ageGroup}
                onChange={(e) =>
                  setFormData({ ...formData, ageGroup: e.target.value })
                }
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
                <option value="Arts">Arts</option>
                <option value="STEM">STEM</option>
                <option value="Language">Language</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                rows="4"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Enter program description"
              ></textarea>
            </div>
            <div className="mb-3">
              <label className="form-label">Program Image</label>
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
