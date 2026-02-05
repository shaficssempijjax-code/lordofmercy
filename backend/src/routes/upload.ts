import { Router } from 'express';
import multer from 'multer';
import { uploadImage, deleteImage } from '../controllers/uploadController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Configure multer for memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    // Accept only images
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Protected routes
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), upload.single('image'), uploadImage);
router.delete('/:filename', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), deleteImage);

export default router;
