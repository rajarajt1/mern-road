import { Check, Copy, Search, Terminal } from 'lucide-react';
import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { commandGroups } from '../data/commands';

export default function Commands() {
  const [search, setSearch] = useState('');
  const [copied, setCopied] = useState('');

  const filtered = useMemo(() => {
    if (!search.trim()) return commandGroups;
    const q = search.toLowerCase();
    return commandGroups
      .map((group) => ({
        ...group,
        commands: group.commands.filter((cmd) => `${cmd.cmd} ${cmd.desc}`.toLowerCase().includes(q))
      }))
      .filter((group) => group.commands.length > 0);
  }, [search]);

  const copy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      toast.success('Copied!');
      setTimeout(() => setCopied(''), 1000);
    } catch {
      toast.error('Copy failed');
    }
  };

  return (
    <div className="space-y-4">
      <label className="relative block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input pl-9"
          placeholder="Search command or description"
        />
      </label>

      <section className="space-y-4">
        {filtered.map((group) => (
          <article key={group.category} className="card">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <Terminal className="h-5 w-5 text-brand-500" />
                {group.category}
              </h3>
              <span className="chip">{group.commands.length} commands</span>
            </div>

            <div className="space-y-2">
              {group.commands.map((row) => (
                <div key={row.cmd} className="flex flex-col gap-2 rounded-xl border border-slate-200 p-3 dark:border-slate-800 md:flex-row md:items-center md:justify-between">
                  <div>
                    <code className="font-mono text-sm text-brand-600 dark:text-brand-300">{row.cmd}</code>
                    <p className="mt-1 text-sm text-slate-500">{row.desc}</p>
                  </div>
                  <button type="button" className="btn-outline h-9" onClick={() => copy(row.cmd)}>
                    {copied === row.cmd ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                    Copy
                  </button>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
