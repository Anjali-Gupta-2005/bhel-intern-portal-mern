import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './Home.css';

const departments = [
  { name: 'Electrical',   seats: 12 },
  { name: 'Mechanical',   seats: 15 },
  { name: 'Power Plant',  seats: 8  },
  { name: 'Electronics',  seats: 10 },
  { name: 'Civil',        seats: 6  },
  { name: 'IT',           seats: 8  },
];

const eligibility = [
  'Currently enrolled in B.Tech or Diploma program',
  'Minimum 2nd year of study',
  'Valid college ID card required at joining',
  'No active backlogs at time of application',
  'Available for full training duration',
];

export default function Home() {
  return (
    <div className="home">
      <Navbar />

      {/* HERO */}
      <section className="hero">
        <div className="hero-badge">Applications Open — Summer 2025</div>
        <h1 className="hero-title">
          Vocational Training<br />
          <span className="hero-accent">@ BHEL Haridwar</span>
        </h1>
        <p className="hero-sub">
          Gain hands-on industry experience at one of India's premier PSUs.
          Work alongside engineers on real projects.
        </p>
        <Link to="/register" className="hero-cta">Apply Now →</Link>

        <div className="info-cards">
          <div className="info-card">
            <span className="info-label">Training Period</span>
            <span className="info-value">1 Jun – 31 Jul 2025</span>
          </div>
          <div className="info-card">
            <span className="info-label">Total Seats</span>
            <span className="info-value">59 seats</span>
          </div>
          <div className="info-card">
            <span className="info-label">Eligibility</span>
            <span className="info-value">B.Tech / Diploma</span>
          </div>
          <div className="info-card">
            <span className="info-label">Last Date</span>
            <span className="info-value">20 May 2025</span>
          </div>
        </div>
      </section>

      {/* ELIGIBILITY */}
      <section className="section">
        <div className="section-inner">
          <h2 className="section-title">Eligibility Criteria</h2>
          <ul className="elig-list">
            {eligibility.map((e, i) => (
              <li key={i} className="elig-item">
                <span className="elig-check">✓</span>
                {e}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* DEPARTMENTS */}
      <section className="section section-gray">
        <div className="section-inner">
          <h2 className="section-title">Available Departments</h2>
          <p className="section-sub">Seats are allocated on a first-come-first-served basis.</p>
          <div className="dept-grid">
            {departments.map((d) => (
              <div key={d.name} className="dept-card">
                <span className="dept-name">{d.name}</span>
                <span className="dept-seats">{d.seats} seats</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section">
        <div className="section-inner about-inner">
          <div>
            <h2 className="section-title">About BHEL Haridwar</h2>
            <p className="about-text">
              Bharat Heavy Electricals Limited (BHEL) Haridwar is one of the largest
              manufacturing units of BHEL, producing heavy electrical equipment for
              power generation, transmission, and industrial sectors. The unit plays
              a critical role in India's energy infrastructure.
            </p>
          </div>
          <div className="stats-row">
            <div className="stat-box">
              <span className="stat-num">1964</span>
              <span className="stat-label">Established</span>
            </div>
            <div className="stat-box">
              <span className="stat-num">15K+</span>
              <span className="stat-label">Employees</span>
            </div>
            <div className="stat-box">
              <span className="stat-num">Navratna</span>
              <span className="stat-label">PSU Status</span>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <span>© 2025 BHEL Haridwar Intern Portal</span>
        <Link to="/hr/login">HR Login</Link>
      </footer>
    </div>
  );
}