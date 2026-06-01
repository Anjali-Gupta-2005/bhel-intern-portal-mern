import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HrNavbar from '../../components/HrNavbar';
import api from '../../api/axios';
import './Dashboard.css';

export default function Dashboard() {
  const [stats, setStats]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/hr/stats')
      .then(r => setStats(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="hr-page">
      <HrNavbar />
      <div className="hr-loading">Loading...</div>
    </div>
  );

  const attendancePct = stats.totalActive
    ? Math.round((stats.presentToday / stats.totalActive) * 100)
    : 0;

  return (
    <div className="hr-page">
      <HrNavbar />
      <div className="hr-content">

        <div className="page-header">
          <h1>Dashboard</h1>
          <span className="page-date">{new Date().toDateString()}</span>
        </div>

        {/* STAT CARDS */}
        <div className="stat-cards">
          <div className="stat-card">
            <span className="stat-card-label">Total Interns</span>
            <span className="stat-card-num">{stats.total}</span>
            <span className="stat-card-sub">all time</span>
          </div>
          <div className="stat-card stat-card-green">
            <span className="stat-card-label">Active Interns</span>
            <span className="stat-card-num">{stats.active}</span>
            <span className="stat-card-sub">currently approved</span>
          </div>
          <div className="stat-card stat-card-orange">
            <span className="stat-card-label">Pending Review</span>
            <span className="stat-card-num">{stats.pending}</span>
            <span className="stat-card-sub">awaiting decision</span>
          </div>
        </div>

        <div className="dashboard-grid">

          {/* RECENT APPLICATIONS */}
          <div className="dash-card">
            <div className="dash-card-header">
              <h3>Recent Applications</h3>
              <Link to="/hr/pending" className="dash-link">View all →</Link>
            </div>
            {stats.recent.length === 0
              ? <p className="empty-msg">No pending applications</p>
              : <table className="mini-table">
                  <thead>
                    <tr><th>Name</th><th>College</th><th>Dept</th><th>Applied</th></tr>
                  </thead>
                  <tbody>
                    {stats.recent.map(i => (
                      <tr key={i._id}>
                        <td>{i.name}</td>
                        <td>{i.college}</td>
                        <td>{i.department}</td>
                        <td>{new Date(i.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
            }
          </div>

          {/* ATTENDANCE SNAPSHOT */}
          <div className="dash-card">
            <div className="dash-card-header">
              <h3>Today's Attendance</h3>
              <Link to="/hr/attendance" className="dash-link">Mark →</Link>
            </div>
            <div className="att-snapshot">
              <div className="att-numbers">
                <span className="att-big">{stats.presentToday}</span>
                <span className="att-slash">/</span>
                <span className="att-total">{stats.totalActive}</span>
                <span className="att-label">present today</span>
              </div>
              <div className="att-bar-wrap">
                <div className="att-bar">
                  <div className="att-bar-fill" style={{ width: `${attendancePct}%` }} />
                </div>
                <span className="att-pct">{attendancePct}%</span>
              </div>
              <p className="att-absent">
                {stats.totalActive - stats.presentToday} interns not yet marked
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}