const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const HrUser = require('../models/HrUser');
const auth = require('../middleware/auth');

// POST /api/hr/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await HrUser.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user._id, name: user.name, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );
    res.json({ token, name: user.name });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

const Intern = require('../models/Intern');

// POST /api/hr/register  (public — no auth needed)
router.post('/register', async (req, res) => {
  try {
    const intern = await Intern.create(req.body);
    res.status(201).json({ message: 'Application submitted', intern });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET /api/hr/stats  (protected)
router.get('/stats', auth, async (req, res) => {
  try {
    const total    = await Intern.countDocuments();
    const active   = await Intern.countDocuments({ status: 'approved' });
    const pending  = await Intern.countDocuments({ status: 'pending' });

    const recent   = await Intern.find({ status: 'pending' })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name college createdAt department');

    // today's attendance snapshot
    const today    = new Date().toISOString().split('T')[0];
    const activeInterns = await Intern.find({ status: 'approved' });
    const presentToday  = activeInterns.filter(i =>
      i.attendance.some(a => a.date === today && a.status === 'present')
    ).length;

    res.json({ total, active, pending, recent, presentToday, totalActive: activeInterns.length });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/hr/interns/pending
router.get('/interns/pending', auth, async (req, res) => {
  try {
    const interns = await Intern.find({ status: 'pending' }).sort({ createdAt: -1 });
    res.json(interns);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/hr/interns/current
router.get('/interns/current', auth, async (req, res) => {
  try {
    const interns = await Intern.find({ status: 'approved', completedAt: null }).sort({ createdAt: -1 });
    res.json(interns);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/hr/interns/past
router.get('/interns/past', auth, async (req, res) => {
  try {
    const interns = await Intern.find({ completedAt: { $ne: null } })
      .sort({ year: -1, 'scores.overall': -1 });
    res.json(interns);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// PATCH /api/hr/interns/:id/status
router.patch('/interns/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const intern = await Intern.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(intern);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});
// GET /api/hr/interns/:id
router.get('/interns/:id', auth, async (req, res) => {
  try {
    const intern = await Intern.findById(req.params.id);
    if (!intern) return res.status(404).json({ message: 'Intern not found' });
    res.json(intern);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// PATCH /api/hr/interns/:id/scores
router.patch('/interns/:id/scores', auth, async (req, res) => {
  try {
    const { technical, punctuality, communication } = req.body;
    const overall = Math.round((technical + punctuality + communication) / 3);
    const intern = await Intern.findByIdAndUpdate(
      req.params.id,
      { scores: { technical, punctuality, communication, overall } },
      { new: true }
    );
    res.json(intern);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// PATCH /api/hr/interns/:id/feedback
router.patch('/interns/:id/feedback', auth, async (req, res) => {
  try {
    const intern = await Intern.findByIdAndUpdate(
      req.params.id,
      { feedback: req.body.feedback },
      { new: true }
    );
    res.json(intern);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// PATCH /api/hr/interns/:id/project
router.patch('/interns/:id/project', auth, async (req, res) => {
  try {
    const intern = await Intern.findByIdAndUpdate(
      req.params.id,
      { project: req.body.project },
      { new: true }
    );
    res.json(intern);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// PATCH /api/hr/interns/:id/attendance
router.patch('/interns/:id/attendance', auth, async (req, res) => {
  try {
    const { date, status } = req.body;
    const intern = await Intern.findById(req.params.id);
    const idx = intern.attendance.findIndex(a => a.date === date);
    if (idx > -1) {
      intern.attendance[idx].status = status;
    } else {
      intern.attendance.push({ date, status });
    }
    await intern.save();
    res.json(intern);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/hr/interns  (all approved, for attendance page)
router.get('/interns', auth, async (req, res) => {
  try {
    const interns = await Intern.find({ status: 'approved' }).sort({ name: 1 });
    res.json(interns);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// PATCH /api/hr/interns/:id/complete
router.patch('/interns/:id/complete', auth, async (req, res) => {
  try {
    const intern = await Intern.findByIdAndUpdate(
      req.params.id,
      { completedAt: new Date() },
      { new: true }
    );
    res.json(intern);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;