import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <span className="logo-bhel">BHEL</span>
        <span className="logo-sep">|</span>
        <span className="logo-sub">Intern Portal</span>
      </Link>
      <div className="navbar-links">
        <Link to="/"          className={pathname === '/'          ? 'active' : ''}>Home</Link>
        <Link to="/register"  className={pathname === '/register'  ? 'active' : ''}>Register</Link>
        <Link to="/hr/login"  className="nav-hr-btn">HR Login</Link>
      </div>
    </nav>
  );
}