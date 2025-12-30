import { useState, useEffect } from "react";
import { getTeamByClass } from "../services/teamApi";
import { getGalleryByClass } from "../services/galleryApi";
import { getProgramsByClass } from "../services/programApi";
import { getEventsByClass } from "../services/eventApi";

export const useClassData = (className) => {
  const [teachers, setTeachers] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const [teachersRes, galleryRes, programsRes, eventsRes] = await Promise.all([
          getTeamByClass(className),
          getGalleryByClass(className),
          getProgramsByClass(className),
          getEventsByClass(className)
        ]);

        setTeachers(teachersRes.data || []);
        setGallery(galleryRes.data || []);
        setPrograms(programsRes.data || []);
        setEvents(eventsRes.data || []);
      } catch (err) {
        console.error("Error fetching class data:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (className) {
      fetchData();
    }
  }, [className]);

  return { teachers, gallery, programs, events, loading, error };
};

