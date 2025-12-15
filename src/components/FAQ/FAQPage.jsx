import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/FAQ/FAQPage.css";

const FAQPage = () => {
  const [activeIndex, setActiveIndex] = useState(-1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const faqCategories = [
    { id: "all", name: "All Questions", icon: "bi-grid" },
    { id: "admission", name: "Admission", icon: "bi-door-open" },
    { id: "academic", name: "Academic", icon: "bi-book" },
    { id: "facilities", name: "Facilities", icon: "bi-building" },
    { id: "fees", name: "Fees & Payments", icon: "bi-credit-card" },
    { id: "safety", name: "Safety", icon: "bi-shield-check" },
    { id: "transport", name: "Transport", icon: "bi-truck" },
    { id: "activities", name: "Activities", icon: "bi-activity" },
    { id: "curriculum", name: "Curriculum", icon: "bi-journal-text" },
    { id: "parents", name: "Parents", icon: "bi-people" },
    { id: "technology", name: "Technology", icon: "bi-laptop" },
    { id: "health", name: "Health", icon: "bi-heart" },
  ];

  const faqs = [
    {
      id: 1,
      question: "What age groups does Helio School serve?",
      answer: "We serve children from 1.5 to 13.5 years old, covering Pre-Primary (Playgroup to Junior KG), Basic Level (Senior KG to Grade 5), and Secondary Level (Grade 6 to Grade 8). Our Montessori approach adapts to each developmental stage.",
      category: "academic",
      popular: true
    },
    {
      id: 2,
      question: "What makes Helio School's education approach unique?",
      answer: "Our school follows the Montessori method combined with modern educational practices. We focus on child-centered learning, hands-on activities, and developing independence, creativity, and critical thinking skills in a nurturing environment.",
      category: "academic",
      popular: true
    },
    {
      id: 3,
      question: "What are the admission requirements and process?",
      answer: "Admission is open year-round based on availability. Requirements include completed application form, birth certificate, medical records, and previous academic records (for older children). We also conduct an interaction session to understand your child's needs.",
      category: "admission"
    },
    {
      id: 4,
      question: "What facilities and resources does the school provide?",
      answer: "Our facilities include modern classrooms, science labs, computer lab, library, art room, music room, playground, cafeteria, and transportation service. We also provide all learning materials and have qualified, trained teachers.",
      category: "facilities"
    },
    {
      id: 5,
      question: "How do you ensure the safety and well-being of students?",
      answer: "We maintain strict safety protocols including CCTV monitoring, trained security staff, safe transportation, regular health check-ups, and a comprehensive emergency response plan. Our staff-to-student ratio ensures personalized attention.",
      category: "safety"
    },
    {
      id: 6,
      question: "What is the fee structure and payment schedule?",
      answer: "Our fee structure is transparent and competitive. Fees vary by grade level and can be paid in quarterly installments. We offer early payment discounts, sibling discounts, and scholarship opportunities for deserving students.",
      category: "fees",
      popular: true
    },
    {
      id: 7,
      question: "Do you offer extracurricular activities and programs?",
      answer: "Yes! We offer a wide range of activities including sports, music, dance, art, drama, debate, science clubs, cultural programs, and field trips. These activities are integrated into our curriculum to ensure holistic development.",
      category: "activities"
    },
    {
      id: 8,
      question: "How do you communicate with parents about student progress?",
      answer: "We maintain regular communication through parent-teacher meetings, progress reports, digital updates, school events, and an open-door policy. Parents receive detailed feedback on their child's academic and social development.",
      category: "parents"
    },
    {
      id: 9,
      question: "What are the school timings and academic calendar?",
      answer: "School timings are from 8:30 AM to 2:30 PM for all grades. We follow an annual academic calendar with summer, winter, and festival vacations. Detailed calendars are shared with parents at the beginning of each academic year.",
      category: "academic"
    },
    {
      id: 10,
      question: "Do you provide transportation services?",
      answer: "Yes, we provide safe and reliable transportation services with GPS tracking, trained drivers, and female attendants. Routes cover major residential areas, and safety protocols are strictly followed.",
      category: "transport"
    },
    {
      id: 11,
      question: "What is the teacher-student ratio?",
      answer: "We maintain an optimal teacher-student ratio of 1:15 in primary classes and 1:20 in secondary classes. This ensures individual attention and personalized learning for each student.",
      category: "academic"
    },
    {
      id: 12,
      question: "Do you provide meals for students?",
      answer: "Yes, we have a hygienic cafeteria that provides nutritious, balanced meals. We cater to special dietary requirements and maintain the highest standards of food safety and quality.",
      category: "health"
    },
    {
      id: 13,
      question: "What curriculum do you follow?",
      answer: "We follow a blend of Montessori methodology and CBSE guidelines, enriched with modern teaching practices. Our curriculum focuses on holistic development including cognitive, social, emotional, and physical growth.",
      category: "curriculum",
      popular: true
    },
    {
      id: 14,
      question: "How do you incorporate technology in learning?",
      answer: "We integrate technology through smart classrooms, computer labs, educational apps, and digital learning resources. Students learn digital literacy skills while maintaining a balanced approach to screen time.",
      category: "technology"
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const popularQuestions = faqs.filter(faq => faq.popular);

  const scrollToQuestion = (faqId) => {
    const index = faqs.findIndex(f => f.id === faqId);
    setActiveIndex(index);
    document.querySelector(`#faq-${faqId}`)?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  };

  const expandAllFAQs = () => {
    setActiveIndex(activeIndex === -1 ? 0 : -1);
  };

  return (
    <div className="faq-page">
      {/* Page Header with Search */}
      <div className="faq-page-header">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="page-title-section">
                <h1 className="page-title">
                  <i className="bi bi-question-circle me-3"></i>
                  Frequently Asked Questions
                </h1>
                <p className="page-subtitle">
                  Find answers to common questions about admissions, curriculum, facilities, and more.
                  <Link to="/contact" className="contact-link ms-2">Contact us</Link> for more information.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="search-container">
                <div className="search-input-group">
                  <i className="bi bi-search search-icon"></i>
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Search questions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button className="clear-search" onClick={() => setSearchQuery("")}>
                      <i className="bi bi-x"></i>
                    </button>
                  )}
                </div>
                {searchQuery && (
                  <div className="search-stats">
                    <span className="search-results">
                      {filteredFAQs.length} result{filteredFAQs.length !== 1 ? 's' : ''} found
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="faq-main">
        <div className="container">
          <div className="row">
            {/* Sidebar - Categories */}
            <div className="col-lg-3">
              <div className="faq-sidebar">
                <div className="sidebar-header">
                  <h4 className="sidebar-title">
                    <i className="bi bi-filter me-2"></i>
                    Categories
                  </h4>
                </div>
                
                <div className="category-list">
                  {faqCategories.map((category) => (
                    <button
                      key={category.id}
                      className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      <div className="category-btn-content">
                        <i className={`${category.icon} category-icon`}></i>
                        <span className="category-name">{category.name}</span>
                        {category.id !== "all" && (
                          <span className="category-count">
                            {faqs.filter(f => f.category === category.id).length}
                          </span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Popular Questions */}
                <div className="popular-questions">
                  <h5 className="popular-title">
                    <i className="bi bi-star me-2"></i>
                    Popular Questions
                  </h5>
                  <div className="popular-list">
                    {popularQuestions.map((faq) => (
                      <button
                        key={faq.id}
                        className="popular-item"
                        onClick={() => scrollToQuestion(faq.id)}
                      >
                        <i className="bi bi-question-circle me-2"></i>
                        <span className="popular-item-text">{faq.question}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Contact CTA */}
                <div className="contact-cta">
                  <div className="cta-card">
                    <i className="bi bi-chat-dots cta-icon"></i>
                    <h6>Still have questions?</h6>
                    <p>Our team is here to help you.</p>
                    <Link to="/contact" className="btn btn-outline-primary w-100">
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ Content */}
            <div className="col-lg-9">
              <div className="faq-content">
                {/* Category Header */}
                <div className="content-header">
                  <h2 className="content-title">
                    {selectedCategory === "all" ? "All Questions" : 
                     faqCategories.find(c => c.id === selectedCategory)?.name}
                    <span className="question-count"> ({filteredFAQs.length})</span>
                  </h2>
                </div>

                {/* FAQ List */}
                {filteredFAQs.length > 0 ? (
                  <div className="faq-list">
                    {filteredFAQs.map((faq, index) => (
                      <div 
                        key={faq.id} 
                        id={`faq-${faq.id}`}
                        className={`faq-item-card ${activeIndex === faqs.findIndex(f => f.id === faq.id) ? 'active' : ''}`}
                      >
                        <div className="faq-card-header">
                          <div className="faq-card-info">
                            <span className="faq-category-badge">
                              {faqCategories.find(c => c.id === faq.category)?.name}
                            </span>
                            {faq.popular && (
                              <span className="popular-badge">
                                <i className="bi bi-star-fill me-1"></i>
                                Popular
                              </span>
                            )}
                          </div>
                          <button
                            className="faq-toggle-btn"
                            onClick={() => toggleFAQ(faqs.findIndex(f => f.id === faq.id))}
                          >
                            <i className={`bi ${activeIndex === faqs.findIndex(f => f.id === faq.id) ? 'bi-dash' : 'bi-plus'}`}></i>
                          </button>
                        </div>
                        
                        <div className="faq-card-body">
                          <h5 className="faq-question-text">{faq.question}</h5>
                          
                          <div 
                            className={`faq-answer-content ${activeIndex === faqs.findIndex(f => f.id === faq.id) ? 'show' : ''}`}
                          >
                            <p className="faq-answer-text">{faq.answer}</p>
                            <div className="faq-actions">
                              <button className="action-btn">
                                <i className="bi bi-hand-thumbs-up"></i>
                                <span className="action-text">Helpful</span>
                              </button>
                              <button className="action-btn">
                                <i className="bi bi-hand-thumbs-down"></i>
                                <span className="action-text">Not Helpful</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="no-results">
                    <i className="bi bi-search no-results-icon"></i>
                    <h4>No results found</h4>
                    <p>Try adjusting your search or filter to find what you're looking for.</p>
                    <button 
                      className="btn btn-primary"
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedCategory("all");
                      }}
                    >
                      Clear filters
                    </button>
                  </div>
                )}

                {/* Contact Section */}
                <div className="faq-contact-section">
                  <div className="contact-card">
                    <div className="row align-items-center">
                      <div className="col-lg-8">
                        <h4 className="contact-title">Didn't find your answer?</h4>
                        <p className="contact-text">
                          We're here to help you with any specific questions about admissions, 
                          curriculum, or school life.
                        </p>
                      </div>
                      <div className="col-lg-4 text-lg-end">
                        <Link to="/contact" className="btn btn-primary btn-lg">
                          <i className="bi bi-envelope me-2"></i>
                          Contact Admissions
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQPage;