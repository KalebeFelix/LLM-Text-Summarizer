import { TasksRepository } from '../repositories/tasksRepository';
import { PythonService } from '../external-services/pythonService';

export class TasksService {
  constructor(
    private readonly tasksRepository: TasksRepository,
    private readonly pythonService: PythonService
  ) {}

  async createTask(text: string, lang: string) {
    const task = await this.tasksRepository.create({ text, lang });
    const summary = await this.pythonService.summarize(text, lang);
    return this.tasksRepository.update(task.id, summary);
  }

  async getAllTasks() {
    return this.tasksRepository.findAll();
  }

  async getTaskById(id: number) {
    const task = await this.tasksRepository.findById(id);
    if (!task) {
      const err = new Error('Task not found');
      (err as NodeJS.ErrnoException).code = 'NOT_FOUND';
      throw err;
    }
    return task;
  }

  async deleteTask(id: number) {
    await this.getTaskById(id);
    return this.tasksRepository.delete(id);
  }
}
