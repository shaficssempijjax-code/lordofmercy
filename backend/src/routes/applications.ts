import { Router } from 'express';
import { body } from 'express-validator';
import { 
  getAllApplications, 
  getApplicationById, 
  createApplication, 
  updateApplicationStatus, 
  deleteApplication,
  getApplicationStats
} from '../controllers/applicationController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';

const router = Router();

const createValidation = [
  body('parentName').notEmpty().trim().withMessage('Parent name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('phone').notEmpty().trim().withMessage('Phone number is required'),
  body('childName').notEmpty().trim().withMessage('Child name is required'),
  body('childAge').isInt({ min: 1, max: 20 }).withMessage('Valid child age is required'),
  body('grade').notEmpty().trim().withMessage('Grade is required'),
];

const updateStatusValidation = [
  body('status').notEmpty().isIn(['PENDING', 'REVIEWING', 'ACCEPTED', 'REJECTED']).withMessage('Valid status is required'),
];

// Public route - anyone can submit application
router.post('/', validate(createValidation), createApplication);

// Protected routes
router.get('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), getAllApplications);
router.get('/stats', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), getApplicationStats);
router.get('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), getApplicationById);
router.put('/:id/status', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(updateStatusValidation), updateApplicationStatus);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), deleteApplication);

export default router;
