import clsx from 'clsx';
import { useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { dailyFormats, day30Plan, studyPlans, weeklyPlan } from '../data/studyPlans';

export default function StudyPlans() {
  const { isDone, toggleItem } = useProgress();
  const [selectedPlan, setSelectedPlan] = useState('realistic-9');
  const plan = studyPlans.find((p) => p.id === selectedPlan) || studyPlans[0];

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        {studyPlans.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSelectedPlan(p.id)}
            className={clsx(
              'rounded-2xl border bg-white p-4 text-left dark:bg-slate-900',
              selectedPlan === p.id
                ? 'border-brand-500 ring-2 ring-brand-300 dark:border-brand-500 dark:ring-brand-800'
                : 'border-slate-200 dark:border-slate-800'
            )}
          >
            <div className={`h-1.5 rounded-full bg-gradient-to-r ${p.color}`} />
            <h3 className="mt-3 text-lg font-bold">{p.name}</h3>
            <p className="text-sm text-slate-500">{p.hours}</p>
            <p className="mt-2 text-sm">{p.description}</p>
          </button>
        ))}
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold">Selected Plan: {plan.name}</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {plan.months.map((month) => (
            <div key={month.m} className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
              <p className="text-sm font-semibold text-brand-600 dark:text-brand-300">{month.m}</p>
              <p className="mt-1 text-sm">{month.focus}</p>
              <p className="mt-2 text-xs text-slate-500">Deliverable: {month.deliverable}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold">24-Week Sprint Table</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-slate-200 text-slate-500 dark:border-slate-800">
              <tr>
                <th className="px-2 py-2">Timeline</th>
                <th className="px-2 py-2">Focus</th>
              </tr>
            </thead>
            <tbody>
              {weeklyPlan.map((row) => (
                <tr key={row.week} className="border-b border-slate-100 dark:border-slate-900">
                  <td className="px-2 py-2 font-medium">{row.week}</td>
                  <td className="px-2 py-2 text-slate-600 dark:text-slate-300">{row.focus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-3 md:grid-cols-3">
        {dailyFormats.map((format) => (
          <div key={format.id} className="card">
            <h3 className="font-semibold">{format.title}</h3>
            <ul className="mt-2 space-y-1 text-sm text-slate-600 dark:text-slate-300">
              {format.blocks.map((block) => (
                <li key={`${format.id}-${block.time}-${block.label}`} className="flex justify-between gap-2">
                  <span className="font-mono text-xs">{block.time}</span>
                  <span>{block.label}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold">30-Day Starter</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {day30Plan.map((day) => {
            const id = `d30-${day.day}`;
            const done = isDone(id);
            return (
              <button
                key={day.day}
                type="button"
                onClick={() => toggleItem(id, 10)}
                className={clsx(
                  'rounded-xl border p-3 text-left text-sm transition',
                  done
                    ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-900/20'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                )}
              >
                <p className="text-xs font-semibold text-slate-500">Day {day.day} • Week {day.week}</p>
                <p className={clsx('mt-1', done && 'line-through text-slate-500')}>{day.task}</p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
