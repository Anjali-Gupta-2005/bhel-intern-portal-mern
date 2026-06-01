import { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import HrNavbar from '../../components/HrNavbar';
import api from '../../api/axios';
import './Attendance.css';

export default function Attendance() {
  const [interns, setInterns] = useState([]);
  const [loading, setLoading] = useState(true);
  const today = new Date().toISOString().split('T')[0];
  const todayLabel = new Date().toDateString();

  const fetchInterns = () => {
    api.get('/hr/interns')
      .then(r => setInterns(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchInterns(); }, []);

  const getToday = (intern) =>
    intern.attendance.find(a => a.date === today)?.status || null;

  const getAttPct = (intern) => {
    const total   = intern.attendance.length;
    const present = intern.attendance.filter(a => a.status === 'present').length;
    return total ? Math.round((present / total) * 100) : 0;
  };

  const mark = async (id, status) => {
    try {
      const { data } = await api.patch(`/hr/interns/${id}/attendance`, { date: today, status });
      setInterns(prev => prev.map(i => i._id === id ? data : i));
    } catch { toast.error('Failed to mark'); }
  };

  const markAll = async () => {
    try {
      await Promise.all(interns.map(i => api.patch(`/hr/interns/${i._id}/attendance`, { date: today, status: 'present' })));
      fetchInterns();
      toast.success('All marked present!');
    } catch { toast.error('Something went wrong'); }
  };

  const exportCSV = () => {
    const rows = [['Name','College','Department','Status','Attendance %']];
    interns.forEach(i => {
      rows.push([i.name, i.college, i.department, getToday(i) || 'not marked', getAttPct(i) + '%']);
    });
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = `attendance_${today}.csv`; a.click();
  };

  const presentCount = interns.filter(i => getToday(i) === 'present').length;
  const absentCount  = interns.filter(i => getToday(i) === 'absent').length;
  const unmarked     = interns.length - presentCount - absentCount;

  return (
    <div className="hr-page">
      <Toaster position="top-right" />
      <HrNavbar />
      <div className="hr-content">

        <div className="page-header">
          <div>
            <h1>Attendance</h1>
            <p className="att-date">{todayLabel}</p>
          </div>
          <div className="att-header-btns">
            <button className="mark-all-btn" onClick={markAll}>✓ Mark All Present</button>
            <button className="export-btn"   onClick={exportCSV}>↓ Export CSV</button>
          </div>
        </div>

        {/* SUMMARY ROW */}
        <div className="att-summary">
          <div className="att-sum-card green">
            <span className="att-sum-num">{presentCount}</span>
            <span className="att-sum-label">Present</span>
          </div>
          <div className="att-sum-card red">
            <span className="att-sum-num">{absentCount}</span>
            <span className="att-sum-label">Absent</span>
          </div>
          <div className="att-sum-card gray">
            <span className="att-sum-num">{unmarked}</span>
            <span className="att-sum-label">Not Marked</span>
          </div>
          <div className="att-sum-card blue">
            <span className="att-sum-num">{interns.length}</span>
            <span className="att-sum-label">Total</span>
          </div>
        </div>

        {loading
          ? <p className="loading-msg">Loading...</p>
          : <div className="table-wrap">
              <table className="hr-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Overall %</th>
                    <th>Today's Status</th>
                    <th>Mark</th>
                  </tr>
                </thead>
                <tbody>
                  {interns.map(i => {
                    const todayStatus = getToday(i);
                    const pct = getAttPct(i);
                    return (
                      <tr key={i._id}>
                        <td className="td-name">{i.name}</td>
                        <td><span className="dept-pill">{i.department}</span></td>
                        <td>
                          <div className="mini-att-bar-wrap">
                            <div className="mini-att-bar">
                              <div className="mini-att-fill" style={{ width: `${pct}%` }} />
                            </div>
                            <span className="mini-att-pct">{pct}%</span>
                          </div>
                        </td>
                        <td>
                          {todayStatus
                            ? <span className={`status-pill ${todayStatus}`}>
                                {todayStatus.charAt(0).toUpperCase() + todayStatus.slice(1)}
                              </span>
                            : <span className="status-pill unmarked">Not marked</span>
                          }
                        </td>
                        <td>
                          <div className="mark-btns">
                            <button
                              className={`mark-p ${todayStatus === 'present' ? 'active' : ''}`}
                              onClick={() => mark(i._id, 'present')}
                            >P</button>
                            <button
                              className={`mark-a ${todayStatus === 'absent' ? 'active' : ''}`}
                              onClick={() => mark(i._id, 'absent')}
                            >A</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
        }
      </div>
    </div>
  );
}