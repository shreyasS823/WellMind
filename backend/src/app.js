const express = require('express');
const cors    = require('cors');
require('dotenv').config();

require('./config/db');

const authRoutes         = require('./routes/authRoutes');
const moodRoutes         = require('./routes/moodRoutes');
const conversationRoutes = require('./routes/conversationRoutes');

const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors({
  origin:         '*',
  methods:        ['GET','POST','PUT','PATCH','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization'],
}));
//app.options('*', cors());
app.use(express.json());

// Routes
app.use('/api/auth',         authRoutes);
app.use('/api/mood',         moodRoutes);
app.use('/api/conversation', conversationRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'WellMind API running' });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;