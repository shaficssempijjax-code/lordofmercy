import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

// Import routes
import authRoutes from './routes/auth';
import userRoutes from './routes/users';
import schoolInfoRoutes from './routes/schoolInfo';
import heroRoutes from './routes/hero';
import aboutRoutes from './routes/about';
import featureRoutes from './routes/features';
import programRoutes from './routes/programs';
import galleryRoutes from './routes/gallery';
import testimonialRoutes from './routes/testimonials';
import admissionRoutes from './routes/admissions';
import applicationRoutes from './routes/applications';
import contactRoutes from './routes/contact';
import newsletterRoutes from './routes/newsletter';
import pageContentRoutes from './routes/pageContent';
import dashboardRoutes from './routes/dashboard';
import uploadRoutes from './routes/upload';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files for uploads
app.use('/uploads', express.static('uploads'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/school-info', schoolInfoRoutes);
app.use('/api/hero', heroRoutes);
app.use('/api/about', aboutRoutes);
app.use('/api/features', featureRoutes);
app.use('/api/programs', programRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/admissions', admissionRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/newsletter', newsletterRoutes);
app.use('/api/page-content', pageContentRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/upload', uploadRoutes);

// Public API Routes (for frontend website)
app.use('/api/public/school-info', schoolInfoRoutes);
app.use('/api/public/hero', heroRoutes);
app.use('/api/public/about', aboutRoutes);
app.use('/api/public/features', featureRoutes);
app.use('/api/public/programs', programRoutes);
app.use('/api/public/gallery', galleryRoutes);
app.use('/api/public/testimonials', testimonialRoutes);
app.use('/api/public/admissions', admissionRoutes);

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ 
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

export { prisma };
