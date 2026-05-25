import clsx from 'clsx';
import {
  Briefcase,
  BookOpen,
  Calendar,
  CheckSquare,
  Home,
  Map,
  StickyNote,
  Target,
  Terminal,
  Trophy,
  X
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Dashboard', icon: Home },
  { to: '/roadmap', label: 'Roadmap', icon: Map },
  { to: '/progress', label: 'Progress', icon: Trophy },
  { to: '/projects', label: 'Projects', icon: Briefcase },
  { to: '/study-plans', label: 'Study Plans', icon: Calendar },
  { to: '/resources', label: 'Resources', icon: BookOpen },
  { to: '/commands', label: 'Commands', icon: Terminal },
  { to: '/notes', label: 'Notes', icon: StickyNote },
  { to: '/career-tracks', label: 'Career Tracks', icon: Target },
  { to: '/checklist', label: 'Checklist', icon: CheckSquare }
];

function NavItems({ onNavigate }) {
  return (
    <nav className="mt-6 space-y-1.5 px-3">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
                isActive
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-200'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100'
              )
            }
          >
            <Icon className="h-4.5 w-4.5" />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <aside className="hidden w-64 border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 lg:block">
        <div className="px-4 py-5">
          <div className="flex items-center gap-3 px-2">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-blue-500 font-extrabold text-white shadow-lg">
              M
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-500">MERN Study</p>
              <h1 className="text-lg font-bold">MERNStudy</h1>
            </div>
          </div>
        </div>
        <NavItems />
      </aside>

      <div className={clsx('fixed inset-0 z-40 lg:hidden', open ? 'pointer-events-auto' : 'pointer-events-none')}>
        <div
          onClick={onClose}
          className={clsx('absolute inset-0 bg-slate-950/50 transition-opacity', open ? 'opacity-100' : 'opacity-0')}
          aria-hidden="true"
        />
        <aside
          className={clsx(
            'absolute left-0 top-0 h-full w-64 border-r border-slate-200 bg-white transition-transform dark:border-slate-800 dark:bg-slate-950',
            open ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          <div className="flex items-center justify-between px-4 py-5">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-blue-500 font-extrabold text-white shadow-lg">
                M
              </div>
              <span className="text-lg font-bold">MERNStudy</span>
            </div>
            <button type="button" onClick={onClose} className="btn-ghost h-9 w-9 rounded-lg p-0" aria-label="Close menu">
              <X className="h-4 w-4" />
            </button>
          </div>
          <NavItems onNavigate={onClose} />
        </aside>
      </div>
    </>
  );
}
