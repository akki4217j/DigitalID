// Attendance.js model
const mongoose = require('mongoose');

const AttendanceSchema = new mongoose.Schema({
  user:           { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name:           { type: String },
  esp32_id:       { type: String,  required: true },
  fingerprint_id: { type: Number,  required: true },
  confidence:     { type: Number,  default: 0 },
  status:         { type: String,  enum: ['success', 'failed'], required: true },
  scanned_at:     { type: Date,    default: Date.now }
});

module.exports = mongoose.model('Attendance', AttendanceSchema);