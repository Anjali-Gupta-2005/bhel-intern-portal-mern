import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import HrNavbar from '../../components/HrNavbar';
import api from '../../api/axios';
import './Current.css';

export default function Current() {
  const [interns, setInterns] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCurrent = () => {
    api.get('/hr/interns/current')
      .then(r => setInterns(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchCurrent(); }, []);

  const complete = async (id, name) => {
    if (!window.confirm(`Mark ${name} as completed? They will move to Past Interns.`)) return;
    try {
      await api.patch(`/hr/interns/${id}/complete`);
      toast.success(`${name} moved to Past Interns`);
      fetchCurrent();
    } catch { toast.error('Failed to complete intern'); }
  };

  return (
    <div className="hr-page">
      <Toaster position="top-right" />
      <HrNavbar />
      <div className="hr-content">

        <div className="page-header">
          <h1>Current Interns</h1>
          <span className="badge-active">{interns.length} active</span>
        </div>

        {loading
          ? <p className="loading-msg">Loading...</p>
          : interns.length === 0
            ? <div className="empty-state">
                <div className="empty-icon">👥</div>
                <p>No active interns. Approve some applications first.</p>
              </div>
            : <div className="table-wrap">
                <table className="hr-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>College</th>
                      <th>Department</th>
                      <th>Duration</th>
                      <th>Project</th>
                      <th>Score</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {interns.map(i => (
                      <tr key={i._id}>
                        <td>
                          <Link to={`/hr/intern/${i._id}`} className="intern-name-link">
                            {i.name}
                          </Link>
                        </td>
                        <td>{i.college}</td>
                        <td><span className="dept-pill">{i.department}</span></td>
                        <td>{i.duration}</td>
                        <td>{i.project || <span className="not-assigned">Not assigned</span>}</td>
                        <td>
                          {i.scores.overall
                            ? <span className="score-badge">{i.scores.overall}</span>
                            : <span className="not-assigned">—</span>
                          }
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <Link to={`/hr/intern/${i._id}`} className="view-btn">View →</Link>
                            <button
                              className="complete-btn"
                              onClick={() => complete(i._id, i.name)}
                            >Complete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
        }
      </div>
    </div>
  );
}