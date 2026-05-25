import clsx from 'clsx';
import { ExternalLink, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { resources } from '../data/resources';

const typeColor = {
  docs: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-200',
  course: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-200',
  youtube: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-200',
  book: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-200',
  blog: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-200',
  github: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
  practice: 'bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-900/30 dark:text-fuchsia-200',
  interactive: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-200',
  tutorial: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-200'
};

const tierColor = {
  free: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-200',
  freemium: 'bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-200',
  paid: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-200'
};

export default function Resources() {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!search.trim()) return resources;
    const q = search.toLowerCase();
    return resources
      .map((cat) => ({
        ...cat,
        items: cat.items.filter((item) => `${item.name} ${item.type} ${item.tier}`.toLowerCase().includes(q))
      }))
      .filter((cat) => cat.items.length > 0);
  }, [search]);

  return (
    <div className="space-y-4">
      <div className="sticky top-20 z-10 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            className="input pl-9"
            placeholder="Search resources"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>

      <section className="grid gap-4 lg:grid-cols-2">
        {filtered.map((category) => (
          <article key={category.category} className="card">
            <h3 className="text-lg font-semibold">{category.icon} {category.category}</h3>
            <div className="mt-3 space-y-2">
              {category.items.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-xl border border-slate-200 p-3 transition hover:border-brand-400 dark:border-slate-800 dark:hover:border-brand-700"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-medium">{item.name}</p>
                    <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
                  </div>
                  <div className="mt-2 flex gap-1.5 text-xs">
                    <span className={clsx('rounded-full px-2 py-0.5 font-medium', typeColor[item.type])}>{item.type}</span>
                    <span className={clsx('rounded-full px-2 py-0.5 font-medium', tierColor[item.tier])}>{item.tier}</span>
                  </div>
                </a>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
