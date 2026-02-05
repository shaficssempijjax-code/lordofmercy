import { Router } from 'express';
import { body } from 'express-validator';
import { getAdmissionInfo, updateAdmissionInfo } from '../controllers/admissionController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';

const router = Router();

const updateValidation = [
  body('title').optional().trim(),
  body('subtitle').optional().trim(),
  body('steps').optional().isArray().withMessage('Steps must be an array'),
  body('helpText').optional().trim(),
  body('isActive').optional().isBoolean().withMessage('isActive must be a boolean'),
];

// Public route
router.get('/', getAdmissionInfo);

// Protected route
router.put('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(updateValidation), updateAdmissionInfo);

export default router;
