import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./sidebar";
import Header from "./header";

// Map routes to page titles
const pageTitles = {
  "/admin": "Dashboard",
  "/admin/contacts": "Contacts",
  "/admin/admissions": "Admissions",
  "/admin/team": "Team",
  "/admin/events": "Events",
  "/admin/gallery": "Gallery",
  "/admin/news": "News",
  "/admin/news/add": "Add News",
  "/admin/news/edit/:id": "Edit News",
  "/admin/facilities": "Facilities",
  "/admin/programs": "Programs",
  "/admin/testimonials": "Testimonials",
  "/admin/faqs": "FAQs",
  "/admin/notifications": "Notifications",
};

export default function AdminLayout() {
  const location = useLocation();
  
  // Handle dynamic routes
  let pageTitle = pageTitles[location.pathname];
  if (!pageTitle) {
    // Check for dynamic routes
    if (location.pathname.startsWith("/admin/news/edit/")) {
      pageTitle = "Edit News";
    } else if (location.pathname.startsWith("/admin/news/add")) {
      pageTitle = "Add News";
    } else {
      pageTitle = "Dashboard";
    }
  }

  return (
    <div className="d-flex vh-100 bg-light">
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column overflow-hidden">
        <Header pageTitle={pageTitle} />
        <main className="flex-grow-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

