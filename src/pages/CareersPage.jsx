import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "../styles/Careers/CareersPage.css";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.denishshrestha01.com.np";

const CareersPage = () => {
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCVModal, setShowCVModal] = useState(false);
  const [cvFormData, setCvFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
    cv: null,
  });
  const [submittingCV, setSubmittingCV] = useState(false);

  useEffect(() => {
    loadCareers();
  }, []);

  const loadCareers = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/careers`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        setCareers(data.data || []);
        setError(null);
      } else {
        setError(data.error || "Failed to load job postings");
      }
    } catch (error) {
      setError(`Failed to load job postings: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleCVSubmit = async (e) => {
    e.preventDefault();
    setSubmittingCV(true);

    try {
      const formData = new FormData();
      formData.append("fullName", cvFormData.fullName);
      formData.append("email", cvFormData.email);
      formData.append("phone", cvFormData.phone);
      formData.append("message", cvFormData.message);
      formData.append("cv", cvFormData.cv);

      const response = await fetch(
        `${API_BASE_URL}/api/careers/general-application`,
        {
          method: "POST",
          body: formData,
        },
      );

      const data = await response.json();
      if (data.success) {
        toast.success(
          "CV submitted successfully! We will contact you when suitable positions are available.",
        );
        setShowCVModal(false);
        setCvFormData({
          fullName: "",
          email: "",
          phone: "",
          message: "",
          cv: null,
        });
      } else {
        toast.error(data.error || "Failed to submit CV");
      }
    } catch (error) {
      console.error("Failed to submit CV:", error);
      toast.error("Failed to submit CV. Please try again.");
    } finally {
      setSubmittingCV(false);
    }
  };

  const handleCVFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const allowedTypes = [
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];
      if (!allowedTypes.includes(file.type)) {
        toast.error("Please upload only PDF or DOCX files");
        e.target.value = "";
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size must be less than 5MB");
        e.target.value = "";
        return;
      }
      setCvFormData((prev) => ({ ...prev, cv: file }));
    }
  };
  return (
    <div className="careers-page">
      {/* Hero Section */}
      <div className="careers-hero">
        <div className="hero-background">
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <h1 className="hero-title">
              Join Our <span className="gradient-text">Teaching Family</span>
            </h1>
            <p className="hero-subtitle">
              Shape young minds and build the future of education at Helio
              School. We're looking for passionate educators who believe in
              nurturing every child's potential.
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">15+</div>
                <div className="stat-label">Years of Excellence</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Happy Students</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">50+</div>
                <div className="stat-label">Dedicated Teachers</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Join Us Section */}
      <div className="why-join-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose Helio School?</h2>
            <p className="section-subtitle">
              Discover what makes our school a great place to grow your teaching
              career
            </p>
          </div>

          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="bi bi-heart-fill"></i>
              </div>
              <h3 className="benefit-title">Supportive Environment</h3>
              <p className="benefit-description">
                Work in a collaborative atmosphere where teachers support each
                other and grow together.
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="bi bi-graph-up-arrow"></i>
              </div>
              <h3 className="benefit-title">Professional Growth</h3>
              <p className="benefit-description">
                Continuous learning opportunities, workshops, and career
                advancement programs.
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="bi bi-award-fill"></i>
              </div>
              <h3 className="benefit-title">Recognition & Rewards</h3>
              <p className="benefit-description">
                Your dedication is valued and rewarded with competitive
                compensation and benefits.
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="bi bi-people-fill"></i>
              </div>
              <h3 className="benefit-title">Small Class Sizes</h3>
              <p className="benefit-description">
                Focus on individual student needs with manageable class sizes
                for effective teaching.
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="bi bi-laptop"></i>
              </div>
              <h3 className="benefit-title">Modern Resources</h3>
              <p className="benefit-description">
                Access to latest educational technology and teaching resources
                to enhance learning.
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="bi bi-shield-check"></i>
              </div>
              <h3 className="benefit-title">Job Security</h3>
              <p className="benefit-description">
                Stable employment with comprehensive benefits and long-term
                career prospects.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Current Openings Section */}
      <div className="openings-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Current Openings</h2>
            <p className="section-subtitle">
              {careers.length > 0
                ? "Join our team and make a difference in education"
                : "We're currently building our amazing team for the upcoming academic year"}
            </p>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3">Loading job openings...</p>
            </div>
          ) : error ? (
            <div className="alert alert-warning text-center">
              <i className="bi bi-exclamation-triangle me-2"></i>
              {error}
            </div>
          ) : careers.length === 0 ? (
            <div className="openings-notice">
              <div className="notice-icon">
                <i className="bi bi-info-circle-fill"></i>
              </div>
              <div className="notice-content">
                <h3>Recruitment Season Coming Soon!</h3>
                <p>
                  We'll be announcing new teaching positions for the 2024-2025
                  academic year. Stay tuned for exciting opportunities to join
                  our educational family.
                </p>
                <div className="notice-actions">
                  <button className="btn btn-primary">
                    <i className="bi bi-bell me-2"></i>
                    Get Notified
                  </button>
                  <button
                    className="btn btn-outline-primary"
                    onClick={() => setShowCVModal(true)}
                  >
                    <i className="bi bi-envelope me-2"></i>
                    Send Your CV
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="jobs-grid">
              {careers.map((career) => (
                <div key={career._id} className="job-card">
                  <div className="job-header">
                    <h3 className="job-title">{career.title}</h3>
                    <span className="job-department">{career.department}</span>
                  </div>
                  <div className="job-details">
                    <div className="job-detail">
                      <i className="bi bi-geo-alt"></i>
                      <span>{career.location}</span>
                    </div>
                    <div className="job-detail">
                      <i className="bi bi-briefcase"></i>
                      <span>{career.experience}</span>
                    </div>
                    <div className="job-detail">
                      <i className="bi bi-calendar-event"></i>
                      <span>Deadline: {formatDate(career.deadline)}</span>
                    </div>
                  </div>
                  <div className="job-description">
                    <p>{career.description.substring(0, 150)}...</p>
                  </div>
                  <div className="job-actions">
                    <Link
                      to={`/careers/${career._id}/apply`}
                      className="btn btn-primary"
                    >
                      <i className="bi bi-send me-2"></i>
                      Apply Now
                    </Link>
                    <button className="btn btn-outline-primary">
                      <i className="bi bi-eye me-2"></i>
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Application Process Section */}
      <div className="process-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Application Process</h2>
            <p className="section-subtitle">
              Simple steps to join our teaching community
            </p>
          </div>

          <div className="process-steps">
            <div className="step-item">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3 className="step-title">Submit Application</h3>
                <p className="step-description">
                  Send your CV and cover letter highlighting your teaching
                  experience and passion for education.
                </p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3 className="step-title">Initial Screening</h3>
                <p className="step-description">
                  Our HR team will review your application and contact qualified
                  candidates within 5-7 days.
                </p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3 className="step-title">Interview & Demo</h3>
                <p className="step-description">
                  Participate in an interview and conduct a short teaching
                  demonstration to showcase your skills.
                </p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3 className="step-title">Welcome Aboard</h3>
                <p className="step-description">
                  Join our orientation program and become part of the Helio
                  School teaching family!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="contact-section">
        <div className="container">
          <div className="contact-card">
            <div className="contact-content">
              <h2 className="contact-title">Ready to Make a Difference?</h2>
              <p className="contact-description">
                We'd love to hear from passionate educators who want to shape
                the future of learning.
              </p>
              <div className="contact-info">
                <div className="contact-item">
                  <i className="bi bi-envelope-fill"></i>
                  <span>careers@helioschool.edu.np</span>
                </div>
                <div className="contact-item">
                  <i className="bi bi-telephone-fill"></i>
                  <span>+977-1-234-5678</span>
                </div>
                <div className="contact-item">
                  <i className="bi bi-geo-alt-fill"></i>
                  <span>Kathmandu, Nepal</span>
                </div>
              </div>
            </div>
            <div className="contact-actions">
              <button className="btn btn-primary btn-lg">
                <i className="bi bi-send me-2"></i>
                Apply Now
              </button>
              <button className="btn btn-outline-light btn-lg">
                <i className="bi bi-chat-dots me-2"></i>
                Contact HR
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CV Submission Modal */}
      {showCVModal && (
        <div className="modal-overlay" onClick={() => setShowCVModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Submit Your CV</h3>
              <button
                className="btn-close"
                onClick={() => setShowCVModal(false)}
              >
                <i className="bi bi-x"></i>
              </button>
            </div>
            <form onSubmit={handleCVSubmit}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={cvFormData.fullName}
                    onChange={(e) =>
                      setCvFormData({ ...cvFormData, fullName: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    className="form-control"
                    value={cvFormData.email}
                    onChange={(e) =>
                      setCvFormData({ ...cvFormData, email: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Phone *</label>
                  <input
                    type="tel"
                    className="form-control"
                    value={cvFormData.phone}
                    onChange={(e) =>
                      setCvFormData({ ...cvFormData, phone: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={cvFormData.message}
                    onChange={(e) =>
                      setCvFormData({ ...cvFormData, message: e.target.value })
                    }
                    placeholder="Tell us about your interest in joining our team..."
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Upload CV *</label>
                  <input
                    type="file"
                    className="form-control"
                    accept=".pdf,.docx"
                    onChange={handleCVFileChange}
                    required
                  />
                  <div className="form-text">
                    Only PDF and DOCX files allowed. Max size: 5MB
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowCVModal(false)}
                  disabled={submittingCV}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submittingCV}
                >
                  {submittingCV ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-send me-2"></i>
                      Submit CV
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareersPage;
