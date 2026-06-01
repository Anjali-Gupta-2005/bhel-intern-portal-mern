import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './HrNavbar.css';

const tabs = [
  { label: 'Home',         path: '/hr/home'        },
  { label: 'Pending',      path: '/hr/pending'      },
  { label: 'Current',      path: '/hr/current'      },
  { label: 'Attendance',   path: '/hr/attendance'   },
  { label: 'Past Interns', path: '/hr/past'         },
];

export default function HrNavbar() {
  const { pathname } = useLocation();
  const { hrName, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/hr/login'); };

  return (
    <nav className="hr-navbar">
      <Link to="/hr/home" className="navbar-logo">
        <span className="logo-bhel">BHEL</span>
        <span className="logo-sep">|</span>
        <span className="logo-sub">HR Portal</span>
      </Link>

      <div className="hr-tabs">
        {tabs.map(t => (
          <Link
            key={t.path}
            to={t.path}
            className={`hr-tab ${pathname === t.path ? 'active' : ''}`}
          >
            {t.label}
          </Link>
        ))}
      </div>

      <div className="hr-right">
        <span className="hr-name">{hrName}</span>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}