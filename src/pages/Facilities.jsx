import React, { useState, useEffect } from "react";
import "../styles/Facilities/SimpleFacilities.css";
import { getPublicFacilities } from "../services/facilitiesApi";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.denishshrestha01.com.np";

export default function Facilities() {
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFacilities();
  }, []);

  const fetchFacilities = async () => {
    try {
      setLoading(true);
      const response = await getPublicFacilities();

      // Mock data for food, hygiene, and health facilities
      const mockFacilities = [
        {
          id: "mock-1",
          name: "Modern Cafeteria",
          description:
            "A spacious and hygienic dining area serving nutritious meals prepared with fresh ingredients.",
          image:
            "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=500&h=300&fit=crop",
          features: [
            "Nutritious Meals",
            "Hygienic Kitchen",
            "Fresh Ingredients",
          ],
        },
        {
          id: "mock-2",
          name: "Health & Hygiene Center",
          description:
            "Dedicated facility ensuring student health with regular check-ups and hygiene maintenance.",
          image:
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=500&h=300&fit=crop",
          features: ["Health Check-ups", "Sanitization", "Medical Support"],
        },
        {
          id: "mock-3",
          name: "Clean Washrooms",
          description:
            "Well-maintained and regularly sanitized washroom facilities with proper hygiene protocols.",
          image:
            "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&h=300&fit=crop",
          features: [
            "Regular Cleaning",
            "Hand Sanitizers",
            "Proper Ventilation",
          ],
        },
        {
          id: "mock-4",
          name: "Food Safety Kitchen",
          description:
            "State-of-the-art kitchen following strict food safety standards and hygiene protocols.",
          image:
            "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=300&fit=crop",
          features: [
            "Food Safety Standards",
            "Quality Control",
            "Trained Staff",
          ],
        },
        {
          id: "mock-5",
          name: "Water Purification System",
          description:
            "Advanced water filtration and purification system ensuring safe drinking water for all students.",
          image:
            "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=300&fit=crop",
          features: ["Pure Water", "Regular Testing", "Safe Consumption"],
        },
        {
          id: "mock-6",
          name: "Organic Garden",
          description:
            "On-campus organic garden where fresh vegetables and herbs are grown for the school meals.",
          image:
            "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&h=300&fit=crop",
          features: [
            "Organic Produce",
            "Fresh Vegetables",
            "Educational Value",
          ],
        },
      ];

      let allFacilities = [...mockFacilities];

      if (response.success && response.data && response.data.length > 0) {
        const transformedFacilities = response.data.map((facility) => ({
          id: facility._id,
          name: facility.name,
          description:
            facility.description ||
            "A modern facility designed for student excellence.",
          image: facility.image
            ? `${API_BASE_URL}${facility.image}`
            : "/placeholder-facility.jpg",
          features: facility.features || [
            "Modern Equipment",
            "Professional Staff",
            "Safe Environment",
          ],
        }));

        allFacilities = [...mockFacilities, ...transformedFacilities];
      }

      setFacilities(allFacilities);
    } catch (err) {
      // Still show mock data on error
      const mockFacilities = [
        {
          id: "mock-1",
          name: "Modern Cafeteria",
          description:
            "A spacious and hygienic dining area serving nutritious meals prepared with fresh ingredients.",
          image:
            "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=500&h=300&fit=crop",
          features: [
            "Nutritious Meals",
            "Hygienic Kitchen",
            "Fresh Ingredients",
          ],
        },
        {
          id: "mock-2",
          name: "Health & Hygiene Center",
          description:
            "Dedicated facility ensuring student health with regular check-ups and hygiene maintenance.",
          image:
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=500&h=300&fit=crop",
          features: ["Health Check-ups", "Sanitization", "Medical Support"],
        },
        {
          id: "mock-3",
          name: "Clean Washrooms",
          description:
            "Well-maintained and regularly sanitized washroom facilities with proper hygiene protocols.",
          image:
            "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&h=300&fit=crop",
          features: [
            "Regular Cleaning",
            "Hand Sanitizers",
            "Proper Ventilation",
          ],
        },
        {
          id: "mock-4",
          name: "Food Safety Kitchen",
          description:
            "State-of-the-art kitchen following strict food safety standards and hygiene protocols.",
          image:
            "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=300&fit=crop",
          features: [
            "Food Safety Standards",
            "Quality Control",
            "Trained Staff",
          ],
        },
        {
          id: "mock-5",
          name: "Water Purification System",
          description:
            "Advanced water filtration and purification system ensuring safe drinking water for all students.",
          image:
            "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=300&fit=crop",
          features: ["Pure Water", "Regular Testing", "Safe Consumption"],
        },
        {
          id: "mock-6",
          name: "Organic Garden",
          description:
            "On-campus organic garden where fresh vegetables and herbs are grown for the school meals.",
          image:
            "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&h=300&fit=crop",
          features: [
            "Organic Produce",
            "Fresh Vegetables",
            "Educational Value",
          ],
        },
      ];
      setFacilities(mockFacilities);
    } finally {
      setLoading(false);
    }
  };

  const getFeatureIcon = (feature) => {
    const iconMap = {
      "Modern Equipment": "bi-gear",
      "Professional Staff": "bi-person-badge",
      "Safe Environment": "bi-shield-check",
      "Wi-Fi Available": "bi-wifi",
      "Air Conditioned": "bi-thermometer-half",
      "24/7 Access": "bi-clock",
      "Nutritious Meals": "bi-heart-pulse",
      "Hygienic Kitchen": "bi-droplet-half",
      "Fresh Ingredients": "bi-flower1",
      "Health Check-ups": "bi-hospital",
      Sanitization: "bi-shield-plus",
      "Medical Support": "bi-bandaid",
      "Regular Cleaning": "bi-brush",
      "Hand Sanitizers": "bi-droplet",
      "Proper Ventilation": "bi-wind",
      "Food Safety Standards": "bi-award",
      "Quality Control": "bi-check-circle",
      "Trained Staff": "bi-mortarboard",
      "Pure Water": "bi-droplet-fill",
      "Regular Testing": "bi-clipboard-check",
      "Safe Consumption": "bi-cup-straw",
      "Organic Produce": "bi-tree",
      "Fresh Vegetables": "bi-flower2",
      "Educational Value": "bi-book",
    };
    return iconMap[feature] || "bi-check-circle";
  };

  return (
    <div className="simple-facilities">
      {/* Header Section */}
      <div className="facilities-header">
        <div className="container">
          <h1 className="facilities-title">Our Facilities</h1>
          <p className="facilities-subtitle">
            Discover our modern facilities designed to provide the best learning
            environment
          </p>
        </div>
      </div>

      {/* Facilities Content */}
      <div className="facilities-content">
        <div className="container">
          {loading && (
            <div className="loading-state">
              <div className="spinner-border" role="status"></div>
              <p>Loading facilities...</p>
            </div>
          )}

          {error && (
            <div className="error-state">
              <i className="bi bi-exclamation-triangle"></i>
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && facilities.length > 0 && (
            <div className="facilities-grid">
              {facilities.map((facility) => (
                <div key={facility.id} className="facility-card">
                  <div className="facility-image">
                    <img src={facility.image} alt={facility.name} />
                  </div>
                  <div className="facility-content">
                    <h3 className="facility-name">{facility.name}</h3>
                    <p className="facility-description">
                      {facility.description}
                    </p>
                    <div className="facility-features">
                      {facility.features.slice(0, 3).map((feature, index) => (
                        <div key={index} className="feature-item">
                          <i className={getFeatureIcon(feature)}></i>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && !error && facilities.length === 0 && (
            <div className="empty-state">
              <i className="bi bi-building"></i>
              <h3>No facilities available</h3>
              <p>Check back later for facility information</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
