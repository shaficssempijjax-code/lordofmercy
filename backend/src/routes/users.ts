import { Router } from 'express';
import { body } from 'express-validator';
import { 
  getAllUsers, 
  getUserById, 
  createUser, 
  updateUser, 
  deleteUser,
  resetUserPassword 
} from '../controllers/userController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';

const router = Router();

const createUserValidation = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('name').notEmpty().trim().withMessage('Name is required'),
  body('role').optional().isIn(['SUPER_ADMIN', 'ADMIN']).withMessage('Invalid role')
];

const updateUserValidation = [
  body('email').optional().isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('name').optional().notEmpty().trim().withMessage('Name cannot be empty'),
  body('role').optional().isIn(['SUPER_ADMIN', 'ADMIN']).withMessage('Invalid role'),
  body('isActive').optional().isBoolean().withMessage('isActive must be a boolean')
];

const resetPasswordValidation = [
  body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters')
];

// All routes require authentication and SUPER_ADMIN role
router.use(authenticate, authorize('SUPER_ADMIN'));

router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.post('/', validate(createUserValidation), createUser);
router.put('/:id', validate(updateUserValidation), updateUser);
router.delete('/:id', deleteUser);
router.post('/:id/reset-password', validate(resetPasswordValidation), resetUserPassword);

export default router;
