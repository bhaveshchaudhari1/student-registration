import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="website-footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>📱 Media Computer</h3>
          <p>Professional IT Training Institute dedicated to quality education</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/courses">Courses</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact Info</h4>
          <p>📞 +1-800-123-4567</p>
          <p>📧 info@mediacomputer.com</p>
          <p>📍 123 Tech Street, Silicon Valley</p>
        </div>
        <div className="footer-section">
          <h4>Follow Us</h4>
          <p>
            <a href="#">Facebook</a> | 
            <a href="#">Twitter</a> | 
            <a href="#">LinkedIn</a>
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 Media Computer Institute. All rights reserved.</p>
      </div>
    </footer>
  );
}
