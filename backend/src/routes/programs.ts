import { Router } from 'express';
import { body } from 'express-validator';
import { 
  getAllPrograms, 
  getProgramById, 
  createProgram, 
  updateProgram, 
  deleteProgram 
} from '../controllers/programController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';

const router = Router();

const createValidation = [
  body('title').notEmpty().trim().withMessage('Title is required'),
  body('subtitle').notEmpty().trim().withMessage('Subtitle is required'),
  body('description').notEmpty().trim().withMessage('Description is required'),
];

const updateValidation = [
  body('title').optional().notEmpty().trim().withMessage('Title cannot be empty'),
  body('subtitle').optional().notEmpty().trim().withMessage('Subtitle cannot be empty'),
  body('description').optional().notEmpty().trim().withMessage('Description cannot be empty'),
  body('order').optional().isInt().withMessage('Order must be an integer'),
  body('isActive').optional().isBoolean().withMessage('isActive must be a boolean'),
];

// Public routes
router.get('/', getAllPrograms);
router.get('/:id', getProgramById);

// Protected routes
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(createValidation), createProgram);
router.put('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(updateValidation), updateProgram);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), deleteProgram);

export default router;
