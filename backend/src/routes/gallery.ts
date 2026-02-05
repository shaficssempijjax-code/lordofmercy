import { Router } from 'express';
import { body } from 'express-validator';
import { 
  getAllGalleryImages, 
  getGalleryImageById, 
  createGalleryImage, 
  updateGalleryImage, 
  deleteGalleryImage,
  getGalleryCategories
} from '../controllers/galleryController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';

const router = Router();

const createValidation = [
  body('title').notEmpty().trim().withMessage('Title is required'),
  body('category').notEmpty().isIn(['CLASSROOM', 'STAFF', 'STEM', 'ARTS', 'ACTIVITIES', 'SPORTS']).withMessage('Valid category is required'),
  body('image').notEmpty().withMessage('Image URL is required'),
];

const updateValidation = [
  body('title').optional().notEmpty().trim().withMessage('Title cannot be empty'),
  body('category').optional().isIn(['CLASSROOM', 'STAFF', 'STEM', 'ARTS', 'ACTIVITIES', 'SPORTS']).withMessage('Valid category is required'),
  body('order').optional().isInt().withMessage('Order must be an integer'),
  body('isActive').optional().isBoolean().withMessage('isActive must be a boolean'),
];

// Public routes
router.get('/', getAllGalleryImages);
router.get('/categories', getGalleryCategories);
router.get('/:id', getGalleryImageById);

// Protected routes
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(createValidation), createGalleryImage);
router.put('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(updateValidation), updateGalleryImage);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), deleteGalleryImage);

export default router;
