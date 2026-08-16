import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "AI Learning App",
    category: "Mobile App",
    tools: "Flutter, Firebase, XLM-RoBERTa",
    image: "https://placehold.co/600x400/6366f1/ffffff?text=AI-Learning-App",
    link: "https://github.com/helloatif/Ai-Learning-App-Urdu-and-Punjabi/blob/main/README.md",
    description:
      "Developed a bilingual mobile learning app with AI-powered grammar correction using XLM-RoBERTa.",
  },
  {
    title: "DevSecOps",
    category: "CI/CD & Kubernetes",
    tools: "Docker, Kubernetes, GitHub Actions, Node.js",
    image: "https://placehold.co/600x400/0ea5a4/ffffff?text=DevSecOps",
    link: "https://github.com/helloatif/devsecops-workshop/blob/main/README.md",
    description:
      "Built and deployed a containerized Node.js application using Docker and Kubernetes (Minikube), implementing a complete CI/CD pipeline with GitHub Actions.",
  },
  {
    title: "TeamFlow",
    category: "Backend & Platform",
    tools: "Node.js, TypeScript, PostgreSQL, Redis, Docker",
    image: "https://placehold.co/600x400/f97316/ffffff?text=TeamFlow",
    link: "https://github.com/helloatif/Teamflow/blob/docs-and-production/README.md",
    description:
      "Production-style team collaboration backend focused on scalable architecture, secure APIs, caching, monitoring, and operational reliability.",
  },
  {
    title: "AI Stock Prediction",
    category: "AI & Analytics",
    tools: "Python, Machine Learning, Time Series, Forecasting",
    image: "https://placehold.co/600x400/22c55e/ffffff?text=AI-Stock-Prediction",
    link: "https://github.com/helloatif/Ai-stock-prediction/tree/main/AI-Stock-Prediction",
    description:
      "Forecasting-focused AI project for stock market trend analysis using predictive modeling and historical data insights.",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={project.image}
                        alt={project.title}
                        link={project.link}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
