'use client';

import { useCallback, useEffect, useState } from 'react';
import { api, Task } from '@/lib/api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    try {
      setError(null);
      const data = await api.getTasks();
      setTasks(data);
    } catch {
      setError('Could not reach the API. Make sure the Node server is running.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleTaskCreated = (task: Task) => {
    setTasks((prev) => [task, ...prev]);
  };

  const handleTaskDeleted = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <main className="min-h-screen bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            LLM Text Summarizer
          </h1>
          <p className="text-gray-500 mt-1 text-sm">
            Summarize and translate text using AI — powered by LangChain &amp; HuggingFace
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TaskForm onTaskCreated={handleTaskCreated} />

          <div>
            {loading ? (
              <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 flex items-center justify-center min-h-[200px]">
                <span className="text-gray-500 text-sm animate-pulse">
                  Loading tasks…
                </span>
              </div>
            ) : error ? (
              <div className="bg-red-950/30 rounded-2xl p-6 border border-red-900 text-red-400 text-sm">
                {error}
                <button
                  onClick={fetchTasks}
                  className="block mt-3 text-red-300 underline underline-offset-2 hover:text-red-200"
                >
                  Retry
                </button>
              </div>
            ) : (
              <TaskList tasks={tasks} onDelete={handleTaskDeleted} />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
