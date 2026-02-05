import { Router } from 'express';
import { body } from 'express-validator';
import { 
  getAllSubscribers, 
  subscribe, 
  unsubscribe, 
  deleteSubscriber,
  getSubscriberStats
} from '../controllers/newsletterController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';

const router = Router();

const subscribeValidation = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
];

// Public routes
router.post('/subscribe', validate(subscribeValidation), subscribe);
router.post('/unsubscribe', validate(subscribeValidation), unsubscribe);

// Protected routes
router.get('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), getAllSubscribers);
router.get('/stats', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), getSubscriberStats);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), deleteSubscriber);

export default router;
