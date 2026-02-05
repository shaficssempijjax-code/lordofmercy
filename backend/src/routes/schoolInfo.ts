import { Router } from 'express';
import { body } from 'express-validator';
import { getSchoolInfo, updateSchoolInfo } from '../controllers/schoolInfoController';
import { authenticate, authorize, optionalAuth } from '../middleware/auth';
import { validate } from '../middleware/validation';

const router = Router();

const updateValidation = [
  body('name').optional().trim().withMessage('Name cannot be empty'),
  body('motto').optional().trim(),
  body('email1').optional().isEmail().withMessage('Valid email is required'),
  body('email2').optional().isEmail().withMessage('Valid email is required'),
  body('phone1').optional().trim(),
  body('phone2').optional().trim(),
];

// Public route - anyone can view school info
router.get('/', getSchoolInfo);

// Protected route - only authenticated admins can update
router.put('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(updateValidation), updateSchoolInfo);

export default router;
