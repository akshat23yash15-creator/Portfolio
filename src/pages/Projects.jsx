import React, { useEffect, useRef } from "react";
import "./Projects.css";

export default function Projects() {
  const projects = [
  {
    title: "E-Commerce Platform",
    desc: "Full-featured shopping platform with payments and inventory.",
    tags: ["React", "Node.js", "MongoDB"],
    link: "https://e-commerce-webapp-neon.vercel.app/"
  },
  {
    title: "Movie Recommender System",
    desc: "Modern UI movie recommender that suggests movies of your choice.",
    tags: ["React", "CSS3"],
    link: "https://movie-recommender-ssom.vercel.app/"
  },
  {
    title: "Portfolio Website",
    desc: "Animated developer portfolio with dark theme and transitions.",
    tags: ["React", "CSS", "Canvas"],
    link: "https://portfolio-n551.vercel.app/"
  },
  {
    title: "Solar Senitel",
    desc: "Animated developer portfolio with dark theme and transitions.",
    tags: ["React", "CSS", "Three js", "Javascript"],
    link: "https://solar-senital.vercel.app/"
  },
];


  const itemsRef = useRef([]);
  const timelineRef = useRef(null);

  useEffect(() => {
    itemsRef.current.forEach((el, i) => {
      if (el && i < 2) {
        el.classList.add("reveal");
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);

          if (index < 2) return;

          if (entry.isIntersecting) {
            entry.target.classList.add("reveal");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    itemsRef.current.forEach((el, i) => {
      if (el && i >= 2) observer.observe(el);
    });

    const lineObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && timelineRef.current) {
          timelineRef.current.classList.add("line-visible");
          lineObserver.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (timelineRef.current) {
      lineObserver.observe(timelineRef.current);
    }

    return () => {
      observer.disconnect();
      lineObserver.disconnect();
    };
  }, []);

  return (
    <section className="projects-section">
      <div className="container">
        <h2 className="section-title">Projects</h2>

        <div className="timeline" ref={timelineRef}>
          <span className="timeline-line" />

          {projects.map((p, i) => (
            <div
              key={p.title}
              className={`timeline-item ${i % 2 === 0 ? "right" : "left"}`}
              ref={(el) => (itemsRef.current[i] = el)}
              data-index={i}
              style={{
                "--delay":
                  i === 0 ? "0ms" : i === 1 ? "220ms" : `${i * 120}ms`,

              }
            }
            >
              <span className="timeline-dot" />

              <article className="project-card">
                <h3>{p.title}</h3>
                <p className="muted">{p.desc}</p>

                <div className="tags">
                  {p.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>

                <a className="view-btn" href={p.link} target="_blank" rel="noopener noreferrer">
                  View Project →
                </a>
              </article>
            </div>
          ))}

          <div className="timeline-end">
            <span className="timeline-dot end-dot" />
            <p className="timeline-end-text">
              More projects coming soon……
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
