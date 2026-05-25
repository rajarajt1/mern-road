import clsx from 'clsx';
import { Clock3, Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { useProgress } from '../context/ProgressContext';

const WORK_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

function formatTime(value) {
  const mins = Math.floor(value / 60)
    .toString()
    .padStart(2, '0');
  const secs = (value % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

export default function PomodoroTimer() {
  const { logSession } = useProgress();
  const [open, setOpen] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [isWork, setIsWork] = useState(true);
  const [timeLeft, setTimeLeft] = useState(WORK_SECONDS);

  useEffect(() => {
    if (!isRunning) return undefined;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev > 1) return prev - 1;

        if (isWork) {
          logSession();
          toast.success('Work session complete. Logged +5 XP.');
          setIsWork(false);
          return BREAK_SECONDS;
        }

        toast('Break complete. Back to focus mode.');
        setIsWork(true);
        return WORK_SECONDS;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, isWork, logSession]);

  const statusText = useMemo(() => (isWork ? 'Work' : 'Break'), [isWork]);

  const reset = () => {
    setIsRunning(false);
    setIsWork(true);
    setTimeLeft(WORK_SECONDS);
  };

  return (
    <div className="relative">
      <button type="button" className="btn-ghost h-10 gap-2 rounded-xl" onClick={() => setOpen((v) => !v)}>
        <Clock3 className="h-4 w-4" />
        <span className="hidden sm:inline">{formatTime(timeLeft)}</span>
      </button>

      {open ? (
        <div className="absolute right-0 z-30 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="text-sm font-semibold">Pomodoro 25/5</h4>
            <span className={clsx('chip', isWork ? 'bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200')}>
              {statusText}
            </span>
          </div>

          <p className="text-center font-mono text-5xl font-semibold tracking-tight">{formatTime(timeLeft)}</p>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" className="btn-primary" onClick={() => setIsRunning((v) => !v)}>
              {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isRunning ? 'Pause' : 'Start'}
            </button>
            <button type="button" className="btn-outline" onClick={reset}>
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
