import React, { useState, useEffect } from "react";
import "../../styles/Calendar/SchoolCalendar.css";

// Nepali calendar utility functions
const nepaliCalendarData = {
  2077: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2078: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2079: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2080: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2081: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2082: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2083: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2084: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  2085: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2086: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
};

const nepaliMonths = [
  "बैशाख", "जेठ", "असार", "श्रावण", "भदौ", "असोज",
  "कार्तिक", "मंसिर", "पौष", "माघ", "फाल्गुन", "चैत्र"
];

const nepaliMonthNames = [
  "Baisakh", "Jestha", "Ashad", "Shrawan", "Bhadra", "Ashwin",
  "Kartik", "Mangsir", "Poush", "Magh", "Falgun", "Chaitra"
];

const englishMonths = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

// Convert AD to BS
const convertToBS = (date) => {
  // This is a simplified conversion. In production, use a proper library like 'nepali-date'
  const offsetDays = 56; // Approximate offset for 2024
  const startBS = { year: 2080, month: 0, day: 1 }; // Chaitra 1, 2080
  const startAD = new Date(2023, 3, 14); // April 14, 2023
  
  const diffDays = Math.floor((date - startAD) / (1000 * 60 * 60 * 24));
  let bsYear = startBS.year;
  let bsMonth = startBS.month;
  let bsDay = startBS.day + diffDays;
  
  while (bsDay > nepaliCalendarData[bsYear][bsMonth]) {
    bsDay -= nepaliCalendarData[bsYear][bsMonth];
    bsMonth++;
    if (bsMonth >= 12) {
      bsMonth = 0;
      bsYear++;
    }
  }
  
  return { year: bsYear, month: bsMonth, day: bsDay };
};

// Convert BS to AD
const convertToAD = (bsYear, bsMonth, bsDay) => {
  const startBS = { year: 2080, month: 0, day: 1 };
  const startAD = new Date(2023, 3, 14);
  
  let totalDays = 0;
  let year = startBS.year;
  let month = startBS.month;
  
  while (year < bsYear || (year === bsYear && month < bsMonth)) {
    totalDays += nepaliCalendarData[year][month];
    month++;
    if (month >= 12) {
      month = 0;
      year++;
    }
  }
  
  totalDays += (bsDay - startBS.day);
  return new Date(startAD.getTime() + totalDays * 24 * 60 * 60 * 1000);
};

const SchoolCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentBS, setCurrentBS] = useState(() => convertToBS(new Date()));
  const [viewMode, setViewMode] = useState("month"); // 'month' or 'list'
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all"); // 'all', 'academic', 'events', 'holidays', 'parent'
  const [calendarView, setCalendarView] = useState("nepali"); // 'nepali' or 'english'

  // Academic year (BS 2081)
  const academicYearBS = {
    start: { year: 2081, month: 0, day: 1 }, // Baisakh 1, 2081
    end: { year: 2081, month: 11, day: nepaliCalendarData[2081][11] } // Chaitra last day, 2081
  };

  // Sample calendar events with BS dates
  const calendarEvents = [
    {
      id: 1,
      title: "नयाँ शैक्षिक सत्र सुरु",
      englishTitle: "New Academic Year Begins",
      dateBS: "2081-01-01",
      dateAD: "2024-04-14",
      type: "academic",
      color: "#667eea",
      icon: "bi-mortarboard",
      description: "२०८१ को नयाँ शैक्षिक सत्रको शुभारम्भ",
      englishDescription: "Welcome to the new academic session 2081",
      location: "विद्यालय सभा भवन",
      englishLocation: "School Assembly Hall",
      time: "9:00 AM",
      duration: "All day",
      category: "शैक्षिक सत्र",
      englishCategory: "Academic Session",
    },
    {
      id: 2,
      title: "अभिभावक अभिमुखीकरण कार्यक्रम",
      englishTitle: "Parent Orientation Session",
      dateBS: "2081-01-08",
      dateAD: "2024-04-21",
      type: "parent",
      color: "#10b981",
      icon: "bi-people",
      description: "नयाँ विद्यार्थीहरूका अभिभावकहरूको लागि अभिमुखीकरण कार्यक्रम",
      englishDescription: "Orientation program for parents of new students",
      location: "मोन्टेस्सोरी विंग",
      englishLocation: "Montessori Wing",
      time: "10:00 AM - 12:00 PM",
      duration: "2 hours",
      category: "अभिभावक कार्यक्रम",
      englishCategory: "Parent Program",
    },
    {
      id: 3,
      title: "पृथ्वी दिवस समारोह",
      englishTitle: "Earth Day Celebration",
      dateBS: "2081-01-10",
      dateAD: "2024-04-23",
      type: "events",
      color: "#f59e0b",
      icon: "bi-tree",
      description: "पर्यावरण जागरूकता गतिविधि र रूख रोपण",
      englishDescription: "Environmental awareness activities and tree plantation",
      location: "विद्यालय बगैंचा",
      englishLocation: "School Garden",
      time: "9:30 AM - 2:00 PM",
      duration: "4.5 hours",
      category: "पर्यावरण",
      englishCategory: "Environmental",
    },
    {
      id: 4,
      title: "शिक्षक दिवस",
      englishTitle: "Teacher's Day",
      dateBS: "2081-05-19",
      dateAD: "2024-09-05",
      type: "events",
      color: "#f59e0b",
      icon: "bi-person-badge",
      description: "विद्यार्थीहरूद्वारा आयोजित विशेष कार्यक्रम",
      englishDescription: "Special program organized by students",
      location: "सभा भवन",
      englishLocation: "Assembly Hall",
      time: "10:30 AM - 1:00 PM",
      duration: "2.5 hours",
      category: "समारोह",
      englishCategory: "Celebration",
    },
    {
      id: 5,
      title: "मजदुर दिवस बिदा",
      englishTitle: "May Day Holiday",
      dateBS: "2081-02-18",
      dateAD: "2024-05-01",
      type: "holidays",
      color: "#ef4444",
      icon: "bi-calendar-x",
      description: "अन्तर्राष्ट्रिय श्रमिक दिवस",
      englishDescription: "International Workers' Day",
      location: "विद्यालय बन्द",
      englishLocation: "School Closed",
      time: "All day",
      duration: "All day",
      category: "सार्वजनिक बिदा",
      englishCategory: "Public Holiday",
    },
    {
      id: 6,
      title: "दशैं बिदा",
      englishTitle: "Dashain Holidays",
      dateBS: "2081-06-24",
      endDateBS: "2081-07-04",
      dateAD: "2024-10-10",
      endDateAD: "2024-10-20",
      type: "holidays",
      color: "#ef4444",
      icon: "bi-flower1",
      description: "दशैं पर्वको बिदा",
      englishDescription: "Dashain festival holidays",
      location: "विद्यालय बन्द",
      englishLocation: "School Closed",
      time: "All day",
      duration: "11 days",
      category: "पर्व बिदा",
      englishCategory: "Festival Holiday",
    },
    {
      id: 7,
      title: "मध्यावधि परीक्षा",
      englishTitle: "Mid-Term Examinations",
      dateBS: "2081-02-02",
      endDateBS: "2081-02-04",
      dateAD: "2024-05-15",
      endDateAD: "2024-05-17",
      type: "academic",
      color: "#667eea",
      icon: "bi-pencil",
      description: "सबै कक्षाका लागि मध्यावधि परीक्षा",
      englishDescription: "Mid-term examinations for all grades",
      location: "कक्षा कोठाहरू",
      englishLocation: "Classrooms",
      time: "9:00 AM - 12:00 PM",
      duration: "3 days",
      category: "परीक्षा",
      englishCategory: "Examinations",
    },
    {
      id: 8,
      title: "गर्मी बिदा सुरु",
      englishTitle: "Summer Vacation Begins",
      dateBS: "2081-03-18",
      endDateBS: "2081-04-30",
      dateAD: "2024-06-01",
      endDateAD: "2024-07-15",
      type: "holidays",
      color: "#ef4444",
      icon: "bi-sun",
      description: "सबै विद्यार्थीहरूको लागि गर्मी बिदा",
      englishDescription: "Summer holidays for all students",
      location: "विद्यालय बन्द",
      englishLocation: "School Closed",
      time: "All day",
      duration: "45 days",
      category: "बिदा",
      englishCategory: "Vacation",
    },
    {
      id: 9,
      title: "विद्यालय पुनः सुरु",
      englishTitle: "School Reopens",
      dateBS: "2081-05-01",
      dateAD: "2024-07-16",
      type: "academic",
      color: "#667eea",
      icon: "bi-door-open",
      description: "गर्मी बिदा पछि विद्यालय पुनः सुरु",
      englishDescription: "School resumes after summer vacation",
      location: "सबै कक्षा कोठाहरू",
      englishLocation: "All classrooms",
      time: "9:00 AM",
      duration: "All day",
      category: "शैक्षिक सत्र",
      englishCategory: "Academic Session",
    },
    {
      id: 10,
      title: "बाल दिवस",
      englishTitle: "Children's Day",
      dateBS: "2081-07-28",
      dateAD: "2024-11-14",
      type: "events",
      color: "#f59e0b",
      icon: "bi-emoji-smile",
      description: "बालबालिकाका लागि विशेष गतिविधि र खेलहरू",
      englishDescription: "Special activities and games for children",
      location: "खेल मैदान",
      englishLocation: "Playground",
      time: "9:00 AM - 2:00 PM",
      duration: "5 hours",
      category: "बाल कार्यक्रम",
      englishCategory: "Children's Program",
    },
    {
      id: 11,
      title: "अभिभावक-शिक्षक भेटघाट",
      englishTitle: "Parent-Teacher Meetings",
      dateBS: "2081-08-04",
      endDateBS: "2081-08-06",
      dateAD: "2024-11-20",
      endDateAD: "2024-11-22",
      type: "parent",
      color: "#10b981",
      icon: "bi-chat",
      description: "अभिभावकहरूसँग व्यक्तिगत भेटघाट",
      englishDescription: "Individual meetings with parents",
      location: "कक्षा कोठाहरू",
      englishLocation: "Classrooms",
      time: "2:00 PM - 4:00 PM",
      duration: "3 days",
      category: "अभिभावक भेट",
      englishCategory: "Parent Meeting",
    },
    {
      id: 12,
      title: "जाडो बिदा सुरु",
      englishTitle: "Winter Vacation Begins",
      dateBS: "2081-09-04",
      endDateBS: "2081-09-21",
      dateAD: "2024-12-20",
      endDateAD: "2025-01-05",
      type: "holidays",
      color: "#ef4444",
      icon: "bi-snow",
      description: "सबै विद्यार्थीहरूको लागि जाडो बिदा",
      englishDescription: "Winter holidays for all students",
      location: "विद्यालय बन्द",
      englishLocation: "School Closed",
      time: "All day",
      duration: "17 days",
      category: "बिदा",
      englishCategory: "Vacation",
    },
    {
      id: 13,
      title: "वार्षिक खेलकुद दिवस",
      englishTitle: "Annual Sports Day",
      dateBS: "2081-11-02",
      dateAD: "2025-02-15",
      type: "events",
      color: "#f59e0b",
      icon: "bi-trophy",
      description: "वार्षिक खेलकुद प्रतियोगिता",
      englishDescription: "Annual sports competition",
      location: "विद्यालय मैदान",
      englishLocation: "School Ground",
      time: "8:00 AM - 4:00 PM",
      duration: "All day",
      category: "खेलकुद",
      englishCategory: "Sports",
    },
    {
      id: 14,
      title: "अन्तिम परीक्षा",
      englishTitle: "Final Examinations",
      dateBS: "2081-11-27",
      endDateBS: "2081-12-07",
      dateAD: "2025-03-10",
      endDateAD: "2025-03-20",
      type: "academic",
      color: "#667eea",
      icon: "bi-file-earmark-text",
      description: "सबै कक्षाका लागि अन्तिम परीक्षा",
      englishDescription: "Final examinations for all grades",
      location: "कक्षा कोठाहरू",
      englishLocation: "Classrooms",
      time: "9:00 AM - 12:00 PM",
      duration: "11 days",
      category: "परीक्षा",
      englishCategory: "Examinations",
    },
    {
      id: 15,
      title: "वार्षिक दिवस कार्यक्रम",
      englishTitle: "Annual Day Function",
      dateBS: "2081-12-12",
      dateAD: "2025-03-25",
      type: "events",
      color: "#f59e0b",
      icon: "bi-music-note-beamed",
      description: "वार्षिक सांस्कृतिक कार्यक्रम र पुरस्कार वितरण",
      englishDescription: "Annual cultural program and prize distribution",
      location: "सभा भवन",
      englishLocation: "Assembly Hall",
      time: "5:00 PM - 8:00 PM",
      duration: "3 hours",
      category: "सांस्कृतिक कार्यक्रम",
      englishCategory: "Cultural Program",
    },
    {
      id: 16,
      title: "होली समारोह",
      englishTitle: "Holi Celebration",
      dateBS: "2081-12-01",
      dateAD: "2025-03-14",
      type: "events",
      color: "#f59e0b",
      icon: "bi-palette",
      description: "रङ्गको पर्व समारोह",
      englishDescription: "Color festival celebration",
      location: "विद्यालय खेल मैदान",
      englishLocation: "School Playground",
      time: "9:00 AM - 12:00 PM",
      duration: "3 hours",
      category: "पर्व",
      englishCategory: "Festival",
    },
  ];

  // Event type filters
  const eventTypes = [
    { 
      id: "all", 
      name: "सबै कार्यक्रम", 
      englishName: "All Events",
      count: calendarEvents.length, 
      color: "#667eea" 
    },
    { 
      id: "academic", 
      name: "शैक्षिक", 
      englishName: "Academic",
      count: calendarEvents.filter(e => e.type === "academic").length, 
      color: "#667eea" 
    },
    { 
      id: "events", 
      name: "कार्यक्रमहरू", 
      englishName: "Events",
      count: calendarEvents.filter(e => e.type === "events").length, 
      color: "#f59e0b" 
    },
    { 
      id: "holidays", 
      name: "बिदाहरू", 
      englishName: "Holidays",
      count: calendarEvents.filter(e => e.type === "holidays").length, 
      color: "#ef4444" 
    },
    { 
      id: "parent", 
      name: "अभिभावक कार्यक्रम", 
      englishName: "Parent Programs",
      count: calendarEvents.filter(e => e.type === "parent").length, 
      color: "#10b981" 
    },
  ];

  // Get events for current month
  const getEventsForMonth = () => {
    const currentYear = calendarView === "nepali" ? currentBS.year : currentDate.getFullYear();
    const currentMonth = calendarView === "nepali" ? currentBS.month : currentDate.getMonth();
    
    return calendarEvents.filter(event => {
      const eventDate = calendarView === "nepali" 
        ? new Date(event.dateAD)
        : new Date(event.dateAD);
      
      const eventEndDate = calendarView === "nepali" 
        ? (event.endDateAD ? new Date(event.endDateAD) : eventDate)
        : (event.endDateAD ? new Date(event.endDateAD) : eventDate);
      
      const startOfMonth = calendarView === "nepali"
        ? convertToAD(currentYear, currentMonth, 1)
        : new Date(currentYear, currentMonth, 1);
      
      const endOfMonth = calendarView === "nepali"
        ? convertToAD(currentYear, currentMonth, nepaliCalendarData[currentYear][currentMonth])
        : new Date(currentYear, currentMonth + 1, 0);
      
      return (eventDate >= startOfMonth && eventDate <= endOfMonth) ||
             (eventEndDate >= startOfMonth && eventEndDate <= endOfMonth) ||
             (eventDate <= startOfMonth && eventEndDate >= endOfMonth);
    });
  };

  // Get events for specific day
  const getEventsForDay = (day) => {
    let date;
    if (calendarView === "nepali") {
      date = convertToAD(currentBS.year, currentBS.month, day);
    } else {
      date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    }
    
    const dateString = date.toISOString().split('T')[0];
    
    return calendarEvents.filter(event => {
      const eventDate = new Date(event.dateAD);
      const eventEndDate = event.endDateAD ? new Date(event.endDateAD) : eventDate;
      
      return date >= eventDate && date <= eventEndDate;
    });
  };

  // Navigation functions for Nepali calendar
  const prevMonth = () => {
    if (calendarView === "nepali") {
      let newYear = currentBS.year;
      let newMonth = currentBS.month - 1;
      
      if (newMonth < 0) {
        newMonth = 11;
        newYear--;
      }
      
      setCurrentBS({ ...currentBS, year: newYear, month: newMonth });
      setCurrentDate(convertToAD(newYear, newMonth, 1));
    } else {
      setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
      const newBS = convertToBS(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
      setCurrentBS(newBS);
    }
  };

  const nextMonth = () => {
    if (calendarView === "nepali") {
      let newYear = currentBS.year;
      let newMonth = currentBS.month + 1;
      
      if (newMonth > 11) {
        newMonth = 0;
        newYear++;
      }
      
      setCurrentBS({ ...currentBS, year: newYear, month: newMonth });
      setCurrentDate(convertToAD(newYear, newMonth, 1));
    } else {
      setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
      const newBS = convertToBS(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
      setCurrentBS(newBS);
    }
  };

  const goToToday = () => {
    const today = new Date();
    const todayBS = convertToBS(today);
    setCurrentDate(today);
    setCurrentBS(todayBS);
  };

  // Format date based on calendar view
  const formatDate = (dateString, isBS = false) => {
    if (isBS) {
      const [year, month, day] = dateString.split('-').map(Number);
      return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    }
    
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Check if date is today
  const isToday = (day) => {
    if (calendarView === "nepali") {
      const today = new Date();
      const todayBS = convertToBS(today);
      return day === todayBS.day && 
             currentBS.month === todayBS.month && 
             currentBS.year === todayBS.year;
    } else {
      const today = new Date();
      return day === today.getDate() && 
             currentDate.getMonth() === today.getMonth() && 
             currentDate.getFullYear() === today.getFullYear();
    }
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
    let daysInCurrentMonth;
    let firstDay;
    
    if (calendarView === "nepali") {
      daysInCurrentMonth = nepaliCalendarData[currentBS.year][currentBS.month];
      // Simplified: Assume Baisakh 1 starts on Sunday (0)
      firstDay = 0;
    } else {
      daysInCurrentMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
      firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
    }

    // Previous month's days
    let prevMonthDays;
    if (calendarView === "nepali") {
      let prevYear = currentBS.year;
      let prevMonth = currentBS.month - 1;
      if (prevMonth < 0) {
        prevMonth = 11;
        prevYear--;
      }
      prevMonthDays = nepaliCalendarData[prevYear][prevMonth];
    } else {
      prevMonthDays = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0).getDate();
    }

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
            {calendarView === "nepali" ? (
              <span className="nepali-digit">{convertToNepaliDigit(day)}</span>
            ) : (
              day
            )}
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
                title={calendarView === "nepali" ? event.title : event.englishTitle}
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

  // Convert to Nepali digits
  const convertToNepaliDigit = (num) => {
    const nepaliDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
    return num.toString().split('').map(digit => nepaliDigits[parseInt(digit)]).join('');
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
                  {calendarView === "nepali" ? selectedEvent.category : selectedEvent.englishCategory}
                </h5>
              </div>
              <button type="button" className="btn-close btn-close-white" onClick={() => setSelectedEvent(null)}></button>
            </div>
            
            <div className="modal-body">
              <h4 className="mb-3 fw-bold">
                {calendarView === "nepali" ? selectedEvent.title : selectedEvent.englishTitle}
              </h4>
              <p className="text-muted mb-4">
                {calendarView === "nepali" ? selectedEvent.description : selectedEvent.englishDescription}
              </p>
              
              <div className="row g-3">
                <div className="col-12">
                  <div className="d-flex align-items-start">
                    <i className="bi bi-calendar text-primary me-3 mt-1 fs-5"></i>
                    <div>
                      <small className="text-muted d-block">Date</small>
                      <div className="fw-medium">
                        {calendarView === "nepali" ? (
                          <>
                            <div>BS: {formatDate(selectedEvent.dateBS, true)}</div>
                            <div className="text-muted small mt-1">
                              AD: {formatDate(selectedEvent.dateAD)}
                            </div>
                          </>
                        ) : (
                          <>
                            <div>{formatDate(selectedEvent.dateAD)}</div>
                            <div className="text-muted small mt-1">
                              BS: {formatDate(selectedEvent.dateBS, true)}
                            </div>
                          </>
                        )}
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
                        {calendarView === "nepali" ? selectedEvent.location : selectedEvent.englishLocation}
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
    if (calendarView === "nepali") {
      return nepaliMonths[currentBS.month];
    } else {
      return englishMonths[currentDate.getMonth()];
    }
  };

  // Get current year
  const getCurrentYear = () => {
    if (calendarView === "nepali") {
      return currentBS.year;
    } else {
      return currentDate.getFullYear();
    }
  };

  return (
    <div className="school-calendar bg-light min-vh-100">
      {/* Header Section */}
      <div className="calendar-header bg-gradient-primary text-white py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h1 className="display-5 fw-bold mb-3">
                <i className="bi bi-calendar-event me-3"></i>
                {calendarView === "nepali" ? "विद्यालय पात्रो २०८१" : "School Calendar 2081"}
              </h1>
              <p className="lead mb-0 opacity-75">
                {calendarView === "nepali" 
                  ? "हेलियो मोन्टेस्सोरी विद्यालयको सबै शैक्षिक तालिका, कार्यक्रम र बिदाहरूसँग अपडेट रहनुहोस्"
                  : "Stay updated with all academic schedules, events, and holidays at Helio Montessori School"}
              </p>
            </div>
            <div className="col-lg-4 text-lg-end mt-4 mt-lg-0">
              <div className="d-inline-block p-3 rounded-3 bg-white-10">
                <div className="d-flex align-items-center mb-2">
                  <i className="bi bi-calendar-range me-2"></i>
                  <span className="fw-semibold">
                    {calendarView === "nepali" 
                      ? "शैक्षिक वर्ष: २०८१" 
                      : "Academic Year: 2081"}
                  </span>
                </div>
                <p className="mb-0 small opacity-75">
                  {calendarView === "nepali" 
                    ? "बैशाख १, २०८१ - चैत्र ३०, २०८१" 
                    : "Baisakh 1, 2081 - Chaitra 30, 2081"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="calendar-main py-5">
        <div className="container">
          {/* Calendar View Toggle */}
          <div className="row mb-4">
            <div className="col-12">
              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <div className="d-flex justify-content-center">
                    <div className="btn-group" role="group">
                      <button 
                        className={`btn ${calendarView === "nepali" ? "btn-primary" : "btn-outline-primary"}`}
                        onClick={() => setCalendarView("nepali")}
                      >
                        <i className="bi bi-calendar3 me-2"></i>
                        बिक्रम सम्बत (नेपाली)
                      </button>
                      <button 
                        className={`btn ${calendarView === "english" ? "btn-primary" : "btn-outline-primary"}`}
                        onClick={() => setCalendarView("english")}
                      >
                        <i className="bi bi-calendar3 me-2"></i>
                        Gregorian (English)
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="row g-4 mb-5">
            <div className="col-md-3 col-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body d-flex align-items-center">
                  <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '60px', height: '60px', backgroundColor: '#667eea' }}>
                    <i className="bi bi-mortarboard fs-4 text-white"></i>
                  </div>
                  <div>
                    <h3 className="mb-0 fw-bold">{eventTypes[1].count}</h3>
                    <p className="text-muted mb-0 small">
                      {calendarView === "nepali" ? "शैक्षिक कार्यक्रम" : "Academic Events"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-md-3 col-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body d-flex align-items-center">
                  <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '60px', height: '60px', backgroundColor: '#f59e0b' }}>
                    <i className="bi bi-calendar-event fs-4 text-white"></i>
                  </div>
                  <div>
                    <h3 className="mb-0 fw-bold">{eventTypes[2].count}</h3>
                    <p className="text-muted mb-0 small">
                      {calendarView === "nepali" ? "विद्यालय कार्यक्रम" : "School Events"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-md-3 col-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body d-flex align-items-center">
                  <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '60px', height: '60px', backgroundColor: '#ef4444' }}>
                    <i className="bi bi-calendar-x fs-4 text-white"></i>
                  </div>
                  <div>
                    <h3 className="mb-0 fw-bold">{eventTypes[3].count}</h3>
                    <p className="text-muted mb-0 small">
                      {calendarView === "nepali" ? "बिदाहरू" : "Holidays"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-md-3 col-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body d-flex align-items-center">
                  <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '60px', height: '60px', backgroundColor: '#10b981' }}>
                    <i className="bi bi-people fs-4 text-white"></i>
                  </div>
                  <div>
                    <h3 className="mb-0 fw-bold">{eventTypes[4].count}</h3>
                    <p className="text-muted mb-0 small">
                      {calendarView === "nepali" ? "अभिभावक कार्यक्रम" : "Parent Programs"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            {/* Left Column - Calendar View */}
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
                        {calendarView === "nepali" ? "महिना दृश्य" : "Month View"}
                      </button>
                      <button 
                        className={`btn ${viewMode === 'list' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => setViewMode('list')}
                      >
                        <i className="bi bi-list-ul me-2"></i>
                        {calendarView === "nepali" ? "सूची दृश्य" : "List View"}
                      </button>
                    </div>
                    
                    <div className="d-flex align-items-center gap-3">
                      <button className="btn btn-outline-secondary btn-sm" onClick={prevMonth}>
                        <i className="bi bi-chevron-left"></i>
                      </button>
                      <h4 className="mb-0 fw-bold text-center">
                        {getCurrentMonthName()} {getCurrentYear()}
                        <br />
                        {calendarView === "nepali" ? (
                          <small className="text-muted fs-6">
                            ({englishMonths[currentDate.getMonth()]} {currentDate.getFullYear()})
                          </small>
                        ) : (
                          <small className="text-muted fs-6">
                            ({nepaliMonths[currentBS.month]} {currentBS.year})
                          </small>
                        )}
                      </h4>
                      <button className="btn btn-outline-secondary btn-sm" onClick={nextMonth}>
                        <i className="bi bi-chevron-right"></i>
                      </button>
                    </div>
                    
                    <button className="btn btn-primary" onClick={goToToday}>
                      <i className="bi bi-calendar-check me-2"></i>
                      {calendarView === "nepali" ? "आज" : "Today"}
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
                          {calendarView === "nepali" ? type.name : type.englishName}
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
                        {calendarView === "nepali" 
                          ? ['आइत', 'सोम', 'मङ्गल', 'बुध', 'बिही', 'शुक्र', 'शनि'].map(day => (
                              <div key={day} className="col text-center fw-semibold py-2">
                                {day}
                              </div>
                            ))
                          : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                              <div key={day} className="col text-center fw-semibold py-2">
                                {day}
                              </div>
                            ))
                        }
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
                        {calendarView === "nepali" 
                          ? `${getCurrentMonthName()} का कार्यक्रमहरू` 
                          : `Events for ${getCurrentMonthName()}`}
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
                                  {calendarView === "nepali" 
                                    ? convertToNepaliDigit(parseInt(event.dateBS.split('-')[2]))
                                    : parseInt(event.dateAD.split('-')[2])
                                  }
                                </div>
                                <div className="text-muted small text-uppercase">
                                  {calendarView === "nepali" 
                                    ? nepaliMonthNames[parseInt(event.dateBS.split('-')[1]) - 1].slice(0, 3)
                                    : englishMonths[parseInt(event.dateAD.split('-')[1]) - 1].slice(0, 3)
                                  }
                                </div>
                              </div>
                              <div className="col">
                                <div className="d-flex justify-content-between align-items-start">
                                  <h6 className="mb-1 fw-semibold">
                                    {calendarView === "nepali" ? event.title : event.englishTitle}
                                  </h6>
                                  <span className="badge" style={{ backgroundColor: event.color, color: 'white' }}>
                                    {calendarView === "nepali" ? event.category : event.englishCategory}
                                  </span>
                                </div>
                                <p className="mb-2 text-muted small">
                                  {calendarView === "nepali" ? event.description : event.englishDescription}
                                </p>
                                <div className="d-flex gap-3">
                                  <small className="text-muted">
                                    <i className="bi bi-clock me-1"></i>
                                    {event.time}
                                  </small>
                                  <small className="text-muted">
                                    <i className="bi bi-geo-alt me-1"></i>
                                    {calendarView === "nepali" ? event.location : event.englishLocation}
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
                    {calendarView === "nepali" ? "आगामी कार्यक्रम" : "Upcoming Events"}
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
                              {calendarView === "nepali" 
                                ? convertToNepaliDigit(parseInt(event.dateBS.split('-')[2]))
                                : parseInt(event.dateAD.split('-')[2])
                              }
                            </div>
                            <div className="text-muted small text-uppercase">
                              {calendarView === "nepali" 
                                ? nepaliMonthNames[parseInt(event.dateBS.split('-')[1]) - 1].slice(0, 3)
                                : englishMonths[parseInt(event.dateAD.split('-')[1]) - 1].slice(0, 3)
                              }
                            </div>
                          </div>
                          <div className="col">
                            <h6 className="mb-1 fw-semibold">
                              {calendarView === "nepali" ? event.title : event.englishTitle}
                            </h6>
                            <p className="text-muted small mb-2">
                              {calendarView === "nepali" ? event.description : event.englishDescription}
                            </p>
                            <span className="badge" style={{ backgroundColor: event.color, color: 'white' }}>
                              {calendarView === "nepali" ? event.category : event.englishCategory}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-4">
                      <i className="bi bi-calendar-x fs-1 text-muted mb-3 d-block"></i>
                      <p className="text-muted mb-0">
                        {calendarView === "nepali" 
                          ? "आगामी ३० दिनमा कुनै कार्यक्रम छैन" 
                          : "No upcoming events in the next 30 days"}
                      </p>
                    </div>
                  )}
                </div>
                <div className="card-footer bg-white border-0">
                  <button className="btn btn-outline-primary w-100">
                    <i className="bi bi-download me-2"></i>
                    {calendarView === "nepali" ? "पात्रो डाउनलोड (.ics)" : "Download Calendar (.ics)"}
                  </button>
                </div>
              </div>

              {/* Legend */}
              <div className="card border-0 shadow-sm mb-4">
                <div className="card-header bg-white border-0 pt-3">
                  <h5 className="mb-0 fw-bold">
                    <i className="bi bi-tags me-2 text-primary"></i>
                    {calendarView === "nepali" ? "कार्यक्रम प्रकार" : "Event Types"}
                  </h5>
                </div>
                <div className="card-body">
                  {eventTypes.slice(1).map(type => (
                    <div key={type.id} className="d-flex justify-content-between align-items-center mb-2">
                      <div className="d-flex align-items-center">
                        <div className="rounded-circle me-2" style={{ width: '12px', height: '12px', backgroundColor: type.color }}></div>
                        <span>{calendarView === "nepali" ? type.name : type.englishName}</span>
                      </div>
                      <span className="badge bg-light text-dark">{type.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Important Dates */}
              <div className="card border-0 shadow-sm">
                <div className="card-header bg-white border-0 pt-3">
                  <h5 className="mb-0 fw-bold">
                    <i className="bi bi-star me-2 text-primary"></i>
                    {calendarView === "nepali" ? "मुख्य मितिहरू" : "Key Dates"}
                  </h5>
                </div>
                <div className="card-body">
                  <ul className="list-unstyled mb-0">
                    <li className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-muted">
                        {calendarView === "nepali" ? "नयाँ शैक्षिक वर्ष:" : "New Academic Year:"}
                      </span>
                      <span className="fw-medium text-primary">बैशाख १, २०८१</span>
                    </li>
                    <li className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-muted">
                        {calendarView === "nepali" ? "गर्मी बिदा:" : "Summer Vacation:"}
                      </span>
                      <span className="fw-medium text-primary">जेठ १८ - असार ३०, २०८१</span>
                    </li>
                    <li className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-muted">
                        {calendarView === "nepali" ? "दशैं बिदा:" : "Dashain Holidays:"}
                      </span>
                      <span className="fw-medium text-primary">असोज २४ - कार्तिक ४, २०८१</span>
                    </li>
                    <li className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-muted">
                        {calendarView === "nepali" ? "जाडो बिदा:" : "Winter Vacation:"}
                      </span>
                      <span className="fw-medium text-primary">पौष ४ - माघ २१, २०८१</span>
                    </li>
                    <li className="d-flex justify-content-between py-2">
                      <span className="text-muted">
                        {calendarView === "nepali" ? "अन्तिम परीक्षा:" : "Final Exams:"}
                      </span>
                      <span className="fw-medium text-primary">फाल्गुन २७ - चैत्र ७, २०८१</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Event Detail Modal */}
      {selectedEvent && renderEventModal()}
    </div>
  );
};

export default SchoolCalendar;