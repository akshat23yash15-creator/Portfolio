import React, { useState, useEffect } from "react";
import "./Landing.css";
import heroImage from "../assets/hero-image.avif";

export default function Landing() {

const texts = ["Akshat Sharma", "Frontend Developer"];
const [displayText, setDisplayText] = useState("");
const [textIndex, setTextIndex] = useState(0);

useEffect(() => {
  let charIndex = 0;
  let isDeleting = false;

  const type = () => {
    const currentText = texts[textIndex];

    if (!isDeleting && charIndex <= currentText.length) {
      setDisplayText(currentText.slice(0, charIndex));
      charIndex++;
    } else if (isDeleting && charIndex >= 0) {
      setDisplayText(currentText.slice(0, charIndex));
      charIndex--;
    }

    if (charIndex === currentText.length + 1) {
      setTimeout(() => (isDeleting = true), 600);
    }

    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      setTextIndex((prev) => (prev + 1) % texts.length);
    }
  };

  const interval = setInterval(type, 90);
  return () => clearInterval(interval);
}, [textIndex]);



  useEffect(() => {
    const items = document.querySelectorAll(".kandogn-item");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          } else {
            entry.target.classList.remove("in-view");
          }
        });
      },
      {
        threshold: 0.25,
        rootMargin: "0px 0px -80px 0px",
      }
    );

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <main className="hero container" id="home-hero">

        <div className="hero-bg-shapes" aria-hidden="true">
          <div className="shape shape-1" />
          <div className="shape shape-2" />
        </div>

        <div className="hero-inner">

          <div className="hero-left">
            <h1 className="hero-title">
              Hi, I'm{" "}
              <span className="typing-text">{displayText}</span>
            </h1>
            <p className="hero-sub">
              Frontend developer • UI-focused • performance-minded
            </p>

            <p className="hero-blurb">
              I build delightful and fast user interfaces — small teams to startups —
              shipping pixel-perfect components and buttery interactions.
            </p>

            <div className="hero-chips" aria-hidden="true">

              <span className="chip">
                <svg className="chip-icon" viewBox="0 0 128 128">
                  <path fill="#E44F26" d="M19.2 116.8L9.6 0h109L108.8 116.8 63.8 128" />
                  <path fill="#F16529" d="M64 117.7L92.6 108.9 100.4 11.4H64z" />
                </svg>
                <span>HTML</span>
              </span>

              <span className="chip">
                <svg className="chip-icon" viewBox="0 0 128 128">
                  <path fill="#1572B6" d="M19.2 116.8L9.6 0h109L108.8 116.8 63.8 128" />
                  <path fill="#33A9DC" d="M64 117.7L92.6 108.9 100.4 11.4H64z" />
                </svg>
                <span>CSS</span>
              </span>

              <span className="chip">
                <svg className="chip-icon" viewBox="0 0 128 128">
                  <rect x="4" y="4" width="120" height="120" rx="18" fill="#f7df1e" />
                  <path
                    d="M89.6 90.4c-1.6 2.8-4.8 5.2-10.8 5.2-6 0-9.9-2.9-11.8-6.3l6.5-3.9c1.2 2 3.2 4 6.7 4"
                    fill="#000"
                  />
                </svg>
                <span>JavaScript</span>
              </span>

              <span className="chip">
                <svg className="chip-icon" viewBox="0 0 128 128">
                  <g
                    fill="none"
                    stroke="#61DAFB"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <ellipse cx="64" cy="64" rx="34" ry="14" />
                    <ellipse cx="64" cy="64" rx="34" ry="14" transform="rotate(60 64 64)" />
                    <ellipse cx="64" cy="64" rx="34" ry="14" transform="rotate(120 64 64)" />
                  </g>
                  <circle cx="64" cy="64" r="7" fill="#61DAFB" />
                </svg>
                <span>React</span>
              </span>

              <span className="chip">
                <svg className="chip-icon" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M3 3h8v8H3zM13 3h8v4h-8zM13 9h8v12h-8zM3 11h8v6H3z"
                  />
                </svg>
                <span>UI / UX</span>
              </span>

            </div>

            <div className="hero-cta">
              <a className="btn primary" href="/projects">View Projects</a>
              <a className="btn ghost" href="/contact">Get In Touch</a>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-image-wrap">
              <img
                src={heroImage}
                className="hero-image"
                alt="Hero"
                loading="eager"
              />
            </div>
          </div>

        </div>
      </main>

      <section className="kandogn-section container" id="experience">
        <h1 className="kandogn-title">Experience</h1>

        <div className="kandogn-wrap">
          <div className="kandogn-line" />

          <div className="kandogn-item">
            <div className="kandogn-dot" />
            <div className="kandogn-card">
              <div className="kandogn-card-head">
                <div className="kandogn-icon" />
                <div className="kandogn-meta">
                  <h3 className="kandogn-role">Frontend Developer</h3>
                  <div className="kandogn-org">
                    Machine Learning Centre of Excellence (MLCoE)
                  </div>
                  <div className="kandogn-time">2025 — Present</div>
                </div>
              </div>

              <div className="kandogn-body">
                Selected as a frontend developer contributing to UI development for
                machine learning dashboards, internal tooling, and high-performance
                interfaces used by the MLCoE research teams at AKTU.
              </div>
            </div>
          </div>

          <div className="kandogn-item">
            <div className="kandogn-dot" />
            <div className="kandogn-card">
              <div className="kandogn-card-head">
                <div className="kandogn-icon" />
                <div className="kandogn-meta">
                  <h3 className="kandogn-role"> Projects</h3>
                  <div className="kandogn-org">Personal & College Projects</div>
                  <div className="kandogn-time">2025 — Present</div>
                </div>
              </div>

              <div className="kandogn-body">
                Built portfolio components, interactive dashboards and small web apps
                using React, CSS animations, and accessible UI patterns.
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
