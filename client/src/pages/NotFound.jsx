import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="mx-auto mt-20 max-w-xl text-center">
      <div className="text-6xl">🗺️</div>
      <h1 className="mt-4 text-3xl font-bold">Lost on the roadmap?</h1>
      <p className="mt-2 text-slate-500">This page does not exist, but your learning path does.</p>
      <Link to="/" className="btn-primary mt-6 inline-flex">
        Back Home
      </Link>
    </div>
  );
}
