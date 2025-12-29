import React, { useState, useEffect } from "react"
import FacilityCard from "../components/Facilities/FacilityCard"
import "../styles/Facilities/FacilitiesContent.css"
import { getPublicFacilities } from "../services/facilitiesApi"

// Map backend icon names to frontend icon types
const iconTypeMap = {
  "bi-book": "library",
  "bi-flask": "medical",
  "bi-dumbbell": "sports",
  "bi-brush": "play",
  "bi-display": "play",
  "bi-utensils": "meals",
  "bi-people": "play",
  "bi-shield-check": "safety",
  "bi-heart-pulse": "medical",
  "bi-hospital": "firstaid",
  "bi-droplet": "hygiene",
  "bi-syringe": "vaccination",
  "bi-tooth": "dental",
  "bi-bus-front": "transport",
  "bi-music-note-beamed": "play",
  "bi-water": "sports",
  "bi-person-arms-up": "play",
  "bi-circle": "sports",
  "bi-trophy": "sports",
  "bi-mic": "play",
  "bi-flower1": "play",
  "bi-building": "safety",
  "bi-house": "safety",
  "bi-camera": "play",
  "bi-tools": "play",
  "bi-wifi": "play",
  "bi-lightbulb": "play",
  "bi-tree": "play",
};

// Default icon type if not found
const getIconType = (icon) => {
  return iconTypeMap[icon] || "play";
};

export default function Facilities() {
  const [facilitiesData, setFacilitiesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFacilities = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await getPublicFacilities();
        
        if (response.success && response.data) {
          // Transform backend data to frontend format
          const transformedFacilities = response.data.map((facility, index) => ({
            id: facility._id || index + 1,
            iconType: getIconType(facility.icon),
            title: facility.name,
            description: facility.description || "A comprehensive facility designed to support student development and learning.",
            features: facility.description 
              ? facility.description.split('.').filter(f => f.trim()).map(f => f.trim() + '.')
              : [
                  "State-of-the-art equipment and resources",
                  "Professional and experienced staff",
                  "Safe and secure environment",
                  "Regular maintenance and updates"
                ],
            image: facility.image ? `http://localhost:5000${facility.image}` : null,
          }));
          
          setFacilitiesData(transformedFacilities);
        } else {
          setError("Failed to load facilities");
        }
      } catch (err) {
        console.error("Error fetching facilities:", err);
        setError("Failed to load facilities. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchFacilities();
  }, []);

  return (
    <div className="facilities-page">
      {/* Header Section */}
      <div style={{ padding: '80px 20px', textAlign: 'center', background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 50%, #f0f9ff 100%)' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '24px', padding: '8px 16px', background: 'rgba(14, 165, 233, 0.1)', borderRadius: '50px', border: '1px solid rgba(14, 165, 233, 0.2)' }}>
          <span style={{ fontSize: '1.5rem' }}>✨</span>
          <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#0284c7' }}>WORLD-CLASS FACILITIES</span>
        </div>

        <h1 style={{ fontSize: '3.5rem', fontWeight: '800', color: '#0f172a', marginBottom: '24px', lineHeight: '1.1' }}>
          Everything Your Child Needs to
          <span style={{ display: 'block', background: 'linear-gradient(90deg, #0284c7 0%, #0ea5e9 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}> Thrive & Grow</span>
        </h1>

        <p style={{ fontSize: '1.125rem', color: '#64748b', maxWidth: '600px', margin: '0 auto', lineHeight: '1.7' }}>
          Discover our comprehensive range of facilities designed to provide a safe, nurturing, and enriching
          environment for your child's development.
        </p>
      </div>

      {/* Loading State */}
      {loading && (
        <section className="facilities-content">
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <p style={{ marginTop: '20px', color: '#64748b' }}>Loading facilities...</p>
          </div>
        </section>
      )}

      {/* Error State */}
      {error && !loading && (
        <section className="facilities-content">
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <i className="bi bi-exclamation-triangle" style={{ fontSize: '3rem', color: '#ef4444', marginBottom: '20px' }}></i>
            <h3 style={{ color: '#ef4444', marginBottom: '10px' }}>Error Loading Facilities</h3>
            <p style={{ color: '#64748b' }}>{error}</p>
          </div>
        </section>
      )}

      {/* Facilities Grid */}
      {!loading && !error && facilitiesData.length > 0 && (
        <section className="facilities-content">
          <div className="facilities-grid-modern">
            {facilitiesData.map((facility) => (
              <FacilityCard key={facility.id} facility={facility} />
            ))}
          </div>
        </section>
      )}

      {/* Empty State */}
      {!loading && !error && facilitiesData.length === 0 && (
        <section className="facilities-content">
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <i className="bi bi-building" style={{ fontSize: '3rem', color: '#94a3b8', marginBottom: '20px' }}></i>
            <h3 style={{ color: '#334155', marginBottom: '10px' }}>No Facilities Available</h3>
            <p style={{ color: '#64748b' }}>Check back later for facility information.</p>
          </div>
        </section>
      )}

      {/* Footer CTA */}
      <footer className="facilities-footer">
        <div className="footer-bg-pattern"></div>
        <div className="footer-content">
          <h2 className="footer-title">Ready to Experience Excellence?</h2>
          <p className="footer-description">
            Join our community and give your child access to all these amazing facilities.
          </p>
          <button className="cta-button">Get Started Today</button>
        </div>
      </footer>
    </div>
  )
}
