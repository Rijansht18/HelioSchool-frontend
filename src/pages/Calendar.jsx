import React from "react";
import SchoolCalendar from "../components/Calendar/SchoolCalendar";
import HeroSection from "../components/Common/HeroSection";

function Calendar() {
  return (
    <div>
      <HeroSection
        title="Academic Calendar"
        badgeText="Events, Holidays & Important Dates"
        showBreadcrumb={true}
        height="20vh"
        breadcrumbItems={[
          { label: "Home", path: "/", icon: "bi-house" },
          { label: "Calendar", path: "/calendar" },
        ]}
        scrollIndicator={false}
        backgroundImage="https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&w=1920&q=80"
      />

      <SchoolCalendar />
    </div>
  );
}

export default Calendar;
