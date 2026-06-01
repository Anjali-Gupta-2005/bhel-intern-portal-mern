import { useEffect, useState } from 'react';
import HrNavbar from '../../components/HrNavbar';
import api from '../../api/axios';
import './Past.css';

export default function Past() {
  const [interns, setInterns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedYear, setSelectedYear] = useState('all');

  useEffect(() => {
    api.get('/hr/interns/past')
      .then(r => setInterns(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const years = ['all', ...new Set(interns.map(i => i.year))].sort((a, b) => b - a);

  const filtered = selectedYear === 'all'
    ? interns
    : interns.filter(i => i.year === Number(selectedYear));

  // group by year for display
  const grouped = filtered.reduce((acc, i) => {
    const y = i.year;
    if (!acc[y]) acc[y] = [];
    acc[y].push(i);
    return acc;
  }, {});

  const getAttPct = (intern) => {
    const total   = intern.attendance.length;
    const present = intern.attendance.filter(a => a.status === 'present').length;
    return total ? Math.round((present / total) * 100) : 0;
  };

  const getRank = (score) => {
    if (score >= 90) return { label: 'Outstanding', color: '#0D7A4E', bg: '#D4EDDA' };
    if (score >= 75) return { label: 'Good',        color: '#185FA5', bg: '#EEF3FB' };
    if (score >= 60) return { label: 'Average',     color: '#C45C00', bg: '#FFF3E0' };
    return               { label: 'Below Avg',    color: '#C0392B', bg: '#FDECEA' };
  };

  return (
    <div className="hr-page">
      <HrNavbar />
      <div className="hr-content">

        <div className="page-header">
          <h1>Past Interns</h1>
          <div className="year-filter">
            {years.map(y => (
              <button
                key={y}
                className={`year-btn ${selectedYear === String(y) ? 'active' : ''}`}
                onClick={() => setSelectedYear(String(y))}
              >
                {y === 'all' ? 'All Years' : y}
              </button>
            ))}
          </div>
        </div>

        {loading
          ? <p className="loading-msg">Loading...</p>
          : filtered.length === 0
            ? <div className="empty-state">
                <span className="empty-icon">📁</span>
                <p>No intern records found.</p>
              </div>
            : Object.keys(grouped).sort((a,b) => b - a).map(year => (
                <div key={year} className="year-group">
                  <div className="year-group-header">
                    <h2>Batch {year}</h2>
                    <span className="batch-count">{grouped[year].length} interns</span>
                  </div>

                  <table className="hr-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>College</th>
                        <th>Department</th>
                        <th>Project</th>
                        <th>Technical</th>
                        <th>Punctuality</th>
                        <th>Communication</th>
                        <th>Overall</th>
                        <th>Attendance</th>
                        <th>Rating</th>
                      </tr>
                    </thead>
                    <tbody>
                      {grouped[year].map((i, idx) => {
                        const rank = getRank(i.scores.overall);
                        return (
                          <tr key={i._id}>
                            <td className="rank-num">#{idx + 1}</td>
                            <td className="td-name">{i.name}</td>
                            <td>{i.college}</td>
                            <td><span className="dept-pill">{i.department}</span></td>
                            <td>{i.project || <span className="not-assigned">—</span>}</td>
                            <td><span className="score-num">{i.scores.technical}</span></td>
                            <td><span className="score-num">{i.scores.punctuality}</span></td>
                            <td><span className="score-num">{i.scores.communication}</span></td>
                            <td>
                              <span className="overall-num">{i.scores.overall}</span>
                            </td>
                            <td>{getAttPct(i)}%</td>
                            <td>
                              <span
                                className="rank-pill"
                                style={{ color: rank.color, background: rank.bg }}
                              >
                                {rank.label}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ))
        }
      </div>
    </div>
  );
}