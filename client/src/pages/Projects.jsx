import clsx from 'clsx';
import { Search, Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { levels, projects } from '../data/projects';

export default function Projects() {
  const { isDone, toggleItem } = useProgress();
  const [levelFilter, setLevelFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [todoOnly, setTodoOnly] = useState(false);

  const builtCount = projects.filter((p) => isDone(`proj-${p.id}`)).length;
  const percentage = Math.round((builtCount / projects.length) * 100);

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      const levelOk = levelFilter === 'All' || project.level === levelFilter;
      const searchOk = `${project.title} ${project.stack} ${project.skills.join(' ')}`
        .toLowerCase()
        .includes(search.toLowerCase());
      const done = isDone(`proj-${project.id}`);
      const todoOk = !todoOnly || !done;
      return levelOk && searchOk && todoOk;
    });
  }, [levelFilter, search, todoOnly, isDone]);

  return (
    <div className="space-y-5">
      <section className="rounded-3xl bg-gradient-to-br from-brand-600 to-indigo-700 p-6 text-white">
        <p className="text-sm text-white/80">Project Portfolio Progress</p>
        <h1 className="mt-1 text-2xl font-bold">{builtCount}/{projects.length} built</h1>
        <div className="mt-3 h-2 rounded-full bg-white/20">
          <div className="h-2 rounded-full bg-white" style={{ width: `${percentage}%` }} />
        </div>
      </section>

      <section className="card space-y-3">
        <div className="flex flex-wrap gap-2">
          {['All', ...levels].map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={clsx('chip', levelFilter === lvl ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200')}
            >
              {lvl}
            </button>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input pl-9"
              placeholder="Search projects"
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <input type="checkbox" checked={todoOnly} onChange={(e) => setTodoOnly(e.target.checked)} />
            Only todo
          </label>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {filtered.map((project) => {
          const done = isDone(`proj-${project.id}`);
          return (
            <article key={project.id} className="card">
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-full bg-gradient-to-r from-brand-500 to-fuchsia-500 px-2.5 py-1 text-xs font-semibold text-white">
                  {project.level}
                </span>
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className={clsx('h-4 w-4', idx < project.difficulty ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-700')} />
                  ))}
                </div>
              </div>

              <h3 className={clsx('mt-3 text-lg font-semibold', done && 'text-slate-400 line-through dark:text-slate-500')}>
                {project.title}
              </h3>

              <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
                <span className="chip">{project.stack}</span>
                <span className="chip">{project.time}</span>
                {project.skills.map((skill) => (
                  <span key={skill} className="chip">{skill}</span>
                ))}
              </div>

              <details className="mt-3 rounded-lg bg-slate-50 p-2 text-sm dark:bg-slate-800/50">
                <summary className="cursor-pointer font-medium">Features</summary>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600 dark:text-slate-300">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </details>

              <button
                type="button"
                className={clsx(
                  'mt-4 btn w-full justify-center',
                  done ? 'bg-emerald-500 text-white hover:bg-emerald-600' : 'btn-primary'
                )}
                onClick={() => toggleItem(`proj-${project.id}`, 10)}
              >
                {done ? 'Built!' : 'Mark as built'}
              </button>
            </article>
          );
        })}
      </section>
    </div>
  );
}
