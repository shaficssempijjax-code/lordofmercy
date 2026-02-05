import { Router } from 'express';
import { body } from 'express-validator';
import { login, signup, getMe, changePassword } from '../controllers/authController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';

const router = Router();

const loginValidation = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required')
];

const signupValidation = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('name').notEmpty().trim().withMessage('Name is required'),
  body('role').optional().isIn(['SUPER_ADMIN', 'ADMIN']).withMessage('Invalid role')
];

const changePasswordValidation = [
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters')
];

// Public routes
router.post('/login', validate(loginValidation), login);
router.post('/signup', validate(signupValidation), signup);

// Protected routes
router.get('/me', authenticate, getMe);
router.post('/change-password', authenticate, validate(changePasswordValidation), changePassword);

export default router;
