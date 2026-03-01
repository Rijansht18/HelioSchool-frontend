import React, { useState, useEffect, useRef, useCallback } from "react";
import { io } from "socket.io-client";
import { getGallery } from "../../services/galleryApi";
import "../../styles/Gallery/ModernGallery.css";
import "../../styles/Gallery/PremiumLightbox.css";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.denishshrestha01.com.np";
const SOCKET_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.denishshrestha01.com.np";

const Gallery = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedImage, setSelectedImage] = useState(null);
  const [currentImages, setCurrentImages] = useState([]);
  const [currentCategoryName, setCurrentCategoryName] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const thumbnailContainerRef = useRef(null);
  const socketRef = useRef(null);

  /* ================= FETCH GALLERY ================= */

  const fetchGallery = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);

      // ✅ Fetch ALL public gallery items
      const response = await getGallery();

      if (response?.success && Array.isArray(response.data)) {
        // Group gallery items by category
        const categoryMap = {};

        response.data.forEach((item) => {
          const categoryName = item.category || "Other";

          if (!categoryMap[categoryName]) {
            categoryMap[categoryName] = {
              id: categoryName,
              name: categoryName,
              images: [],
            };
          }

          categoryMap[categoryName].images.push({
            id: item._id,
            src: item.image
              ? `${API_BASE_URL}${item.image}`
              : "/placeholder-gallery.jpg",
            thumb: item.image
              ? `${API_BASE_URL}${item.image}`
              : "/placeholder-gallery.jpg",
            title: item.title || categoryName,
            description: item.description || "",
          });
        });

        // Convert to array and set background image from first image in category
        const mappedCategories = Object.values(categoryMap).map((category) => ({
          ...category,
          bgImage:
            category.images.length > 0
              ? category.images[0].src
              : "/placeholder-gallery.jpg",
        }));

        setCategories(mappedCategories);
      } else {
        setCategories([]);
      }
    } catch (err) {
      console.error("Gallery fetch error:", err);
      setError("Failed to load gallery. Please try again later.");
      setCategories([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGallery();
    setIsVisible(true);

    // ✅ Auto-refresh every 30 sec (fallback)
    const interval = setInterval(fetchGallery, 30000);

    return () => clearInterval(interval);
  }, [fetchGallery]);

  /* ================= SOCKET.IO REAL-TIME UPDATES ================= */

  useEffect(() => {
    // Connect to Socket.IO for real-time updates (public connection, no auth needed)
    try {
      const socket = io(SOCKET_URL, {
        transports: ["websocket", "polling"],
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
        timeout: 20000,
      });

      socketRef.current = socket;

      socket.on("connect", () => {
        console.log("✅ Gallery Socket Connected:", socket.id);
      });

      socket.on("connect_error", (error) => {
        console.error("❌ Gallery Socket Connection Error:", error.message);
        // Fallback to polling if websocket fails
        console.log("🔄 Falling back to polling for gallery updates");
      });

      socket.on("connected", (data) => {
        console.log("✅ Gallery Socket Server Connected:", data);
      });

      // Listen for gallery update events from admin
      socket.on("gallery-updated", (data) => {
        console.log("🔄 Gallery updated event received:", data);
        // Refresh gallery data when admin makes changes
        if (
          data &&
          (data.action === "created" ||
            data.action === "updated" ||
            data.action === "deleted" ||
            data.action === "bulk-created")
        ) {
          console.log("📸 Refreshing gallery due to admin update...");
          fetchGallery();
        }
      });

      socket.on("disconnect", (reason) => {
        console.log("🔌 Gallery Socket Disconnected:", reason);
      });

      socket.on("reconnect", (attemptNumber) => {
        console.log(
          "🔄 Gallery Socket Reconnected after",
          attemptNumber,
          "attempts",
        );
      });

      socket.on("reconnect_error", (error) => {
        console.error("❌ Gallery Socket Reconnection Error:", error);
      });

      // Cleanup on unmount
      return () => {
        if (socket) {
          console.log("🧹 Disconnecting Gallery Socket");
          socket.disconnect();
        }
      };
    } catch (err) {
      console.error("❌ Failed to initialize Gallery Socket:", err);
      // Continue without real-time updates - polling will still work
    }
  }, [fetchGallery]);

  /* ================= LIGHTBOX ================= */

  const openCategoryLightbox = (category) => {
    if (!category.images || category.images.length === 0) return;
    setCurrentImages(category.images);
    setCurrentCategoryName(category.name);
    setSelectedImage(category.images[0]);
    setCurrentIndex(0);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    setCurrentImages([]);
    setCurrentCategoryName("");
    document.body.style.overflow = "auto";
  };

  const nextImage = useCallback(() => {
    if (currentImages.length === 0) return;
    const nextIndex = (currentIndex + 1) % currentImages.length;
    setCurrentIndex(nextIndex);
    setSelectedImage(currentImages[nextIndex]);
  }, [currentIndex, currentImages]);

  const prevImage = useCallback(() => {
    if (currentImages.length === 0) return;
    const prevIndex =
      currentIndex === 0 ? currentImages.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    setSelectedImage(currentImages[prevIndex]);
  }, [currentIndex, currentImages]);

  const goToImage = (index) => {
    setCurrentIndex(index);
    setSelectedImage(currentImages[index]);
  };

  /* ================= KEYBOARD ================= */

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedImage) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage, nextImage, prevImage]);

  /* ================= UI STATES ================= */

  if (loading) {
    return (
      <div className="gallery-container text-center py-5">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="gallery-container text-center py-5 text-danger">
        {error}
      </div>
    );
  }

  if (!categories.length) {
    return (
      <div className="modern-gallery-container">
        <div className="gallery-sticky-header">
          <div className="header-content">
            <h1 className="gallery-main-title">Our Gallery</h1>
            <div className="gallery-description-box">
              <p className="gallery-description">
                Our photo gallery will be available soon. Stay tuned for amazing
                moments from our school community.
              </p>
            </div>
          </div>
        </div>
        <div className="albums-section">
          <div className="empty-gallery-state">
            <i className="bi bi-images"></i>
            <h3>Gallery Coming Soon</h3>
            <p>We're preparing beautiful memories to share with you.</p>
          </div>
        </div>
      </div>
    );
  }

  /* ================= MAIN UI ================= */

  return (
    <div className="modern-gallery-container">
      {/* Sticky Header Section */}
      <div className="gallery-sticky-header">
        <div className="header-content">
          <h1 className="gallery-main-title">Our Gallery</h1>
          <div className="gallery-description-box">
            <p className="gallery-description">
              Explore our vibrant school community through these memorable
              moments. From academic achievements to cultural celebrations,
              sports events to creative expressions - discover the rich tapestry
              of experiences that make our school special.
            </p>
          </div>
        </div>
      </div>

      {/* Album Cards Grid */}
      <div className="albums-section">
        <div className="albums-grid">
          {categories.map((category, index) => (
            <div
              key={category.id}
              className={`album-card ${isVisible ? "fade-in" : ""}`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => openCategoryLightbox(category)}
            >
              <div className="album-image-container">
                <img
                  src={category.bgImage}
                  alt={category.name}
                  className="album-image"
                />
                <div className="album-overlay"></div>
              </div>
              <div className="album-content">
                <h3 className="album-title">{category.name}</h3>
                <p className="album-count">{category.images.length} photos</p>
                <button className="view-photos-btn">
                  View Photos
                  <i className="bi bi-arrow-right"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LIGHTBOX */}
      {selectedImage && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div
            className="lightbox-container"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="lightbox-background"
              style={{ "--bg-image": `url(${selectedImage.src})` }}
            ></div>

            <button className="close-btn" onClick={closeLightbox}>
              ✕
            </button>

            <div className="main-image-container">
              <img src={selectedImage.src} alt={selectedImage.title} />
              <button className="nav-btn prev-btn" onClick={prevImage}>
                ‹
              </button>
              <button className="nav-btn next-btn" onClick={nextImage}>
                ›
              </button>
            </div>

            <div className="image-info-bar">
              <div className="image-info-content">
                <span className="category-badge">{currentCategoryName}</span>
                <h2 className="image-title">{selectedImage.title}</h2>
              </div>
              <div className="image-counter">
                {currentIndex + 1} / {currentImages.length}
              </div>
            </div>

            <div className="thumbnail-strip">
              {currentImages.map((img, i) => (
                <div
                  key={img.id}
                  className={`thumbnail ${i === currentIndex ? "active" : ""}`}
                  onClick={() => goToImage(i)}
                >
                  <img src={img.thumb} alt={img.title} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
