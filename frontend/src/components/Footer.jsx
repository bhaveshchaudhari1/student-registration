import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Media Computer</h3>
          <p>Professional IT Training Institute</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/courses">Courses</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>📞 +1-800-123-4567</p>
          <p>📧 info@mediacomputer.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 Media Computer. All rights reserved.</p>
      </div>
    </footer>
  );
}
