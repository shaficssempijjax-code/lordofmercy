import { Router } from 'express';
import { body } from 'express-validator';
import { 
  getAllFeatures, 
  getFeatureById, 
  createFeature, 
  updateFeature, 
  deleteFeature 
} from '../controllers/featureController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';

const router = Router();

const createValidation = [
  body('title').notEmpty().trim().withMessage('Title is required'),
  body('description').notEmpty().trim().withMessage('Description is required'),
];

const updateValidation = [
  body('title').optional().notEmpty().trim().withMessage('Title cannot be empty'),
  body('description').optional().notEmpty().trim().withMessage('Description cannot be empty'),
  body('order').optional().isInt().withMessage('Order must be an integer'),
  body('isActive').optional().isBoolean().withMessage('isActive must be a boolean'),
];

// Public routes
router.get('/', getAllFeatures);
router.get('/:id', getFeatureById);

// Protected routes
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(createValidation), createFeature);
router.put('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(updateValidation), updateFeature);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), deleteFeature);

export default router;
