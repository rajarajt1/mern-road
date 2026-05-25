import clsx from 'clsx';
import { Link } from 'react-router-dom';
import ActivityHeatmap from '../components/ActivityHeatmap';
import ProgressRing from '../components/ProgressRing';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { checklistSections } from '../data/checklist';
import { phases } from '../data/roadmap';

function phaseProgress(phase, isDone) {
  const done = phase.checklist.filter((item) => isDone(item.id)).length;
  return {
    done,
    total: phase.checklist.length,
    percent: Math.round((done / phase.checklist.length) * 100)
  };
}

export default function Progress() {
  const { user } = useAuth();
  const { progress, level, xpInLevel, isDone, reset } = useProgress();

  const allRoadmapItems = phases.flatMap((p) => p.checklist.map((i) => i.id));
  const doneRoadmapItems = allRoadmapItems.filter((id) => isDone(id)).length;
  const overall = allRoadmapItems.length ? (doneRoadmapItems / allRoadmapItems.length) * 100 : 0;

  return (
    <div className="space-y-6">
      {!user ? (
        <div className="rounded-2xl border border-brand-300 bg-brand-50 p-4 text-sm text-brand-700 dark:border-brand-800 dark:bg-brand-900/20 dark:text-brand-200">
          Guest mode is active. Progress is stored in localStorage. <Link to="/auth" className="font-semibold underline">Login to sync</Link>.
        </div>
      ) : null}

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 p-4 text-white">
          <p className="text-xs uppercase tracking-wide text-white/80">Current Streak</p>
          <p className="mt-2 text-3xl font-bold">{progress.streak.current}</p>
          <p className="text-sm text-white/80">Best: {progress.streak.best}</p>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-brand-500 to-fuchsia-600 p-4 text-white">
          <p className="text-xs uppercase tracking-wide text-white/80">Level</p>
          <p className="mt-2 text-3xl font-bold">{level}</p>
          <div className="mt-2 h-2 rounded-full bg-white/20">
            <div className="h-2 rounded-full bg-white" style={{ width: `${xpInLevel}%` }} />
          </div>
          <p className="mt-1 text-sm text-white/80">{xpInLevel}/100 XP</p>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-4 text-white">
          <p className="text-xs uppercase tracking-wide text-white/80">Completed Items</p>
          <p className="mt-2 text-3xl font-bold">{progress.completedItems.length}</p>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 p-4 text-white">
          <p className="text-xs uppercase tracking-wide text-white/80">Overall</p>
          <div className="mt-2">
            <ProgressRing percent={overall} size={72} stroke={7} />
          </div>
        </div>
      </section>

      <section className="card">
        <h3 className="text-lg font-semibold">13-Week Activity</h3>
        <div className="mt-3">
          <ActivityHeatmap activityLog={progress.activityLog} />
        </div>
      </section>

      <section className="card space-y-3">
        <h3 className="text-lg font-semibold">Roadmap Phase Progress</h3>
        {phases.map((phase) => {
          const p = phaseProgress(phase, isDone);
          return (
            <div key={phase.id}>
              <div className="mb-1 flex justify-between text-sm">
                <span>Phase {phase.number}: {phase.title}</span>
                <span>{p.done}/{p.total}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700">
                <div className="h-2 rounded-full bg-gradient-to-r from-brand-500 to-blue-500" style={{ width: `${p.percent}%` }} />
              </div>
            </div>
          );
        })}
      </section>

      <section className="card space-y-3">
        <h3 className="text-lg font-semibold">Checklist Categories</h3>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {checklistSections.map((section) => {
            const done = section.items.filter((item) => isDone(item.id)).length;
            const percent = Math.round((done / section.items.length) * 100);
            return (
              <div key={section.category} className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                <p className="font-medium">{section.icon} {section.category}</p>
                <p className="text-sm text-slate-500">{done}/{section.items.length} complete</p>
                <div className="mt-2 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700">
                  <div className={clsx('h-1.5 rounded-full', percent === 100 ? 'bg-emerald-500' : 'bg-brand-500')} style={{ width: `${percent}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="flex justify-end">
        <button type="button" className="btn-outline text-red-600 dark:text-red-300" onClick={reset}>
          Reset all progress
        </button>
      </div>
    </div>
  );
}
