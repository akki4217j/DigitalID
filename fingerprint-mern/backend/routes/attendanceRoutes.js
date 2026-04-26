// attendanceRoutes.js
const express    = require('express');
const router     = express.Router();
const Attendance = require('../models/Attendance');
const User       = require('../models/User');

// ── ESP32 sends scan data ────────────────────────────────
router.post('/scan', async (req, res) => {
  const { esp32_id, fingerprint_id, confidence } = req.body;

  if (!esp32_id || fingerprint_id === undefined) {
    return res.status(400).json({ message: '❌ Invalid data!' });
  }

  try {
    // Find user by unique combination
    const user = await User.findOne({ esp32_id, fingerprint_id });

    if (user) {
      // ── User found — mark attendance ───────────────────
      const attendance = new Attendance({
        user          : user._id,
        name          : user.name,
        esp32_id,
        fingerprint_id,
        confidence,
        status        : 'success'
      });
      await attendance.save();

      console.log(`✅ Attendance marked for: ${user.name}`);
      res.json({
        message : '✅ Attendance marked!',
        name    : user.name,
        status  : 'success'
      });

    } else {
      // ── User not found — mark failed ───────────────────
      const attendance = new Attendance({
        esp32_id,
        fingerprint_id,
        confidence,
        status: 'failed'
      });
      await attendance.save();

      console.log(`❌ Unknown fingerprint scan — ESP32: ${esp32_id}`);
      res.json({ message: '❌ User not found!', status: 'failed' });
    }

  } catch (err) {
    res.status(500).json({ message: '❌ Server error!', error: err.message });
  }
});

// ── Get all attendance logs ──────────────────────────────
router.get('/', async (req, res) => {
  try {
    const logs = await Attendance.find()
      .sort({ scanned_at: -1 })
      .limit(50);
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: '❌ Server error!' });
  }
});

// ── Get stats ────────────────────────────────────────────
router.get('/stats', async (req, res) => {
  try {
    const total   = await Attendance.countDocuments();
    const success = await Attendance.countDocuments({ status: 'success' });
    const failed  = await Attendance.countDocuments({ status: 'failed' });
    res.json({ total, success, failed });
  } catch (err) {
    res.status(500).json({ message: '❌ Server error!' });
  }
});

module.exports = router;