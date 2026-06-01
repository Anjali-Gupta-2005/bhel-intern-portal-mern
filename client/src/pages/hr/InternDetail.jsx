import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import HrNavbar from '../../components/HrNavbar';
import api from '../../api/axios';
import './InternDetail.css';

function ScoreBar({ value }) {
  return (
    <div className="score-bar-wrap">
      <div className="score-bar">
        <div
          className="score-bar-fill"
          style={{
            width: `${value}%`,
            background: value >= 80 ? '#0D7A4E' : value >= 60 ? '#C45C00' : '#C0392B'
          }}
        />
      </div>
      <span className="score-bar-val">{value}</span>
    </div>
  );
}

function AttendanceCalendar({ attendance, onMark, readOnly }) {
  const today = new Date();
  const year  = today.getFullYear();
  const month = today.getMonth();

  const firstDay    = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthName   = today.toLocaleString('default', { month: 'long', year: 'numeric' });

  const getStatus = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
    return attendance.find(a => a.date === dateStr)?.status || null;
  };

  const handleDay = (day) => {
    if (readOnly) return;
    const dateStr = `${year}-${String(month + 1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
    const current = getStatus(day);
    const next    = current === 'present' ? 'absent' : 'present';
    onMark(dateStr, next);
  };

  const todayDate = today.getDate();

  return (
    <div className="cal-wrap">
      <div className="cal-month">{monthName}</div>
      <div className="cal-grid">
        {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
          <div key={d} className="cal-day-label">{d}</div>
        ))}
        {Array(firstDay).fill(null).map((_, i) => <div key={`e${i}`} />)}
        {Array(daysInMonth).fill(null).map((_, i) => {
          const day    = i + 1;
          const status = getStatus(day);
          const isToday = day === todayDate;
          return (
            <div
              key={day}
              className={`cal-day ${status || ''} ${isToday ? 'today' : ''} ${readOnly ? 'read-only' : ''}`}
              onClick={() => handleDay(day)}
              title={readOnly ? status || 'No record' : status || 'Click to mark'}
            >
              {day}
            </div>
          );
        })}
      </div>
      <div className="cal-legend">
        <span className="leg present">Present</span>
        <span className="leg absent">Absent</span>
        <span className="leg today-leg">Today</span>
      </div>
    </div>
  );
}

export default function InternDetail() {
  const { id }     = useParams();
  const navigate   = useNavigate();

  const [intern, setIntern]           = useState(null);
  const [loading, setLoading]         = useState(true);
  const [isPast, setIsPast]           = useState(false);
  const [editScores, setEditScores]   = useState(false);
  const [scores, setScores]           = useState({ technical: 0, punctuality: 0, communication: 0 });
  const [feedback, setFeedback]       = useState('');
  const [project, setProject]         = useState('');
  const [editProject, setEditProject] = useState(false);

  const fetchIntern = () => {
    api.get(`/hr/interns/${id}`)
      .then(r => {
        setIntern(r.data);
        setScores({
          technical:     r.data.scores.technical,
          punctuality:   r.data.scores.punctuality,
          communication: r.data.scores.communication,
        });
        setFeedback(r.data.feedback || '');
        setProject(r.data.project || '');
        setIsPast(!!r.data.completedAt);
      })
      .catch(() => navigate('/hr/current'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchIntern(); }, [id]);

  const saveScores = async () => {
    try {
      const { data } = await api.patch(`/hr/interns/${id}/scores`, scores);
      setIntern(data);
      setEditScores(false);
      toast.success('Scores saved!');
    } catch { toast.error('Failed to save scores'); }
  };

  const saveFeedback = async () => {
    try {
      await api.patch(`/hr/interns/${id}/feedback`, { feedback });
      toast.success('Feedback saved!');
    } catch { toast.error('Failed to save feedback'); }
  };

  const saveProject = async () => {
    try {
      const { data } = await api.patch(`/hr/interns/${id}/project`, { project });
      setIntern(data);
      setEditProject(false);
      toast.success('Project updated!');
    } catch { toast.error('Failed to update project'); }
  };

  const markAttendance = async (date, status) => {
    try {
      const { data } = await api.patch(`/hr/interns/${id}/attendance`, { date, status });
      setIntern(data);
    } catch { toast.error('Failed to mark attendance'); }
  };

  if (loading) return (
    <div className="hr-page"><HrNavbar /><div className="hr-loading">Loading...</div></div>
  );

  const initials   = intern.name.split(' ').map(n => n[0]).join('').slice(0,2);
  const totalDays   = intern.attendance.length;
  const presentDays = intern.attendance.filter(a => a.status === 'present').length;
  const attPct      = totalDays ? Math.round((presentDays / totalDays) * 100) : 0;

  return (
    <div className="hr-page">
      <Toaster position="top-right" />
      <HrNavbar />
      <div className="hr-content">

        {/* BACK */}
        <button
          className="back-btn"
          onClick={() => navigate(isPast ? '/hr/past' : '/hr/current')}
        >
          ← Back to {isPast ? 'Past Interns' : 'Current Interns'}
        </button>

        {/* HEADER */}
        <div className="detail-page-header">
          <div className="detail-page-avatar">{initials}</div>
          <div className="detail-page-info">
            <h1>{intern.name}</h1>
            <p>{intern.college} · {intern.department} · {intern.yearOfStudy}</p>
          </div>

          {/* PAST BADGE */}
          {isPast && (
            <span className="past-badge">✓ Completed — View Only</span>
          )}

          <div className="header-stats">
            <div className="header-stat">
              <span className="hs-num">{intern.scores.overall || '—'}</span>
              <span className="hs-label">Overall Score</span>
            </div>
            <div className="header-stat">
              <span className="hs-num">{attPct}%</span>
              <span className="hs-label">Attendance</span>
            </div>
          </div>
        </div>

        {/* TWO COLUMN LAYOUT */}
        <div className="detail-page-grid">

          {/* LEFT */}
          <div className="detail-left">

            {/* PROJECT */}
            <div className="detail-section">
              <div className="ds-header">
                <h3>Assigned Project</h3>
                {!isPast && (
                  <button className="edit-link" onClick={() => setEditProject(!editProject)}>
                    {editProject ? 'Cancel' : 'Change'}
                  </button>
                )}
              </div>
              {editProject && !isPast
                ? <div className="project-edit">
                    <input
                      value={project}
                      onChange={e => setProject(e.target.value)}
                      placeholder="Enter project name"
                    />
                    <button className="save-btn" onClick={saveProject}>Save</button>
                  </div>
                : <span className="project-pill">
                    {intern.project || <span style={{ color: 'var(--text-light)' }}>Not assigned</span>}
                  </span>
              }
            </div>

            {/* SCORES */}
            <div className="detail-section">
              <div className="ds-header">
                <h3>Scores</h3>
                {!isPast && (
                  <button className="edit-link" onClick={() => setEditScores(!editScores)}>
                    {editScores ? 'Cancel' : 'Edit'}
                  </button>
                )}
              </div>

              {editScores && !isPast
                ? <div className="scores-edit">
                    {['technical','punctuality','communication'].map(key => (
                      <div key={key} className="score-edit-row">
                        <label>{key.charAt(0).toUpperCase() + key.slice(1)}</label>
                        <input
                          type="number" min="0" max="100"
                          value={scores[key]}
                          onChange={e => setScores({ ...scores, [key]: Number(e.target.value) })}
                        />
                      </div>
                    ))}
                    <button className="save-btn" onClick={saveScores}>Save Scores</button>
                  </div>
                : <div className="scores-display">
                    {[
                      { label: 'Technical',     val: intern.scores.technical     },
                      { label: 'Punctuality',   val: intern.scores.punctuality   },
                      { label: 'Communication', val: intern.scores.communication },
                    ].map(s => (
                      <div key={s.label} className="score-row">
                        <span className="score-label">{s.label}</span>
                        <ScoreBar value={s.val} />
                      </div>
                    ))}
                    <div className="overall-score">
                      Overall: <strong>{intern.scores.overall}</strong> / 100
                    </div>
                  </div>
              }
            </div>

          </div>

          {/* RIGHT */}
          <div className="detail-right">

            {/* CALENDAR */}
            <div className="detail-section">
              <h3>Attendance Calendar</h3>
              {!isPast && <p className="section-hint">Click any day to toggle present / absent</p>}
              <AttendanceCalendar
                attendance={intern.attendance}
                onMark={markAttendance}
                readOnly={isPast}
              />
            </div>

            {/* FEEDBACK */}
            <div className="detail-section">
              <h3>Mentor Feedback</h3>
              {isPast
                ? <p style={{ fontSize: '14px', color: 'var(--text-mid)', lineHeight: 1.7 }}>
                    {feedback || <span style={{ color: 'var(--text-light)' }}>No feedback recorded.</span>}
                  </p>
                : <>
                    <textarea
                      className="feedback-area"
                      value={feedback}
                      onChange={e => setFeedback(e.target.value)}
                      placeholder="Write feedback about this intern..."
                      rows={5}
                    />
                    <button className="save-btn" onClick={saveFeedback}>Save Feedback</button>
                  </>
              }
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}