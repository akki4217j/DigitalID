require('dotenv').config(); // Load .env file first

const express   = require('express');
const cors      = require('cors');
const connectDB = require('./db');

const userRoutes       = require('./routes/userRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ───────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Connect to Database ──────────────────────────────────
connectDB();

// ── Routes ───────────────────────────────────────────────
app.use('/api/users',      userRoutes);
app.use('/api/attendance', attendanceRoutes);

// ── Health Check ─────────────────────────────────────────
app.get('/health', (req, res) => {
  res.json({
    status  : '✅ Server is running!',
    port    : PORT,
    database: 'MongoDB'
  });
});

// ── Start Server ─────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});