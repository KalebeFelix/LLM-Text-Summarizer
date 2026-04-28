const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3005';

export interface Task {
  id: number;
  text: string;
  summary: string | null;
  lang: string;
  createdAt: string;
  updatedAt: string;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error((body as { error?: string }).error || `HTTP ${res.status}`);
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const api = {
  getTasks: () => request<Task[]>('/tasks'),

  getTask: (id: number) => request<Task>(`/tasks/${id}`),

  createTask: (text: string, lang: string) =>
    request<Task>('/tasks', {
      method: 'POST',
      body: JSON.stringify({ text, lang }),
    }),

  deleteTask: (id: number) =>
    request<void>(`/tasks/${id}`, { method: 'DELETE' }),
};
