'use client';

import Link from 'next/link';
import { useState } from 'react';
import { api, Task } from '@/lib/api';

interface Props {
  tasks: Task[];
  onDelete: (id: number) => void;
}

const LANG_BADGE: Record<string, { label: string; className: string }> = {
  pt: { label: 'PT', className: 'bg-green-950 text-green-400 border-green-900' },
  en: { label: 'EN', className: 'bg-blue-950 text-blue-400 border-blue-900' },
  es: { label: 'ES', className: 'bg-yellow-950 text-yellow-400 border-yellow-900' },
};

function LangBadge({ lang }: { lang: string }) {
  const badge = LANG_BADGE[lang] ?? {
    label: lang.toUpperCase(),
    className: 'bg-gray-800 text-gray-400 border-gray-700',
  };
  return (
    <span
      className={`text-xs font-semibold px-2 py-0.5 rounded-md border ${badge.className}`}
    >
      {badge.label}
    </span>
  );
}

export default function TaskList({ tasks, onDelete }: Props) {
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleDelete = async (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    e.stopPropagation();
    setDeletingId(id);
    try {
      await api.deleteTask(id);
      onDelete(id);
    } catch (err) {
      console.error('Delete failed', err);
    } finally {
      setDeletingId(null);
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 flex flex-col items-center justify-center min-h-[200px] text-center">
        <p className="text-gray-500 text-sm">No tasks yet.</p>
        <p className="text-gray-600 text-xs mt-1">Create one using the form.</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
      <h2 className="text-lg font-semibold text-white mb-4">
        Tasks{' '}
        <span className="text-sm font-normal text-gray-500">
          ({tasks.length})
        </span>
      </h2>

      <div className="flex flex-col gap-3 overflow-y-auto max-h-[520px] pr-1">
        {tasks.map((task) => (
          <Link key={task.id} href={`/tasks/${task.id}`}>
            <div className="group bg-gray-800 hover:bg-gray-750 border border-gray-700 hover:border-gray-600 rounded-xl p-4 transition-colors cursor-pointer">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-600">#{task.id}</span>
                  <LangBadge lang={task.lang} />
                </div>

                <button
                  onClick={(e) => handleDelete(e, task.id)}
                  disabled={deletingId === task.id}
                  aria-label="Delete task"
                  className="text-gray-600 hover:text-red-400 transition-colors disabled:opacity-40 text-sm leading-none p-1"
                >
                  {deletingId === task.id ? '…' : '✕'}
                </button>
              </div>

              <p className="text-sm text-gray-300 line-clamp-2 mb-2 leading-relaxed">
                {task.text}
              </p>

              {task.summary && (
                <p className="text-xs text-gray-500 line-clamp-1">
                  <span className="text-blue-500 font-medium">Summary: </span>
                  {task.summary}
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
