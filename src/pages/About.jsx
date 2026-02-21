import React, { useEffect } from "react";
import ProfileCard from "../components/ProfileCard";
import ServiceCard from "../components/ServiceCard";
import "./About.css";

const skills = [
  { name: "HTML", icon: "html" },
  { name: "CSS", icon: "css" },
  { name: "JavaScript", icon: "js" },
  { name: "React", icon: "react" },
  { name: "SQL", icon: "sql" },
  { name: "Python", icon: "python" },
  { name: "C", icon: "c" },
  { name: "C++", icon: "cpp" },
];

export default function About() {

  useEffect(() => {
    const cards = document.querySelectorAll(".skill-big-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("skill-visible");
          } else {
            entry.target.classList.remove("skill-visible");
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -10px 0px",
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="about-section container">
        <div className="about-grid">

          <div className="about-image">
            <ProfileCard />
          </div>

          <div className="about-content">
            <h2 className="heading">
              I'm a passionate <span>Frontend Developer</span>
            </h2>

            <p className="lead">
              I build modern, responsive web apps with attention to design and clean
              code. My approach combines technical expertise with creative problem
              solving to deliver interfaces that look great and perform well across
              devices.
            </p>

            <div className="cards-grid">
              <div className="service-wrap">
                <ServiceCard
                  icon={
                    <div className="service-icon code-icon" />
                  }
                  title="Frontend Development">
                  React, HTML , CSS and JavaScript
                </ServiceCard>

              </div>

              <div className="service-wrap">
                <ServiceCard
                  icon={
                    <div className="service-icon design-icon" />
                  }
                  title="UI/UX Design"
                >
                  Figma, Tailwind CSS, Responsive Design
                </ServiceCard>

              </div>

              <div className="service-wrap">
                <ServiceCard
                  icon={
                    <div className="service-icon speed-icon" />
                  }
                  title="Performance"
                >
                  Optimization, SEO, Web Vitals
                </ServiceCard>

              </div>

              <div className="service-wrap">
                <ServiceCard
                  icon={
                    <div className="service-icon mobile-icon" />
                  }
                  title="Mobile First"
                >
                  Responsive, Progressive Web Apps
                </ServiceCard>

              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="skills-page container">
        <h2 className="skills-heading">Languages & Technologies</h2>

        <div className="skills-big-grid">
          {skills.map((skill) => (
            <div className="skill-big-card" key={skill.name}>
              <div className={`skill-svg ${skill.icon}`} />
              <h3>{skill.name}</h3>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
