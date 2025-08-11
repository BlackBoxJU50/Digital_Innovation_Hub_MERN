import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="navbar-logo">🚀 Digital Innovation Hub</Link>
      </div>

      <div className="navbar-center">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/private">Private</Link>
      </div>

      <div className="navbar-right">
        <img src="/profile.png" alt="Profile" className="profile-pic" />
        <Link to="/">Logout</Link>
      </div>
    </nav>
  );
}

export default Navbar;