// src/routes/AdminRoutes.jsx - UPDATED
import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "../auth/AuthContext";
import ProtectedRoute from "../auth/ProtectedRoute";
import AdminLayout from "../components/AdminLayout";
import Dashboard from "../pages/Dashboard";
import Contacts from "../pages/Contacts";
import Events from "../pages/Events";
import Admissions from "../pages/Admissions";
import Team from "../pages/Team";
import Gallery from "../pages/Gallery";
import News from "../pages/News";
import NewsAdd from "../pages/NewsAdd";
import NewsEdit from "../pages/NewsEdit";
import Calendar from "../pages/Calendar";
import Careers from "../pages/Careers";
import Facilities from "../pages/Facilities";
import Programs from "../pages/Programs";
import FAQs from "../pages/FAQs";
import Login from "../pages/Login";
import Register from "../pages/Register";
import { NotificationProvider } from "../contexts/NotificationContext";
import NotificationsPage from "../pages/NotificationsPage";
import HeroSlidesAdmin from "../pages/HeroSlides";

export default function AdminRoutes() {
  return (
    <AuthProvider>
      <Routes>
        {/* PUBLIC ROUTES - No NotificationProvider */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* PROTECTED ROUTES - WITH NotificationProvider */}
        <Route element={<ProtectedRoute />}>
          {/* Wrap protected routes with NotificationProvider */}
          <Route
            element={
              <NotificationProvider>
                <AdminLayout />
              </NotificationProvider>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="hero-slides" element={<HeroSlidesAdmin />} />
            <Route path="contacts" element={<Contacts />} />
            <Route path="events" element={<Events />} />
            <Route path="admissions" element={<Admissions />} />
            <Route path="team" element={<Team />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="careers" element={<Careers />} />
            <Route path="news" element={<News />} />
            <Route path="news/add" element={<NewsAdd />} />
            <Route path="news/edit/:id" element={<NewsEdit />} />
            <Route path="facilities" element={<Facilities />} />
            <Route path="programs" element={<Programs />} />
            <Route path="faqs" element={<FAQs />} />
            <Route path="notifications" element={<NotificationsPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AuthProvider>
  );
}
