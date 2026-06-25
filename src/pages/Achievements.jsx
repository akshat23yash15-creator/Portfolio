import React, { useState } from "react";
import "./Achievements.css";

export default function Achievements() {
  const [openIndex, setOpenIndex] = useState(null);

  const achievements = [
    {
      title: "Hacknovate 6.0 – ABESIT",
      subtitle: "24-Hour Hackathon",
      short: "ML-powered healthcare prototype",
      full:
        "Participated in Hacknovate 6.0 at ABESIT and built an ML-powered healthcare prototype within 24 hours, focusing on real-world problem solving, model integration, and rapid development.",
    },
    {
      title: "Galgotias International Hackathon 2025",
      subtitle: "36-Hour Competitive Sprint",
      short: "AI-based solution design",
      full:
        "Designed an AI-based solution during the Galgotias International Hackathon 2025, collaborating under a 36-hour competitive sprint to deliver a scalable and innovative concept.",
    },
    {
      title: "Leadership & Teamwork",
      subtitle: "Academic & Technical Projects",
      short: "Collaboration & problem-solving",
      full:
        "Demonstrated leadership, teamwork, and problem-solving skills through multiple academic and technical projects, coordinating with peers and delivering consistent outcomes.",
    },
   {
  title: "Internship Common Aptitude Test",
  subtitle: "Certificate of Participation • ICAT • June 2026",
  short:
    "Received a Certificate of Participation for successfully taking part in the Internship Common Aptitude Test (ICAT), demonstrating aptitude, problem-solving, and analytical skills.",

  full:
    "Awarded a Certificate of Participation for successfully participating in the Internship Common Aptitude Test (ICAT) held on 24th June 2026. The assessment evaluated core aptitude, logical reasoning, analytical thinking, and problem-solving abilities, reflecting a commitment to continuous learning and professional development."
},
  ];

  return (
    <>
      <section className="achievements-section container">
        <h2 className="section-title">Achievements</h2>

        <div className="achievements-list">
          {achievements.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`achievement-card fade-up ${
                  isOpen ? "open" : ""
                }`}
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <h3>{item.title}</h3>
                <span className="subtitle">{item.subtitle}</span>

                <p className="short">{item.short}</p>

                <div className="expand">
                  <p>{item.full}</p>
                </div>

                <button
                  className="toggle-btn"
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                >
                  {isOpen ? "Show less" : "Read more"}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* <footer className="site-footer">
        <p>© 2025 Akshat Sharma • Built with care</p>
      </footer> */}
    </>
  );
}
