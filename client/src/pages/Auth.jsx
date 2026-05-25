import { Loader2 } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function Auth() {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const isRegister = mode === 'register';

  const submit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password || (isRegister && !form.name)) {
      toast.error('Please complete all required fields');
      return;
    }

    if (form.password.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }

    setLoading(true);
    try {
      if (isRegister) {
        await register({ name: form.name, email: form.email, password: form.password });
      } else {
        await login({ email: form.email, password: form.password });
      }
      navigate('/');
    } catch (err) {
      const message = err.response?.data?.error || 'Authentication failed';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto mt-10 w-full max-w-md">
      <div className="card">
        <h1 className="text-2xl font-bold">{isRegister ? 'Create account' : 'Welcome back'}</h1>
        <p className="mt-1 text-sm text-slate-500">{isRegister ? 'Register to sync progress and notes' : 'Login to continue where you left off'}</p>

        <form className="mt-4 space-y-3" onSubmit={submit}>
          {isRegister ? (
            <input
              className="input"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            />
          ) : null}

          <input
            type="email"
            className="input"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          />

          <input
            type="password"
            minLength={8}
            className="input"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
          />

          <button type="submit" className="btn-primary w-full justify-center" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {isRegister ? 'Create account' : 'Login'}
          </button>
        </form>

        <button
          type="button"
          className="mt-3 text-sm font-medium text-brand-600 hover:underline dark:text-brand-300"
          onClick={() => setMode(isRegister ? 'login' : 'register')}
        >
          {isRegister ? 'Already have an account? Login' : 'Need an account? Register'}
        </button>

        <Link to="/" className="mt-4 block text-sm text-slate-500 hover:underline">
          Continue in guest mode
        </Link>
      </div>
    </div>
  );
}
