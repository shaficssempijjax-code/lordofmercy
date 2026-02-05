import { Router } from 'express';
import { body } from 'express-validator';
import { 
  getAllTestimonials, 
  getTestimonialById, 
  createTestimonial, 
  updateTestimonial, 
  deleteTestimonial 
} from '../controllers/testimonialController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';

const router = Router();

const createValidation = [
  body('name').notEmpty().trim().withMessage('Name is required'),
  body('content').notEmpty().trim().withMessage('Content is required'),
  body('rating').optional().isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
];

const updateValidation = [
  body('name').optional().notEmpty().trim().withMessage('Name cannot be empty'),
  body('content').optional().notEmpty().trim().withMessage('Content cannot be empty'),
  body('rating').optional().isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('order').optional().isInt().withMessage('Order must be an integer'),
  body('isActive').optional().isBoolean().withMessage('isActive must be a boolean'),
];

// Public routes
router.get('/', getAllTestimonials);
router.get('/:id', getTestimonialById);

// Protected routes
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(createValidation), createTestimonial);
router.put('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(updateValidation), updateTestimonial);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), deleteTestimonial);

export default router;
