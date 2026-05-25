import { Router } from 'express';
import { z } from 'zod';
import {
  getProgress,
  logSession,
  resetProgress,
  toggleItem
} from '../controllers/progress.controller.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

const toggleSchema = z.object({
  itemId: z.string().min(1),
  xp: z.number().int().min(1).max(100).optional()
});

router.use(requireAuth);

router.get('/', getProgress);
router.post('/toggle', validate(toggleSchema), toggleItem);
router.post('/session', logSession);
router.post('/reset', resetProgress);

export default router;
