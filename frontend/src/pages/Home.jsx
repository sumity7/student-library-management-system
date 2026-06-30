import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <nav className="public-nav">
        <div className="logo">📖 Student Library</div>
        <div className="public-nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#books">Books</a>
          <a href="#digital">Digital Library</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="public-nav-actions">
          <Link to="/login" className="btn btn-outline btn-sm" style={{ color: "#1b1f2b", borderColor: "#ddd" }}>
            Login
          </Link>
          <Link to="/register" className="btn btn-primary btn-sm">
            Register
          </Link>
        </div>
      </nav>

      <section className="hero" id="home">
        <div style={{ maxWidth: 560 }}>
          <div className="eyebrow">Welcome to</div>
          <h1>Student Library</h1>
          <p>Your gateway to knowledge and success — book a seat, explore thousands of books, and access our digital library anytime.</p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary">Book Seat</Link>
            <Link to="/books" className="btn btn-outline" style={{ color: "#fff" }}>Explore Books</Link>
          </div>
        </div>
      </section>

      <div className="feature-strip">
        <div className="feature-card">
          <div className="ico">📅</div>
          <h4>Live Seat Booking</h4>
          <p>Book your favorite seat instantly</p>
        </div>
        <div className="feature-card">
          <div className="ico">📚</div>
          <h4>Digital Library</h4>
          <p>Thousands of e-books at your fingertips</p>
        </div>
        <div className="feature-card">
          <div className="ico">🏠</div>
          <h4>AC Study Hall</h4>
          <p>Comfortable environment to focus</p>
        </div>
        <div className="feature-card">
          <div className="ico">🕑</div>
          <h4>24/7 Support</h4>
          <p>Always here to help you out</p>
        </div>
      </div>

      <section className="public-section" id="about" style={{ background: "#fff" }}>
        <div className="section-head">
          <h2>Why Students Choose Us</h2>
          <p>A quiet, well-equipped space built for focused study and learning.</p>
        </div>
        <div className="feature-strip" style={{ padding: 0, background: "transparent" }}>
          <div className="feature-card">
            <div className="ico">🪑</div>
            <h4>30 Reading Seats</h4>
            <p>Choose your seat across morning, afternoon and evening slots</p>
          </div>
          <div className="feature-card">
            <div className="ico">💳</div>
            <h4>Easy Payments</h4>
            <p>Pay seat fees securely via UPI, card, or net banking</p>
          </div>
          <div className="feature-card">
            <div className="ico">🎓</div>
            <h4>Membership Plans</h4>
            <p>Free, Standard and Premium plans for every student</p>
          </div>
          <div className="feature-card">
            <div className="ico">🔔</div>
            <h4>Announcements</h4>
            <p>Stay updated with library news and holidays</p>
          </div>
        </div>
      </section>

      <footer className="public-footer" id="contact">
        © {new Date().getFullYear()} Student Library. All rights reserved. | library@example.com | +91 9876543210
      </footer>
    </div>
  );
}
