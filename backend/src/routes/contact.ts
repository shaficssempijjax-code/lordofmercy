import { Router } from 'express';
import { body } from 'express-validator';
import { 
  getAllMessages, 
  getMessageById, 
  createMessage, 
  markAsRead, 
  deleteMessage,
  getMessageStats
} from '../controllers/contactController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';

const router = Router();

const createValidation = [
  body('name').notEmpty().trim().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('subject').notEmpty().trim().withMessage('Subject is required'),
  body('message').notEmpty().trim().withMessage('Message is required'),
];

const markAsReadValidation = [
  body('isRead').isBoolean().withMessage('isRead must be a boolean'),
];

// Public route - anyone can send message
router.post('/', validate(createValidation), createMessage);

// Protected routes
router.get('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), getAllMessages);
router.get('/stats', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), getMessageStats);
router.get('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), getMessageById);
router.put('/:id/read', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(markAsReadValidation), markAsRead);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), deleteMessage);

export default router;
