import { Briefcase, Check, Target, Wrench, X } from 'lucide-react';
import { careerTracks } from '../data/careerTracks';

export default function CareerTracks() {
  return (
    <div className="space-y-5">
      <section className="rounded-3xl bg-gradient-to-br from-brand-600 via-violet-600 to-indigo-700 p-6 text-white">
        <h1 className="text-2xl font-bold">Choose Your Career Track</h1>
        <p className="mt-2 text-sm text-white/90">Each path changes what to prioritize, postpone, and ship in your portfolio.</p>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {careerTracks.map((track) => (
          <article key={track.id} className="card overflow-hidden p-0">
            <div className={`h-1.5 bg-gradient-to-r ${track.color}`} />
            <div className="p-4">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-xl dark:bg-slate-800">{track.icon}</div>
                <div>
                  <h3 className="text-lg font-bold">{track.title}</h3>
                  <p className="flex items-center gap-1 text-sm text-slate-500"><Target className="h-4 w-4" /> {track.goal}</p>
                </div>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div>
                  <p className="mb-1 flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300"><Check className="h-4 w-4" /> Prioritize</p>
                  <ul className="space-y-1 text-sm">
                    {track.priorities.map((item) => (
                      <li key={item} className="rounded-lg bg-emerald-50 px-2 py-1 dark:bg-emerald-900/20">{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mb-1 flex items-center gap-2 text-sm font-semibold text-red-700 dark:text-red-300"><X className="h-4 w-4" /> Postpone</p>
                  <ul className="space-y-1 text-sm">
                    {track.postpone.map((item) => (
                      <li key={item} className="rounded-lg bg-red-50 px-2 py-1 line-through decoration-red-400 dark:bg-red-900/20">{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
                <p className="flex items-center gap-2 text-sm font-semibold"><Briefcase className="h-4 w-4" /> Portfolio Strategy</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{track.portfolio}</p>
              </div>

              <div className="mt-3">
                <p className="mb-1 flex items-center gap-2 text-sm font-semibold"><Wrench className="h-4 w-4" /> Tool Stack</p>
                <div className="flex flex-wrap gap-1.5">
                  {track.tools.map((tool) => (
                    <span key={tool} className="chip">{tool}</span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
