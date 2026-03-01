import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/Careers/JobApplyPage.css";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.denishshrestha01.com.np";

const JobApplyPage = () => {
  const { careerId } = useParams();
  const navigate = useNavigate();
  const [career, setCareer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    cv: null,
  });

  useEffect(() => {
    loadCareer();
  }, [careerId]);

  const loadCareer = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/careers/${careerId}`);
      const data = await response.json();
      if (data.success) {
        setCareer(data.data);
      } else {
        setError("Job posting not found or no longer available");
      }
    } catch (error) {
      console.error("Failed to load career:", error);
      setError("Failed to load job details");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const allowedTypes = [
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];
      if (!allowedTypes.includes(file.type)) {
        setError("Please upload only PDF or DOCX files");
        e.target.value = "";
        return;
      }

      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        setError("File size must be less than 5MB");
        e.target.value = "";
        return;
      }

      setFormData((prev) => ({
        ...prev,
        cv: file,
      }));
      setError(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const submitData = new FormData();
      submitData.append("fullName", formData.fullName);
      submitData.append("email", formData.email);
      submitData.append("phone", formData.phone);
      submitData.append("careerId", careerId);
      submitData.append("cv", formData.cv);

      const response = await fetch(`${API_BASE_URL}/api/careers/apply`, {
        method: "POST",
        body: submitData,
      });

      const data = await response.json();
      if (data.success) {
        setSuccess(true);
      } else {
        setError(data.error || "Failed to submit application");
      }
    } catch (error) {
      console.error("Failed to submit application:", error);
      setError("Failed to submit application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="job-apply-page">
        <div className="container">
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading job details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error && !career) {
    return (
      <div className="job-apply-page">
        <div className="container">
          <div className="alert alert-danger text-center mt-5">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
            <div className="mt-3">
              <button
                className="btn btn-primary"
                onClick={() => navigate("/careers")}
              >
                <i className="bi bi-arrow-left me-2"></i>
                Back to Careers
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="job-apply-page">
        <div className="container">
          <div className="success-message">
            <div className="success-icon">
              <i className="bi bi-check-circle-fill"></i>
            </div>
            <h2>Application Submitted Successfully!</h2>
            <p>
              Thank you for your interest in the <strong>{career.title}</strong>{" "}
              position. We have received your application and will review it
              shortly.
            </p>
            <p>
              You will receive a confirmation email at{" "}
              <strong>{formData.email}</strong> within the next few minutes.
            </p>
            <div className="success-actions">
              <button
                className="btn btn-primary"
                onClick={() => navigate("/careers")}
              >
                <i className="bi bi-arrow-left me-2"></i>
                Back to Careers
              </button>
              <button
                className="btn btn-outline-primary"
                onClick={() => navigate("/")}
              >
                <i className="bi bi-house me-2"></i>
                Go to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="job-apply-page">
      <div className="container">
        <div className="apply-header">
          <button
            className="btn btn-outline-secondary mb-3"
            onClick={() => navigate("/careers")}
          >
            <i className="bi bi-arrow-left me-2"></i>
            Back to Careers
          </button>
          <h1>Apply for Position</h1>
        </div>

        <div className="row">
          {/* Job Details */}
          <div className="col-lg-4">
            <div className="job-summary-card">
              <h3>{career.title}</h3>
              <div className="job-meta">
                <div className="meta-item">
                  <i className="bi bi-building"></i>
                  <span>{career.department}</span>
                </div>
                <div className="meta-item">
                  <i className="bi bi-geo-alt"></i>
                  <span>{career.location}</span>
                </div>
                <div className="meta-item">
                  <i className="bi bi-briefcase"></i>
                  <span>{career.experience}</span>
                </div>
                <div className="meta-item">
                  <i className="bi bi-calendar-event"></i>
                  <span>Deadline: {formatDate(career.deadline)}</span>
                </div>
              </div>

              <div className="job-details-section">
                <h4>Job Description</h4>
                <p>{career.description}</p>

                <h4>Requirements</h4>
                <p>{career.requirements}</p>
              </div>
            </div>
          </div>

          {/* Application Form */}
          <div className="col-lg-8">
            <div className="application-form-card">
              <h3>Application Form</h3>
              <p className="form-subtitle">
                Please fill out all required fields and upload your CV to
                complete your application.
              </p>

              {error && (
                <div className="alert alert-danger">
                  <i className="bi bi-exclamation-triangle me-2"></i>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Full Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Email Address *</label>
                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your email address"
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Phone Number *</label>
                  <input
                    type="tel"
                    className="form-control"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Upload CV *</label>
                  <input
                    type="file"
                    className="form-control"
                    accept=".pdf,.docx"
                    onChange={handleFileChange}
                    required
                  />
                  <div className="form-text">
                    <i className="bi bi-info-circle me-1"></i>
                    Only PDF and DOCX files are allowed. Maximum file size: 5MB
                  </div>
                  {formData.cv && (
                    <div className="file-preview mt-2">
                      <i className="bi bi-file-earmark-text me-2"></i>
                      <span>{formData.cv.name}</span>
                      <span className="file-size">
                        ({(formData.cv.size / 1024 / 1024).toFixed(2)} MB)
                      </span>
                    </div>
                  )}
                </div>

                <div className="form-actions">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Submitting Application...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-send me-2"></i>
                        Submit Application
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-lg"
                    onClick={() => navigate("/careers")}
                    disabled={submitting}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobApplyPage;
