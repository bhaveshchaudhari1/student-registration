import { Link } from 'react-router-dom';
import '../styles/navbar.css';

export default function Navbar() {
  return (
    <nav className="website-navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          📱 Media Computer
        </Link>
        <div className="navbar-menu">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/courses" className="nav-link">Courses</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          <a href="http://localhost:3000/login" className="nav-btn">Student Login</a>
        </div>
      </div>
    </nav>
  );
}
