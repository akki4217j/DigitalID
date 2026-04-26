// userRoutes.js
const express = require('express');
const router  = express.Router();
const User    = require('../models/User');

// ── Register new user ────────────────────────────────────
router.post('/register', async (req, res) => {
  const { name, email, esp32_id, fingerprint_id } = req.body;

  if (!name || !email || !esp32_id || fingerprint_id === undefined) {
    return res.status(400).json({ message: '❌ All fields are required!' });
  }

  try {
    // Check if combination already exists
    const existing = await User.findOne({ esp32_id, fingerprint_id });
    if (existing) {
      return res.status(409).json({ message: '❌ This ESP32 + Fingerprint ID already registered!' });
    }

    const user = new User({ name, email, esp32_id, fingerprint_id });
    await user.save();

    res.status(201).json({ message: '✅ User registered successfully!', user });
  } catch (err) {
    res.status(500).json({ message: '❌ Server error!', error: err.message });
  }
});

// ── Get all users ────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const users = await User.find().sort({ registered_at: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: '❌ Server error!' });
  }
});

module.exports = router;