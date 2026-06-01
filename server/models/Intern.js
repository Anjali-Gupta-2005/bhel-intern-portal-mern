const mongoose = require('mongoose');

const internSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  email:       { type: String, required: true },
  phone:       { type: String },
  college:     { type: String },
  branch:      { type: String },
  yearOfStudy: { type: String },
  department:  { type: String },
  duration:    { type: String },
  status:      { type: String, enum: ['pending','approved','rejected'], default: 'pending' },
  year:        { type: Number, default: () => new Date().getFullYear() },
  project:     { type: String, default: '' },
  scores: {
    technical:     { type: Number, default: 0 },
    punctuality:   { type: Number, default: 0 },
    communication: { type: Number, default: 0 },
    overall:       { type: Number, default: 0 },
  },
  completedAt: { type: Date, default: null },
  feedback:    { type: String, default: '' },
  attendance:  [{ date: String, status: String }],
}, { timestamps: true });

module.exports = mongoose.model('Intern', internSchema);