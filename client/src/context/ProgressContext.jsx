import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { allChecklistIds } from '../data/checklist';
import api from '../lib/api';
import { useAuth } from './AuthContext';

const STORAGE_KEY = 'mern-study-progress';

const initialState = {
  completedItems: [],
  activityLog: {},
  xp: 0,
  streak: {
    current: 0,
    best: 0,
    lastActiveDate: null
  }
};

const ProgressContext = createContext(null);

function today() {
  return new Date().toISOString().slice(0, 10);
}

function daysBetween(a, b) {
  const oneDay = 24 * 60 * 60 * 1000;
  const start = new Date(`${a}T00:00:00Z`).getTime();
  const end = new Date(`${b}T00:00:00Z`).getTime();
  return Math.round((end - start) / oneDay);
}

function bumpActivityLocal(state) {
  const t = today();
  const nextLog = { ...state.activityLog, [t]: (state.activityLog[t] || 0) + 1 };
  const nextStreak = { ...state.streak };

  const last = nextStreak.lastActiveDate;
  if (!last) {
    nextStreak.current = 1;
  } else {
    const diff = daysBetween(last, t);
    if (diff === 1) {
      nextStreak.current += 1;
    } else if (diff > 1) {
      nextStreak.current = 1;
    }
  }

  nextStreak.best = Math.max(nextStreak.best, nextStreak.current);
  nextStreak.lastActiveDate = t;

  return {
    activityLog: nextLog,
    streak: nextStreak
  };
}

function sanitizeState(data) {
  const completedSet = new Set(Array.isArray(data.completedItems) ? data.completedItems : []);
  const filteredCompleted = [...completedSet].filter((id) => allChecklistIds.includes(id) || id.startsWith('p') || id.startsWith('pr') || id.startsWith('d30-'));

  return {
    completedItems: filteredCompleted,
    activityLog: data.activityLog || {},
    xp: Number(data.xp) || 0,
    streak: {
      current: Number(data.streak?.current) || 0,
      best: Number(data.streak?.best) || 0,
      lastActiveDate: data.streak?.lastActiveDate || null
    }
  };
}

function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;
    return sanitizeState(JSON.parse(raw));
  } catch {
    return initialState;
  }
}

export function ProgressProvider({ children }) {
  const { user } = useAuth();
  const [progress, setProgress] = useState(loadLocalState);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    let mounted = true;

    async function syncFromServer() {
      if (!user) return;
      setLoading(true);
      try {
        const { data } = await api.get('/progress');
        if (!mounted) return;
        const synced = sanitizeState(data.progress);
        setProgress(synced);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(synced));
      } catch {
        if (!mounted) return;
        toast.error('Using guest progress data');
      } finally {
        if (mounted) setLoading(false);
      }
    }

    syncFromServer();

    return () => {
      mounted = false;
    };
  }, [user]);

  const toggleItem = async (id, xp = 10) => {
    const exists = progress.completedItems.includes(id);
    const previous = progress;

    const optimistic = (() => {
      if (exists) {
        return {
          ...progress,
          completedItems: progress.completedItems.filter((item) => item !== id),
          xp: Math.max(0, progress.xp - xp)
        };
      }

      const bumped = bumpActivityLocal(progress);
      return {
        ...progress,
        completedItems: [...progress.completedItems, id],
        xp: progress.xp + xp,
        activityLog: bumped.activityLog,
        streak: bumped.streak
      };
    })();

    setProgress(optimistic);

    if (!user) return;

    try {
      const { data } = await api.post('/progress/toggle', { itemId: id, xp });
      setProgress(sanitizeState(data.progress));
    } catch {
      setProgress(previous);
      toast.error('Could not sync progress with server');
    }
  };

  const logSession = async () => {
    const previous = progress;
    const bumped = bumpActivityLocal(progress);

    setProgress({
      ...progress,
      xp: progress.xp + 5,
      activityLog: bumped.activityLog,
      streak: bumped.streak
    });

    if (!user) return;

    try {
      const { data } = await api.post('/progress/session');
      setProgress(sanitizeState(data.progress));
    } catch {
      setProgress(previous);
      toast.error('Could not sync session to server');
    }
  };

  const reset = async () => {
    if (!window.confirm('Reset all progress? This cannot be undone.')) {
      return;
    }

    const previous = progress;
    setProgress(initialState);

    if (!user) {
      toast.success('Progress reset in guest mode');
      return;
    }

    try {
      const { data } = await api.post('/progress/reset');
      setProgress(sanitizeState(data.progress));
      toast.success('Progress reset');
    } catch {
      setProgress(previous);
      toast.error('Could not reset server progress');
    }
  };

  const level = Math.floor(progress.xp / 100) + 1;
  const xpInLevel = progress.xp % 100;

  const value = useMemo(
    () => ({
      progress,
      loading,
      toggleItem,
      logSession,
      reset,
      isDone: (id) => progress.completedItems.includes(id),
      level,
      xpInLevel
    }),
    [progress, loading, level, xpInLevel]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within ProgressProvider');
  }
  return ctx;
}
