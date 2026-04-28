"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksRepository = void 0;
const prisma_1 = require("../lib/prisma");
class TasksRepository {
    async create(data) {
        return prisma_1.prisma.task.create({ data });
    }
    async update(id, summary) {
        return prisma_1.prisma.task.update({
            where: { id },
            data: { summary },
        });
    }
    async findById(id) {
        return prisma_1.prisma.task.findUnique({ where: { id } });
    }
    async findAll() {
        return prisma_1.prisma.task.findMany({ orderBy: { createdAt: 'desc' } });
    }
    async delete(id) {
        return prisma_1.prisma.task.delete({ where: { id } });
    }
}
exports.TasksRepository = TasksRepository;
