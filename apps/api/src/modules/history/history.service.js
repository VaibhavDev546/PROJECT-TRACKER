import { prisma } from '../../config/database.js';
import { ownedModule, ownedProject } from '../../utils/ownership.js';
import { paginate, pageResult } from '../../utils/pagination.js';

const include = {
  project: { select: { id: true, name: true } },
  module: { select: { id: true, name: true } },
  feature: { select: { id: true, name: true } },
};

// scope is applied last-to-win through AND, so filters can never widen it.
async function page(scope, query) {
  const { projectId, moduleId, action, from, to } = query;
  const where = {
    AND: [
      scope,
      {
        ...(projectId && { projectId }),
        ...(moduleId && { moduleId }),
        ...(action && { action }),
        ...((from || to) && { createdAt: { ...(from && { gte: from }), ...(to && { lte: to }) } }),
      },
    ],
  };
  const [items, total] = await prisma.$transaction([
    prisma.progressHistory.findMany({
      where,
      include,
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      ...paginate(query),
    }),
    prisma.progressHistory.count({ where }),
  ]);
  return pageResult(items, total, query);
}

export const forUser = (userId, query) => page({ project: { userId } }, query);

export async function forProject(userId, projectId, query) {
  await ownedProject(projectId, userId);
  return page({ projectId }, query);
}

export async function forModule(userId, moduleId, query) {
  await ownedModule(moduleId, userId);
  return page({ moduleId }, query);
}
