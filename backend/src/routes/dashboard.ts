import { Router } from 'express';
import { getDashboardStats, getRecentActivity } from '../controllers/dashboardController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate, authorize('SUPER_ADMIN', 'ADMIN'));

router.get('/stats', getDashboardStats);
router.get('/activity', getRecentActivity);

export default router;
