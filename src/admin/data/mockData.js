export const kpis = [
  { label: "New Contacts", value: 42, delta: "+12%", tone: "positive" },
  { label: "Pending Testimonials", value: 7, delta: "-2%", tone: "warning" },
  { label: "Upcoming Events", value: 5, delta: "+1", tone: "info" },
  { label: "Avg. Response Time", value: "1.8h", delta: "-0.4h", tone: "positive" },
];

export const contacts = [
  {
    id: 1,
    name: "Priya Sharma",
    email: "priya@example.com",
    subject: "Admission Process",
    priority: "High",
    status: "New",
    receivedAt: "Today, 09:10",
  },
  {
    id: 2,
    name: "Rahul Verma",
    email: "rahul@example.com",
    subject: "School Tour Request",
    priority: "Medium",
    status: "In Review",
    receivedAt: "Today, 08:30",
  },
  {
    id: 3,
    name: "Anita Koirala",
    email: "anita@example.com",
    subject: "Curriculum Question",
    priority: "Low",
    status: "Closed",
    receivedAt: "Yesterday, 16:20",
  },
];

export const testimonials = [
  {
    id: 1,
    parent: "Sanjay Gupta",
    child: "Aarav (LKG)",
    rating: 5,
    status: "Pending",
    title: "Great teachers and staff!",
  },
  {
    id: 2,
    parent: "Meena Rana",
    child: "Riya (Nursery)",
    rating: 4,
    status: "Approved",
    title: "Loving the activities",
  },
  {
    id: 3,
    parent: "Kishor Lama",
    child: "Kushal (UKG)",
    rating: 5,
    status: "Pending",
    title: "Strong learning environment",
  },
];

export const events = [
  { id: 1, title: "Parent Orientation", date: "Jan 15", status: "Scheduled" },
  { id: 2, title: "Science Fair", date: "Jan 28", status: "Draft" },
  { id: 3, title: "Sports Day", date: "Feb 10", status: "Planning" },
  { id: 4, title: "Art Showcase", date: "Feb 22", status: "Scheduled" },
];

export const team = [
  { id: 1, name: "Anjali Shrestha", role: "Principal", email: "anjali@helio.edu", phone: "+977-9801000101", bio: "Leading Helio with 12+ years in early education.", avatar: "AS" },
  { id: 2, name: "Rahul Khadka", role: "Academic Coordinator", email: "rahul@helio.edu", phone: "+977-9802000202", bio: "Curriculum design and teacher mentoring.", avatar: "RK" },
  { id: 3, name: "Sneha Rana", role: "Montessori Lead", email: "sneha@helio.edu", phone: "+977-9803000303", bio: "Hands-on learning specialist.", avatar: "SR" },
  { id: 4, name: "Kiran Lama", role: "Sports Coach", email: "kiran@helio.edu", phone: "+977-9804000404", bio: "Physical literacy and teamwork builder.", avatar: "KL" },
];

export const gallery = [
  { id: 1, title: "Science Lab", category: "Academic", description: "Hands-on experiments.", image: "/images/hero/hero-1.jpg" },
  { id: 2, title: "Playground", category: "Sports", description: "Outdoor fun and safety.", image: "/images/hero/hero-2.jpg" },
  { id: 3, title: "Art Studio", category: "Events", description: "Creative expression zone.", image: "/images/hero/hero-3.jpg" },
  { id: 4, title: "Library", category: "Campus", description: "Reading corner for kids.", image: "/images/hero/hero-4.jpg" },
];

export const news = [
  { id: 1, title: "STEM Week Announced", excerpt: "Five-day STEM immersion for UKG.", author: "Admin", date: "Jan 05", status: "Published" },
  { id: 2, title: "Winter Break Reminder", excerpt: "School closed Jan 20-25.", author: "Admin", date: "Dec 28", status: "Draft" },
  { id: 3, title: "New Library Corner", excerpt: "Expanded early readers collection.", author: "Admin", date: "Dec 15", status: "Published" },
];

export const admissions = [
  { id: 1, student: "Aarav Sharma", grade: "Nursery", parent: "Rohit Sharma", email: "rohit@example.com", phone: "+977-9801111111", status: "Pending", submitted: "Today" },
  { id: 2, student: "Mia Lama", grade: "LKG", parent: "Mina Lama", email: "mina@example.com", phone: "+977-9802222222", status: "Approved", submitted: "Yesterday" },
  { id: 3, student: "Kabir Gurung", grade: "UKG", parent: "Sanjay Gurung", email: "sanjay@example.com", phone: "+977-9803333333", status: "Waitlisted", submitted: "2 days ago" },
  { id: 4, student: "Riya Koirala", grade: "Playgroup", parent: "Kiran Koirala", email: "kiran@example.com", phone: "+977-9804444444", status: "Rejected", submitted: "Dec 10" },
];

export const facilities = [
  { id: 1, name: "Library", description: "Cozy reading space with early readers.", icon: "bi-book" },
  { id: 2, name: "Science Lab", description: "Age-appropriate STEM lab.", icon: "bi-beaker" },
  { id: 3, name: "Sports Complex", description: "Indoor and outdoor play areas.", icon: "bi-basketball" },
  { id: 4, name: "Art Studio", description: "Creative corner for crafts and art.", icon: "bi-brush" },
];

export const programs = [
  { id: 1, name: "Playgroup", duration: "1 year", eligibility: "Age 2+", description: "Foundations through play." },
  { id: 2, name: "Nursery", duration: "1 year", eligibility: "Age 3+", description: "Social skills and early literacy." },
  { id: 3, name: "LKG", duration: "1 year", eligibility: "Age 4+", description: "Pre-math, language, curiosity." },
  { id: 4, name: "UKG", duration: "1 year", eligibility: "Age 5+", description: "School readiness and confidence." },
];

export const faqs = [
  { id: 1, category: "Admissions", question: "When do admissions open?", answer: "Rolling admissions year-round.", status: "Published" },
  { id: 2, category: "Academics", question: "What curriculum is followed?", answer: "Montessori-inspired with thematic units.", status: "Published" },
  { id: 3, category: "Facilities", question: "Is there a school transport?", answer: "Shuttle options available in select routes.", status: "Draft" },
  { id: 4, category: "General", question: "Do you offer school tours?", answer: "Yes, book via the contact form.", status: "Published" },
];

