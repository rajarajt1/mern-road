import clsx from 'clsx';
import { Printer } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { checklistSections } from '../data/checklist';

const tierLabel = {
  all: 'All',
  must: '🔴 Must',
  good: '🟡 Good',
  optional: '🟢 Optional'
};

export default function Checklist() {
  const { isDone, toggleItem } = useProgress();
  const [tier, setTier] = useState('all');
  const [hideCompleted, setHideCompleted] = useState(false);

  const totals = useMemo(() => {
    const all = checklistSections.flatMap((s) => s.items);
    const done = all.filter((item) => isDone(item.id)).length;
    return { done, total: all.length, percent: Math.round((done / all.length) * 100) };
  }, [isDone]);

  return (
    <div className="space-y-4 print:space-y-2">
      <section className="rounded-3xl bg-gradient-to-r from-emerald-500 to-teal-600 p-6 text-white print:rounded-none print:p-3">
        <h1 className="text-2xl font-bold">MERN Mastery Checklist</h1>
        <p className="mt-2 text-sm text-white/90">{totals.done}/{totals.total} complete ({totals.percent}%)</p>
        <div className="mt-3 h-2 rounded-full bg-white/20">
          <div className="h-2 rounded-full bg-white" style={{ width: `${totals.percent}%` }} />
        </div>
      </section>

      <section className="card print:hidden">
        <div className="flex flex-wrap items-center gap-2">
          {Object.keys(tierLabel).map((t) => (
            <button
              key={t}
              type="button"
              className={clsx('chip', tier === t ? 'bg-brand-600 text-white' : 'bg-slate-100 dark:bg-slate-800')}
              onClick={() => setTier(t)}
            >
              {tierLabel[t]}
            </button>
          ))}

          <label className="ml-auto flex items-center gap-2 text-sm">
            <input type="checkbox" checked={hideCompleted} onChange={(e) => setHideCompleted(e.target.checked)} />
            Hide completed
          </label>

          <button type="button" className="btn-outline" onClick={() => window.print()}>
            <Printer className="h-4 w-4" />
            Print
          </button>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2 print:grid-cols-1">
        {checklistSections.map((section) => {
          const items = section.items.filter((item) => {
            const tierOk = tier === 'all' || item.tier === tier;
            const done = isDone(item.id);
            const doneOk = !hideCompleted || !done;
            return tierOk && doneOk;
          });

          if (items.length === 0) return null;

          return (
            <article key={section.category} className="card break-inside-avoid">
              <h3 className="text-lg font-semibold">{section.icon} {section.category}</h3>
              <div className="mt-3 space-y-2">
                {items.map((item) => {
                  const done = isDone(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(item.id, 10)}
                      className={clsx(
                        'flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-sm transition',
                        done
                          ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-900/20'
                          : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                      )}
                    >
                      <span className={done ? 'line-through text-slate-500' : ''}>{item.label}</span>
                      <span className={clsx('chip', item.tier === 'must' && 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-200', item.tier === 'good' && 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-200', item.tier === 'optional' && 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-200')}>
                        {item.tier}
                      </span>
                    </button>
                  );
                })}
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
