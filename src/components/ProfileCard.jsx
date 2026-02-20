import React from "react";
import "./ProfileCard.css";
import profile from "../assets/profile.jpg";

export default function ProfileCard() {
  return (
    <div className="profile-3d">
      <div className="profile-inner">

        <div className="profile-face profile-front">
          <img src={profile} alt="Profile" />
        </div>

        <div className="profile-face profile-back">
          <h3>Akshat Sharma</h3>
          <p className="profile-role">Frontend Developer</p>

          <div className="profile-details">
            <div className="detail-item">
              <span className="label">Email</span>
              <span className="value">akshat23yash15@gmail.com</span>
            </div>

            <div className="detail-item">
              <span className="label">Age</span>
              <span className="value">20</span>
            </div>

            <div className="detail-item">
              <span className="label">Location</span>
              <span className="value">Kanpur, Uttar Pradesh</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
