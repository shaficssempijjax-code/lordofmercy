import { Router } from 'express';
import { body } from 'express-validator';
import { 
  getHeroSection, 
  getAllHeroSections, 
  createHeroSection, 
  updateHeroSection, 
  deleteHeroSection 
} from '../controllers/heroController';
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
  body('isActive').optional().isBoolean().withMessage('isActive must be a boolean'),
];

// Public route
router.get('/', getHeroSection);

// Protected routes
router.get('/all', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), getAllHeroSections);
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(createValidation), createHeroSection);
router.put('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(updateValidation), updateHeroSection);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), deleteHeroSection);

export default router;
