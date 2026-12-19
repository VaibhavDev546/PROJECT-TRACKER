import { prisma } from '../../config/database.js';
import { summarizeFeatures, summarizeModules, withProjectProgress } from '../../utils/calculateProgress.js';

export async function overview(userId) {
  const projectWhere = { userId };
  const moduleWhere = { project: projectWhere };

  const [projects, modules, features] = await prisma.$transaction([
    prisma.project.groupBy({ by: ['status'], where: projectWhere, orderBy: { status: 'asc' }, _count: { _all: true } }),
    prisma.module.findMany({ where: moduleWhere, select: { status: true } }),
    prisma.feature.groupBy({ by: ['status'], where: { module: moduleWhere }, orderBy: { status: 'asc' }, _count: { _all: true } }),
  ]);

  const count = (status) => projects.find((p) => p.status === status)?._count._all ?? 0;
  const moduleStats = summarizeModules(modules);

  return {
    totalProjects: projects.reduce((sum, p) => sum + p._count._all, 0),
    activeProjects: count('IN_PROGRESS'),
    completedProjects: count('COMPLETED'),
    onHoldProjects: count('ON_HOLD'),
    ...moduleStats,
    // "Pending" modules are all modules that are not completed.
    pendingModules: moduleStats.totalModules - moduleStats.completedModules,
    ...summarizeFeatures(features),
  };
}

export async function recentProjects(userId, limit) {
  const projects = await prisma.project.findMany({
    where: { userId },
    orderBy: { updatedAt: 'desc' },
    take: limit,
  });
  return withProjectProgress(projects);
}

export const recentActivities = (userId, limit) =>
  prisma.progressHistory.findMany({
    where: { project: { userId } },
    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    take: limit,
    include: { project: { select: { id: true, name: true } } },
  });
