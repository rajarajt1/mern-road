import clsx from 'clsx';
import { Loader2, Plus, Save, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { phases } from '../data/roadmap';
import api from '../lib/api';

const LOCAL_KEY = 'mern-study-local-notes';

function readLocalNotes() {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeLocalNotes(notes) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(notes));
}

const phaseOptions = [
  { id: 'general', label: 'General' },
  ...phases.map((phase) => ({ id: phase.id, label: `Phase ${phase.number}: ${phase.title}` }))
];

export default function Notes() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [phaseFilter, setPhaseFilter] = useState('all');
  const [selectedId, setSelectedId] = useState('');
  const [form, setForm] = useState({ title: '', body: '', phaseId: 'general' });

  const notesQuery = useQuery({
    queryKey: ['notes', phaseFilter, search],
    queryFn: async () => {
      if (!user) {
        let notes = readLocalNotes();
        if (phaseFilter !== 'all') notes = notes.filter((n) => n.phaseId === phaseFilter);
        if (search.trim()) {
          const q = search.toLowerCase();
          notes = notes.filter((n) => `${n.title} ${n.body}`.toLowerCase().includes(q));
        }
        return notes.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
      }

      const { data } = await api.get('/notes', {
        params: {
          ...(phaseFilter !== 'all' ? { phaseId: phaseFilter } : {}),
          ...(search.trim() ? { q: search.trim() } : {})
        }
      });
      return data.notes;
    }
  });

  const notes = notesQuery.data || [];

  const selectedNote = useMemo(() => notes.find((n) => n._id === selectedId || n.id === selectedId), [notes, selectedId]);

  const saveMutation = useMutation({
    mutationFn: async (payload) => {
      if (!user) {
        const existing = readLocalNotes();
        if (payload.id) {
          const next = existing.map((n) => (n.id === payload.id ? { ...n, ...payload, updatedAt: new Date().toISOString() } : n));
          writeLocalNotes(next);
          return next.find((n) => n.id === payload.id);
        }
        const created = {
          id: crypto.randomUUID(),
          title: payload.title,
          body: payload.body,
          phaseId: payload.phaseId,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        const next = [created, ...existing];
        writeLocalNotes(next);
        return created;
      }

      if (payload.id) {
        const { data } = await api.patch(`/notes/${payload.id}`, {
          title: payload.title,
          body: payload.body,
          phaseId: payload.phaseId,
          tags: []
        });
        return data.note;
      }

      const { data } = await api.post('/notes', {
        title: payload.title,
        body: payload.body,
        phaseId: payload.phaseId,
        tags: []
      });
      return data.note;
    },
    onSuccess: (saved) => {
      toast.success('Note saved');
      setSelectedId(saved._id || saved.id);
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
    onError: () => toast.error('Could not save note')
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      if (!user) {
        const next = readLocalNotes().filter((n) => n.id !== id);
        writeLocalNotes(next);
        return;
      }
      await api.delete(`/notes/${id}`);
    },
    onSuccess: () => {
      toast.success('Note deleted');
      setSelectedId('');
      setForm({ title: '', body: '', phaseId: 'general' });
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
    onError: () => toast.error('Could not delete note')
  });

  const startNew = () => {
    setSelectedId('');
    setForm({ title: '', body: '', phaseId: phaseFilter === 'all' ? 'general' : phaseFilter });
  };

  const selectNote = (note) => {
    setSelectedId(note._id || note.id);
    setForm({ title: note.title, body: note.body, phaseId: note.phaseId || 'general' });
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error('Title is required');
      return;
    }
    saveMutation.mutate({ ...form, id: selectedId || undefined, title: form.title.trim() });
  };

  return (
    <div className="space-y-4">
      {!user ? (
        <div className="rounded-2xl border border-brand-300 bg-brand-50 p-3 text-sm text-brand-700 dark:border-brand-800 dark:bg-brand-900/20 dark:text-brand-200">
          Guest mode is active. Notes are saved locally in your browser.
        </div>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
        <section className="card space-y-3">
          <div className="flex flex-wrap gap-2">
            <label className="relative min-w-[220px] flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                className="input pl-9"
                placeholder="Search notes"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>
            <select className="input max-w-56" value={phaseFilter} onChange={(e) => setPhaseFilter(e.target.value)}>
              <option value="all">All phases</option>
              {phaseOptions.map((option) => (
                <option key={option.id} value={option.id}>{option.label}</option>
              ))}
            </select>
            <button type="button" className="btn-primary" onClick={startNew}>
              <Plus className="h-4 w-4" />
              New
            </button>
          </div>

          <div className="space-y-2">
            {notesQuery.isLoading ? <p className="text-sm text-slate-500">Loading notes...</p> : null}
            {notesQuery.isError ? <p className="text-sm text-red-500">Could not load notes.</p> : null}

            {notes.map((note) => {
              const id = note._id || note.id;
              const active = selectedId === id;
              return (
                <article
                  key={id}
                  className={clsx(
                    'group rounded-xl border p-3 transition',
                    active
                      ? 'border-brand-400 bg-brand-50 dark:border-brand-700 dark:bg-brand-900/20'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                  )}
                >
                  <button type="button" onClick={() => selectNote(note)} className="block w-full text-left">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold">{note.title}</h3>
                      <span className="chip">{note.phaseId || 'general'}</span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm text-slate-500">{note.body || 'No content yet.'}</p>
                    <p className="mt-2 text-xs text-slate-400">Updated {new Date(note.updatedAt).toLocaleString()}</p>
                  </button>

                  <div className="mt-2 flex gap-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100">
                    <button type="button" className="btn-outline h-8 text-xs" onClick={() => selectNote(note)}>Edit</button>
                    <button
                      type="button"
                      className="btn-outline h-8 text-xs text-red-600 dark:text-red-300"
                      onClick={() => deleteMutation.mutate(id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </article>
              );
            })}

            {!notesQuery.isLoading && notes.length === 0 ? (
              <p className="rounded-xl border border-dashed border-slate-300 p-4 text-center text-sm text-slate-500 dark:border-slate-700">
                No notes found. Start your first note.
              </p>
            ) : null}
          </div>
        </section>

        <section className="card lg:sticky lg:top-20">
          <h2 className="text-lg font-semibold">{selectedId ? 'Edit Note' : 'New Note'}</h2>
          <form className="mt-3 space-y-3" onSubmit={submit}>
            <input
              className="input"
              placeholder="Title"
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
            />
            <select
              className="input"
              value={form.phaseId}
              onChange={(e) => setForm((prev) => ({ ...prev, phaseId: e.target.value }))}
            >
              {phaseOptions.map((option) => (
                <option key={option.id} value={option.id}>{option.label}</option>
              ))}
            </select>
            <textarea
              className="input min-h-[280px] font-mono"
              placeholder="Write your learning notes, commands, gotchas, and insights..."
              value={form.body}
              onChange={(e) => setForm((prev) => ({ ...prev, body: e.target.value }))}
            />
            <button type="submit" className="btn-primary w-full justify-center" disabled={saveMutation.isPending}>
              {saveMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save Note
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
