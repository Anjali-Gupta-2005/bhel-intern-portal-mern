import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import Navbar from '../components/Navbar';
import api from '../api/axios';
import './Register.css';

const departments = ['Electrical','Mechanical','Power Plant','Electronics','Civil','IT'];

export default function Register() {
  const [form, setForm] = useState({
    name:'', email:'', phone:'', college:'',
    branch:'', yearOfStudy:'', department:'', duration:''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    // basic check
    for (const [k, v] of Object.entries(form)) {
      if (!v) { toast.error('Please fill all fields'); return; }
    }
    setLoading(true);
    try {
      await api.post('/hr/register', form);
      setSubmitted(true);
    } catch {
      toast.error('Submission failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) return (
    <div className="reg-page">
      <Navbar />
      <div className="reg-success">
        <div className="success-icon">✓</div>
        <h2>Application Submitted!</h2>
        <p>Your application has been submitted. BHEL HR will review it shortly.</p>
        <Link to="/" className="back-link">← Back to Home</Link>
      </div>
    </div>
  );

  return (
    <div className="reg-page">
      <Toaster position="top-right" />
      <Navbar />
      <div className="reg-container">
        <div className="reg-header">
          <h1>Apply for Training</h1>
          <p>Fill in your details to apply for the Summer 2025 vocational training program.</p>
        </div>

        <form className="reg-form" onSubmit={submit}>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name</label>
              <input name="name" placeholder="Anjali Gupta" value={form.name} onChange={handle} />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input name="email" type="email" placeholder="you@college.edu" value={form.email} onChange={handle} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Phone Number</label>
              <input name="phone" placeholder="9876543210" value={form.phone} onChange={handle} />
            </div>
            <div className="form-group">
              <label>College / University</label>
              <input name="college" placeholder="NIT Uttarakhand" value={form.college} onChange={handle} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Branch / Stream</label>
              <input name="branch" placeholder="B.Tech Electrical" value={form.branch} onChange={handle} />
            </div>
            <div className="form-group">
              <label>Year of Study</label>
              <select name="yearOfStudy" value={form.yearOfStudy} onChange={handle}>
                <option value="">Select year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Preferred Department</label>
              <select name="department" value={form.department} onChange={handle}>
                <option value="">Select department</option>
                {departments.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Training Duration</label>
              <select name="duration" value={form.duration} onChange={handle}>
                <option value="">Select duration</option>
                <option value="4 weeks">4 weeks</option>
                <option value="6 weeks">6 weeks</option>
                <option value="8 weeks">8 weeks</option>
              </select>
            </div>
          </div>

          <button className="reg-submit" type="submit" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Application →'}
          </button>
        </form>
      </div>
    </div>
  );
}