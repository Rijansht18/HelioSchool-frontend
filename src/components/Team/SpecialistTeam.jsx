import React, { useState, useEffect } from "react";
import { getPublicTeam } from "../../services/teamApi";
import "../../styles/Team/SpecialistTeam.css";
import { API_BASE_URL } from "../../utils/hostURL";

const BASE_URL = `${API_BASE_URL}`;

const SpecialistTeam = () => {
  const [specialists, setSpecialists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Icon mapping based on role keywords
  const getIconForRole = (role) => {
    const roleLower = role.toLowerCase();
    if (roleLower.includes("art") || roleLower.includes("creative"))
      return "bi-palette";
    if (roleLower.includes("music") || roleLower.includes("movement"))
      return "bi-music-note-beamed";
    if (
      roleLower.includes("physical") ||
      roleLower.includes("sport") ||
      roleLower.includes("pe")
    )
      return "bi-heart-pulse";
    if (
      roleLower.includes("garden") ||
      roleLower.includes("nature") ||
      roleLower.includes("environment")
    )
      return "bi-tree";
    if (roleLower.includes("science") || roleLower.includes("lab"))
      return "bi-flask";
    if (roleLower.includes("library") || roleLower.includes("reading"))
      return "bi-book";
    return "bi-person-badge";
  };

  useEffect(() => {
    const fetchSpecialists = async () => {
      try {
        setLoading(true);
        setError(null);
        // Get all team members and filter for specialist roles
        const response = await getPublicTeam();

        if (response.success && response.data) {
          // Filter for specialist roles (exclude main teaching roles)
          const specialistRoles = response.data
            .filter((member) => {
              const roleLower = member.role?.toLowerCase() || "";
              return (
                !roleLower.includes("teacher") &&
                !roleLower.includes("guide") &&
                !roleLower.includes("assistant") &&
                !roleLower.includes("principal") &&
                !roleLower.includes("director")
              );
            })
            .map((member) => ({
              id: member._id,
              name: member.name,
              role: member.role,
              image: member.profileImage
                ? `${BASE_URL}${member.profileImage}`
                : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                    member.name,
                  )}&size=400&background=667eea`,
              description:
                member.bio ||
                `${member.role} specialist dedicated to enriching our curriculum.`,
              icon: getIconForRole(member.role),
            }));
          setSpecialists(specialistRoles);
        } else {
          setSpecialists([]);
        }
      } catch (err) {
        console.error("Error fetching specialists:", err);
        setError("Failed to load specialist team members");
        setSpecialists([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSpecialists();
  }, []);

  if (loading) {
    return (
      <div className="specialist-team-container">
        <div className="specialist-header">
          <h2 className="specialist-title">Specialist Teachers</h2>
          <p className="specialist-subtitle">
            Experts who enrich our curriculum with specialized skills and
            knowledge
          </p>
        </div>
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="specialist-team-container">
        <div className="specialist-header">
          <h2 className="specialist-title">Specialist Teachers</h2>
          <p className="specialist-subtitle">
            Experts who enrich our curriculum with specialized skills and
            knowledge
          </p>
        </div>
        <div className="text-center py-5">
          <p className="text-danger">{error}</p>
        </div>
      </div>
    );
  }

  if (specialists.length === 0) {
    return (
      <div className="specialist-team-container">
        <div className="specialist-header">
          <h2 className="specialist-title">Specialist Teachers</h2>
          <p className="specialist-subtitle">
            Experts who enrich our curriculum with specialized skills and
            knowledge
          </p>
        </div>
        <div className="text-center py-5">
          <p className="text-muted">
            No specialist team members available at this time.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="specialist-team-container">
      <div className="specialist-header">
        <h2 className="specialist-title">Specialist Teachers</h2>
        <p className="specialist-subtitle">
          Experts who enrich our curriculum with specialized skills and
          knowledge
        </p>
      </div>

      <div className="specialists-grid">
        {specialists.map((specialist) => (
          <div key={specialist.id} className="specialist-card">
            <div className="specialist-image">
              <img src={specialist.image} alt={specialist.name} />
              <div className="image-overlay"></div>
            </div>
            <div className="specialist-content">
              <div className="specialist-icon">
                <i className={`bi ${specialist.icon}`}></i>
              </div>
              <h3 className="specialist-name">{specialist.name}</h3>
              <div className="specialist-role">{specialist.role}</div>
              <p className="specialist-description">{specialist.description}</p>
              <div className="specialist-connect">
                <button className="connect-button">
                  <i className="bi bi-chat"></i>
                  <span>Connect</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpecialistTeam;
