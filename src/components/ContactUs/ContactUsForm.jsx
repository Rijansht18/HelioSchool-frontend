import React, { useState } from "react";
import "../../styles/Contact/ContactForm.css";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    subscribe: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const contactSubjects = [
    "General Inquiry",
    "Admission Process",
    "Curriculum Information",
    "School Tour Request",
    "Teacher/Staff Inquiry",
    "Facility Information",
    "Event Information",
    "Partnership Opportunity",
    "Other",
  ];

  const schoolInfo = {
    address: "123 Education Lane, Kathmandu 44600, Nepal",
    phone: "+977-1-1234567",
    email: "info@helioschool.edu.np",
    hours: "Sunday - Friday: 8:00 AM - 5:00 PM",
    emergency: "+977-9801234567",
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\D/g, ""))) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }
    if (!formData.subject) newErrors.subject = "Please select a subject";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    if (formData.message.trim().length < 20)
      newErrors.message = "Message must be at least 20 characters";

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstError = Object.keys(validationErrors)[0];
      document.querySelector(`[name="${firstError}"]`)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Here you would typically send to your API
      console.log("Form submitted:", formData);

      setSubmitSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        subscribe: false,
      });

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    } catch (error) {
      setErrors({ submit: "Failed to send message. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickSubject = (subject) => {
    setFormData((prev) => ({ ...prev, subject }));
    if (errors.subject) {
      setErrors((prev) => ({ ...prev, subject: "" }));
    }
  };

  return (
    <div className="contact-form-section">
      <div className="container">
        <div className="row">
          {/* Left Column - Contact Information */}
          <div className="col-lg-4">
            <div className="contact-info-card">
              <div className="info-header">
                <h3 className="info-title">
                  <i className="bi bi-geo-alt me-2"></i>
                  Get in Touch
                </h3>
                <p className="info-subtitle">
                  We'd love to hear from you. Reach out to us through any of
                  these channels.
                </p>
              </div>

              <div className="info-items">
                {/* Address */}
                <div className="info-item">
                  <div className="info-icon">
                    <i className="bi bi-geo-alt-fill"></i>
                  </div>
                  <div className="info-content">
                    <h6 className="info-label">Our Address</h6>
                    <p className="info-text">{schoolInfo.address}</p>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(
                        schoolInfo.address
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="info-link"
                    >
                      <i className="bi bi-arrow-right-circle me-1"></i>
                      Get Directions
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="info-item">
                  <div className="info-icon">
                    <i className="bi bi-telephone-fill"></i>
                  </div>
                  <div className="info-content">
                    <h6 className="info-label">Phone Number</h6>
                    <p className="info-text">{schoolInfo.phone}</p>
                    <div className="contact-numbers">
                      <a href={`tel:${schoolInfo.phone}`} className="info-link">
                        <i className="bi bi-telephone-outbound me-1"></i>
                        Call Now
                      </a>
                      <span className="divider">|</span>
                      <a
                        href={`tel:${schoolInfo.emergency}`}
                        className="info-link emergency"
                      >
                        <i className="bi bi-exclamation-triangle me-1"></i>
                        Emergency
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="info-item">
                  <div className="info-icon">
                    <i className="bi bi-envelope-fill"></i>
                  </div>
                  <div className="info-content">
                    <h6 className="info-label">Email Address</h6>
                    <p className="info-text">{schoolInfo.email}</p>
                    <a
                      href={`mailto:${schoolInfo.email}`}
                      className="info-link"
                    >
                      <i className="bi bi-envelope-paper me-1"></i>
                      Send Email
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="info-item">
                  <div className="info-icon">
                    <i className="bi bi-clock-fill"></i>
                  </div>
                  <div className="info-content">
                    <h6 className="info-label">Office Hours</h6>
                    <p className="info-text">{schoolInfo.hours}</p>
                    <p className="info-note">
                      <i className="bi bi-info-circle me-1"></i>
                      Closed on Saturdays & Public Holidays
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="quick-links">
                <h6 className="links-title">
                  <i className="bi bi-lightning-charge me-2"></i>
                  Quick Actions
                </h6>
                <div className="link-buttons">
                  <a href="/admission" className="link-btn">
                    <i className="bi bi-mortarboard me-2"></i>
                    Admission Form
                  </a>
                  <a href="/parents" className="link-btn">
                    <i className="bi bi-chat-heart me-2"></i>
                    View Testimonials
                  </a>
                  <a href="/calendar" className="link-btn">
                    <i className="bi bi-calendar-event me-2"></i>
                    School Calendar
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="col-lg-8">
            <div className="contact-form-card">
              <div className="form-header">
                <h2 className="form-title">
                  <i className="bi bi-chat-left-text me-2"></i>
                  Send Us a Message
                </h2>
                <p className="form-subtitle">
                  Fill out the form below, and our team will get back to you
                  within 24 hours.
                </p>
              </div>

              {submitSuccess && (
                <div className="success-message alert alert-success">
                  <i className="bi bi-check-circle-fill me-2"></i>
                  <div>
                    <strong>Message Sent Successfully!</strong>
                    <p className="mb-0">
                      Thank you for contacting Helio School. We'll get back to
                      you soon.
                    </p>
                  </div>
                </div>
              )}

              {errors.submit && (
                <div className="error-message alert alert-danger">
                  <i className="bi bi-exclamation-triangle-fill me-2"></i>
                  {errors.submit}
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                {/* Quick Subject Selection */}
                <div className="quick-subjects mb-4">
                  <label className="form-label">Quick Select Subject</label>
                  <div className="subject-tags">
                    {contactSubjects.slice(0, 5).map((subject) => (
                      <button
                        key={subject}
                        type="button"
                        className={`subject-tag ${
                          formData.subject === subject ? "active" : ""
                        }`}
                        onClick={() => handleQuickSubject(subject)}
                      >
                        {subject}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Personal Information */}
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label required">
                      <i className="bi bi-person me-1"></i>
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`form-control ${errors.name ? "is-invalid" : ""}`}
                      placeholder="Enter your full name"
                      disabled={isSubmitting}
                    />
                    {errors.name && (
                      <div className="invalid-feedback">{errors.name}</div>
                    )}
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label required">
                      <i className="bi bi-envelope me-1"></i>
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`form-control ${errors.email ? "is-invalid" : ""}`}
                      placeholder="Enter your email"
                      disabled={isSubmitting}
                    />
                    {errors.email && (
                      <div className="invalid-feedback">{errors.email}</div>
                    )}
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label required">
                      <i className="bi bi-phone me-1"></i>
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                      placeholder="98XXXXXXXX"
                      disabled={isSubmitting}
                    />
                    {errors.phone && (
                      <div className="invalid-feedback">{errors.phone}</div>
                    )}
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label required">
                      <i className="bi bi-card-heading me-1"></i>
                      Subject
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`form-select ${errors.subject ? "is-invalid" : ""}`}
                      disabled={isSubmitting}
                    >
                      <option value="">Select a subject</option>
                      {contactSubjects.map((subject) => (
                        <option key={subject} value={subject}>
                          {subject}
                        </option>
                      ))}
                    </select>
                    {errors.subject && (
                      <div className="invalid-feedback">{errors.subject}</div>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div className="mb-4">
                  <label className="form-label required">
                    <i className="bi bi-chat-left-text me-1"></i>
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className={`form-control ${errors.message ? "is-invalid" : ""}`}
                    placeholder="Please describe your inquiry in detail..."
                    rows="6"
                    disabled={isSubmitting}
                  />
                  {errors.message && (
                    <div className="invalid-feedback">{errors.message}</div>
                  )}
                  <div className="character-count">
                    {formData.message.length} characters
                    {formData.message.length < 20 && (
                      <span className="count-warning">
                        (minimum 20 characters required)
                      </span>
                    )}
                  </div>
                </div>

                {/* Newsletter Subscription */}
                <div className="mb-4">
                  <div className="form-check">
                    <input
                      type="checkbox"
                      name="subscribe"
                      id="subscribe"
                      checked={formData.subscribe}
                      onChange={handleChange}
                      className="form-check-input"
                      disabled={isSubmitting}
                    />
                    <label className="form-check-label" htmlFor="subscribe">
                      Subscribe to our newsletter for updates, events, and
                      Montessori education tips.
                    </label>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="form-actions">
                  <button
                    type="submit"
                    className="btn btn-primary submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        Sending...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-send me-2"></i>
                        Send Message
                      </>
                    )}
                  </button>
                  <p className="response-time">
                    <i className="bi bi-clock-history me-1"></i>
                    Typical response time: Within 24 hours
                  </p>
                </div>
              </form>

              {/* Additional Info */}
              <div className="additional-info">
                <div className="info-box">
                  <i className="bi bi-shield-check info-icon"></i>
                  <div>
                    <h6>Privacy Protected</h6>
                    <p>Your information is secure and confidential</p>
                  </div>
                </div>
                <div className="info-box">
                  <i className="bi bi-chat-dots info-icon"></i>
                  <div>
                    <h6>Live Chat Available</h6>
                    <p>
                      Chat with our team{" "}
                      <a href="/chat" className="chat-link">
                        here
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;