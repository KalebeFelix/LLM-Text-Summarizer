import { Router } from 'express';
import { TasksController } from '../controllers/tasksController';
import { TasksService } from '../services/tasksService';
import { TasksRepository } from '../repositories/tasksRepository';
import { PythonService } from '../external-services/pythonService';

const router = Router();

const tasksRepository = new TasksRepository();
const pythonService = new PythonService();
const tasksService = new TasksService(tasksRepository, pythonService);
const tasksController = new TasksController(tasksService);

router.post('/', (req, res) => tasksController.create(req, res));
router.get('/', (req, res) => tasksController.list(req, res));
router.get('/:id', (req, res) => tasksController.getById(req, res));
router.delete('/:id', (req, res) => tasksController.remove(req, res));

export default router;
