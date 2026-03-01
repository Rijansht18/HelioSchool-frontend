import React, { useState, useEffect, useCallback } from "react";
import { getPublicTeam } from "../../services/teamApi";
import "../../styles/Team/TeachingTeam.css";
import { API_BASE_URL } from "../../utils/hostURL";

const BASE_URL = `${API_BASE_URL}`;

const TeachingTeam = () => {
  const [flippedCards, setFlippedCards] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Card colors
  const colors = [
    "#667eea",
    "#764ba2",
    "#f093fb",
    "#f5576c",
    "#ff8a00",
    "#2ecc71",
  ];

  const fetchTeachers = useCallback(async () => {
    try {
      setError(null);

      // ✅ IMPORTANT: fetch ALL public team members
      const response = await getPublicTeam();

      if (response?.success && Array.isArray(response.data)) {
        const mappedTeachers = response.data
          // ✅ Frontend role filtering (flexible)
          .filter(
            (member) =>
              member.role &&
              (member.role.toLowerCase().includes("teacher") ||
                member.role.toLowerCase().includes("guide") ||
                member.role.toLowerCase().includes("assistant")),
          )
          .map((member, index) => ({
            id: member._id,
            name: member.name,
            role: member.role,
            image: member.profileImage
              ? `${BASE_URL}${member.profileImage}`
              : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  member.name,
                )}&size=400&background=${colors[index % colors.length].replace(
                  "#",
                  "",
                )}`,
            certification: member.certification || "Certified Educator",
            experience: member.experience || "Experienced Educator",
            education: member.education || "Professional Education",
            specialty: member.specialty || "Teaching Excellence",
            quote: member.quote || "Dedicated to nurturing young minds.",
            color: colors[index % colors.length],
          }));

        setTeachers(mappedTeachers);
      } else {
        setTeachers([]);
      }
    } catch (err) {
      console.error("Error fetching teachers:", err);
      setError("Failed to load team members");
    } finally {
      setLoading(false);
    }
  }, []);

  // ✅ Initial fetch + auto refresh
  useEffect(() => {
    fetchTeachers();

    const interval = setInterval(fetchTeachers, 30000); // 30 sec refresh
    return () => clearInterval(interval);
  }, [fetchTeachers]);

  const handleCardClick = (id) => {
    setFlippedCards((prev) =>
      prev.includes(id)
        ? prev.filter((cardId) => cardId !== id)
        : [...prev, id],
    );
  };

  /* ================= UI STATES ================= */

  if (loading) {
    return (
      <div className="teaching-team-container">
        <div className="team-header">
          <h1 className="team-title">Our Teaching Team</h1>
          <p className="team-subtitle">
            Certified Montessori guides dedicated to nurturing each child's
            unique potential.
          </p>
        </div>
        <div className="text-center py-5">
          <div className="spinner-border text-primary" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="teaching-team-container">
        <div className="team-header">
          <h1 className="team-title">Our Teaching Team</h1>
          <p className="team-subtitle">
            Certified Montessori guides dedicated to nurturing each child's
            unique potential.
          </p>
        </div>
        <div className="text-center py-5 text-danger">{error}</div>
      </div>
    );
  }

  if (!teachers.length) {
    return (
      <div className="teaching-team-container">
        <div className="team-header">
          <h1 className="team-title">Our Teaching Team</h1>
          <p className="team-subtitle">
            Certified Montessori guides dedicated to nurturing each child's
            unique potential.
          </p>
        </div>
        <div className="text-center py-5 text-muted">
          No team members available.
        </div>
      </div>
    );
  }

  /* ================= MAIN UI ================= */

  return (
    <div className="teaching-team-container">
      <div className="team-header">
        <h1 className="team-title">Our Teaching Team</h1>
        <p className="team-subtitle">
          Certified Montessori guides dedicated to nurturing each child's unique
          potential.
        </p>
      </div>

      <div className="teachers-grid">
        {teachers.map((teacher) => (
          <div
            key={teacher.id}
            className={`teacher-card ${
              flippedCards.includes(teacher.id) ? "flipped" : ""
            }`}
            onClick={() => handleCardClick(teacher.id)}
          >
            <div className="card-inner">
              {/* FRONT */}
              <div className="card-front">
                <div
                  className="teacher-full-background"
                  style={{
                    backgroundImage: `url(${teacher.image})`,
                    backgroundColor: teacher.color,
                  }}
                >
                  <div className="background-gradient-overlay" />
                  <div className="teacher-info-overlay">
                    <h3 className="teacher-name">{teacher.name}</h3>
                    <div className="teacher-role">{teacher.role}</div>
                    <span className="flip-hint">Click for details</span>
                  </div>
                </div>
              </div>

              {/* BACK */}
              <div className="card-back">
                <h3>{teacher.name}</h3>
                <p>{teacher.role}</p>
                <p>{teacher.education}</p>
                <p>{teacher.experience}</p>
                <blockquote>{teacher.quote}</blockquote>
                <span className="flip-hint">Click to return</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeachingTeam;
