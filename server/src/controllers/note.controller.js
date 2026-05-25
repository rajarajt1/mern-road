import mongoose from 'mongoose';
import Note from '../models/Note.js';
import { AppError } from '../middleware/error.js';

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function listNotes(req, res) {
  const { phaseId, q } = req.query;
  const query = { user: req.user.id };

  if (phaseId) {
    query.phaseId = phaseId;
  }

  if (q) {
    const regex = new RegExp(escapeRegex(q), 'i');
    query.$or = [{ title: regex }, { body: regex }];
  }

  const notes = await Note.find(query).sort({ updatedAt: -1 }).limit(200);

  res.json({ success: true, notes });
}

export async function createNote(req, res) {
  const note = await Note.create({
    ...req.body,
    user: req.user.id
  });

  res.status(201).json({ success: true, note });
}

export async function updateNote(req, res) {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError('Note not found', 404);
  }

  const note = await Note.findOneAndUpdate(
    { _id: id, user: req.user.id },
    req.body,
    { new: true, runValidators: true }
  );

  if (!note) {
    throw new AppError('Note not found', 404);
  }

  res.json({ success: true, note });
}

export async function deleteNote(req, res) {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError('Note not found', 404);
  }

  const note = await Note.findOneAndDelete({ _id: id, user: req.user.id });

  if (!note) {
    throw new AppError('Note not found', 404);
  }

  res.json({ success: true });
}
