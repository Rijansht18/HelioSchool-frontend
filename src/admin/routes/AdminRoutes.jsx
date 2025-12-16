import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "../auth/AuthContext";
import ProtectedRoute from "../auth/ProtectedRoute";
import AdminLayout from "../components/AdminLayout";
import Dashboard from "../pages/Dashboard";
import Contacts from "../pages/Contacts";
import Testimonials from "../pages/Testimonials";
import Events from "../pages/Events";
import Admissions from "../pages/Admissions";
import Team from "../pages/Team";
import Gallery from "../pages/Gallery";
import News from "../pages/News";
import Facilities from "../pages/Facilities";
import Programs from "../pages/Programs";
import FAQs from "../pages/FAQs";
import Login from "../pages/Login";
import Register from "../pages/Register";

export default function AdminRoutes() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="contacts" element={<Contacts />} />
            <Route path="testimonials" element={<Testimonials />} />
            <Route path="events" element={<Events />} />
            <Route path="admissions" element={<Admissions />} />
            <Route path="team" element={<Team />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="news" element={<News />} />
            <Route path="facilities" element={<Facilities />} />
            <Route path="programs" element={<Programs />} />
            <Route path="faqs" element={<FAQs />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AuthProvider>
  );
}

