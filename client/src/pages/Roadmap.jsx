import clsx from 'clsx';
import { AlertCircle, ChevronDown, Lightbulb, Trophy } from 'lucide-react';
import { useMemo, useState } from 'react';
import MermaidDiagram from '../components/MermaidDiagram';
import { useProgress } from '../context/ProgressContext';
import { phases } from '../data/roadmap';

function phasePercent(phase, isDone) {
  const done = phase.checklist.filter((item) => isDone(item.id)).length;
  return Math.round((done / phase.checklist.length) * 100);
}

export default function Roadmap() {
  const { isDone, toggleItem } = useProgress();
  const [openPhase, setOpenPhase] = useState('phase-0');

  const chart = useMemo(() => {
    const flow = phases.slice(0, 15).map((p) => `${p.number}["Phase ${p.number}: ${p.title}"]`).join(' --> ');
    return `flowchart LR\n${flow}`;
  }, []);

  return (
    <div className="space-y-5">
      <section className="card space-y-4">
        <h1 className="text-2xl font-bold">MERN Roadmap Overview</h1>
        <MermaidDiagram chart={chart} />
      </section>

      <section className="space-y-3">
        {phases.map((phase) => {
          const expanded = openPhase === phase.id;
          const percent = phasePercent(phase, isDone);
          const doneCount = phase.checklist.filter((item) => isDone(item.id)).length;

          return (
            <article key={phase.id} className="card overflow-hidden p-0">
              <button
                type="button"
                className="w-full px-4 py-4 text-left"
                onClick={() => setOpenPhase(expanded ? '' : phase.id)}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{phase.icon}</span>
                      <h3 className="truncate text-lg font-semibold">Phase {phase.number} • {phase.title}</h3>
                    </div>
                    <p className="mt-1 text-sm text-slate-500">{phase.summary}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="chip">{phase.duration}</span>
                    {percent === 100 ? <span className="chip bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-200">Done</span> : null}
                    <ChevronDown className={clsx('h-4 w-4 transition-transform', expanded && 'rotate-180')} />
                  </div>
                </div>
                <div className="mt-3 h-2 rounded-full bg-slate-200 dark:bg-slate-700">
                  <div className="h-2 rounded-full bg-gradient-to-r from-brand-500 to-fuchsia-500" style={{ width: `${percent}%` }} />
                </div>
                <p className="mt-1 text-xs text-slate-500">{doneCount}/{phase.checklist.length} complete</p>
              </button>

              {expanded ? (
                <div className="grid gap-4 border-t border-slate-200 p-4 dark:border-slate-800 lg:grid-cols-2">
                  <div className="space-y-4">
                    <div className="rounded-xl bg-amber-50 p-3 dark:bg-amber-900/20">
                      <p className="flex items-center gap-2 text-sm font-semibold text-amber-700 dark:text-amber-200">
                        <AlertCircle className="h-4 w-4" />
                        Why this phase matters
                      </p>
                      <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{phase.why}</p>
                    </div>

                    <div className="rounded-xl bg-brand-50 p-3 dark:bg-brand-900/20">
                      <p className="flex items-center gap-2 text-sm font-semibold text-brand-700 dark:text-brand-200">
                        <Lightbulb className="h-4 w-4" />
                        Must Know
                      </p>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-200">
                        {phase.musts.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-emerald-50 p-3 dark:bg-emerald-900/20">
                      <p className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-200">
                        <Trophy className="h-4 w-4" />
                        Outcome
                      </p>
                      <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{phase.outcome}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {phase.checklist.map((item) => {
                      const done = isDone(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleItem(item.id, 10)}
                          className={clsx(
                            'w-full rounded-xl border px-3 py-2 text-left text-sm transition',
                            done
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200'
                              : 'border-slate-200 bg-white hover:border-brand-300 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-brand-700'
                          )}
                        >
                          <span className={done ? 'line-through' : ''}>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </section>
    </div>
  );
}
