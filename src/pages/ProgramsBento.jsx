import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { getPrograms } from "../services/programApi";
import { getEvents } from "../services/eventApi";
import "../styles/Programs/BentoPrograms.css";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.denishshrestha01.com.np";

const Programs = () => {
  const [programs, setPrograms] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("programs");
  const [viewMode, setViewMode] = useState("list");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showRegistration, setShowRegistration] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [programsData, eventsData] = await Promise.all([
        getPrograms({ isActive: true }),
        getEvents({ isActive: true }),
      ]);

      // Process backend programs
      let allPrograms = [];
      if (programsData.data && programsData.data.length > 0) {
        allPrograms = programsData.data.map((p, index) => ({
          ...p,
          id: p._id,
          // Assign sizes in a pattern for bento grid
          size: index === 0 ? "large" : index % 3 === 1 ? "medium" : "small",
          icon: getCategoryIcon(p.category) || "bi-book",
        }));
      }

      // Add mock programs if no backend data
      if (allPrograms.length === 0) {
        allPrograms = [
          {
            id: "mock-p1",
            title: "Early Childhood Education",
            category: "Undergraduate",
            description:
              "Comprehensive program for ages 2-6 focusing on foundational learning and development.",
            duration: "4 Years",
            icon: "bi-mortarboard",
            size: "large",
          },
          {
            id: "mock-p2",
            title: "Advanced Learning",
            category: "Graduate",
            description: "Specialized curriculum for advanced students.",
            duration: "2 Years",
            icon: "bi-award",
            size: "medium",
          },
          {
            id: "mock-p3",
            title: "Summer Camp",
            category: "Short Courses",
            description: "Fun learning activities during summer break.",
            duration: "6 Weeks",
            icon: "bi-sun",
            size: "small",
          },
        ];
      }

      // Process backend events
      let allEvents = [];
      if (eventsData.data && eventsData.data.length > 0) {
        allEvents = eventsData.data.map((e) => ({ ...e, id: e._id }));
      }

      // Add mock events if no backend data
      if (allEvents.length === 0) {
        allEvents = [
          {
            id: "mock-e1",
            title: "Annual Sports Day",
            date: "2024-03-15",
            time: "09:00 AM",
            location: "School Playground",
            description: "Annual sports competition for all students.",
            category: "Sports",
          },
          {
            id: "mock-e2",
            title: "Science Fair",
            date: "2024-03-22",
            time: "10:00 AM",
            location: "Main Hall",
            description: "Students showcase their science projects.",
            category: "Academic",
          },
        ];
      }

      setPrograms(allPrograms);
      setEvents(allEvents.sort((a, b) => new Date(a.date) - new Date(b.date)));

      if (allPrograms.length > 0 || allEvents.length > 0) {
        toast.success("Programs and events loaded successfully!");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Failed to load programs and events");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getCategoryIcon = (category) => {
    const icons = {
      Undergraduate: "bi-mortarboard",
      Graduate: "bi-award",
      "Short Courses": "bi-clock",
      Academic: "bi-book",
      Sports: "bi-trophy",
      Cultural: "bi-palette",
      Technical: "bi-gear",
    };
    return icons[category] || "bi-book";
  };

  const getCategoryColor = (category) => {
    const colors = {
      Undergraduate: "#2563eb",
      Graduate: "#7c3aed",
      "Short Courses": "#059669",
    };
    return colors[category] || "#6b7280";
  };

  const openRegistration = (event) => {
    setSelectedEvent(event);
    setShowRegistration(true);
  };

  const closeRegistration = () => {
    setSelectedEvent(null);
    setShowRegistration(false);
  };

  const handleRegistration = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const registrationData = {
      eventId: selectedEvent.id,
      eventTitle: selectedEvent.title,
      parentName: formData.get("parentName"),
      studentName: formData.get("studentName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
    };

    try {
      // Here you would typically send to backend
      console.log("Registration data:", registrationData);
      toast.success(`Successfully registered for ${selectedEvent.title}!`);
      closeRegistration();
    } catch (error) {
      toast.error("Registration failed. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="bento-programs-page">
        <div className="container">
          <div className="loading-state">
            <div className="spinner-border" role="status"></div>
            <p>Loading programs and events...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bento-programs-page">
      {/* Header */}
      <div className="programs-header">
        <div className="container">
          <h1>Academic Programs & Events</h1>
          <p>
            Explore our comprehensive educational programs and upcoming school
            events
          </p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="tab-navigation">
        <div className="container">
          <div className="tab-buttons">
            <button
              className={`tab-btn ${activeTab === "programs" ? "active" : ""}`}
              onClick={() => setActiveTab("programs")}
            >
              <i className="bi bi-mortarboard"></i>
              Programs
            </button>
            <button
              className={`tab-btn ${activeTab === "events" ? "active" : ""}`}
              onClick={() => setActiveTab("events")}
            >
              <i className="bi bi-calendar-event"></i>
              Events
            </button>
          </div>
        </div>
      </div>

      {/* Programs Section */}
      {activeTab === "programs" && (
        <div className="programs-section">
          <div className="container">
            <div className="bento-grid">
              {programs.map((program) => (
                <div
                  key={program.id}
                  className={`bento-card ${program.size}`}
                  style={{
                    "--category-color": getCategoryColor(program.category),
                  }}
                >
                  <div className="bento-header">
                    <div className="category-badge">
                      <i className={getCategoryIcon(program.category)}></i>
                      {program.category}
                    </div>
                    <i className={`program-icon ${program.icon}`}></i>
                  </div>
                  <div className="bento-content">
                    <h3>{program.title}</h3>
                    <p>{program.description}</p>
                    <div className="program-meta">
                      <span className="duration">
                        <i className="bi bi-clock"></i>
                        {program.duration}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Events Section */}
      {activeTab === "events" && (
        <div className="events-section">
          <div className="container">
            <div className="events-header">
              <h2>Upcoming Events</h2>
              <div className="view-toggle">
                <button
                  className={`toggle-btn ${
                    viewMode === "list" ? "active" : ""
                  }`}
                  onClick={() => setViewMode("list")}
                >
                  <i className="bi bi-list"></i>
                  List View
                </button>
                <button
                  className={`toggle-btn ${
                    viewMode === "calendar" ? "active" : ""
                  }`}
                  onClick={() => setViewMode("calendar")}
                >
                  <i className="bi bi-calendar"></i>
                  Calendar View
                </button>
              </div>
            </div>

            {viewMode === "list" ? (
              <div className="events-list">
                {events.map((event) => (
                  <div key={event.id} className="event-card">
                    <div className="event-date">
                      <span className="day">
                        {new Date(event.date).getDate()}
                      </span>
                      <span className="month">
                        {new Date(event.date).toLocaleDateString("en-US", {
                          month: "short",
                        })}
                      </span>
                    </div>
                    <div className="event-content">
                      <div className="event-header">
                        <h3>{event.title}</h3>
                        <span className="event-category">{event.category}</span>
                      </div>
                      <p>{event.description}</p>
                      <div className="event-details">
                        <span>
                          <i className="bi bi-clock"></i> {event.time}
                        </span>
                        <span>
                          <i className="bi bi-geo-alt"></i> {event.location}
                        </span>
                      </div>
                    </div>
                    <div className="event-actions">
                      <button
                        className="register-btn"
                        onClick={() => openRegistration(event)}
                      >
                        Register
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="calendar-view">
                <div className="calendar-grid">
                  {events.map((event) => (
                    <div key={event.id} className="calendar-event">
                      <div className="calendar-date">
                        {formatDate(event.date)}
                      </div>
                      <h4>{event.title}</h4>
                      <p>
                        {event.time} • {event.location}
                      </p>
                      <button
                        className="calendar-register-btn"
                        onClick={() => openRegistration(event)}
                      >
                        Register
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Registration Modal */}
      {showRegistration && selectedEvent && (
        <div className="registration-modal-overlay" onClick={closeRegistration}>
          <div
            className="registration-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3>Register for {selectedEvent.title}</h3>
              <button className="close-btn" onClick={closeRegistration}>
                <i className="bi bi-x"></i>
              </button>
            </div>
            <div className="modal-content">
              <div className="event-info">
                <p>
                  <i className="bi bi-calendar"></i>{" "}
                  {formatDate(selectedEvent.date)}
                </p>
                <p>
                  <i className="bi bi-clock"></i> {selectedEvent.time}
                </p>
                <p>
                  <i className="bi bi-geo-alt"></i> {selectedEvent.location}
                </p>
              </div>
              <form className="registration-form" onSubmit={handleRegistration}>
                <div className="form-group">
                  <label>Parent/Guardian Name</label>
                  <input type="text" name="parentName" required />
                </div>
                <div className="form-group">
                  <label>Student Name</label>
                  <input type="text" name="studentName" required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" required />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input type="tel" name="phone" required />
                </div>
                <div className="form-actions">
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={closeRegistration}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="submit-btn">
                    Register Now
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Programs;
