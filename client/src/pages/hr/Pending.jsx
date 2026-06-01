import { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import HrNavbar from '../../components/HrNavbar';
import api from '../../api/axios';
import './Pending.css';

export default function Pending() {
  const [interns, setInterns]   = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading]   = useState(true);

  const fetchPending = () => {
    api.get('/hr/interns/pending')
      .then(r => setInterns(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchPending(); }, []);

  const decide = async (id, status) => {
    try {
      await api.patch(`/hr/interns/${id}/status`, { status });
      toast.success(status === 'approved' ? 'Intern approved!' : 'Application rejected');
      setSelected(null);
      fetchPending();
    } catch {
      toast.error('Action failed');
    }
  };

  return (
    <div className="hr-page">
      <Toaster position="top-right" />
      <HrNavbar />
      <div className="hr-content">

        <div className="page-header">
          <h1>Pending Applications</h1>
          <span className="badge-count">{interns.length} pending</span>
        </div>

        {loading
          ? <p className="loading-msg">Loading...</p>
          : interns.length === 0
            ? <div className="empty-state">
                <div className="empty-icon">✓</div>
                <p>All caught up! No pending applications.</p>
              </div>
            : <div className="pending-layout">

                {/* TABLE */}
                <div className="pending-table-wrap">
                  <table className="hr-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>College</th>
                        <th>Department</th>
                        <th>Duration</th>
                        <th>Applied</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {interns.map(i => (
                        <tr
                          key={i._id}
                          className={selected?._id === i._id ? 'row-active' : ''}
                          onClick={() => setSelected(i)}
                        >
                          <td className="td-name">{i.name}</td>
                          <td>{i.college}</td>
                          <td><span className="dept-pill">{i.department}</span></td>
                          <td>{i.duration}</td>
                          <td>{new Date(i.createdAt).toLocaleDateString()}</td>
                          <td onClick={e => e.stopPropagation()}>
                            <div className="action-btns">
                              <button
                                className="btn-approve"
                                onClick={() => decide(i._id, 'approved')}
                              >Approve</button>
                              <button
                                className="btn-reject"
                                onClick={() => decide(i._id, 'rejected')}
                              >Reject</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* DETAIL PANEL */}
                {selected && (
                  <div className="detail-panel">
                    <div className="detail-header">
                      <div className="detail-avatar">
                        {selected.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                      </div>
                      <div>
                        <h3>{selected.name}</h3>
                        <p>{selected.college}</p>
                      </div>
                      <button className="close-btn" onClick={() => setSelected(null)}>✕</button>
                    </div>

                    <div className="detail-grid">
                      <div className="detail-item">
                        <span className="detail-label">Email</span>
                        <span className="detail-val">{selected.email}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Phone</span>
                        <span className="detail-val">{selected.phone}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Branch</span>
                        <span className="detail-val">{selected.branch}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Year</span>
                        <span className="detail-val">{selected.yearOfStudy}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Department</span>
                        <span className="detail-val">{selected.department}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Duration</span>
                        <span className="detail-val">{selected.duration}</span>
                      </div>
                    </div>

                    <div className="detail-actions">
                      <button
                        className="btn-approve btn-lg"
                        onClick={() => decide(selected._id, 'approved')}
                      >✓ Approve</button>
                      <button
                        className="btn-reject btn-lg"
                        onClick={() => decide(selected._id, 'rejected')}
                      >✕ Reject</button>
                    </div>
                  </div>
                )}
              </div>
        }
      </div>
    </div>
  );
}