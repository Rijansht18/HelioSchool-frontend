import React, { useState, useEffect, useRef } from "react";
import "../../styles/Gallery/Gallery.css";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const thumbnailContainerRef = useRef(null);

  // Categories with their images (some with more than 12 images)
  const categories = [
    {
      id: 1,
      name: "Classroom Learning",
      bgImage: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800",
      images: [
        { id: 1, src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800", thumb: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=300", title: "Classroom Learning", description: "Students engaged in interactive classroom activities" },
        { id: 2, src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800", thumb: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=300", title: "Group Projects", description: "Collaborative learning projects" },
        { id: 3, src: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=800", thumb: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=300", title: "Interactive Session", description: "Teacher-student interactive learning" },
        { id: 4, src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800", thumb: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=300", title: "Science Class", description: "Learning scientific concepts" },
        { id: 5, src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800", thumb: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=300", title: "Math Session", description: "Mathematics problem solving" },
        { id: 6, src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800", thumb: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=300", title: "Language Class", description: "Language learning activities" },
        { id: 7, src: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=800", thumb: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=300", title: "History Lesson", description: "Exploring historical events" },
        { id: 8, src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800", thumb: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=300", title: "Geography Class", description: "Learning about the world" },
        { id: 9, src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800", thumb: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=300", title: "Computer Education", description: "Digital literacy classes" },
        { id: 10, src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800", thumb: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=300", title: "Group Discussion", description: "Interactive group discussions" },
        { id: 11, src: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=800", thumb: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=300", title: "Presentation", description: "Student presentations" },
        { id: 12, src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800", thumb: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=300", title: "Workshop", description: "Educational workshops" },
        { id: 13, src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800", thumb: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=300", title: "Seminar", description: "Expert seminars" },
        { id: 14, src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800", thumb: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=300", title: "Lab Work", description: "Practical laboratory work" }
      ]
    },
    {
      id: 2,
      name: "Outdoor Exploration",
      bgImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800",
      images: [
        { id: 15, src: "https://images.unsplash.com/photo-1581726690015-c9861fa5057f?w=800", thumb: "https://images.unsplash.com/photo-1581726690015-c9861fa5057f?w=300", title: "Playground Activities", description: "Outdoor play and recreational activities" },
        { id: 16, src: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800", thumb: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=300", title: "Nature Walk", description: "Exploring nature and outdoor environments" },
        { id: 17, src: "https://images.unsplash.com/photo-1544919982-b61976a0d7ed?w=800", thumb: "https://images.unsplash.com/photo-1544919982-b61976a0d7ed?w=300", title: "Garden Exploration", description: "Learning about plants and gardening" },
        { id: 18, src: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800", thumb: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=300", title: "Field Trip", description: "Educational field trips" },
        { id: 19, src: "https://images.unsplash.com/photo-1544919982-b61976a0d7ed?w=800", thumb: "https://images.unsplash.com/photo-1544919982-b61976a0d7ed?w=300", title: "Sports Day", description: "Annual sports events" },
        { id: 20, src: "https://images.unsplash.com/photo-1581726690015-c9861fa5057f?w=800", thumb: "https://images.unsplash.com/photo-1581726690015-c9861fa5057f?w=300", title: "Camping", description: "School camping trips" }
      ]
    },
    {
      id: 3,
      name: "Hands-On Activities",
      bgImage: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800",
      images: [
        { id: 21, src: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800", thumb: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=300", title: "Practical Skills", description: "Developing practical life skills" },
        { id: 22, src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800", thumb: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=300", title: "Building Blocks", description: "Creative construction activities" },
        { id: 23, src: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800", thumb: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=300", title: "Puzzle Solving", description: "Developing problem-solving skills" },
        { id: 24, src: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800", thumb: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300", title: "Craft Work", description: "Creative craft activities" },
        { id: 25, src: "https://images.unsplash.com/photo-1570913199992-91d07c140e7a?w=800", thumb: "https://images.unsplash.com/photo-1570913199992-91d07c140e7a?w=300", title: "Wood Working", description: "Learning woodworking skills" },
        { id: 26, src: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800", thumb: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=300", title: "Science Experiments", description: "Hands-on science experiments" },
        { id: 27, src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800", thumb: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=300", title: "Cooking Class", description: "Culinary skills development" },
        { id: 28, src: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800", thumb: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=300", title: "Art Projects", description: "Creative art projects" },
        { id: 29, src: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800", thumb: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300", title: "Model Making", description: "Creating educational models" },
        { id: 30, src: "https://images.unsplash.com/photo-1570913199992-91d07c140e7a?w=800", thumb: "https://images.unsplash.com/photo-1570913199992-91d07c140e7a?w=300", title: "DIY Projects", description: "Do-it-yourself activities" },
        { id: 31, src: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800", thumb: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=300", title: "Gardening", description: "School gardening activities" },
        { id: 32, src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800", thumb: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=300", title: "Repair Workshop", description: "Basic repair skills" },
        { id: 33, src: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800", thumb: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=300", title: "Sewing Class", description: "Learning sewing skills" },
        { id: 33, src: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800", thumb: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=300", title: "Sewing Class", description: "Learning sewing skills" },
        { id: 33, src: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800", thumb: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=300", title: "Sewing Class", description: "Learning sewing skills" },
        { id: 33, src: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800", thumb: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=300", title: "Sewing Class", description: "Learning sewing skills" }
      ]
    },
    {
      id: 4,
      name: "Science Exploration",
      bgImage: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800",
      images: [
        { id: 34, src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800", thumb: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=300", title: "Science Lab", description: "Hands-on experiments in our modern science laboratory" },
        { id: 35, src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800", thumb: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=300", title: "Computer Lab", description: "Digital literacy and coding classes" },
        { id: 36, src: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800", thumb: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=300", title: "Robotics Class", description: "STEM education with robotics" }
      ]
    },
    {
      id: 5,
      name: "Creative Arts",
      bgImage: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=800",
      images: [
        { id: 37, src: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800", thumb: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=300", title: "Art Class", description: "Creative expression through painting and drawing" },
        { id: 38, src: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=800", thumb: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=300", title: "Drama Class", description: "Performing arts and drama activities" },
        { id: 39, src: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800", thumb: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=300", title: "Clay Modeling", description: "Sculpting and clay work" },
        { id: 40, src: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800", thumb: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300", title: "Drawing Session", description: "Learning drawing techniques" }
      ]
    },
    {
      id: 6,
      name: "Music & Movement",
      bgImage: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800",
      images: [
        { id: 41, src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800", thumb: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=300", title: "Music Room", description: "Learning instruments and musical expression" },
        { id: 42, src: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800", thumb: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300", title: "Dance Performance", description: "Dance and movement classes" },
        { id: 43, src: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800", thumb: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300", title: "Instrument Learning", description: "Learning to play musical instruments" }
      ]
    },
    {
      id: 7,
      name: "Library & Reading",
      bgImage: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800",
      images: [
        { id: 44, src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800", thumb: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300", title: "Library Session", description: "Quiet reading time in our well-stocked library" },
        { id: 45, src: "https://images.unsplash.com/photo-1456513080510-34469c6c73f8?w=800", thumb: "https://images.unsplash.com/photo-1456513080510-34469c6c73f8?w=300", title: "Story Time", description: "Interactive story sessions" },
        { id: 46, src: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800", thumb: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300", title: "Reading Circle", description: "Group reading activities" }
      ]
    },
    {
      id: 8,
      name: "Sports & Play",
      bgImage: "https://images.unsplash.com/photo-1581726690015-c9861fa5057f?w=800",
      images: [
        { id: 47, src: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=800", thumb: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=300", title: "Sports Activity", description: "Team sports and physical education activities" },
        { id: 48, src: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800", thumb: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=300", title: "Athletics", description: "Track and field activities" },
        { id: 49, src: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800", thumb: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=300", title: "Basketball", description: "Basketball practice sessions" },
        { id: 50, src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800", thumb: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=300", title: "Swimming", description: "Swimming lessons and activities" },
        { id: 47, src: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=800", thumb: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=300", title: "Sports Activity", description: "Team sports and physical education activities" },
        { id: 48, src: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800", thumb: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=300", title: "Athletics", description: "Track and field activities" },
        { id: 49, src: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800", thumb: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=300", title: "Basketball", description: "Basketball practice sessions" },
        { id: 50, src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800", thumb: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=300", title: "Swimming", description: "Swimming lessons and activities" },
        { id: 47, src: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=800", thumb: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=300", title: "Sports Activity", description: "Team sports and physical education activities" },
        { id: 48, src: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800", thumb: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=300", title: "Athletics", description: "Track and field activities" },
        { id: 49, src: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800", thumb: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=300", title: "Basketball", description: "Basketball practice sessions" },
        { id: 50, src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800", thumb: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=300", title: "Swimming", description: "Swimming lessons and activities" },{ id: 47, src: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=800", thumb: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=300", title: "Sports Activity", description: "Team sports and physical education activities" },
        { id: 48, src: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800", thumb: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=300", title: "Athletics", description: "Track and field activities" },
        { id: 49, src: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800", thumb: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=300", title: "Basketball", description: "Basketball practice sessions" },
        { id: 50, src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800", thumb: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=300", title: "Swimming", description: "Swimming lessons and activities" },
        { id: 47, src: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=800", thumb: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=300", title: "Sports Activity", description: "Team sports and physical education activities" },
        { id: 48, src: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800", thumb: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=300", title: "Athletics", description: "Track and field activities" },
        { id: 49, src: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800", thumb: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=300", title: "Basketball", description: "Basketball practice sessions" },
        { id: 50, src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800", thumb: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=300", title: "Swimming", description: "Swimming lessons and activities" },
        { id: 47, src: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=800", thumb: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=300", title: "Sports Activity", description: "Team sports and physical education activities" },
        { id: 48, src: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800", thumb: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=300", title: "Athletics", description: "Track and field activities" },
        { id: 49, src: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800", thumb: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=300", title: "Basketball", description: "Basketball practice sessions" },
        { id: 50, src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800", thumb: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=300", title: "Swimming", description: "Swimming lessons and activities" }
      ]
    }
  ];

  const [currentImages, setCurrentImages] = useState([]);
  const [currentCategoryName, setCurrentCategoryName] = useState("");

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const openCategoryLightbox = (category) => {
    setCurrentImages(category.images);
    setCurrentCategoryName(category.name);
    setSelectedImage(category.images[0]);
    setCurrentIndex(0);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    setCurrentImages([]);
    setCurrentCategoryName("");
    document.body.style.overflow = 'auto';
  };

  const nextImage = () => {
    if (currentImages.length === 0) return;
    const nextIndex = (currentIndex + 1) % currentImages.length;
    setCurrentIndex(nextIndex);
    setSelectedImage(currentImages[nextIndex]);
  };

  const prevImage = () => {
    if (currentImages.length === 0) return;
    const prevIndex = currentIndex === 0 ? currentImages.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    setSelectedImage(currentImages[prevIndex]);
  };

  const goToImage = (index) => {
    setCurrentIndex(index);
    setSelectedImage(currentImages[index]);
  };

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedImage) return;
      
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        nextImage();
      } else if (e.key === 'ArrowLeft') {
        prevImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, currentIndex, currentImages]);

  return (
    <div className="gallery-container">
      {/* Category Grid */}
      <div className="category-grid">
        {categories.map((category, index) => (
          <div
            key={category.id}
            className={`category-card ${isVisible ? 'fade-in' : ''}`}
            style={{ 
              animationDelay: `${index * 0.1}s`,
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), url(${category.bgImage})`
            }}
            onClick={() => openCategoryLightbox(category)}
          >
            <div className="category-content">
              <h3 className="category-name">{category.name}</h3>
              <p className="category-count">{category.images.length} Photos</p>
              <div className="view-category-btn">
                View Photos →
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button className="close-btn" onClick={closeLightbox}>
              ✕
            </button>

            {/* Main Image Section */}
            <div className="main-image-section">
              {/* Image */}
              <div className="main-image-container">
                <img src={selectedImage.src} alt={selectedImage.title} className="main-image" />
                
                {/* Left Navigation Arrow */}
                <button className="nav-btn prev-btn" onClick={prevImage}>
                  <svg className="nav-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                </button>

                {/* Right Navigation Arrow */}
                <button className="nav-btn next-btn" onClick={nextImage}>
                  <svg className="nav-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              </div>

              {/* Image Info Bar */}
              <div className="image-info-bar">
                <div className="info-content">
                  <div className="category-badge">{currentCategoryName}</div>
                  <h2 className="image-title">{selectedImage.title}</h2>
                  <p className="image-description">{selectedImage.description}</p>
                </div>
                <div className="image-counter">
                  {currentIndex + 1} / {currentImages.length}
                </div>
              </div>
            </div>

            {/* Vertical Thumbnail Strip */}
            <div className="thumbnail-strip">
              <div 
                className="thumbnail-container" 
                ref={thumbnailContainerRef}
              >
                {currentImages.map((image, index) => (
                  <div
                    key={image.id}
                    className={`thumbnail ${index === currentIndex ? 'active' : ''}`}
                    onClick={() => goToImage(index)}
                  >
                    <img src={image.thumb} alt={image.title} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;