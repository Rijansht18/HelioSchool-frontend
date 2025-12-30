import { useState, useEffect } from "react";
import { getAllAdmissions, getAdmissionById, updateAdmissionStatus } from "../services/admissionsApi";
import Dialog from "../../components/Common/Dialog";

// Map backend status to frontend display
const mapStatusToDisplay = (status) => {
  const statusMap = {
    new: "New",
    under_review: "Under Review",
    shortlisted: "Shortlisted",
    accepted: "Accepted",
    rejected: "Rejected",
  };
  return statusMap[status] || status;
};

// Map frontend status to backend status
const mapDisplayToStatus = (displayStatus) => {
  const statusMap = {
    "New": "new",
    "Under Review": "under_review",
    "Shortlisted": "shortlisted",
    "Accepted": "accepted",
    "Rejected": "rejected",
  };
  return statusMap[displayStatus] || displayStatus.toLowerCase();
};

// Format date for display
const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

// Format date and time
const formatDateTime = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return date.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function Admissions() {
  const [admissionList, setAdmissionList] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [updatingStatus, setUpdatingStatus] = useState(false);

  // Fetch admissions from API
  const fetchAdmissions = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const params = {};
      if (statusFilter !== "all") {
        params.status = statusFilter;
      }
      const response = await getAllAdmissions(params);
      if (response.success) {
        setAdmissionList(response.data || []);
      } else {
        throw new Error(response.error || "Failed to fetch admissions");
      }
    } catch (err) {
      console.error("Error fetching admissions:", err);
      setError(
        err.response?.data?.error || "Failed to load admissions. Please try again."
      );
      setAdmissionList([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmissions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  // Calculate stats
  const total = admissionList.length;
  const newCount = admissionList.filter((a) => a.status === "new").length;
  const underReview = admissionList.filter((a) => a.status === "under_review").length;
  const shortlisted = admissionList.filter((a) => a.status === "shortlisted").length;
  const accepted = admissionList.filter((a) => a.status === "accepted").length;
  const rejected = admissionList.filter((a) => a.status === "rejected").length;

  const handleView = async (application) => {
    try {
      // Fetch full details
      const response = await getAdmissionById(application._id);
      if (response.success) {
        setSelectedApplication(response.data);
        setShowModal(true);
      }
    } catch (err) {
      console.error("Error fetching admission details:", err);
      // Fallback to basic data
      setSelectedApplication(application);
      setShowModal(true);
    }
  };

  const handleStatusChange = async (id, newDisplayStatus) => {
    const newStatus = mapDisplayToStatus(newDisplayStatus);
    
    if (!window.confirm(`Are you sure you want to change status to "${newDisplayStatus}"?`)) {
      return;
    }

    setUpdatingStatus(true);
    try {
      const response = await updateAdmissionStatus(id, newStatus);
      if (response.success) {
        // Update local state
        setAdmissionList(
          admissionList.map((a) =>
            a._id === id ? { ...a, status: newStatus } : a
          )
        );
        if (selectedApplication && selectedApplication._id === id) {
          setSelectedApplication({ ...selectedApplication, status: newStatus });
        }
        // Refresh data
        await fetchAdmissions();
      } else {
        throw new Error(response.error || "Failed to update status");
      }
    } catch (err) {
      console.error("Error updating status:", err);
      alert(
        err.response?.data?.error || "Failed to update status. Please try again."
      );
    } finally {
      setUpdatingStatus(false);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "new":
        return "badge bg-warning-subtle text-warning";
      case "under_review":
        return "badge bg-info-subtle text-info";
      case "shortlisted":
        return "badge bg-primary-subtle text-primary";
      case "accepted":
        return "badge bg-success-subtle text-success";
      case "rejected":
        return "badge bg-danger-subtle text-danger";
      default:
        return "badge bg-secondary-subtle text-secondary";
    }
  };

  const handleStatusFilter = (status) => {
    setStatusFilter(status);
  };

  return (
    <>
      <div className="p-4">
        {/* Page Header */}
        <div className="mb-4">
          <h1 className="fs-2 fw-bold mb-1">Admissions</h1>
          <p className="text-muted mb-0">Review and manage admission applications</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
            <button
              type="button"
              className="btn-close"
              onClick={() => setError(null)}
              aria-label="Close"
            ></button>
          </div>
        )}

        {/* Stats Cards Row */}
        <div className="row row-cols-1 row-cols-md-5 g-3 mb-4">
          <div className="col">
            <div
              className="card border h-100"
              style={{ cursor: "pointer", transition: "all 0.3s ease" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 0.5rem 1rem rgba(0, 0, 0, 0.15)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "";
                e.currentTarget.style.transform = "";
              }}
              onClick={() => handleStatusFilter("all")}
            >
              <div className="card-body p-3">
                <div className="fs-4 fw-bold text-primary">{total}</div>
                <div className="fs-6 text-muted">Total</div>
              </div>
            </div>
          </div>
          <div className="col">
            <div
              className="card border h-100"
              style={{ cursor: "pointer", transition: "all 0.3s ease" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 0.5rem 1rem rgba(0, 0, 0, 0.15)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "";
                e.currentTarget.style.transform = "";
              }}
              onClick={() => handleStatusFilter("new")}
            >
              <div className="card-body p-3">
                <div className="fs-4 fw-bold text-warning">{newCount}</div>
                <div className="fs-6 text-muted">New</div>
              </div>
            </div>
          </div>
          <div className="col">
            <div
              className="card border h-100"
              style={{ cursor: "pointer", transition: "all 0.3s ease" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 0.5rem 1rem rgba(0, 0, 0, 0.15)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "";
                e.currentTarget.style.transform = "";
              }}
              onClick={() => handleStatusFilter("under_review")}
            >
              <div className="card-body p-3">
                <div className="fs-4 fw-bold text-info">{underReview}</div>
                <div className="fs-6 text-muted">Under Review</div>
              </div>
            </div>
          </div>
          <div className="col">
            <div
              className="card border h-100"
              style={{ cursor: "pointer", transition: "all 0.3s ease" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 0.5rem 1rem rgba(0, 0, 0, 0.15)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "";
                e.currentTarget.style.transform = "";
              }}
              onClick={() => handleStatusFilter("accepted")}
            >
              <div className="card-body p-3">
                <div className="fs-4 fw-bold text-success">{accepted}</div>
                <div className="fs-6 text-muted">Accepted</div>
              </div>
            </div>
          </div>
          <div className="col">
            <div
              className="card border h-100"
              style={{ cursor: "pointer", transition: "all 0.3s ease" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 0.5rem 1rem rgba(0, 0, 0, 0.15)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "";
                e.currentTarget.style.transform = "";
              }}
              onClick={() => handleStatusFilter("rejected")}
            >
              <div className="card-body p-3">
                <div className="fs-4 fw-bold text-danger">{rejected}</div>
                <div className="fs-6 text-muted">Rejected</div>
              </div>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Loading admissions...</p>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && admissionList.length === 0 && (
          <div className="text-center py-5">
            <i className="bi bi-inbox display-1 text-muted"></i>
            <h3 className="mt-3 text-muted">No admissions found</h3>
            <p className="text-muted">
              {statusFilter !== "all"
                ? "No admissions with this status"
                : "No admission applications yet"}
            </p>
          </div>
        )}

        {/* Application Cards */}
        {!isLoading && admissionList.length > 0 && (
          <div className="d-grid gap-3">
            {admissionList.map((application) => (
              <div key={application._id} className="card border position-relative">
                <div
                  className={
                    getStatusBadgeClass(application.status) +
                    " position-absolute top-0 end-0 m-3"
                  }
                >
                  {mapStatusToDisplay(application.status)}
                </div>
                <div className="card-body p-4">
                  <div className="row">
                    <div className="col-md-8">
                      <h5 className="fs-5 fw-bold mb-2">
                        {application.studentName}
                      </h5>
                      <span className="badge bg-primary-subtle text-primary mb-3">
                        {application.gradeApplyingFor}
                      </span>
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <i className="bi bi-person fs-6 text-muted"></i>
                        <span className="fs-6 text-muted">
                          {application.parentGuardianName} • {application.email}
                        </span>
                      </div>
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <i className="bi bi-telephone fs-6 text-muted"></i>
                        <span className="fs-6 text-muted">{application.phone}</span>
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        <i className="bi bi-calendar fs-6 text-muted"></i>
                        <span className="fs-6 text-muted">
                          Submitted: {formatDate(application.createdAt)}
                        </span>
                      </div>
                    </div>
                    <div className="col-md-4 text-md-end mt-3 mt-md-0">
                      <div className="d-flex gap-2 justify-content-md-end">
                        <button
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => handleView(application)}
                        >
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Detail View Dialog */}
        <Dialog
          isOpen={showModal && selectedApplication !== null}
          onClose={() => setShowModal(false)}
          title="Application Details"
          size="xl"
        >
          {selectedApplication && (
            <>
              <div className="row">
                <div className="col-md-6">
                  <h6 className="fs-5 fw-semibold mb-3">Student Information</h6>
                  <div className="mb-3">
                    <div className="fs-6 fw-medium mb-1">Student Name</div>
                    <div className="text-muted">{selectedApplication.studentName}</div>
                  </div>
                  <div className="mb-3">
                    <div className="fs-6 fw-medium mb-1">Date of Birth</div>
                    <div className="text-muted">
                      {formatDate(selectedApplication.dateOfBirth)}
                    </div>
                  </div>
                  <div className="mb-3">
                    <div className="fs-6 fw-medium mb-1">Grade Applying For</div>
                    <div className="text-muted">
                      {selectedApplication.gradeApplyingFor}
                    </div>
                  </div>
                  {selectedApplication.previousSchool && (
                    <div className="mb-3">
                      <div className="fs-6 fw-medium mb-1">Previous School</div>
                      <div className="text-muted">
                        {selectedApplication.previousSchool}
                      </div>
                    </div>
                  )}
                </div>
                <div className="col-md-6">
                  <h6 className="fs-5 fw-semibold mb-3">Parent Information</h6>
                  <div className="mb-3">
                    <div className="fs-6 fw-medium mb-1">Parent/Guardian Name</div>
                    <div className="text-muted">
                      {selectedApplication.parentGuardianName}
                    </div>
                  </div>
                  <div className="mb-3">
                    <div className="fs-6 fw-medium mb-1">Email</div>
                    <div className="text-muted">{selectedApplication.email}</div>
                  </div>
                  <div className="mb-3">
                    <div className="fs-6 fw-medium mb-1">Phone</div>
                    <div className="text-muted">{selectedApplication.phone}</div>
                  </div>
                  <div className="mb-3">
                    <div className="fs-6 fw-medium mb-1">Address</div>
                    <div className="text-muted">{selectedApplication.address}</div>
                  </div>
                </div>
              </div>

              {selectedApplication.additionalNotes && (
                <div className="mb-3">
                  <div className="fs-6 fw-medium mb-1">Additional Notes</div>
                  <div className="text-muted">{selectedApplication.additionalNotes}</div>
                </div>
              )}

              <div className="mb-3">
                <div className="fs-6 fw-medium mb-1">Status</div>
                <select
                  className="form-select"
                  value={mapStatusToDisplay(selectedApplication.status)}
                  onChange={(e) =>
                    handleStatusChange(
                      selectedApplication._id,
                      e.target.value
                    )
                  }
                  disabled={updatingStatus}
                >
                  <option value="New">New</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Accepted">Accepted</option>
                  <option value="Rejected">Rejected</option>
                </select>
                {updatingStatus && (
                  <div className="mt-2">
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Updating status...
                  </div>
                )}
              </div>

              {selectedApplication.interviewDate && (
                <div className="mb-3">
                  <div className="fs-6 fw-medium mb-1">Interview Date</div>
                  <div className="text-muted">
                    {formatDateTime(selectedApplication.interviewDate)}
                  </div>
                </div>
              )}

              {selectedApplication.interviewNotes && (
                <div className="mb-3">
                  <div className="fs-6 fw-medium mb-1">Interview Notes</div>
                  <div className="text-muted">
                    {selectedApplication.interviewNotes}
                  </div>
                </div>
              )}

              <div className="mb-3">
                <div className="fs-6 fw-medium mb-1">Submitted Date</div>
                <div className="text-muted">
                  {formatDateTime(selectedApplication.createdAt)}
                </div>
              </div>

              {selectedApplication.acceptedAt && (
                <div className="mb-3">
                  <div className="fs-6 fw-medium mb-1">Accepted Date</div>
                  <div className="text-muted">
                    {formatDateTime(selectedApplication.acceptedAt)}
                  </div>
                </div>
              )}

              <div
                style={{
                  marginTop: "1rem",
                  paddingTop: "1rem",
                  borderTop: "1px solid #dee2e6",
                  display: "flex",
                  justifyContent: "flex-end",
                }}
              >
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>
              </div>
            </>
          )}
        </Dialog>
      </div>
    </>
  );
}
