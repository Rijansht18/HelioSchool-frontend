import React, { useState } from "react";
import "../../styles/Testimonials/TestimonialForm.css";

const TestimonialForm = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    childName: "",
    childGrade: "",
    relationship: "parent",
    rating: 5,
    title: "",
    testimonial: "",
    agreeToTerms: false,
    allowSharing: true,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const childGrades = [
    "Playgroup",
    "Nursery",
    "Junior KG",
    "Senior KG",
  ];

  const relationships = [
    { id: "parent", label: "Parent", icon: "bi-person" },
    { id: "guardian", label: "Guardian", icon: "bi-person-badge" },
    { id: "grandparent", label: "Grandparent", icon: "bi-person-heart" },
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleRatingClick = (rating) => {
    setFormData(prev => ({ ...prev, rating }));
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
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }
    if (!formData.childName.trim()) newErrors.childName = "Child's name is required";
    if (!formData.childGrade) newErrors.childGrade = "Please select child's grade";
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.testimonial.trim()) newErrors.testimonial = "Testimonial is required";
    if (formData.testimonial.trim().length < 50) newErrors.testimonial = "Testimonial must be at least 50 characters";
    if (!formData.agreeToTerms) newErrors.agreeToTerms = "You must agree to the terms";
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // Scroll to first error
      const firstError = Object.keys(validationErrors)[0];
      document.querySelector(`[name="${firstError}"]`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Submit to parent component
      if (onSubmit) {
        onSubmit(formData);
      }
      
      setSubmitSuccess(true);
      
      // Reset form after 2 seconds and close modal
      setTimeout(() => {
        setFormData({
          name: "",
          email: "",
          phone: "",
          childName: "",
          childGrade: "",
          relationship: "parent",
          rating: 5,
          title: "",
          testimonial: "",
          agreeToTerms: false,
          allowSharing: true,
        });
        setErrors({});
        setSubmitSuccess(false);
        onClose();
      }, 2000);
      
    } catch (error) {
      setErrors({ submit: "Failed to submit testimonial. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
    }
  };

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, index) => (
      <button
        key={index}
        type="button"
        className={`star-btn ${index < formData.rating ? 'active' : ''}`}
        onClick={() => handleRatingClick(index + 1)}
        disabled={isSubmitting}
      >
        <i className={`bi ${index < formData.rating ? 'bi-star-fill' : 'bi-star'}`}></i>
      </button>
    ));
  };

  if (!isOpen) return null;

  return (
    <div className="testimonial-form-modal">
      <div className="modal-overlay" onClick={handleClose}></div>
      
      <div className="modal-content">
        

        <div className="modal-body">
          {submitSuccess ? (
            <div className="success-message">
              <div className="success-icon">
                <i className="bi bi-check-circle-fill"></i>
              </div>
              <h3>Thank You!</h3>
              <p>Your testimonial has been submitted successfully.</p>
              <p className="success-note">
                Our team will review it before publishing. You'll receive a confirmation email shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="testimonial-form">
              {/* Progress Steps */}
              <div className="form-progress">
                <div className="progress-steps">
                  <div className="step active">
                    <div className="step-number">1</div>
                    <div className="step-label">Your Details</div>
                  </div>
                  <div className="step-divider"></div>
                  <div className="step">
                    <div className="step-number">2</div>
                    <div className="step-label">Child's Info</div>
                  </div>
                  <div className="step-divider"></div>
                  <div className="step">
                    <div className="step-number">3</div>
                    <div className="step-label">Experience</div>
                  </div>
                </div>
              </div>

              {/* Personal Information Section */}
              <div className="form-section">
                <h4 className="section-title">
                  <i className="bi bi-person-circle me-2"></i>
                  Your Information
                </h4>
                
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label required">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                      placeholder="Enter your full name"
                      disabled={isSubmitting}
                    />
                    {errors.name && (
                      <div className="invalid-feedback">{errors.name}</div>
                    )}
                  </div>
                  
                  <div className="col-md-6 mb-3">
                    <label className="form-label required">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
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
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                      placeholder="98XXXXXXXX"
                      disabled={isSubmitting}
                    />
                    {errors.phone && (
                      <div className="invalid-feedback">{errors.phone}</div>
                    )}
                  </div>
                  
                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Your Relationship
                    </label>
                    <div className="relationship-buttons">
                      {relationships.map((rel) => (
                        <button
                          key={rel.id}
                          type="button"
                          className={`relationship-btn ${formData.relationship === rel.id ? 'active' : ''}`}
                          onClick={() => setFormData(prev => ({ ...prev, relationship: rel.id }))}
                          disabled={isSubmitting}
                        >
                          <i className={`${rel.icon} me-2`}></i>
                          {rel.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Child Information Section */}
              <div className="form-section">
                <h4 className="section-title">
                  <i className="bi bi-people-circle me-2"></i>
                  Child's Information
                </h4>
                
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label required">
                      Child's Name
                    </label>
                    <input
                      type="text"
                      name="childName"
                      value={formData.childName}
                      onChange={handleChange}
                      className={`form-control ${errors.childName ? 'is-invalid' : ''}`}
                      placeholder="Enter child's name"
                      disabled={isSubmitting}
                    />
                    {errors.childName && (
                      <div className="invalid-feedback">{errors.childName}</div>
                    )}
                  </div>
                  
                  <div className="col-md-6 mb-3">
                    <label className="form-label required">
                      Current Grade
                    </label>
                    <select
                      name="childGrade"
                      value={formData.childGrade}
                      onChange={handleChange}
                      className={`form-select ${errors.childGrade ? 'is-invalid' : ''}`}
                      disabled={isSubmitting}
                    >
                      <option value="">Select grade</option>
                      {childGrades.map((grade) => (
                        <option key={grade} value={grade}>{grade}</option>
                      ))}
                    </select>
                    {errors.childGrade && (
                      <div className="invalid-feedback">{errors.childGrade}</div>
                    )}
                  </div>
                </div>
              </div>

              {/* Rating Section */}
              <div className="form-section">
                <h4 className="section-title">
                  <i className="bi bi-star-fill me-2"></i>
                  Overall Rating
                </h4>
                
                <div className="rating-section">
                  <div className="rating-display">
                    <div className="stars-container">
                      {renderStars()}
                    </div>
                    <div className="rating-text">
                      {formData.rating === 5 ? "Excellent" : 
                       formData.rating === 4 ? "Good" : 
                       formData.rating === 3 ? "Average" : 
                       formData.rating === 2 ? "Poor" : "Very Poor"}
                    </div>
                  </div>
                </div>
              </div>

              {/* Testimonial Section */}
              <div className="form-section">
                <h4 className="section-title">
                  <i className="bi bi-pencil-square me-2"></i>
                  Share Your Experience
                </h4>
                
                <div className="mb-3">
                  <label className="form-label required">
                    Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                    placeholder="Brief title of your experience"
                    disabled={isSubmitting}
                  />
                  {errors.title && (
                    <div className="invalid-feedback">{errors.title}</div>
                  )}
                </div>
                
                <div className="mb-3">
                  <label className="form-label required">
                    Your Testimonial
                  </label>
                  <textarea
                    name="testimonial"
                    value={formData.testimonial}
                    onChange={handleChange}
                    className={`form-control ${errors.testimonial ? 'is-invalid' : ''}`}
                    placeholder="Share your experience with Helio School. What do you love most? How has it impacted your child?"
                    rows="6"
                    disabled={isSubmitting}
                  />
                  {errors.testimonial && (
                    <div className="invalid-feedback">{errors.testimonial}</div>
                  )}
                  <div className="character-count">
                    {formData.testimonial.length} characters
                    {formData.testimonial.length < 50 && (
                      <span className="count-warning">
                        (minimum 50 characters required)
                      </span>
                    )}
                  </div>
                </div>

                {/* Tips */}
                <div className="form-tips">
                  <div className="tip-header">
                    <i className="bi bi-lightbulb me-2"></i>
                    Tips for a great testimonial:
                  </div>
                  <ul className="tip-list">
                    <li>Be specific about what you appreciate</li>
                    <li>Share a personal story or example</li>
                    <li>Mention how your child has grown or improved</li>
                    <li>Highlight unique aspects of the school</li>
                  </ul>
                </div>
              </div>

              {/* Terms and Conditions */}
              <div className="form-section">
                <div className="mb-3">
                  <div className="form-check">
                    <input
                      type="checkbox"
                      name="agreeToTerms"
                      id="agreeToTerms"
                      checked={formData.agreeToTerms}
                      onChange={handleChange}
                      className={`form-check-input ${errors.agreeToTerms ? 'is-invalid' : ''}`}
                      disabled={isSubmitting}
                    />
                    <label className="form-check-label" htmlFor="agreeToTerms">
                      I agree to the <button type="button" className="terms-link">Terms and Conditions</button> and confirm that this testimonial is based on my genuine experience.
                    </label>
                  </div>
                  {errors.agreeToTerms && (
                    <div className="invalid-feedback d-block">{errors.agreeToTerms}</div>
                  )}
                </div>
                
                <div className="mb-3">
                  <div className="form-check">
                    <input
                      type="checkbox"
                      name="allowSharing"
                      id="allowSharing"
                      checked={formData.allowSharing}
                      onChange={handleChange}
                      className="form-check-input"
                      disabled={isSubmitting}
                    />
                    <label className="form-check-label" htmlFor="allowSharing">
                      I give permission to Helio School to share my testimonial on their website and marketing materials.
                    </label>
                  </div>
                </div>
              </div>

              {/* Submit Error */}
              {errors.submit && (
                <div className="alert alert-danger" role="alert">
                  <i className="bi bi-exclamation-triangle me-2"></i>
                  {errors.submit}
                </div>
              )}

              {/* Action Buttons */}
              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={handleClose}
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-send me-2"></i>
                      Submit Testimonial
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer Note */}
        {!submitSuccess && (
          <div className="modal-footer">
            <div className="footer-note">
              <i className="bi bi-shield-check me-2"></i>
              Your information is secure and will only be used for testimonial purposes.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TestimonialForm;