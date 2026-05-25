import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Flame, Layers3, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import ActivityHeatmap from '../components/ActivityHeatmap';
import ProgressRing from '../components/ProgressRing';
import { useProgress } from '../context/ProgressContext';
import { phases } from '../data/roadmap';

export default function Dashboard() {
  const { progress, level, xpInLevel, isDone } = useProgress();
  const totalItems = phases.reduce((sum, p) => sum + p.checklist.length, 0);
  const completedCount = progress.completedItems.length;
  const overall = totalItems ? (completedCount / totalItems) * 100 : 0;

  const nextPhase = phases.find((phase) =>
    phase.checklist.some((item) => !isDone(item.id))
  );

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-fuchsia-600 to-blue-600 p-6 text-white lg:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.2),_transparent_45%)]" />
        <div className="relative z-10 max-w-2xl space-y-4">
          <h1 className="text-3xl font-extrabold leading-tight lg:text-4xl">Build. Ship. Become a Pro MERN Developer.</h1>
          <p className="text-sm text-white/90 lg:text-base">MERN Study Site is your interactive companion and production-grade reference implementation.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/roadmap" className="btn bg-white text-brand-700 hover:bg-brand-50">
              Continue Learning
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/progress" className="btn border border-white/40 bg-white/10 text-white hover:bg-white/20">
              View Progress
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="card">
          <p className="text-xs uppercase tracking-wide text-slate-500">Current Streak</p>
          <p className="mt-2 flex items-center gap-2 text-2xl font-bold">
            <Flame className="h-5 w-5 text-orange-500" /> {progress.streak.current} days
          </p>
        </div>
        <div className="card">
          <p className="text-xs uppercase tracking-wide text-slate-500">Level</p>
          <p className="mt-2 flex items-center gap-2 text-2xl font-bold">
            <Zap className="h-5 w-5 text-brand-500" /> {level}
          </p>
          <div className="mt-3 h-2 rounded-full bg-slate-200 dark:bg-slate-700">
            <div className="h-2 rounded-full bg-gradient-to-r from-brand-500 to-fuchsia-500" style={{ width: `${xpInLevel}%` }} />
          </div>
          <p className="mt-1 text-xs text-slate-500">{xpInLevel}/100 XP this level</p>
        </div>
        <div className="card">
          <p className="text-xs uppercase tracking-wide text-slate-500">Completed Items</p>
          <p className="mt-2 flex items-center gap-2 text-2xl font-bold">
            <CheckCircle2 className="h-5 w-5 text-emerald-500" /> {completedCount}
          </p>
        </div>
        <div className="card flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">Overall</p>
            <p className="mt-2 text-2xl font-bold">{Math.round(overall)}%</p>
          </div>
          <ProgressRing percent={overall} size={72} stroke={7} />
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="card lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-lg font-semibold">13-Week Activity</h3>
            <span className="chip">GitHub style</span>
          </div>
          <ActivityHeatmap activityLog={progress.activityLog} />
        </div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-gradient-to-br from-brand-600 to-indigo-700 p-5 text-white">
          <p className="text-sm text-white/80">Continue with</p>
          <h3 className="mt-1 text-xl font-bold">{nextPhase ? `${nextPhase.number}: ${nextPhase.title}` : 'All phases complete'}</h3>
          <p className="mt-3 text-sm text-white/90">{nextPhase ? nextPhase.summary : 'You have completed every roadmap checklist item.'}</p>
          <Link to="/roadmap" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white/20 px-3 py-2 text-sm font-medium hover:bg-white/30">
            Open Roadmap
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Link to="/projects" className="card hover:-translate-y-0.5 hover:shadow-lg">
          <Layers3 className="h-5 w-5 text-brand-500" />
          <h4 className="mt-2 font-semibold">Project Lab</h4>
          <p className="mt-1 text-sm text-slate-500">Build from beginner to advanced apps.</p>
        </Link>
        <Link to="/study-plans" className="card hover:-translate-y-0.5 hover:shadow-lg">
          <Layers3 className="h-5 w-5 text-emerald-500" />
          <h4 className="mt-2 font-semibold">Study Plans</h4>
          <p className="mt-1 text-sm text-slate-500">Choose a 6/9/12 month path.</p>
        </Link>
        <Link to="/commands" className="card hover:-translate-y-0.5 hover:shadow-lg">
          <Layers3 className="h-5 w-5 text-orange-500" />
          <h4 className="mt-2 font-semibold">Command Hub</h4>
          <p className="mt-1 text-sm text-slate-500">Copy practical commands quickly.</p>
        </Link>
        <Link to="/checklist" className="card hover:-translate-y-0.5 hover:shadow-lg">
          <Layers3 className="h-5 w-5 text-cyan-500" />
          <h4 className="mt-2 font-semibold">Mastery Checklist</h4>
          <p className="mt-1 text-sm text-slate-500">Track interview-ready capabilities.</p>
        </Link>
      </section>
    </div>
  );
}
