import { prisma } from '../lib/prisma';

export class TasksRepository {
  async create(data: { text: string; lang: string }) {
    return prisma.task.create({ data });
  }

  async update(id: number, summary: string) {
    return prisma.task.update({
      where: { id },
      data: { summary },
    });
  }

  async findById(id: number) {
    return prisma.task.findUnique({ where: { id } });
  }

  async findAll() {
    return prisma.task.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async delete(id: number) {
    return prisma.task.delete({ where: { id } });
  }
}
