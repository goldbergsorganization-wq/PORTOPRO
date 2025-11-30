import express from 'express';
import cors from 'cors';
import { initializeDatabase } from './config/database';
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';
import certificateRoutes from './routes/certificates.routes';
import jobRoutes from './routes/jobs.routes';
import courseRoutes from './routes/courses.routes';
import notificationRoutes from './routes/notifications.routes';
import aiRoutes from './routes/ai.routes';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Initialize database on startup
initializeDatabase().catch(console.error);

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/certificates', certificateRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/ai', aiRoutes);

export default app;
