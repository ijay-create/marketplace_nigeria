import { useState, useEffect } from "react";

const slides = [
  { id: 1, image: "/images/slider1.jpg" },
  { id: 2, image: "/images/slider2.jpg" },
  { id: 3, image: "/images/slider3.jpg" },
];

const HeroSlider = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000); // change every 4 seconds
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (i) => setIndex(i);

  return (
    <div className="hero-slider">
      <div className="hero-inner">
        {slides.map((slide, i) => (
          <img
            key={slide.id}
            src={slide.image}
            alt={`Slide ${i + 1}`}
            className={`slider-img ${i === index ? "active" : ""}`}
            style={{
              opacity: i === index ? 1 : 0,
              transition: "opacity 0.8s ease-in-out",
              position: i === index ? "relative" : "absolute",
              width: "100%",
              height: "900px",
              objectFit: "cover",
              borderRadius: "12px",
            }}
          />
        ))}
      </div>

      {/* Dots navigation */}
      <div className="hero-dots" style={{ marginTop: "2px", textAlign: "center", marginBottom: "10px" }}>
        {slides.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === index ? "active" : ""}`}
            onClick={() => goToSlide(i)}
            style={{
              display: "inline-block",
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              background: i === index ? "#0b522e" : "#ccc",
              margin: "0 6px",
              cursor: "pointer",
            }}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
