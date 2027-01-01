// src/components/Home/HomeHero.jsx
import React, { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { io } from "socket.io-client";
import { useQueryClient } from "@tanstack/react-query";
import {
  usePublicHeroSlides,
  PUBLIC_HERO_SLIDES_KEY,
} from "../../hooks/useHeroSlides";
import { API_BASE_URL } from "../../utils/hostURL";
import "../../styles/Home/HomeHero.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const HomeHero = () => {
  const swiperRef = useRef(null);
  const indicatorsRef = useRef(null);
  const queryClient = useQueryClient();
  const [realActiveIndex, setRealActiveIndex] = useState(0);

  const { data, isLoading } = usePublicHeroSlides();
  const heroSlides = data?.data || [];

  // WebSocket — server pushes whenever slides change
  useEffect(() => {
    const socket = io(API_BASE_URL, {
      transports: ["websocket", "polling"],
      withCredentials: true,
    });

    socket.on("hero-slides:updated", () => {
      queryClient.invalidateQueries({ queryKey: PUBLIC_HERO_SLIDES_KEY });
    });

    return () => socket.disconnect();
  }, [queryClient]);

  const scrollActiveIndicatorIntoView = (index) => {
    if (indicatorsRef.current) {
      const c = indicatorsRef.current;
      const el = c.children[index];
      if (el) {
        const scrollLeft =
          el.offsetLeft - c.clientWidth / 2 + el.offsetWidth / 2;
        c.scrollTo({ left: scrollLeft, behavior: "smooth" });
      }
    }
  };

  const handleSlideChange = (swiper) => {
    const idx = swiper.realIndex;
    setRealActiveIndex(idx);
    setTimeout(() => scrollActiveIndicatorIntoView(idx), 100);
  };

  const goToSlide = (index) => {
    if (swiperRef.current?.swiper) {
      swiperRef.current.swiper.slideToLoop(index);
      scrollActiveIndicatorIntoView(index);
    }
  };

  // While loading, render nothing so there is no flash of empty space.
  if (isLoading) return null;

  // No active slides → hide the entire hero section.
  if (heroSlides.length === 0) return null;

  const resolveImage = (img) =>
    img.startsWith("http") ? img : `${API_BASE_URL}${img}`;

  return (
    <section className="home-hero">
      <Swiper
        key={heroSlides.length}
        ref={swiperRef}
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        loop={heroSlides.length > 1}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{
          clickable: true,
          el: ".hero-pagination",
          bulletClass: "hero-pagination-bullet",
          bulletActiveClass: "hero-pagination-bullet-active",
        }}
        navigation={{
          nextEl: ".hero-swiper-button-next",
          prevEl: ".hero-swiper-button-prev",
        }}
        onSlideChange={handleSlideChange}
        onInit={(swiper) => {
          setTimeout(
            () => scrollActiveIndicatorIntoView(swiper.realIndex),
            300,
          );
        }}
        className="hero-swiper"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide._id}>
            <div
              className="hero-slide"
              style={{
                backgroundImage: `linear-gradient(${slide.overlayColor}, ${slide.overlayColor}), url(${resolveImage(slide.image)})`,
              }}
            >
              <div className="container">
                <div className="hero-content">
                  <div className="hero-tagline">
                    <span>{slide.tagline}</span>
                  </div>
                  <div className="hero-subtitle">{slide.subtitle}</div>
                  <h1 className="hero-title">{slide.title}</h1>
                  <div className="hero-description">{slide.description}</div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="hero-navigation">
        <button className="hero-swiper-button-prev">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 18L9 12L15 6"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button className="hero-swiper-button-next">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 18L15 12L9 6"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="hero-slide-indicators" ref={indicatorsRef}>
        {heroSlides.map((slide, index) => (
          <button
            key={slide._id}
            className={`hero-slide-indicator ${realActiveIndex === index ? "active" : ""}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          >
            <span className="indicator-number">0{index + 1}</span>
            <span className="indicator-title">{slide.subtitle}</span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default HomeHero;