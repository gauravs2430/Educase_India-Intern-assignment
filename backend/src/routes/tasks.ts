import express, { Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import prisma from '../lib/prisma';
import { authenticateJWT, requireAdmin } from '../middleware/authMiddleware';

const router = express.Router();
router.use(authenticateJWT);

interface AuthRequest extends Request {
  user?: {
    id: string;
    role: string;
  };
}

// Get tasks
router.get('/', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    const role = req.user!.role;

    let tasks;
    if (role === 'ADMIN') {
      tasks = await prisma.task.findMany({ include: { user: { select: { email: true } } } });
    } else {
      tasks = await prisma.task.findMany({ where: { userId } });
    }

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create task
router.post('/', [
  body('title').notEmpty()
], async (req: AuthRequest, res: Response): Promise<void> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return;
  }

  const { title, description } = req.body;
  const userId = req.user!.id;

  try {
    const task = await prisma.task.create({
      data: {
        title,
        description,
        userId
      }
    });
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update task
router.put('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  const id = req.params.id as string;
  const { title, description, status } = req.body;
  const userId = req.user!.id;
  const role = req.user!.role;

  try {
    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) {
      res.status(404).json({ message: 'Task not found' });
      return;
    }

    if (task.userId !== userId && role !== 'ADMIN') {
      res.status(403).json({ message: 'Unauthorized' });
      return;
    }

    const updatedTask = await prisma.task.update({
      where: { id },
      data: { title, description, status }
    });

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete task
router.delete('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  const id = req.params.id as string;
  const userId = req.user!.id;
  const role = req.user!.role;

  try {
    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) {
      res.status(404).json({ message: 'Task not found' });
      return;
    }

    if (task.userId !== userId && role !== 'ADMIN') {
      res.status(403).json({ message: 'Unauthorized' });
      return;
    }

    await prisma.task.delete({ where: { id } });
    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
