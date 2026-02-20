import React from "react";
import "./Contact.css";

export default function Contact() {
    return (
        <section className="contact-section container" id="contact">
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-sub">
                Have a project in mind or just want to chat? Feel free to reach out!
            </p>

            <div className="contact-grid">
                <div className="card form-card" role="region" aria-labelledby="contact-form-title">
                    <h3 id="contact-form-title" className="card-title">Send a Message</h3>

                    <form
                        className="contact-form"
                        onSubmit={(e) => {
                            e.preventDefault();
                            alert("Message sent");
                        }}
                        aria-label="Contact form"
                    >
                        <label className="field">
                            <span className="field-label">Name</span>
                            <input name="name" placeholder="Your name" aria-label="Your name" />
                        </label>

                        <label className="field">
                            <span className="field-label">Email</span>
                            <input name="email" placeholder="your.email@example.com" aria-label="Your email" />
                        </label>

                        <label className="field full">
                            <span className="field-label">Message</span>
                            <textarea name="message" placeholder="Tell me about your project..." rows="8" aria-label="Message" />
                        </label>

                        <div className="form-actions">
                            <button className="btn primary send-btn" type="submit">
                                <span>Send Message</span>
                                <svg className="icon-send" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                                    <path fill="currentColor" d="M2 21l21-9L2 3v7l15 2-15 2z" />
                                </svg>
                            </button>
                        </div>
                    </form>
                </div>

                <div className="right-column">
                    <div className="card connect-card" role="region" aria-labelledby="connect-title">
                        <h4 id="connect-title" className="card-title small">Connect With Me</h4>

                        <div className="connect-grid">
                            <a className="connect-btn" href="https://github.com/" target="_blank" rel="noopener noreferrer">
                                <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5C5.65.5.5 5.66.5 12.02c0 5.08 3.29 9.38 7.86 10.9.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.36-1.28-1.72-1.28-1.72-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.03 1.76 2.7 1.25 3.36.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.08 11.08 0 012.9-.39c.98.01 1.97.13 2.9.39 2.2-1.5 3.17-1.18 3.17-1.18.62 1.58.24 2.75.12 3.04.74.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.41-5.27 5.69.41.35.78 1.03.78 2.08 0 1.5-.01 2.71-.01 3.08 0 .31.21.68.8.56 4.56-1.53 7.84-5.82 7.84-10.9C23.5 5.66 18.35.5 12 .5z" /></svg>
                                <span>GitHub</span>
                            </a>

                            <a className="connect-btn" href="https://linkedin.com/" target="_blank" rel="noopener noreferrer">
                                <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 11-.001 5.001A2.5 2.5 0 014.98 3.5zM3 9.75h4v11H3v-11zM9 9.75h3.76v1.5h.05c.52-.98 1.8-2.01 3.7-2.01C20.6 9.24 21 11.1 21 13.6v6.15H17v-5.43c0-1.3-.02-2.97-1.81-2.97-1.81 0-2.09 1.42-2.09 2.88v5.52H9v-11z" /></svg>
                                <span>LinkedIn</span>
                            </a>

                            <a
                                className="connect-btn"
                                href="https://instagram.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <svg
                                    className="icon"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path
                                        fill="currentColor"
                                        d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 
                                             0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm10 2c1.654 0 3 
                                             1.346 3 3v10c0 1.654-1.346 3-3 3H7c-1.654 0-3-1.346-3-3V7c0-1.654 
                                              1.346-3 3-3h10zm-5 3.5A5.507 5.507 0 006.5 12 5.507 5.507 0 0012 
                                              17.5 5.507 5.507 0 0017.5 12 5.507 5.507 0 0012 7.5zm0 
                                            2A3.505 3.505 0 0115.5 12 3.505 3.505 0 0112 15.5 3.505 3.505 0 
                                               018.5 12 3.505 3.505 0 0112 9.5zm4.75-3.25a1.25 1.25 0 110 
                                               2.5 1.25 1.25 0 010-2.5z"
                                    />
                                </svg>

                                <span>Instagram</span>
                            </a>

                            <a className="connect-btn" href="mailto:akshat23yash15@gmail.com">
                                <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M2 6.5v11A2.5 2.5 0 004.5 20h15a2.5 2.5 0 002.5-2.5v-11A2.5 2.5 0 0019.5 4h-15A2.5 2.5 0 002 6.5zm2.88.75L12 12.7l7.12-5.45a.5.5 0 01.76.42v8.08a.5.5 0 01-.5.5H4.5a.5.5 0 01-.5-.5V7.67a.5.5 0 01.88-.42z" /></svg>
                                <span>Email</span>
                            </a>
                        </div>
                    </div>

                    <div className="card info-card" role="region" aria-labelledby="info-title">
                        <h4 id="info-title" className="card-title">Let's Work Together</h4>
                        <p className="info-text">
                            I'm always interested in hearing about new projects and opportunities.
                            Whether you have a question or just want to say hi, I'll try my best to get back to you!
                        </p>

                        <ul className="info-list">
                            <li><strong>Email:</strong> akshat23yash15@gmail.com</li>
                            <li><strong>Location:</strong> Kanpur, Uttar Pradesh</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
