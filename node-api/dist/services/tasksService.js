"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksService = void 0;
class TasksService {
    constructor(tasksRepository, pythonService) {
        this.tasksRepository = tasksRepository;
        this.pythonService = pythonService;
    }
    async createTask(text, lang) {
        const task = await this.tasksRepository.create({ text, lang });
        const summary = await this.pythonService.summarize(text, lang);
        return this.tasksRepository.update(task.id, summary);
    }
    async getAllTasks() {
        return this.tasksRepository.findAll();
    }
    async getTaskById(id) {
        const task = await this.tasksRepository.findById(id);
        if (!task) {
            const err = new Error('Task not found');
            err.code = 'NOT_FOUND';
            throw err;
        }
        return task;
    }
    async deleteTask(id) {
        await this.getTaskById(id);
        return this.tasksRepository.delete(id);
    }
}
exports.TasksService = TasksService;
