'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { api, Task } from '@/lib/api';

const LANG_LABEL: Record<string, string> = {
  pt: 'Português',
  en: 'English',
  es: 'Español',
};

export default function TaskDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .getTask(Number(id))
      .then(setTask)
      .catch(() => setError('Task not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!task) return;
    setDeleting(true);
    try {
      await api.deleteTask(task.id);
      router.push('/');
    } catch {
      setDeleting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-950">
      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="flex items-center gap-3 mb-8">
          <Link
            href="/"
            className="text-gray-500 hover:text-white transition-colors text-sm"
          >
            ← Back
          </Link>
          <span className="text-gray-700">/</span>
          <h1 className="text-xl font-semibold text-white">Task Detail</h1>
        </div>

        {loading && (
          <p className="text-gray-500 animate-pulse text-sm">Loading…</p>
        )}

        {error && (
          <p className="text-red-400 bg-red-950/30 border border-red-900 rounded-xl px-4 py-3 text-sm">
            {error}
          </p>
        )}

        {task && (
          <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500 font-mono">
                  #{task.id}
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-blue-950 text-blue-400 border border-blue-900">
                  {LANG_LABEL[task.lang] ?? task.lang}
                </span>
              </div>

              <button
                onClick={handleDelete}
                disabled={deleting}
                className="text-sm px-4 py-1.5 rounded-lg bg-red-950/50 hover:bg-red-900/70 text-red-400 border border-red-900 transition-colors disabled:opacity-50"
              >
                {deleting ? 'Deleting…' : 'Delete'}
              </button>
            </div>

            <div className="p-6 space-y-6">
              <section>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
                  Original Text
                </h3>
                <div className="bg-gray-800 rounded-xl px-4 py-3 text-gray-200 text-sm leading-relaxed whitespace-pre-wrap border border-gray-700">
                  {task.text}
                </div>
              </section>

              <section>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
                  Summary
                </h3>
                {task.summary ? (
                  <div className="bg-gray-800 rounded-xl px-4 py-3 text-gray-200 text-sm leading-relaxed whitespace-pre-wrap border border-blue-900/40">
                    {task.summary}
                  </div>
                ) : (
                  <p className="text-gray-600 text-sm">No summary yet.</p>
                )}
              </section>

              <p className="text-xs text-gray-700">
                Created at{' '}
                {new Date(task.createdAt).toLocaleString(undefined, {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
