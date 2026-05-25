import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    phaseId: {
      type: String,
      default: 'general',
      index: true
    },
    title: {
      type: String,
      required: true,
      maxlength: 200,
      trim: true
    },
    body: {
      type: String,
      maxlength: 20000,
      default: ''
    },
    tags: {
      type: [String],
      validate: {
        validator: (v) => v.length <= 20,
        message: 'Maximum 20 tags allowed'
      },
      default: []
    }
  },
  {
    timestamps: true
  }
);

noteSchema.index({ user: 1, phaseId: 1, createdAt: -1 });

const Note = mongoose.model('Note', noteSchema);

export default Note;
