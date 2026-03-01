import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Dialog from "../../components/Common/Dialog";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.denishshrestha01.com.np";

export default function Careers() {
  const [careers, setCareers] = useState([]);
  const [applications, setApplications] = useState([]);
  const [generalApplications, setGeneralApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applicationsLoading, setApplicationsLoading] = useState(false);
  const [generalAppsLoading, setGeneralAppsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showApplicationsModal, setShowApplicationsModal] = useState(false);
  const [editingCareer, setEditingCareer] = useState(null);
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [activeTab, setActiveTab] = useState("careers");
  const [formData, setFormData] = useState({
    title: "",
    department: "",
    location: "",
    description: "",
    requirements: "",
    experience: "",
    deadline: "",
    status: "draft",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadCareers();
  }, []);

  const loadCareers = async () => {
    try {
      const token = localStorage.getItem("helioschool_token");
      const response = await fetch(`${API_BASE_URL}/api/admin/careers`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (data.success) {
        setCareers(data.data || []);
      }
    } catch (error) {
      console.error("Failed to load careers:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingCareer(null);
    setFormData({
      title: "",
      department: "",
      location: "",
      description: "",
      requirements: "",
      experience: "",
      deadline: "",
      status: "draft",
    });
    setShowModal(true);
  };

  const handleEdit = (career) => {
    setEditingCareer(career);
    setFormData({
      title: career.title,
      department: career.department,
      location: career.location,
      description: career.description,
      requirements: career.requirements,
      experience: career.experience,
      deadline: new Date(career.deadline).toISOString().split("T")[0],
      status: career.status,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const token = localStorage.getItem("helioschool_token");
      const url = editingCareer
        ? `${API_BASE_URL}/api/admin/careers/${editingCareer._id}`
        : `${API_BASE_URL}/api/admin/careers`;

      const response = await fetch(url, {
        method: editingCareer ? "PUT" : "POST",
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
          editingCareer
            ? "Career updated successfully!"
            : "Career created successfully!",
        );
        await loadCareers();
      } else {
        toast.error(data.error || "Failed to save career");
      }
    } catch (error) {
      console.error("Failed to save career:", error);
      toast.error("Failed to save career");
    } finally {
      setSubmitting(false);
    }
  };

  const loadApplications = async (careerId = null) => {
    setApplicationsLoading(true);
    try {
      const token = localStorage.getItem("helioschool_token");
      const url = careerId
        ? `${API_BASE_URL}/api/admin/applications/career/${careerId}`
        : `${API_BASE_URL}/api/admin/applications`;

      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (data.success) {
        setApplications(data.data || []);
      }
    } catch (error) {
      console.error("Failed to load applications:", error);
    } finally {
      setApplicationsLoading(false);
    }
  };

  const handleViewApplications = (career) => {
    setSelectedCareer(career);
    setShowApplicationsModal(true);
    loadApplications(career._id);
  };

  const handleDownloadCV = async (applicationId) => {
    try {
      const token = localStorage.getItem("helioschool_token");
      const response = await fetch(
        `${API_BASE_URL}/api/admin/applications/download/${applicationId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `CV-${applicationId}.pdf`;
        document.body.appendChild(a);
        a.click();
        toast.success("CV downloaded successfully!");
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        toast.error("Failed to download CV");
      }
    } catch (error) {
      console.error("Failed to download CV:", error);
      toast.error("Failed to download CV");
    }
  };

  const loadGeneralApplications = async () => {
    setGeneralAppsLoading(true);
    try {
      const token = localStorage.getItem("helioschool_token");
      const response = await fetch(
        `${API_BASE_URL}/api/admin/applications/general`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const data = await response.json();
      if (data.success) {
        setGeneralApplications(data.data || []);
      }
    } catch (error) {
      console.error("Failed to load general applications:", error);
    } finally {
      setGeneralAppsLoading(false);
    }
  };
  const handleUpdateApplicationStatus = async (applicationId, status) => {
    try {
      const token = localStorage.getItem("helioschool_token");
      const response = await fetch(
        `${API_BASE_URL}/api/admin/applications/${applicationId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        },
      );

      const data = await response.json();
      if (data.success) {
        toast.success("Application status updated successfully!");
        loadApplications(selectedCareer._id);
      } else {
        toast.error(data.error || "Failed to update status");
      }
    } catch (error) {
      console.error("Failed to update status:", error);
      toast.error("Failed to update status");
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
                    `${API_BASE_URL}/api/admin/careers/${id}`,
                    {
                      method: "DELETE",
                      headers: {
                        Authorization: `Bearer ${token}`,
                      },
                    },
                  );

                  const data = await response.json();
                  if (data.success) {
                    toast.success("Career deleted successfully!");
                    await loadCareers();
                  } else {
                    toast.error(data.error || "Failed to delete career");
                  }
                } catch (error) {
                  console.error("Failed to delete career:", error);
                  toast.error("Failed to delete career");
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

  const getStatusColor = (status) => {
    switch (status) {
      case "published":
        return "success";
      case "draft":
        return "warning";
      case "closed":
        return "danger";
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
        <p className="mt-2">Loading careers...</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="fs-2 fw-bold mb-1">Career Management</h1>
          <p className="text-muted mb-0">
            Manage job postings and applications
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleAdd}>
          <i className="bi bi-plus-circle me-2"></i>
          Add Career Post
        </button>
      </div>

      {/* Tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "careers" ? "active" : ""}`}
            onClick={() => setActiveTab("careers")}
          >
            <i className="bi bi-briefcase me-2"></i>
            Career Posts ({careers.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${
              activeTab === "applications" ? "active" : ""
            }`}
            onClick={() => {
              setActiveTab("applications");
              loadApplications();
            }}
          >
            <i className="bi bi-file-person me-2"></i>
            Job Applications
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "general" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("general");
              loadGeneralApplications();
            }}
          >
            <i className="bi bi-envelope me-2"></i>
            General CVs ({generalApplications.length})
          </button>
        </li>
      </ul>

      {/* Tab Content */}
      {activeTab === "careers" && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-body">
                {careers.length === 0 ? (
                  <div className="text-center py-5">
                    <i className="bi bi-briefcase fs-1 text-muted mb-3"></i>
                    <h5>No career posts found</h5>
                    <p className="text-muted">Create your first job posting</p>
                    <button className="btn btn-primary" onClick={handleAdd}>
                      <i className="bi bi-plus-circle me-2"></i>
                      Add Career Post
                    </button>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover">
                      <thead>
                        <tr>
                          <th>Title</th>
                          <th>Department</th>
                          <th>Location</th>
                          <th>Experience</th>
                          <th>Deadline</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {careers.map((career) => (
                          <tr key={career._id}>
                            <td className="fw-semibold">{career.title}</td>
                            <td>{career.department}</td>
                            <td>{career.location}</td>
                            <td>{career.experience}</td>
                            <td>
                              {new Date(career.deadline).toLocaleDateString()}
                            </td>
                            <td>
                              <span
                                className={`badge bg-${getStatusColor(
                                  career.status,
                                )}`}
                              >
                                {career.status}
                              </span>
                            </td>
                            <td>
                              <div className="btn-group btn-group-sm">
                                <button
                                  className="btn btn-info btn-sm me-1"
                                  onClick={() => handleViewApplications(career)}
                                  title="View Applications"
                                >
                                  <i className="bi bi-people"></i>
                                </button>
                                <button
                                  className="btn btn-outline-primary"
                                  onClick={() => handleEdit(career)}
                                  title="Edit Career"
                                >
                                  <i className="bi bi-pencil"></i>
                                </button>
                                <button
                                  className="btn btn-outline-danger"
                                  onClick={() =>
                                    handleDelete(career._id, career.title)
                                  }
                                  title="Delete Career"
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
      )}

      {/* Applications Tab */}
      {activeTab === "applications" && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-body">
                {applicationsLoading ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-2">Loading applications...</p>
                  </div>
                ) : applications.length === 0 ? (
                  <div className="text-center py-5">
                    <i className="bi bi-file-person fs-1 text-muted mb-3"></i>
                    <h5>No applications found</h5>
                    <p className="text-muted">
                      Applications will appear here when candidates apply
                    </p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover">
                      <thead>
                        <tr>
                          <th>Applicant</th>
                          <th>Position</th>
                          <th>Email</th>
                          <th>Phone</th>
                          <th>Applied Date</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {applications.map((application) => (
                          <tr key={application._id}>
                            <td className="fw-semibold">
                              {application.fullName}
                            </td>
                            <td>{application.careerId?.title || "N/A"}</td>
                            <td>{application.email}</td>
                            <td>{application.phone}</td>
                            <td>
                              {new Date(
                                application.createdAt,
                              ).toLocaleDateString()}
                            </td>
                            <td>
                              <select
                                className="form-select form-select-sm"
                                value={application.status}
                                onChange={(e) =>
                                  handleUpdateApplicationStatus(
                                    application._id,
                                    e.target.value,
                                  )
                                }
                              >
                                <option value="pending">Pending</option>
                                <option value="reviewed">Reviewed</option>
                                <option value="shortlisted">Shortlisted</option>
                                <option value="rejected">Rejected</option>
                              </select>
                            </td>
                            <td>
                              <button
                                className="btn btn-outline-primary btn-sm"
                                onClick={() =>
                                  handleDownloadCV(application._id)
                                }
                                title="Download CV"
                              >
                                <i className="bi bi-download me-1"></i>
                                CV
                              </button>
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
      )}

      {/* General Applications Tab */}
      {activeTab === "general" && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-body">
                {generalAppsLoading ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-2">Loading general applications...</p>
                  </div>
                ) : generalApplications.length === 0 ? (
                  <div className="text-center py-5">
                    <i className="bi bi-envelope fs-1 text-muted mb-3"></i>
                    <h5>No general CVs found</h5>
                    <p className="text-muted">
                      General CV submissions will appear here
                    </p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Phone</th>
                          <th>Message</th>
                          <th>Submitted</th>
                          <th>Status</th>
                          <th>CV</th>
                        </tr>
                      </thead>
                      <tbody>
                        {generalApplications.map((application) => (
                          <tr key={application._id}>
                            <td className="fw-semibold">
                              {application.fullName}
                            </td>
                            <td>{application.email}</td>
                            <td>{application.phone}</td>
                            <td>
                              {application.message ? (
                                <span title={application.message}>
                                  {application.message.substring(0, 50)}...
                                </span>
                              ) : (
                                <span className="text-muted">No message</span>
                              )}
                            </td>
                            <td>
                              {new Date(
                                application.createdAt,
                              ).toLocaleDateString()}
                            </td>
                            <td>
                              <select
                                className="form-select form-select-sm"
                                value={application.status}
                                onChange={(e) => {
                                  // Handle general app status update
                                }}
                              >
                                <option value="pending">Pending</option>
                                <option value="reviewed">Reviewed</option>
                                <option value="contacted">Contacted</option>
                                <option value="archived">Archived</option>
                              </select>
                            </td>
                            <td>
                              <button
                                className="btn btn-outline-primary btn-sm"
                                onClick={() =>
                                  handleDownloadCV(application._id)
                                }
                                title="Download CV"
                              >
                                <i className="bi bi-download me-1"></i>
                                CV
                              </button>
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
      )}

      <Dialog
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingCareer ? "Edit Career Post" : "Add Career Post"}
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
              form="career-form"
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
                  {editingCareer ? "Update" : "Create"} Post
                </>
              )}
            </button>
          </>
        }
      >
        <form id="career-form" onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Job Title *</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                  placeholder="e.g., Mathematics Teacher"
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Department *</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.department}
                  onChange={(e) =>
                    setFormData({ ...formData, department: e.target.value })
                  }
                  required
                  placeholder="e.g., Academic"
                />
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Location *</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  required
                  placeholder="e.g., Kathmandu, Nepal"
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Experience Required *</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.experience}
                  onChange={(e) =>
                    setFormData({ ...formData, experience: e.target.value })
                  }
                  required
                  placeholder="e.g., 2-3 years"
                />
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Application Deadline *</label>
                <input
                  type="date"
                  className="form-control"
                  value={formData.deadline}
                  onChange={(e) =>
                    setFormData({ ...formData, deadline: e.target.value })
                  }
                  required
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Status *</label>
                <select
                  className="form-select"
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                  required
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Job Description *</label>
            <textarea
              className="form-control"
              rows="4"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              required
              placeholder="Describe the job role and responsibilities..."
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Requirements *</label>
            <textarea
              className="form-control"
              rows="4"
              value={formData.requirements}
              onChange={(e) =>
                setFormData({ ...formData, requirements: e.target.value })
              }
              required
              placeholder="List the qualifications and requirements..."
            />
          </div>
        </form>
      </Dialog>

      {/* Applications Modal */}
      <Dialog
        isOpen={showApplicationsModal}
        onClose={() => setShowApplicationsModal(false)}
        title={`Applications for ${selectedCareer?.title || "Position"}`}
        size="lg"
      >
        {applicationsLoading ? (
          <div className="text-center py-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-2">Loading applications...</p>
          </div>
        ) : applications.length === 0 ? (
          <div className="text-center py-4">
            <i className="bi bi-file-person fs-1 text-muted mb-3"></i>
            <h5>No applications yet</h5>
            <p className="text-muted">
              Applications for this position will appear here
            </p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Applicant</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                  <th>CV</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((application) => (
                  <tr key={application._id}>
                    <td className="fw-semibold">{application.fullName}</td>
                    <td>{application.email}</td>
                    <td>{application.phone}</td>
                    <td>
                      {new Date(application.createdAt).toLocaleDateString()}
                    </td>
                    <td>
                      <select
                        className="form-select form-select-sm"
                        value={application.status}
                        onChange={(e) =>
                          handleUpdateApplicationStatus(
                            application._id,
                            e.target.value,
                          )
                        }
                      >
                        <option value="pending">Pending</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="shortlisted">Shortlisted</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </td>
                    <td>
                      <button
                        className="btn btn-outline-primary btn-sm"
                        onClick={() => handleDownloadCV(application._id)}
                        title="Download CV"
                      >
                        <i className="bi bi-download me-1"></i>
                        Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Dialog>
    </div>
  );
}
