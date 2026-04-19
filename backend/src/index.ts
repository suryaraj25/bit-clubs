import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import path from 'path';
import connectDB from './db/connection';
import { seedDatabase } from './db/seed';

// Import routes
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/users.routes';
import clubRoutes from './routes/clubs.routes';
import eventRoutes from './routes/events.routes';
import reportRoutes from './routes/reports.routes';
import announcementRoutes from './routes/announcements.routes';
import feedbackRoutes from './routes/feedback.routes';
import rewardRoutes from './routes/rewards.routes';
import statsRoutes from './routes/stats.routes';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware — MUST come before routes
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000'],
  credentials: true,
}));
app.use(express.json());

// API Routes — MUST come before the catch-all
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/clubs', clubRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/rewards', rewardRoutes);
app.use('/api/stats', statsRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve frontend static files in production
const frontendPath = path.join(__dirname, '../../frontend/dist');
app.use(express.static(frontendPath));

// Catch-all: serve frontend for any non-API route (SPA support)
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// Start server
const startServer = async () => {
  await connectDB();

  // Auto-seed if database is empty
  await seedDatabase();

  app.listen(PORT, () => {
    console.log(`\n🚀 BIT Club Portal Backend running on http://localhost:${PORT}`);
    console.log(`📡 API Base URL: http://localhost:${PORT}/api`);
    console.log(`❤️  Health check: http://localhost:${PORT}/api/health\n`);
  });
};

startServer().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
