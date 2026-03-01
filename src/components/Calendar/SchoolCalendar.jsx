import React, { useState, useEffect } from "react";
import "../../styles/Calendar/SchoolCalendar.css";
import useProgramStore from "../../admin/stores/programStore";

const englishMonths = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const SchoolCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState("month"); // 'month' or 'list'
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all"); // 'all', 'academic', 'events', 'holidays', 'parent'
  
  // Use program store to fetch events
  const { programs, loading, error, fetchPrograms } = useProgramStore();
  const [calendarEvents, setCalendarEvents] = useState([]);

  // Fetch programs from backend on component mount
  useEffect(() => {
    fetchPrograms({ page: 1, limit: 100 });
  }, [fetchPrograms]);

  // Transform programs into calendar events
  useEffect(() => {
    if (programs && programs.length > 0) {
      const transformedEvents = programs.map((program) => {
        // Extract date from program - adjust based on your program data structure
        const programDate = program.startDate || program.date || new Date(); // Fallback to current date
        
        return {
          id: program._id,
          title: program.name,
          dateAD: formatDateForCalendar(programDate),
          type: mapCategoryToType(program.category),
          color: getColorByCategory(program.category),
          icon: getIconByCategory(program.category),
          description: program.description || "No description available",
          location: program.location || "School",
          time: program.time || "All day",
          duration: program.duration || "Not specified",
          category: program.category || "Program",
        };
      });
      
      setCalendarEvents(transformedEvents);
    } else {
      // Fallback to sample events if no programs
      setCalendarEvents(getSampleEvents());
    }
  }, [programs]);

  // Helper function to format date for calendar
  const formatDateForCalendar = (date) => {
    if (!date) return new Date().toISOString().split('T')[0];
    
    if (typeof date === 'string') {
      return date.split('T')[0];
    }
    
    if (date instanceof Date) {
      return date.toISOString().split('T')[0];
    }
    
    return new Date().toISOString().split('T')[0];
  };

  // Map program category to event type
  const mapCategoryToType = (category) => {
    switch (category?.toLowerCase()) {
      case 'academic':
        return 'academic';
      case 'sports':
        return 'events';
      case 'arts':
        return 'events';
      case 'stem':
        return 'academic';
      case 'language':
        return 'academic';
      default:
        return 'events';
    }
  };

  // Get color based on category
  const getColorByCategory = (category) => {
    switch (category?.toLowerCase()) {
      case 'academic':
        return "#667eea";
      case 'sports':
        return "#f59e0b";
      case 'arts':
        return "#f59e0b";
      case 'stem':
        return "#667eea";
      case 'language':
        return "#667eea";
      default:
        return "#667eea";
    }
  };

  // Get icon based on category
  const getIconByCategory = (category) => {
    switch (category?.toLowerCase()) {
      case 'academic':
        return "bi-mortarboard";
      case 'sports':
        return "bi-trophy";
      case 'arts':
        return "bi-palette";
      case 'stem':
        return "bi-cpu";
      case 'language':
        return "bi-translate";
      default:
        return "bi-calendar-event";
    }
  };

  // Fallback sample events
  const getSampleEvents = () => [
    {
      id: 1,
      title: "New Academic Year Begins",
      dateAD: "2024-04-14",
      type: "academic",
      color: "#667eea",
      icon: "bi-mortarboard",
      description: "Welcome to the new academic session",
      location: "School Assembly Hall",
      time: "9:00 AM",
      duration: "All day",
      category: "Academic",
    },
    // Add more sample events as needed
  ];

  // Event type filters based on actual events
  const eventTypes = [
    { 
      id: "all", 
      name: "All Events",
      count: calendarEvents.length, 
      color: "#667eea" 
    },
    { 
      id: "academic", 
      name: "Academic",
      count: calendarEvents.filter(e => e.type === "academic").length, 
      color: "#667eea" 
    },
    { 
      id: "events", 
      name: "Events",
      count: calendarEvents.filter(e => e.type === "events").length, 
      color: "#f59e0b" 
    },
    { 
      id: "holidays", 
      name: "Holidays",
      count: 0, // Add holiday events if you have them
      color: "#ef4444" 
    },
    { 
      id: "parent", 
      name: "Parent Programs",
      count: 0, // Add parent events if you have them
      color: "#10b981" 
    },
  ];

  // Get events for current month
  const getEventsForMonth = () => {
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();
    
    return calendarEvents.filter(event => {
      const eventDate = new Date(event.dateAD);
      const eventEndDate = event.endDateAD ? new Date(event.endDateAD) : eventDate;
      
      const startOfMonth = new Date(currentYear, currentMonth, 1);
      const endOfMonth = new Date(currentYear, currentMonth + 1, 0);
      
      return (eventDate >= startOfMonth && eventDate <= endOfMonth) ||
             (eventEndDate >= startOfMonth && eventEndDate <= endOfMonth) ||
             (eventDate <= startOfMonth && eventEndDate >= endOfMonth);
    });
  };

  // Get events for specific day
  const getEventsForDay = (day) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const dateString = date.toISOString().split('T')[0];
    
    return calendarEvents.filter(event => {
      const eventDate = new Date(event.dateAD);
      const eventEndDate = event.endDateAD ? new Date(event.endDateAD) : eventDate;
      
      return date >= eventDate && date <= eventEndDate;
    });
  };

  // Navigation functions
  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Format date for display
  const formatDate = (dateString) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Check if date is today
  const isToday = (day) => {
    const today = new Date();
    return day === today.getDate() && 
           currentDate.getMonth() === today.getMonth() && 
           currentDate.getFullYear() === today.getFullYear();
  };

  // Get upcoming events
  const getUpcomingEvents = () => {
    const today = new Date();
    const nextMonth = new Date();
    nextMonth.setDate(today.getDate() + 30);
    
    return calendarEvents
      .filter(event => {
        const eventDate = new Date(event.dateAD);
        return eventDate >= today && eventDate <= nextMonth;
      })
      .sort((a, b) => new Date(a.dateAD) - new Date(b.dateAD))
      .slice(0, 5);
  };

  const upcomingEvents = getUpcomingEvents();

  // Generate calendar days
  const renderCalendarDays = () => {
    const days = [];
    const daysInCurrentMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
    const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
    const prevMonthDays = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0).getDate();

    // Previous month's days
    for (let i = firstDay - 1; i >= 0; i--) {
      const day = prevMonthDays - i;
      days.push(
        <div key={`prev-${day}`} className="calendar-day other-month text-muted bg-light">
          <div className="day-number">{day}</div>
        </div>
      );
    }

    // Current month's days
    for (let day = 1; day <= daysInCurrentMonth; day++) {
      const dayEvents = getEventsForDay(day);
      
      days.push(
        <div 
          key={day} 
          className={`calendar-day ${isToday(day) ? 'today bg-primary text-white' : ''} ${dayEvents.length > 0 ? 'has-events' : ''}`}
          onClick={() => dayEvents.length > 0 && setSelectedEvent(dayEvents[0])}
          style={dayEvents.length > 0 ? { 
            borderLeft: `4px solid ${dayEvents[0].color}`,
            cursor: 'pointer'
          } : {}}
        >
          <div className="day-number fw-bold">
            {day}
          </div>
          <div className="day-events mt-2">
            {dayEvents.slice(0, 3).map(event => (
              <div 
                key={event.id} 
                className="event-dot d-inline-block me-1" 
                style={{ 
                  backgroundColor: event.color, 
                  width: '10px', 
                  height: '10px', 
                  borderRadius: '50%' 
                }}
                title={event.title}
              />
            ))}
            {dayEvents.length > 3 && (
              <small className="text-muted ms-1">+{dayEvents.length - 3}</small>
            )}
          </div>
        </div>
      );
    }

    // Next month's days
    const totalCells = 42; // 6 weeks * 7 days
    const remainingCells = totalCells - days.length;
    for (let day = 1; day <= remainingCells; day++) {
      days.push(
        <div key={`next-${day}`} className="calendar-day other-month text-muted bg-light">
          <div className="day-number">{day}</div>
        </div>
      );
    }

    return days;
  };

  // Event detail modal
  const renderEventModal = () => {
    if (!selectedEvent) return null;

    return (
      <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }} onClick={() => setSelectedEvent(null)}>
        <div className="modal-dialog modal-dialog-centered" onClick={e => e.stopPropagation()}>
          <div className="modal-content border-0 shadow-lg">
            <div className="modal-header text-white" style={{ background: `linear-gradient(135deg, ${selectedEvent.color} 0%, #764ba2 100%)` }}>
              <div className="d-flex align-items-center gap-2">
                <i className={`bi ${selectedEvent.icon}`}></i>
                <h5 className="modal-title mb-0">
                  {selectedEvent.category}
                </h5>
              </div>
              <button type="button" className="btn-close btn-close-white" onClick={() => setSelectedEvent(null)}></button>
            </div>
            
            <div className="modal-body">
              <h4 className="mb-3 fw-bold">
                {selectedEvent.title}
              </h4>
              <p className="text-muted mb-4">
                {selectedEvent.description}
              </p>
              
              <div className="row g-3">
                <div className="col-12">
                  <div className="d-flex align-items-start">
                    <i className="bi bi-calendar text-primary me-3 mt-1 fs-5"></i>
                    <div>
                      <small className="text-muted d-block">Date</small>
                      <div className="fw-medium">
                        {formatDate(selectedEvent.dateAD)}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="col-12">
                  <div className="d-flex align-items-start">
                    <i className="bi bi-clock text-primary me-3 mt-1 fs-5"></i>
                    <div>
                      <small className="text-muted d-block">Time</small>
                      <div className="fw-medium">{selectedEvent.time}</div>
                    </div>
                  </div>
                </div>
                
                <div className="col-12">
                  <div className="d-flex align-items-start">
                    <i className="bi bi-geo-alt text-primary me-3 mt-1 fs-5"></i>
                    <div>
                      <small className="text-muted d-block">Location</small>
                      <div className="fw-medium">
                        {selectedEvent.location}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="col-12">
                  <div className="d-flex align-items-start">
                    <i className="bi bi-stopwatch text-primary me-3 mt-1 fs-5"></i>
                    <div>
                      <small className="text-muted d-block">Duration</small>
                      <div className="fw-medium">{selectedEvent.duration}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="modal-footer">
              <button className="btn btn-outline-secondary" onClick={() => setSelectedEvent(null)}>
                Close
              </button>
              <button className="btn btn-primary">
                <i className="bi bi-calendar-plus me-2"></i>
                Add to Calendar
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Get current month name
  const getCurrentMonthName = () => {
    return englishMonths[currentDate.getMonth()];
  };

  // Get current year
  const getCurrentYear = () => {
    return currentDate.getFullYear();
  };

  return (
    <div className="school-calendar bg-light min-vh-100 pt-5">
      {/* Loading State */}
      {loading && calendarEvents.length === 0 && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading events...</span>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="container mt-4">
          <div className="alert alert-danger" role="alert">
            <i className="bi bi-exclamation-triangle me-2"></i>
            Error loading events: {error}
          </div>
        </div>
      )}

      {/* Main Calendar Content */}
      {!loading && (
        <div className="calendar-main py-5">
          <div className="container">
            <div className="row">
              <div className="col-lg-8 mb-4 mb-lg-0">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    {/* Calendar Controls */}
                    <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
                      <div className="btn-group" role="group">
                        <button 
                          className={`btn ${viewMode === 'month' ? 'btn-primary' : 'btn-outline-primary'}`}
                          onClick={() => setViewMode('month')}
                        >
                          <i className="bi bi-calendar-month me-2"></i>
                          Month View
                        </button>
                        <button 
                          className={`btn ${viewMode === 'list' ? 'btn-primary' : 'btn-outline-primary'}`}
                          onClick={() => setViewMode('list')}
                        >
                          <i className="bi bi-list-ul me-2"></i>
                          List View
                        </button>
                      </div>
                      
                      <div className="d-flex align-items-center gap-3">
                        <button className="btn btn-outline-secondary btn-sm" onClick={prevMonth}>
                          <i className="bi bi-chevron-left"></i>
                        </button>
                        <h4 className="mb-0 fw-bold text-center">
                          {getCurrentMonthName()} {getCurrentYear()}
                        </h4>
                        <button className="btn btn-outline-secondary btn-sm" onClick={nextMonth}>
                          <i className="bi bi-chevron-right"></i>
                        </button>
                      </div>
                      
                      <button className="btn btn-primary" onClick={goToToday}>
                        <i className="bi bi-calendar-check me-2"></i>
                        Today
                      </button>
                    </div>

                    {/* Event Filters */}
                    <div className="mb-4">
                      <div className="d-flex flex-wrap gap-2">
                        {eventTypes.map(type => (
                          <button
                            key={type.id}
                            className={`btn btn-sm ${activeFilter === type.id ? '' : 'btn-outline'}`}
                            onClick={() => setActiveFilter(type.id)}
                            style={activeFilter === type.id ? {
                              backgroundColor: type.color,
                              borderColor: type.color,
                              color: 'white'
                            } : {
                              color: type.color,
                              borderColor: type.color
                            }}
                          >
                            {type.name}
                            <span className={`badge ${activeFilter === type.id ? 'bg-white text-dark' : 'bg-light text-dark'} ms-2`}>
                              {type.count}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Calendar Grid */}
                    {viewMode === 'month' ? (
                      <>
                        {/* Weekday Headers */}
                        <div className="calendar-weekdays row g-0 border-bottom mb-2 bg-light rounded-top">
                          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                            <div key={day} className="col text-center fw-semibold py-2">
                              {day}
                            </div>
                          ))}
                        </div>

                        {/* Calendar Days */}
                        <div className="calendar-days">
                          {renderCalendarDays()}
                        </div>
                      </>
                    ) : (
                      /* List View */
                      <div>
                        <h5 className="mb-3 fw-bold">
                          Events for {getCurrentMonthName()}
                        </h5>
                        <div className="list-group">
                          {getEventsForMonth().map(event => (
                            <div 
                              key={event.id} 
                              className="list-group-item list-group-item-action border-0 py-3"
                              onClick={() => setSelectedEvent(event)}
                              style={{ cursor: 'pointer' }}
                            >
                              <div className="row align-items-center">
                                <div className="col-auto text-center">
                                  <div className="fs-3 fw-bold text-primary">
                                    {parseInt(event.dateAD.split('-')[2])}
                                  </div>
                                  <div className="text-muted small text-uppercase">
                                    {englishMonths[parseInt(event.dateAD.split('-')[1]) - 1].slice(0, 3)}
                                  </div>
                                </div>
                                <div className="col">
                                  <div className="d-flex justify-content-between align-items-start">
                                    <h6 className="mb-1 fw-semibold">
                                      {event.title}
                                    </h6>
                                    <span className="badge" style={{ backgroundColor: event.color, color: 'white' }}>
                                      {event.category}
                                    </span>
                                  </div>
                                  <p className="mb-2 text-muted small">
                                    {event.description}
                                  </p>
                                  <div className="d-flex gap-3">
                                    <small className="text-muted">
                                      <i className="bi bi-clock me-1"></i>
                                      {event.time}
                                    </small>
                                    <small className="text-muted">
                                      <i className="bi bi-geo-alt me-1"></i>
                                      {event.location}
                                    </small>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column - Upcoming Events & Legend */}
              <div className="col-lg-4">
                {/* Upcoming Events */}
                <div className="card border-0 shadow-sm mb-4">
                  <div className="card-header bg-white border-0 pt-3">
                    <h5 className="mb-0 fw-bold">
                      <i className="bi bi-clock-history me-2 text-primary"></i>
                      Upcoming Events
                    </h5>
                  </div>
                  <div className="card-body">
                    {upcomingEvents.length > 0 ? (
                      upcomingEvents.map(event => (
                        <div 
                          key={event.id} 
                          className="border-bottom pb-3 mb-3 cursor-pointer"
                          onClick={() => setSelectedEvent(event)}
                          style={{ cursor: 'pointer' }}
                        >
                          <div className="row align-items-center">
                            <div className="col-auto text-center">
                              <div className="fs-5 fw-bold text-primary">
                                {parseInt(event.dateAD.split('-')[2])}
                              </div>
                              <div className="text-muted small text-uppercase">
                                {englishMonths[parseInt(event.dateAD.split('-')[1]) - 1].slice(0, 3)}
                              </div>
                            </div>
                            <div className="col">
                              <h6 className="mb-1 fw-semibold">
                                {event.title}
                              </h6>
                              <p className="text-muted small mb-2">
                                {event.description}
                              </p>
                              <span className="badge" style={{ backgroundColor: event.color, color: 'white' }}>
                                {event.category}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-4">
                        <i className="bi bi-calendar-x fs-1 text-muted mb-3 d-block"></i>
                        <p className="text-muted mb-0">
                          No upcoming events in the next 30 days
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="card-footer bg-white border-0">
                    <button className="btn btn-outline-primary w-100">
                      <i className="bi bi-download me-2"></i>
                      Download Calendar (.ics)
                    </button>
                  </div>
                </div>

                {/* Legend */}
                <div className="card border-0 shadow-sm mb-4">
                  <div className="card-header bg-white border-0 pt-3">
                    <h5 className="mb-0 fw-bold">
                      <i className="bi bi-tags me-2 text-primary"></i>
                      Event Types
                    </h5>
                  </div>
                  <div className="card-body">
                    {eventTypes.slice(1).map(type => (
                      <div key={type.id} className="d-flex justify-content-between align-items-center mb-2">
                        <div className="d-flex align-items-center">
                          <div className="rounded-circle me-2" style={{ width: '12px', height: '12px', backgroundColor: type.color }}></div>
                          <span>{type.name}</span>
                        </div>
                        <span className="badge bg-light text-dark">{type.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Event Detail Modal */}
      {selectedEvent && renderEventModal()}
    </div>
  );
};

export default SchoolCalendar;