import React from "react";
import HeroSection from "../components/Common/HeroSection";
import TestimonialsPage from "../components/Testimonials/TestimonialsPage";

const ParentsTestimonials = () => {
  return (
    <div>
      <HeroSection
        title="Parents' Testimonials"
        badgeText="Voices of Trust & Experience"
        showBreadcrumb={true}
        height="35vh"
        breadcrumbItems={[
          { label: "Home", path: "/", icon: "bi-house" },
          { label: "Parents' Testimonials", path: "/parents-testimonials" },
        ]}
        scrollIndicator={false}
        backgroundImage="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1920&q=80"
      />
      <TestimonialsPage/>
    </div>
  );
};

export default ParentsTestimonials;
