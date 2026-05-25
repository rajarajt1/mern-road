import mongoose from 'mongoose';

const progressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true
    },
    completedItems: {
      type: [String],
      default: []
    },
    activityLog: {
      type: Map,
      of: Number,
      default: {}
    },
    xp: {
      type: Number,
      default: 0
    },
    streak: {
      current: { type: Number, default: 0 },
      best: { type: Number, default: 0 },
      lastActiveDate: { type: String, default: null }
    }
  },
  {
    timestamps: true
  }
);

const Progress = mongoose.model('Progress', progressSchema);

export default Progress;
