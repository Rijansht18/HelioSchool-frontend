import React, { useState, useEffect } from "react";
import { getTestimonials } from "../../services/testimonialApi";
import "../../styles/Testimonials/TestimonialsDisplay.css";

const TestimonialsDisplay = ({ limit = 10 }) => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        setLoading(true);
        const response = await getTestimonials(limit);
        setTestimonials(response.data || []);
      } catch (err) {
        console.error("Error fetching testimonials:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, [limit]);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`bi ${i < rating ? "bi-star-fill" : "bi-star"}`}
      ></i>
    ));
  };

  if (loading) {
    return (
      <div className="testimonials-loading">
        <p>Loading testimonials...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="testimonials-error">
        <p>Unable to load testimonials. Please try again later.</p>
      </div>
    );
  }

  if (testimonials.length === 0) {
    return (
      <div className="testimonials-empty">
        <p>No testimonials available at this time.</p>
      </div>
    );
  }

  return (
    <div className="testimonials-display">
      <div className="testimonials-container">
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial._id} className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-rating">
                  {renderStars(testimonial.rating)}
                </div>
                <div className="testimonial-relationship">
                  {testimonial.relationship}
                </div>
              </div>
              
              <div className="testimonial-content">
                <p className="testimonial-text">"{testimonial.testimonial}"</p>
              </div>

              <div className="testimonial-footer">
                <div className="testimonial-author">
                  <div className="author-name">{testimonial.fullName}</div>
                  <div className="author-details">
                    <span className="child-name">Parent of {testimonial.childName}</span>
                    {testimonial.grade && (
                      <span className="child-grade">• {testimonial.grade}</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="testimonial-quote-icon">
                <i className="bi bi-quote"></i>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialsDisplay;

