import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar'; // ✅ Import Navbar
import '../styles/Home.css';

function Home() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/projects')
      .then(res => res.json())
      .then(data => setProjects(data));
  }, []);

  return (
    <div className="home-container">
      <Navbar /> {/* ✅ Add Navbar at the top */}

      <header className="home-hero">
        <h1>Welcome to Digital Innovation Hub</h1>
        <p>Empowering ideas, building futures through technology and collaboration.</p>
        <Link to="/projects" className="home-cta">Explore Projects</Link>
      </header>

      <section className="home-section">
        <h2>🌟 Featured Projects</h2>
        <div className="home-grid">
          {projects.slice(0, 3).map(project => (
            <div key={project._id} className="home-card">
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <Link to={`/projects/${project._id}`} className="home-link">View Details</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="home-links">
        
      </section>
    </div>
  );
}

export default Home;