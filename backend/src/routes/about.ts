import { Router } from 'express';
import { body } from 'express-validator';
import { getAboutSection, updateAboutSection } from '../controllers/aboutController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';

const router = Router();

const updateValidation = [
  body('title').optional().trim(),
  body('subtitle').optional().trim(),
  body('mission').optional().trim(),
  body('vision').optional().trim(),
  body('isActive').optional().isBoolean().withMessage('isActive must be a boolean'),
];

// Public route
router.get('/', getAboutSection);

// Protected route
router.put('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(updateValidation), updateAboutSection);

export default router;
