import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Import Routers
import problemsRouter from '../frontend/api/problems.js';
import projectsRouter from '../frontend/api/projects.js';
import submissionsRouter from '../frontend/api/submissions.js';
import dashboardRouter from '../frontend/api/dashboard.js';
import leaderboardRouter from '../frontend/api/leaderboard.js';
import contestsRouter from '../frontend/api/contests.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Enable CORS
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-User-Id']
}));

app.use(express.json());

// Log incoming requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Register API Routes
app.use('/api/problems', problemsRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/submissions', submissionsRouter);
app.use('/api/dashboard', dashboardRouter);
app.use('/api/leaderboard', leaderboardRouter);
app.use('/api/contests', contestsRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date() });
});

// Favicon handler
app.get('/favicon.ico', (req, res) => {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">💻</text></svg>';
  res.setHeader('Content-Type', 'image/svg+xml');
  res.send(svg);
});

// Export for Vercel
export default app;
