require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./config/db');
const publicRoutes = require('./routes/public');
const adminRoutes = require('./routes/admin');

const app = express();

app.use(cors());
app.use(express.json({ limit: '2mb' }));

app.get('/healthz', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    return res.json({ status: 'ok' });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
});

app.use('/api/public', publicRoutes);
app.use('/api/admin', adminRoutes);

app.use((req, res) => {
  res.status(404).json({ message: '接口不存在' });
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => {
  console.log(`Backend API running on http://localhost:${port}`);
});
