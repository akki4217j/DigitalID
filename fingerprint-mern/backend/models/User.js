// User.js model
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name:           { type: String,  required: true },
  email:          { type: String,  required: true },
  esp32_id:       { type: String,  required: true },
  fingerprint_id: { type: Number,  required: true },
  registered_at:  { type: Date,    default: Date.now }
});

// Unique combination of esp32_id + fingerprint_id
UserSchema.index({ esp32_id: 1, fingerprint_id: 1 }, { unique: true });

module.exports = mongoose.model('User', UserSchema);