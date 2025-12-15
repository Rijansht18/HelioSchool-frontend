import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/Testimonials/TestimonialsPage.css";
import TestimonialForm from "./TestimonialForm";

const TestimonialsPage = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleSubmitTestimonial = (formData) => {
    console.log("Submitted testimonial:", formData);
    // Send to your API here
  };

  const testimonialFilters = [
    { id: "all", name: "All Testimonials", count: 18 },
    { id: "montessori", name: "Montessori", count: 6 },
    { id: "academic", name: "Academic Excellence", count: 5 },
    { id: "teachers", name: "Teachers", count: 4 },
    { id: "facilities", name: "Facilities", count: 3 },
  ];

  const testimonials = [
    {
      id: 1,
      text: "I am amazed at the growth my son has shown since joining Helio School. The Montessori approach really makes learning enjoyable for him. The teachers are caring and professional, creating a nurturing environment where children thrive.",
      author: "Ram Shrestha",
      designation: "Parent of Aarav (Grade 2)",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      rating: 5,
      location: "Kathmandu",
      category: "montessori",
      date: "2024-01-15",
    },
    {
      id: 2,
      text: "Helio School has been a wonderful choice for our daughter. The individualized attention and hands-on learning approach have helped her develop confidence and independence. She looks forward to going to school every day!",
      author: "Sunita Sharma",
      designation: "Parent of Priya (Senior KG)",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      rating: 5,
      location: "Bhaktapur",
      category: "montessori",
      date: "2024-01-10",
    },
    {
      id: 3,
      text: "The school's emphasis on character development alongside academics is impressive. My twins have not only excelled academically but have also developed strong moral values and social skills. The Montessori environment truly works!",
      author: "Dr. Prakash Adhikari",
      designation: "Parent of Rohan & Rhea (Grade 1)",
      avatar: "https://randomuser.me/api/portraits/men/45.jpg",
      rating: 5,
      location: "Lalitpur",
      category: "academic",
      date: "2024-01-05",
    },
    {
      id: 4,
      text: "As an educator myself, I appreciate Helio School's commitment to holistic education. The teachers are well-trained in Montessori methodology, and the facilities are excellent. My daughter's creativity and critical thinking skills have flourished here.",
      author: "Maya Gurung",
      designation: "Teacher & Parent of Tenzin (Grade 3)",
      avatar: "https://randomuser.me/api/portraits/women/33.jpg",
      rating: 5,
      location: "Kathmandu",
      category: "teachers",
      date: "2023-12-20",
    },
    {
      id: 5,
      text: "The school's focus on environmental awareness and sustainability is commendable. My son has developed a deep appreciation for nature and responsibility towards the environment. The outdoor learning programs are fantastic!",
      author: "Bijay Tamang",
      designation: "Parent of Suman (Grade 4)",
      avatar: "https://randomuser.me/api/portraits/men/55.jpg",
      rating: 5,
      location: "Thimi",
      category: "facilities",
      date: "2023-12-15",
    },
    {
      id: 6,
      text: "Helio School's multilingual approach has been perfect for our family. Our daughter is confident in Nepali, English, and is even learning basic Mandarin. The cultural diversity celebration events are always enriching for the whole family.",
      author: "Kamala Rai",
      designation: "Parent of Anisha (Grade 5)",
      avatar: "https://randomuser.me/api/portraits/women/22.jpg",
      rating: 5,
      location: "Kathmandu",
      category: "academic",
      date: "2023-12-10",
    },
    {
      id: 7,
      text: "The communication between school and parents is exceptional. Regular updates, parent-teacher meetings, and the school app keep us informed about our child's progress. We feel truly involved in our child's education.",
      author: "Rajesh Kumar",
      designation: "Parent of Dev (Junior KG)",
      avatar: "https://randomuser.me/api/portraits/men/67.jpg",
      rating: 5,
      location: "Patan",
      category: "teachers",
      date: "2023-12-05",
    },
    {
      id: 8,
      text: "My son's transformation from a shy child to a confident speaker is remarkable. The school's emphasis on public speaking and presentations has worked wonders. The annual day performances are truly professional!",
      author: "Sita Thapa",
      designation: "Parent of Samir (Grade 4)",
      avatar: "https://randomuser.me/api/portraits/women/56.jpg",
      rating: 5,
      location: "Kathmandu",
      category: "academic",
      date: "2023-11-30",
    },
    {
      id: 9,
      text: "The sports facilities and coaching are outstanding. My daughter has developed a love for basketball and has won several inter-school competitions. The balance between academics and sports is perfectly maintained.",
      author: "Anil Bhandari",
      designation: "Parent of Sneha (Grade 5)",
      avatar: "https://randomuser.me/api/portraits/men/78.jpg",
      rating: 5,
      location: "Bhaktapur",
      category: "facilities",
      date: "2023-11-25",
    },
  ];

  const filteredTestimonials =
    activeFilter === "all"
      ? testimonials
      : testimonials.filter(
          (testimonial) => testimonial.category === activeFilter
        );

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <i
        key={index}
        className={`bi ${index < rating ? "bi-star-fill" : "bi-star"} star`}
      ></i>
    ));
  };

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  return (
    <div className="testimonials-page">
      {/* Page Header */}
      <div className="testimonials-page-header">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="page-title-section">
                <h1 className="page-title">
                  <i className="bi bi-chat-heart me-3"></i>
                  Parent Testimonials
                </h1>
                <p className="page-subtitle">
                  Hear directly from our parents about their experiences and the
                  transformative journey their children have had at Helio
                  School.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              {/* Stats */}
              <div className="header-stats">
                <div className="stat-item">
                  <div className="stat-number">4.9/5</div>
                  <div className="stat-label">Average Rating</div>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <div className="stat-number">98%</div>
                  <div className="stat-label">Parent Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="testimonials-main">
        <div className="container">
          {/* Filter Bar */}
          <div className="filter-bar mb-5">
            <div className="filter-tags">
              {testimonialFilters.map((filter) => (
                <button
                  key={filter.id}
                  className={`filter-tag ${
                    activeFilter === filter.id ? "active" : ""
                  }`}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.name}
                  <span className="filter-count">{filter.count}</span>
                </button>
              ))}
            </div>
          </div>

          {/* All Testimonials Grid */}
          <div className="all-testimonials">
            <div className="section-header mb-4">
              <h2 className="section-title">
                <i className="bi bi-chat-square-text me-3"></i>
                Parent Testimonials
              </h2>
              <div className="results-count">
                Showing {filteredTestimonials.length} of {testimonials.length}{" "}
                testimonials
              </div>
            </div>

            {filteredTestimonials.length > 0 ? (
              <div className="testimonials-grid">
                {filteredTestimonials.map((testimonial) => (
                  <div key={testimonial.id} className="testimonial-card">
                    <div className="testimonial-header">
                      <div className="rating">
                        {renderStars(testimonial.rating)}
                      </div>
                      <div className="testimonial-date">
                        <i className="bi bi-calendar me-1"></i>
                        {formatDate(testimonial.date)}
                      </div>
                    </div>

                    <div className="testimonial-content">
                      <p className="testimonial-text">"{testimonial.text}"</p>
                    </div>

                    <div className="testimonial-footer">
                      <div className="author-info">
                        <div className="author-avatar">
                          <img
                            src={testimonial.avatar}
                            alt={testimonial.author}
                            onError={(e) => {
                              e.target.src = `https://ui-avatars.com/api/?name=${testimonial.author}&background=007bff&color=fff&size=80`;
                            }}
                          />
                        </div>
                        <div>
                          <h6 className="author-name">{testimonial.author}</h6>
                          <p className="author-designation">
                            {testimonial.designation}
                          </p>
                          <div className="testimonial-meta">
                            <span className="location">
                              <i className="bi bi-geo-alt me-1"></i>
                              {testimonial.location}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-results">
                <i className="bi bi-chat-square-text no-results-icon"></i>
                <h4>No testimonials found</h4>
                <p>
                  Try selecting a different category to see more testimonials.
                </p>
                <button
                  className="btn btn-primary"
                  onClick={() => setActiveFilter("all")}
                >
                  Show All Testimonials
                </button>
              </div>
            )}
          </div>
          {/* Share Your Story CTA */}
          <div className="share-story-cta mt-5">
            <div className="cta-card">
              <div className="row align-items-center">
                <div className="col-lg-8">
                  <h3 className="cta-title">Share Your Story</h3>
                  <p className="cta-text">
                    Are you a Helio School parent? We'd love to hear about your
                    experience and how our school has impacted your child's
                    growth and development.
                  </p>
                </div>
                <div className="col-lg-4 text-lg-end">
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={() => setIsFormOpen(true)}
                  >
                    <i className="bi bi-pencil-square me-2"></i>
                    Submit Your Testimonial
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <TestimonialForm
                    isOpen={isFormOpen}
                    onClose={() => setIsFormOpen(false)}
                    onSubmit={handleSubmitTestimonial}
                  />
    </div>
  );
};

export default TestimonialsPage;
