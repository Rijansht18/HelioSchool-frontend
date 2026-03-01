import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Dialog from "../../components/Common/Dialog";
import useTeamStore from "../stores/teamStore";
import { useAuth } from "../auth/AuthContext";
import { API_BASE_URL } from "../../utils/hostURL";

const BASE_URL = `${API_BASE_URL}`;

export default function Team() {
  const { user } = useAuth();
  const {
    team,
    loading,
    error,
    fetchTeam,
    createTeam,
    updateTeam,
    deleteTeam,
  } = useTeamStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    email: "",
    phone: "",
    bio: "",
    assignedClass: "",
    image: null,
    imagePreview: null,
  });
  const [imageError, setImageError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchTeam({ page: 1, limit: 100 });
  }, [fetchTeam]);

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
      role: "",
      email: "",
      phone: "",
      bio: "",
      assignedClass: "",
      image: null,
      imagePreview: null,
    });
    setImageError("");
    setShowAddModal(true);
  };

  const handleEdit = (member) => {
    setSelectedMember(member);
    setFormData({
      name: member.name || "",
      role: member.role || "",
      email: member.email || "",
      phone: member.phone || "",
      bio: member.bio || "",
      assignedClass: member.assignedClass || "",
      image: null,
      imagePreview: member.profileImage
        ? `${BASE_URL}${member.profileImage}`
        : null,
    });
    setImageError("");
    setShowEditModal(true);
  };

  const handleDelete = async (id, memberName) => {
    toast(
      ({ closeToast }) => (
        <div>
          <p>
            Are you sure you want to delete <strong>{memberName}</strong>?
          </p>
          <div className="d-flex gap-2 mt-2">
            <button
              className="btn btn-danger btn-sm"
              onClick={async () => {
                try {
                  await deleteTeam(id);
                  toast.success(`${memberName} deleted successfully`);
                } catch (error) {
                  toast.error(
                    error.response?.data?.error ||
                      "Failed to delete team member",
                  );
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const teamData = {
        name: formData.name,
        role: formData.role,
        email: formData.email,
        phone: formData.phone,
        bio: formData.bio,
        assignedClass: formData.assignedClass || null,
      };

      if (showAddModal) {
        await createTeam(teamData, formData.image);
        toast.success("Team member added successfully!");
        setShowAddModal(false);
      } else {
        await updateTeam(selectedMember._id, teamData, formData.image);
        toast.success("Team member updated successfully!");
        setShowEditModal(false);
        setSelectedMember(null);
      }

      setFormData({
        name: "",
        role: "",
        email: "",
        phone: "",
        bio: "",
        assignedClass: "",
        image: null,
        imagePreview: null,
      });
      setImageError("");
    } catch (error) {
      console.error("Error saving team member:", error);
      toast.error(error.response?.data?.error || "Failed to save team member");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      role: "",
      email: "",
      phone: "",
      bio: "",
      assignedClass: "",
      image: null,
      imagePreview: null,
    });
    setImageError("");
    setSelectedMember(null);
  };

  return (
    <>
      <style>{`
        .team-card {
          transition: box-shadow 0.3s ease;
        }
        .team-card:hover {
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
        }
      `}</style>
      <div className="p-4">
        {/* Page Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="fs-2 fw-bold mb-1">Team</h1>
            <p className="text-muted mb-0">Manage staff profiles</p>
          </div>
          {(user?.role === "admin" || user?.role === "superuser") && (
            <button className="btn btn-primary" onClick={handleAdd}>
              <i className="bi bi-plus-circle me-2"></i>
              Add Team Member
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
        {loading && team.length === 0 && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}

        {/* Team Cards Grid */}
        {!loading && team.length === 0 && (
          <div className="text-center py-5">
            <i className="bi bi-people fs-1 text-muted mb-3"></i>
            <h5>No team members found</h5>
            <p className="text-muted">
              Get started by adding your first team member
            </p>
            {(user?.role === "admin" || user?.role === "superuser") && (
              <button className="btn btn-primary" onClick={handleAdd}>
                <i className="bi bi-plus-circle me-2"></i>
                Add Team Member
              </button>
            )}
          </div>
        )}

        {!loading && team.length > 0 && (
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {team.map((member) => {
              const avatar =
                member.name
                  ?.split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase() || "?";

              return (
                <div key={member._id} className="col">
                  <div className="card border team-card">
                    {member.profileImage ? (
                      <img
                        src={`${BASE_URL}${member.profileImage}`}
                        alt={member.name}
                        className="card-img-top"
                        style={{ height: "192px", objectFit: "cover" }}
                      />
                    ) : (
                      <div
                        className="card-img-top bg-light d-flex align-items-center justify-content-center"
                        style={{ height: "192px" }}
                      >
                        <div
                          className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                          style={{
                            width: "120px",
                            height: "120px",
                            fontSize: "48px",
                          }}
                        >
                          {avatar}
                        </div>
                      </div>
                    )}
                    <div className="card-body p-3 mb-2">
                      <h4 className="fs-4 fw-semibold mb-1">{member.name}</h4>
                      <div className="fs-6 text-primary fw-medium mb-2">
                        {member.role}
                      </div>
                      {member.assignedClass && (
                        <div className="badge bg-info-subtle text-info mb-2">
                          {member.assignedClass}
                        </div>
                      )}
                      {member.bio && (
                        <p className="fs-6 text-muted mb-3">{member.bio}</p>
                      )}

                      {member.email && (
                        <div className="d-flex align-items-center gap-2 mb-1">
                          <i className="bi bi-envelope fs-5 text-muted"></i>
                          <span className="fs-6 text-muted">
                            {member.email}
                          </span>
                        </div>
                      )}
                      {member.phone && (
                        <div className="d-flex align-items-center gap-2 mb-3">
                          <i className="bi bi-telephone fs-5 text-muted"></i>
                          <span className="fs-6 text-muted">
                            {member.phone}
                          </span>
                        </div>
                      )}

                      {(user?.role === "admin" ||
                        user?.role === "superuser") && (
                        <div className="d-flex gap-2 mt-3">
                          <button
                            className="btn btn-outline-secondary btn-sm flex-grow-1"
                            onClick={() => handleEdit(member)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                              handleDelete(member._id, member.name)
                            }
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

        {/* Add Team Member Dialog */}
        <Dialog
          isOpen={showAddModal}
          onClose={() => {
            setShowAddModal(false);
            resetForm();
          }}
          title="Add Team Member"
          footer={
            <>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowAddModal(false);
                  resetForm();
                }}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                form="team-add-form"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                    ></span>
                    Adding...
                  </>
                ) : (
                  <>
                    <i className="bi bi-person-plus me-2"></i>
                    Add Team Member
                  </>
                )}
              </button>
            </>
          }
        >
          <form id="team-add-form" onSubmit={handleSubmit}>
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
                placeholder="Enter team member name"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Role/Position *</label>
              <input
                type="text"
                className="form-control"
                value={formData.role}
                onChange={(e) =>
                  setFormData({ ...formData, role: e.target.value })
                }
                required
                placeholder="Enter role/position"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Email *</label>
              <input
                type="email"
                className="form-control"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
                placeholder="Enter email address"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Phone</label>
              <input
                type="tel"
                className="form-control"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="Enter phone number"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Assigned Class</label>
              <select
                className="form-select"
                value={formData.assignedClass}
                onChange={(e) =>
                  setFormData({ ...formData, assignedClass: e.target.value })
                }
              >
                <option value="">Select Class (Optional)</option>
                <option value="Playgroup">Playgroup</option>
                <option value="Nursery">Nursery</option>
                <option value="LKG">LKG</option>
                <option value="UKG">UKG</option>
                <option value="Class 1">Class 1</option>
                <option value="Class 2">Class 2</option>
                <option value="Class 3">Class 3</option>
                <option value="Class 4">Class 4</option>
                <option value="Class 5">Class 5</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Bio</label>
              <textarea
                className="form-control"
                rows="3"
                value={formData.bio}
                onChange={(e) =>
                  setFormData({ ...formData, bio: e.target.value })
                }
                style={{ minHeight: "100px" }}
                placeholder="Enter bio"
              ></textarea>
            </div>
            <div className="mb-3">
              <label className="form-label">Profile Image</label>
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

        {/* Edit Team Member Dialog */}
        <Dialog
          isOpen={showEditModal}
          onClose={() => {
            setShowEditModal(false);
            resetForm();
          }}
          title="Edit Team Member"
          footer={
            <>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowEditModal(false);
                  resetForm();
                }}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                form="team-edit-form"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                    ></span>
                    Saving...
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-circle me-2"></i>
                    Save Changes
                  </>
                )}
              </button>
            </>
          }
        >
          <form id="team-edit-form" onSubmit={handleSubmit}>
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
                placeholder="Enter team member name"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Role/Position *</label>
              <input
                type="text"
                className="form-control"
                value={formData.role}
                onChange={(e) =>
                  setFormData({ ...formData, role: e.target.value })
                }
                required
                placeholder="Enter role/position"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Email *</label>
              <input
                type="email"
                className="form-control"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
                placeholder="Enter email address"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Phone</label>
              <input
                type="tel"
                className="form-control"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="Enter phone number"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Assigned Class</label>
              <select
                className="form-select"
                value={formData.assignedClass}
                onChange={(e) =>
                  setFormData({ ...formData, assignedClass: e.target.value })
                }
              >
                <option value="">Select Class (Optional)</option>
                <option value="Playgroup">Playgroup</option>
                <option value="Nursery">Nursery</option>
                <option value="LKG">LKG</option>
                <option value="UKG">UKG</option>
                <option value="Class 1">Class 1</option>
                <option value="Class 2">Class 2</option>
                <option value="Class 3">Class 3</option>
                <option value="Class 4">Class 4</option>
                <option value="Class 5">Class 5</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Bio</label>
              <textarea
                className="form-control"
                rows="3"
                value={formData.bio}
                onChange={(e) =>
                  setFormData({ ...formData, bio: e.target.value })
                }
                style={{ minHeight: "100px" }}
                placeholder="Enter bio"
              ></textarea>
            </div>
            <div className="mb-3">
              <label className="form-label">Profile Image</label>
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
