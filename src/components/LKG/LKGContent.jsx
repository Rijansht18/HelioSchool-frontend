import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/LKG/LKGContent.css";
import { useClassData } from "../../hooks/useClassData";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.denishshrestha01.com.np";

const LKGContent = () => {
  const [showEnroll, setShowEnroll] = useState(false);
  const [form, setForm] = useState({
    name: "",
    childName: "",
    age: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const { teachers, gallery, programs, events, loading } = useClassData("LKG");

  const curriculum = [
    {
      title: "Phonics & Reading Readiness",
      desc: "Letter-sound activities, rhymes, and simple blending.",
      icon: "bi-alphabet",
    },
    {
      title: "Numbers & Pattern Play",
      desc: "Counting games, shapes, sorting and pattern recognition.",
      icon: "bi-grid-3x3",
    },
    {
      title: "Creative Expression",
      desc: "Drawing, clay, music, movement and role-play.",
      icon: "bi-brush",
    },
    {
      title: "Social & Emotional Growth",
      desc: "Sharing, listening, routines and confidence-building.",
      icon: "bi-heart",
    },
  ];

  const schedule = [
    { time: "08:45 AM", activity: "Arrival & Free Play" },
    { time: "09:15 AM", activity: "Circle Time (Phonics & Songs)" },
    { time: "09:45 AM", activity: "Activity Rotations (Math / Art / Motor)" },
    { time: "10:45 AM", activity: "Snack & Outdoor Play" },
    { time: "11:15 AM", activity: "Storytime & Reflection" },
    { time: "11:45 AM", activity: "Home Time" },
  ];

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setShowEnroll(false);
      setSubmitted(false);
      setForm({ name: "", childName: "", age: "", phone: "", message: "" });
      alert("Enrollment request submitted — we'll contact you soon!");
    }, 800);
  }

  return (
    <div className="lkg-content">
      {/* Floating Decorative Icons */}
      <div className="floating-decorations">
        <span className="float-deco deco-1">📘</span>
        <span className="float-deco deco-2">🧸</span>
      </div>

      <div className="container">
        {/* Hero Section */}
        <div className="row hero-section">
          <div className="col-lg-7 hero-text">
            <div className="badge-tag">Ages 4-5 Years</div>
            <h1>Little steps to big learning</h1>
            <p>
              Our LKG program introduces structured early literacy, numeracy and
              social routines in a playful, nurturing environment.
            </p>

            <div className="hero-buttons">
              <button
                onClick={() => setShowEnroll(true)}
                className="btn btn-primary"
              >
                Request Info
              </button>
              <a href="#gallery" className="btn btn-outline">
                See Gallery
              </a>
            </div>

            <div className="info-cards">
              <div className="info-card">
                <i className="bi bi-puzzle"></i>
                <h4>Structured Play</h4>
                <p>Purposeful games that teach skills while children play</p>
              </div>
              <div className="info-card">
                <i className="bi bi-calendar-check"></i>
                <h4>Learning Routines</h4>
                <p>Daily schedules that build independence and comfort</p>
              </div>
            </div>
          </div>

          <div className="col-lg-5 hero-image">
            <div className="image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1511988617509-a57c8a288659?q=80&w=1200&auto=format&fit=crop"
                alt="lkg kids"
              />
              <div className="image-caption">
                <p>
                  Bright classrooms that encourage discovery, reading corners
                  and activity stations.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="row content-grid">
          {/* Left Column - Curriculum */}
          <div className="col-lg-8">
            <section id="curriculum" className="curriculum-section">
              <h2>Curriculum</h2>
              <p className="section-subtitle">
                A balanced approach to early literacy, numeracy and
                socio-emotional learning.
              </p>

              <div className="curriculum-grid">
                {curriculum.map((c, i) => (
                  <div
                    key={i}
                    className="curriculum-card"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  >
                    <i className={`bi ${c.icon}`}></i>
                    <h4>{c.title}</h4>
                    <p>{c.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Teachers Section */}
            <section id="teachers" className="teachers-section">
              <h2>Meet the Teachers</h2>
              {loading ? (
                <div className="loading-state">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p>Loading teachers...</p>
                </div>
              ) : teachers.length > 0 ? (
                <div className="teachers-grid">
                  {teachers.map((t, i) => (
                    <div
                      key={t._id || i}
                      className="teacher-card"
                      style={{ animationDelay: `${i * 0.12}s` }}
                    >
                      <img
                        src={
                          t.profileImage
                            ? `${API_BASE_URL}${t.profileImage}`
                            : "/placeholder-teacher.jpg"
                        }
                        alt={t.name}
                        onError={(e) => {
                          e.target.src = "/placeholder-teacher.jpg";
                        }}
                      />
                      <h4>{t.name}</h4>
                      <span className="role">
                        {t.designation || t.position}
                      </span>
                      <p>{t.bio || t.description}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <i className="bi bi-people"></i>
                  <p>Teacher information will be available soon.</p>
                </div>
              )}
            </section>

            {/* Gallery Section */}
            <section id="gallery" className="gallery-section">
              <div className="gallery-header">
                <h2>Gallery</h2>
                {gallery.length > 6 && (
                  <button
                    className="btn btn-outline-primary"
                    onClick={() => navigate("/gallery")}
                  >
                    View More
                  </button>
                )}
              </div>

              {loading ? (
                <div className="loading-state">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p>Loading gallery...</p>
                </div>
              ) : gallery.slice(0, 6).length > 0 ? (
                <div className="gallery-grid">
                  {gallery.slice(0, 6).map((item, i) => (
                    <div key={item._id || i} className="gallery-item">
                      <img
                        src={
                          item.image
                            ? `${API_BASE_URL}${item.image}`
                            : "/placeholder-gallery.jpg"
                        }
                        alt={item.title || `Gallery ${i + 1}`}
                        onError={(e) => {
                          e.target.src = "/placeholder-gallery.jpg";
                        }}
                      />
                      {item.title && (
                        <div className="gallery-overlay">
                          <h5>{item.title}</h5>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <i className="bi bi-images"></i>
                  <p>Gallery photos will be available soon.</p>
                </div>
              )}
            </section>
          </div>

          {/* Right Column - Sidebar */}
          <div className="col-lg-4">
            <aside className="sidebar">
              <div className="sidebar-card quick-info">
                <h4>Quick Info</h4>
                <ul>
                  <li>
                    <i className="bi bi-calendar"></i> Age: 4 — 5 years
                  </li>
                  <li>
                    <i className="bi bi-calendar-week"></i> Days: Mon — Fri
                  </li>
                  <li>
                    <i className="bi bi-clock"></i> Hours: 8:45 AM — 11:45 AM
                  </li>
                  <li>
                    <i className="bi bi-journal-check"></i> Includes:
                    Worksheets, storytime, events
                  </li>
                </ul>
              </div>

              <div id="schedule" className="sidebar-card schedule">
                <h4>Daily Schedule</h4>
                <div className="schedule-list">
                  {schedule.map((s, idx) => (
                    <div
                      key={idx}
                      className="schedule-item"
                      style={{ animationDelay: `${idx * 0.05}s` }}
                    >
                      <span className="time">{s.time}</span>
                      <span className="activity">{s.activity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sidebar-card contact">
                <h4>Contact</h4>
                <p>
                  <i className="bi bi-telephone"></i> +977-1-555-0123
                </p>
                <p>
                  <i className="bi bi-envelope"></i> lkg@helioschool.edu
                </p>
                <button
                  onClick={() => setShowEnroll(true)}
                  className="btn btn-primary w-100"
                >
                  Request Info
                </button>
              </div>

              <div className="sidebar-card testimonials">
                <h4>Parent Feedback</h4>
                <blockquote>
                  "My child loves the reading corner — wonderful progress!"{" "}
                  <cite>— S. Gurung</cite>
                </blockquote>
                <blockquote>
                  "Warm teachers and great activities." <cite>— P. Lama</cite>
                </blockquote>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Enrollment Modal */}
      {showEnroll && (
        <div className="modal-overlay" onClick={() => setShowEnroll(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h4>Enrollment Request — LKG</h4>
              <button
                onClick={() => setShowEnroll(false)}
                className="close-btn"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className="enrollment-form">
              <div className="form-row">
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Parent / Guardian name"
                  required
                />
                <input
                  name="childName"
                  value={form.childName}
                  onChange={handleChange}
                  placeholder="Child's name"
                  required
                />
              </div>
              <div className="form-row">
                <input
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  placeholder="Child's age"
                  required
                />
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone"
                  required
                />
              </div>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Notes / allergies / preferred batch"
              />

              <div className="form-actions">
                <button
                  type="submit"
                  disabled={submitted}
                  className="btn btn-primary"
                >
                  {submitted ? "Sending..." : "Submit Request"}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      name: "",
                      childName: "",
                      age: "",
                      phone: "",
                      message: "",
                    })
                  }
                  className="btn btn-text"
                >
                  Clear
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default LKGContent;
