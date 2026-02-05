import { Router } from 'express';
import { body } from 'express-validator';
import { 
  getPageContent, 
  getAllPageContents, 
  createOrUpdatePageContent, 
  deletePageContent 
} from '../controllers/pageContentController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';

const router = Router();

const updateValidation = [
  body('content').notEmpty().withMessage('Content is required'),
  body('isActive').optional().isBoolean().withMessage('isActive must be a boolean'),
];

// Public route
router.get('/:page', getPageContent);

// Protected routes
router.get('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), getAllPageContents);
router.put('/:page', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(updateValidation), createOrUpdatePageContent);
router.delete('/:page', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), deletePageContent);

export default router;
