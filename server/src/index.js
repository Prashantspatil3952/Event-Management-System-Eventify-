import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import User from './models/User.js';
import authRoutes from './routes/authRoutes.js';
import eventRoutes from './routes/eventRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';

const currentDir = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(currentDir, '../../.env') });

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (_req, res) => res.json({ status: 'ok', message: 'Event Management API is running.' }));
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/bookings', bookingRoutes);

app.use((_req, res) => res.status(404).json({ message: 'API route not found.' }));
app.use((error, _req, res, _next) => {
  console.error(error);
  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: Object.values(error.errors).map((item) => item.message).join(' ') });
  }
  if (error.name === 'CastError') return res.status(400).json({ message: 'Invalid record ID.' });
  res.status(500).json({ message: 'Something went wrong on the server. Please try again.' });
});

async function createDefaultAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set in the root .env file.');
  if (password.length < 8) throw new Error('ADMIN_PASSWORD must contain at least 8 characters.');
  const existing = await User.findOne({ email });
  if (!existing) {
    const hashedPassword = await bcrypt.hash(password, 12);
    await User.create({ name: process.env.ADMIN_NAME || 'System Admin', email, password: hashedPassword, role: 'admin' });
    console.log(`Default admin account created: ${email}`);
  } else if (existing.role !== 'admin') {
    existing.role = 'admin';
    await existing.save();
    console.log(`Existing account promoted to admin: ${email}`);
  }
}

const port = Number(process.env.PORT) || 5000;
try {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 20) {
    throw new Error('JWT_SECRET in the root .env file must contain at least 20 characters.');
  }
  await connectDB();
  await createDefaultAdmin();
  app.listen(port, () => console.log(`API server running at http://localhost:${port}`));
} catch (error) {
  console.error(`Startup failed: ${error.message}`);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
}
