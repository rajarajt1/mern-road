import clsx from 'clsx';

function getLast91Days() {
  const days = [];
  const now = new Date();
  for (let i = 90; i >= 0; i -= 1) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    days.push(d);
  }
  return days;
}

function tierClass(value) {
  if (value === 0) return 'bg-slate-200 dark:bg-slate-800';
  if (value < 2) return 'bg-brand-200 dark:bg-brand-900';
  if (value < 4) return 'bg-brand-400 dark:bg-brand-700';
  if (value < 7) return 'bg-brand-500';
  return 'bg-brand-600 dark:bg-brand-400';
}

export default function ActivityHeatmap({ activityLog = {} }) {
  const days = getLast91Days();
  const columns = [];

  for (let i = 0; i < days.length; i += 7) {
    columns.push(days.slice(i, i + 7));
  }

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-xl border border-slate-200 p-3 dark:border-slate-800">
        <div className="flex gap-1">
          {columns.map((week, colIdx) => (
            <div key={`col-${colIdx}`} className="flex flex-col gap-1">
              {week.map((d) => {
                const key = d.toISOString().slice(0, 10);
                const value = activityLog[key] || 0;
                return (
                  <div
                    key={key}
                    className={clsx('h-3.5 w-3.5 rounded-[3px]', tierClass(value))}
                    title={`${key}: ${value} sessions`}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-end gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span>Less</span>
        <span className="h-2.5 w-2.5 rounded bg-slate-200 dark:bg-slate-800" />
        <span className="h-2.5 w-2.5 rounded bg-brand-200 dark:bg-brand-900" />
        <span className="h-2.5 w-2.5 rounded bg-brand-400 dark:bg-brand-700" />
        <span className="h-2.5 w-2.5 rounded bg-brand-500" />
        <span className="h-2.5 w-2.5 rounded bg-brand-600 dark:bg-brand-400" />
        <span>More</span>
      </div>
    </div>
  );
}
