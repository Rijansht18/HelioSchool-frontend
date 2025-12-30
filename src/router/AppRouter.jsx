import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";

/* Common Layout Components */
import Navbar from "../components/Common/Navbar";
import Footer from "../components/Common/Footer";

/* Public Pages */
import Home from "../pages/Home";
import About from "../pages/About";
import Principal from "../pages/Principal";
import Team from "../pages/Team";
import Facilities from "../pages/Facilities";
import Curriculum from "../pages/Curriculum";
import Admission from "../pages/Admission";
import Gallery from "../pages/Gallery";
import Legacy from "../pages/Legacy";
import Playgroup from "../pages/Playgroup";
import Nursery from "../pages/Nursery";
import LKG from "../pages/LKG";
import UKG from "../pages/UKG";
import FAQ from "../pages/FAQ";
import ContactUs from "../pages/ContactUs";
import Calendar from "../pages/Calendar";
import News from "../pages/News";
import TestimonialsPage from "../pages/TestimonialsPage";
import CareersPage from "../pages/CareersPage";
import JobApplyPage from "../pages/JobApplyPage";
import Programs from "../pages/Programs";
import NotFound from "../pages/NotFound";

/* Admin */
import AdminRoutes from "../admin/routes/AdminRoutes";

/* ---------- Layouts ---------- */

function PublicLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

function AdminLayout() {
  return <Outlet />;
}

/* ---------- Router ---------- */

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Website Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/principal" element={<Principal />} />
          <Route path="/team" element={<Team />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/curriculum" element={<Curriculum />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/legacy" element={<Legacy />} />
          <Route path="/playgroup" element={<Playgroup />} />
          <Route path="/nursery" element={<Nursery />} />
          <Route path="/lkg" element={<LKG />} />
          <Route path="/ukg" element={<UKG />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/news" element={<News />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/careers/:careerId/apply" element={<JobApplyPage />} />
          <Route path="/programs" element={<Programs />} />

          {/* Public 404 */}
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Admin Routes (NO Navbar & Footer) */}
        <Route element={<AdminLayout />}>
          <Route path="/admin/*" element={<AdminRoutes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
