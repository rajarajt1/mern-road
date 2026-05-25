import Progress from '../models/Progress.js';

function today() {
  return new Date().toISOString().slice(0, 10);
}

function daysBetween(a, b) {
  const oneDay = 24 * 60 * 60 * 1000;
  const start = new Date(`${a}T00:00:00Z`).getTime();
  const end = new Date(`${b}T00:00:00Z`).getTime();
  return Math.round((end - start) / oneDay);
}

function bumpActivity(doc) {
  const t = today();
  const currentValue = doc.activityLog.get(t) || 0;
  doc.activityLog.set(t, currentValue + 1);

  const last = doc.streak.lastActiveDate;
  if (!last) {
    doc.streak.current = 1;
  } else {
    const diff = daysBetween(last, t);
    if (diff === 1) {
      doc.streak.current += 1;
    } else if (diff > 1) {
      doc.streak.current = 1;
    }
  }

  if (doc.streak.current > doc.streak.best) {
    doc.streak.best = doc.streak.current;
  }

  doc.streak.lastActiveDate = t;
}

async function getOrCreateProgress(userId) {
  let progress = await Progress.findOne({ user: userId });
  if (!progress) {
    progress = await Progress.create({ user: userId });
  }
  return progress;
}

export async function getProgress(req, res) {
  const doc = await getOrCreateProgress(req.user.id);

  res.json({
    success: true,
    progress: {
      completedItems: doc.completedItems,
      activityLog: Object.fromEntries(doc.activityLog),
      xp: doc.xp,
      streak: doc.streak
    }
  });
}

export async function toggleItem(req, res) {
  const { itemId, xp = 10 } = req.body;
  const doc = await getOrCreateProgress(req.user.id);

  const exists = doc.completedItems.includes(itemId);

  if (exists) {
    doc.completedItems = doc.completedItems.filter((item) => item !== itemId);
    doc.xp = Math.max(0, doc.xp - xp);
  } else {
    doc.completedItems.push(itemId);
    doc.xp += xp;
    bumpActivity(doc);
  }

  await doc.save();

  res.json({
    success: true,
    progress: {
      completedItems: doc.completedItems,
      activityLog: Object.fromEntries(doc.activityLog),
      xp: doc.xp,
      streak: doc.streak
    }
  });
}

export async function logSession(req, res) {
  const doc = await getOrCreateProgress(req.user.id);

  bumpActivity(doc);
  doc.xp += 5;
  await doc.save();

  res.json({
    success: true,
    progress: {
      completedItems: doc.completedItems,
      activityLog: Object.fromEntries(doc.activityLog),
      xp: doc.xp,
      streak: doc.streak
    }
  });
}

export async function resetProgress(req, res) {
  const doc = await getOrCreateProgress(req.user.id);

  doc.completedItems = [];
  doc.activityLog = new Map();
  doc.xp = 0;
  doc.streak = {
    current: 0,
    best: 0,
    lastActiveDate: null
  };

  await doc.save();

  res.json({
    success: true,
    progress: {
      completedItems: doc.completedItems,
      activityLog: Object.fromEntries(doc.activityLog),
      xp: doc.xp,
      streak: doc.streak
    }
  });
}
