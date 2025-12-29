import React, { useState, useEffect } from 'react';
import { getTestimonials } from '../services/testimonialApi';
import '../styles/Testimonials/TestimonialsPage.css';

const TestimonialsPage = () => {
  const [testimonials, setTestimonials] = useState([
    {
      _id: '1',
      name: 'Sarah Johnson',
      category: 'parent',
      message: 'Helio School has been absolutely wonderful for my daughter. The teachers are caring, dedicated, and truly understand how to nurture young minds. The Montessori approach has helped her develop independence and confidence.',
      rating: 5,
      createdAt: '2024-01-15'
    },
    {
      _id: '2', 
      name: 'Aarav Sharma',
      category: 'student',
      studentClass: 'UKG',
      message: 'I love coming to school every day! My teachers are so nice and help me learn new things. I especially love the art class and playing with my friends during break time.',
      rating: 5,
      createdAt: '2024-02-10'
    },
    {
      _id: '3',
      name: 'Priya Patel',
      category: 'alumni',
      graduationYear: '2020',
      message: 'Helio School gave me the perfect foundation for my academic journey. The values and learning methods I experienced there continue to guide me in my higher studies.',
      rating: 5,
      createdAt: '2024-01-20'
    },
    {
      _id: '4',
      name: 'Michael Chen',
      category: 'parent',
      message: 'The individual attention each child receives is remarkable. My son has flourished academically and socially since joining Helio School. Highly recommend to any parent.',
      rating: 5,
      createdAt: '2024-02-05'
    },
    {
      _id: '5',
      name: 'Anisha Thapa',
      category: 'student',
      studentClass: 'LKG',
      message: 'School is so much fun! I learned to read and write, and my teacher always helps me when I need it. I made lots of friends too!',
      rating: 5,
      createdAt: '2024-02-12'
    },
    {
      _id: '6',
      name: 'David Wilson',
      category: 'parent',
      message: 'The holistic approach to education at Helio School is exceptional. They focus not just on academics but on developing well-rounded individuals with strong moral values.',
      rating: 5,
      createdAt: '2024-01-28'
    },
    {
      _id: '7',
      name: 'Ravi Kumar',
      category: 'alumni',
      graduationYear: '2019',
      message: 'The skills and confidence I gained at Helio School have been invaluable throughout my educational journey. The teachers truly care about each student\'s success.',
      rating: 5,
      createdAt: '2024-01-18'
    },
    {
      _id: '8',
      name: 'Lisa Thompson',
      category: 'parent',
      message: 'Amazing school with dedicated staff. The communication between teachers and parents is excellent, and I always feel informed about my child\'s progress.',
      rating: 5,
      createdAt: '2024-02-08'
    }
  ]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadTestimonials();
  }, []);

  const loadTestimonials = async () => {
    try {
      setLoading(false);
      // Using static data instead of API call
    } catch (error) {
      console.error('Failed to load testimonials:', error);
    }
  };

  const filteredTestimonials = testimonials
    .filter(t => filter === 'all' || t.category === filter)
    .filter(t => 
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.message.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const getStarRating = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i 
        key={i} 
        className={`bi bi-star${i < rating ? '-fill' : ''}`}
        style={{ color: i < rating ? '#ffd700' : '#e0e0e0' }}
      />
    ));
  };

  const getCategoryStats = () => {
    const stats = testimonials.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + 1;
      return acc;
    }, {});
    return stats;
  };

  const stats = getCategoryStats();

  if (loading) {
    return (
      <div className="testimonials-loading">
        <div className="spinner-border text-primary" />
        <p>Loading testimonials...</p>
      </div>
    );
  }

  return (
    <div className="testimonials-page">
      {/* Hero Section */}
      <div className="testimonials-hero">
        <div className="hero-background">
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <h1 className="hero-title">
              What Our <span className="gradient-text">Community</span> Says
            </h1>
            <p className="hero-subtitle">
              Discover the experiences and stories from our amazing school family
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">{testimonials.length}</div>
                <div className="stat-label">Total Reviews</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{stats.parent || 0}</div>
                <div className="stat-label">Parent Reviews</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{stats.student || 0}</div>
                <div className="stat-label">Student Reviews</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Search and Filters */}
        <div className="testimonials-controls">
          <div className="search-box">
            <i className="bi bi-search"></i>
            <input
              type="text"
              placeholder="Search testimonials..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="testimonials-filters">
            <button 
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              <i className="bi bi-grid me-2"></i>
              All ({testimonials.length})
            </button>
            <button 
              className={`filter-btn ${filter === 'parent' ? 'active' : ''}`}
              onClick={() => setFilter('parent')}
            >
              <i className="bi bi-people me-2"></i>
              Parents ({stats.parent || 0})
            </button>
            <button 
              className={`filter-btn ${filter === 'student' ? 'active' : ''}`}
              onClick={() => setFilter('student')}
            >
              <i className="bi bi-mortarboard me-2"></i>
              Students ({stats.student || 0})
            </button>
            <button 
              className={`filter-btn ${filter === 'alumni' ? 'active' : ''}`}
              onClick={() => setFilter('alumni')}
            >
              <i className="bi bi-award me-2"></i>
              Alumni ({stats.alumni || 0})
            </button>
          </div>
        </div>

        {/* Results Count */}
        <div className="results-info">
          <p>Showing {filteredTestimonials.length} of {testimonials.length} testimonials</p>
        </div>

        {/* Testimonials Grid */}
        <div className="testimonials-grid">
          {filteredTestimonials.map((testimonial, index) => (
            <div 
              key={testimonial._id} 
              className="testimonial-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="testimonial-header">
                <div className="testimonial-avatar">
                  <img 
                    src={testimonial.image || `https://ui-avatars.com/api/?name=${testimonial.name}&background=667eea&color=fff&size=80`}
                    alt={testimonial.name}
                  />
                  <div className="category-badge">
                    {testimonial.category === 'parent' && <i className="bi bi-people"></i>}
                    {testimonial.category === 'student' && <i className="bi bi-mortarboard"></i>}
                    {testimonial.category === 'alumni' && <i className="bi bi-award"></i>}
                  </div>
                </div>
                <div className="testimonial-info">
                  <h3 className="testimonial-name">{testimonial.name}</h3>
                  <p className="testimonial-role">
                    {testimonial.category === 'parent' && 'Parent'}
                    {testimonial.category === 'student' && `Student, ${testimonial.studentClass || 'Current'}`}
                    {testimonial.category === 'alumni' && `Alumni, Class of ${testimonial.graduationYear || 'N/A'}`}
                  </p>
                  <div className="testimonial-rating">
                    {getStarRating(testimonial.rating || 5)}
                    <span className="rating-text">({testimonial.rating || 5}/5)</span>
                  </div>
                </div>
              </div>
              
              <div className="testimonial-content">
                <div className="quote-icon">
                  <i className="bi bi-quote" />
                </div>
                <p className="testimonial-text">{testimonial.message}</p>
              </div>
              
              <div className="testimonial-footer">
                <span className="testimonial-date">
                  <i className="bi bi-calendar3 me-1"></i>
                  {new Date(testimonial.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
                <div className="testimonial-actions">
                  <button className="action-btn" title="Helpful">
                    <i className="bi bi-hand-thumbs-up"></i>
                  </button>
                  <button className="action-btn" title="Share">
                    <i className="bi bi-share"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTestimonials.length === 0 && (
          <div className="no-testimonials">
            <div className="no-results-icon">
              <i className="bi bi-search" />
            </div>
            <h3>No testimonials found</h3>
            <p>
              {searchTerm 
                ? `No results found for "${searchTerm}". Try adjusting your search.`
                : 'No testimonials available for this category.'}
            </p>
            {searchTerm && (
              <button 
                className="btn btn-primary"
                onClick={() => setSearchTerm('')}
              >
                Clear Search
              </button>
            )}
          </div>
        )}

        {/* Call to Action */}
        <div className="testimonials-cta">
          <div className="cta-content">
            <h2>Share Your Experience</h2>
            <p>Have a story to tell? We'd love to hear about your journey with Helio School.</p>
            <button className="btn btn-primary btn-lg">
              <i className="bi bi-plus-circle me-2"></i>
              Write a Review
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsPage;