import { Link } from 'react-router-dom';
import '../styles/home.css';

export default function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>📱 Welcome to Media Computer</h1>
          <p className="tagline">Excellence in IT Education & Professional Training</p>
          <p>Master cutting-edge technologies with industry experts. Transform your career today!</p>
          <Link to="/courses" className="cta-button">Explore Courses</Link>
        </div>
      </section>

      {/* Courses Preview */}
      <section className="courses-preview">
        <div className="container">
          <h2>Featured Courses</h2>
          <div className="courses-grid">
            <div className="course-preview-card">
              <h3>💻 Web Development</h3>
              <p>Learn modern web technologies including React, Node.js, and more</p>
              <p className="price">₹15,000</p>
            </div>
            <div className="course-preview-card">
              <h3>📱 Mobile Development</h3>
              <p>Build iOS and Android applications with React Native and Flutter</p>
              <p className="price">₹18,000</p>
            </div>
            <div className="course-preview-card">
              <h3>☁️ Cloud Computing</h3>
              <p>Master AWS, Azure, and Google Cloud with hands-on projects</p>
              <p className="price">₹20,000</p>
            </div>
            <div className="course-preview-card">
              <h3>🤖 AI & Machine Learning</h3>
              <p>Learn AI, ML, and Data Science from industry professionals</p>
              <p className="price">₹25,000</p>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link to="/courses" className="view-all-btn">View All Courses →</Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Start Your Learning Journey?</h2>
          <p>Join hundreds of students who have transformed their careers with us</p>
          <a href="http://localhost:3000/signup" className="cta-button-secondary">Register Now</a>
        </div>
      </section>
    </div>
  );
}
