"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksController = void 0;
const taskValidator_1 = require("../validators/taskValidator");
class TasksController {
    constructor(tasksService) {
        this.tasksService = tasksService;
    }
    async create(req, res) {
        const parsed = taskValidator_1.createTaskSchema.safeParse(req.body);
        if (!parsed.success) {
            const message = parsed.error.errors[0].message;
            res
                .status(400)
                .json({ error: message });
            return;
        }
        try {
            const { text, lang } = parsed.data;
            const task = await this.tasksService.createTask(text, lang);
            res.status(201).json(task);
        }
        catch (error) {
            console.error('[TasksController.create]', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
    async list(_req, res) {
        try {
            const tasks = await this.tasksService.getAllTasks();
            res.json(tasks);
        }
        catch (error) {
            console.error('[TasksController.list]', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
    async getById(req, res) {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) {
            res.status(400).json({ error: 'Invalid ID' });
            return;
        }
        try {
            const task = await this.tasksService.getTaskById(id);
            res.json(task);
        }
        catch (error) {
            if (error instanceof Error &&
                error.code === 'NOT_FOUND') {
                res.status(404).json({ error: 'Task not found' });
                return;
            }
            console.error('[TasksController.getById]', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
    async remove(req, res) {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) {
            res.status(400).json({ error: 'Invalid ID' });
            return;
        }
        try {
            await this.tasksService.deleteTask(id);
            res.status(204).send();
        }
        catch (error) {
            if (error instanceof Error &&
                error.code === 'NOT_FOUND') {
                res.status(404).json({ error: 'Task not found' });
                return;
            }
            console.error('[TasksController.remove]', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
}
exports.TasksController = TasksController;
