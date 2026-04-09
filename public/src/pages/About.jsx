import '../styles/about.css';

export default function About() {
  return (
    <div className="about">
      <div className="container">
        <h1>About Media Computer</h1>

        <section className="about-intro">
          <p>
            Media Computer is a leading IT training institute dedicated to providing world-class education
            and professional development programs. With a mission to shape the future of technology education,
            we empower students with skills that matter in today's digital world.
          </p>
        </section>

        {/* Our Story */}
        <section className="story-section">
          <h2>Our Story</h2>
          <p>
            Founded in 2015, Media Computer has been at the forefront of IT education. We started with a vision
            to bridge the gap between academic learning and industry requirements. Today, we have trained over 5,000
            students who are working with leading tech companies worldwide.
          </p>
        </section>

        {/* Why Choose Us */}
        <section className="why-us">
          <h2>Why Choose Us?</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>🎓 Expert Instructors</h3>
              <p>Learn from industry professionals with 10+ years of experience</p>
            </div>
            <div className="benefit-card">
              <h3>💼 Industry Relevant</h3>
              <p>Curriculum designed to meet current industry standards</p>
            </div>
            <div className="benefit-card">
              <h3>🏆 Job Placements</h3>
              <p>90% of our graduates get placed within 3 months</p>
            </div>
            <div className="benefit-card">
              <h3>🌐 Online & Offline</h3>
              <p>Flexible learning modes to suit your schedule</p>
            </div>
            <div className="benefit-card">
              <h3>📚 Latest Tech</h3>
              <p>Always updated with the latest technologies and trends</p>
            </div>
            <div className="benefit-card">
              <h3>💪 Hands-on Training</h3>
              <p>Real-world projects and practical experience</p>
            </div>
          </div>
        </section>

        {/* Founders/Partners */}
        <section className="team-section">
          <h2>Our Leadership</h2>
          <div className="team-grid">
            <div className="team-card">
              <div className="team-photo">👨‍💼</div>
              <h3>Rajesh Kumar</h3>
              <p className="position">Founder & CEO</p>
              <p>Tech entrepreneur with 15+ years in software development and education</p>
            </div>
            <div className="team-card">
              <div className="team-photo">👩‍💼</div>
              <h3>Priya Sharma</h3>
              <p className="position">Director of Academics</p>
              <p>Ph.D. in Computer Science, specializing in curriculum design</p>
            </div>
            <div className="team-card">
              <div className="team-photo">👨‍💼</div>
              <h3>Arjun Patel</h3>
              <p className="position">Head of Operations</p>
              <p>Expert in institutional management and student success programs</p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="stats-section">
          <h2>By The Numbers</h2>
          <div className="stats">
            <div className="stat">
              <h3>5000+</h3>
              <p>Students Trained</p>
            </div>
            <div className="stat">
              <h3>50+</h3>
              <p>Courses Offered</p>
            </div>
            <div className="stat">
              <h3>90%</h3>
              <p>Placement Rate</p>
            </div>
            <div className="stat">
              <h3>200+</h3>
              <p>Partner Companies</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
