import React from "react";
import HeroSection from "../components/Common/HeroSection";
import ContactForm from "../components/ContactUs/ContactUsForm";

const ContactUs = () => {
  return (
    <div>
      <HeroSection
        title="Contact Us"
        badgeText="We’re Here to Help"
        showBreadcrumb={true}
        height="35vh"
        breadcrumbItems={[
          { label: "Home", path: "/", icon: "bi-house" },
          { label: "Contact", path: "/contact" },
        ]}
        scrollIndicator={false}
        backgroundImage="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1920&q=80"
      />
      <ContactForm/>
    </div>
  );
};

export default ContactUs;
