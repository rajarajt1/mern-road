import { Router } from 'express';
import { z } from 'zod';
import {
  createNote,
  deleteNote,
  listNotes,
  updateNote
} from '../controllers/note.controller.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

const createSchema = z.object({
  title: z.string().min(1).max(200),
  body: z.string().max(20000).default(''),
  phaseId: z.string().default('general'),
  tags: z.array(z.string()).max(20).default([])
});

const updateSchema = createSchema.partial();

router.use(requireAuth);

router.get('/', listNotes);
router.post('/', validate(createSchema), createNote);
router.patch('/:id', validate(updateSchema), updateNote);
router.delete('/:id', deleteNote);

export default router;
