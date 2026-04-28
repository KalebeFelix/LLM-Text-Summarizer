import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import tasksRoutes from './routes/tasksRoutes';

const app: Application = express();

app.use(cors());
app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
  res.json({ message: 'API is running' });
});

app.use('/tasks', tasksRoutes);

export default app;
