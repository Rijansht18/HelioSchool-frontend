import React from "react";
import HeroSection from "../components/Common/HeroSection";
import FAQPage from "../components/FAQ/FAQPage";

const FAQ = () => {
  return (
    <div>
      <HeroSection
        title="Frequently Asked Questions"
        badgeText="Find Your Answers"
        showBreadcrumb={true}
        height="35vh"
        breadcrumbItems={[
          { label: "Home", path: "/", icon: "bi-house" },
          { label: "FAQ", path: "/faq" },
        ]}
        scrollIndicator={false}
        backgroundImage="https://images.unsplash.com/photo-1584697964192-45c1d3a8f47b?auto=format&fit=crop&w=1920&q=80"
      />
      <FAQPage/>
    </div>
  );
};

export default FAQ;
