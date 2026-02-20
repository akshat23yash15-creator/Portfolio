import React from "react";
import "./ServiceCard.css";

export default function ServiceCard({icon, title, children}) {
  return (
    <article className="card">
      <div className="card-icon">{icon}</div>
      <h3>{title}</h3>
      <p className="muted">{children}</p>
    </article>
  );
}
