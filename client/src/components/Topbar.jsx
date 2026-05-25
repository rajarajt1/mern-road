import { Flame, Menu, Zap } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import PomodoroTimer from './PomodoroTimer';
import ThemeToggle from './ThemeToggle';

const titleByPath = {
  '/': 'Dashboard',
  '/roadmap': 'Roadmap',
  '/progress': 'Progress',
  '/projects': 'Projects',
  '/study-plans': 'Study Plans',
  '/resources': 'Resources',
  '/commands': 'Commands',
  '/notes': 'Notes',
  '/career-tracks': 'Career Tracks',
  '/checklist': 'Checklist',
  '/auth': 'Auth'
};

export default function Topbar({ onOpenSidebar }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { progress, level } = useProgress();

  const title = titleByPath[location.pathname] || 'MERN Study Site';

  return (
    <header className="glass sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 px-4 dark:border-slate-800 lg:px-6">
      <div className="flex items-center gap-3">
        <button type="button" className="btn-ghost h-9 w-9 rounded-lg p-0 lg:hidden" onClick={onOpenSidebar} aria-label="Open menu">
          <Menu className="h-4 w-4" />
        </button>
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden items-center gap-1 rounded-xl bg-orange-100 px-2.5 py-1 text-xs font-semibold text-orange-700 dark:bg-orange-900/30 dark:text-orange-300 sm:flex">
          <Flame className="h-3.5 w-3.5" />
          <span>{progress.streak.current}d streak</span>
        </div>
        <div className="hidden items-center gap-1 rounded-xl bg-brand-100 px-2.5 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-900/30 dark:text-brand-200 sm:flex">
          <Zap className="h-3.5 w-3.5" />
          <span>Lv {level}</span>
        </div>

        <PomodoroTimer />
        <ThemeToggle />

        {user ? (
          <button type="button" className="btn-outline h-10" onClick={logout}>
            Logout
          </button>
        ) : (
          <button type="button" className="btn-primary h-10" onClick={() => navigate('/auth')}>
            Login
          </button>
        )}
      </div>
    </header>
  );
}
