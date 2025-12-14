import React from "react";
import Gallery from "../components/Gallery/Gallery";
import HeroSection from "../components/Common/HeroSection";

const GalleryPage = () => {
  return (
    <div>
      <HeroSection
        title="Gallery"
        badgeText="Snapshots of School Life"
        showBreadcrumb={true}
        height="35vh"
        breadcrumbItems={[
          { label: "Home", path: "/", icon: "bi-house" },
          { label: "Gallery", path: "/gallery" },
        ]}
        scrollIndicator={false}
        backgroundImage="https://images.unsplash.com/photo-1500336624523-d727130c3328?auto=format&fit=crop&w=1920&q=80"
      />

      <Gallery />
    </div>
  );
};

export default GalleryPage;
