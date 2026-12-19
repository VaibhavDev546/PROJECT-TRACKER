import { prisma } from '../../config/database.js';
import { ApiError } from '../../utils/ApiError.js';
import { ownedModule, ownedProject } from '../../utils/ownership.js';
import { logHistory } from '../../utils/history.js';
import { withModuleProgress } from '../../utils/calculateProgress.js';

const one = async (module) => (await withModuleProgress([module]))[0];

// completedAt and the default startDate are managed by the server.
function statusDates(status, current = {}) {
  if (!status || status === current.status) return {};
  return {
    completedAt: status === 'COMPLETED' ? new Date() : null,
    ...(status === 'IN_PROGRESS' && !current.startDate && { startDate: new Date() }),
  };
}

export async function create(userId, projectId, data) {
  await ownedProject(projectId, userId);
  const module = await prisma.$transaction(async (tx) => {
    const { _max } = await tx.module.aggregate({ where: { projectId }, _max: { order: true } });
    const created = await tx.module.create({
      data: {
        ...statusDates(data.status),
        ...data,
        projectId,
        order: data.order ?? (_max.order ?? -1) + 1,
      },
    });
    await logHistory(tx, {
      projectId,
      moduleId: created.id,
      action: 'MODULE_CREATED',
      description: `Module "${created.name}" was created`,
    });
    return created;
  });
  return one(module);
}

export async function list(userId, projectId) {
  await ownedProject(projectId, userId);
  const modules = await prisma.module.findMany({
    where: { projectId },
    orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
  });
  return withModuleProgress(modules);
}

export async function get(userId, id) {
  return one(await ownedModule(id, userId));
}

export async function update(userId, id, data) {
  const current = await ownedModule(id, userId);
  const module = await prisma.$transaction(async (tx) => {
    const updated = await tx.module.update({
      where: { id },
      data: { ...statusDates(data.status, current), ...data },
    });
    if (updated.status !== current.status) {
      await logHistory(tx, {
        projectId: current.projectId,
        moduleId: id,
        action: 'MODULE_STATUS_CHANGED',
        description: `Module "${updated.name}" status changed from ${current.status} to ${updated.status}`,
      });
    }
    return updated;
  });
  return one(module);
}

export async function remove(userId, id) {
  const module = await ownedModule(id, userId);
  await prisma.$transaction(async (tx) => {
    await tx.module.delete({ where: { id } });
    await logHistory(tx, {
      projectId: module.projectId,
      action: 'MODULE_DELETED',
      description: `Module "${module.name}" was deleted`,
    });
  });
}

export async function reorder(userId, projectId, ids) {
  await ownedProject(projectId, userId);
  const existing = await prisma.module.findMany({ where: { projectId }, select: { id: true } });
  const known = new Set(existing.map((m) => m.id));
  if (ids.length !== known.size || !ids.every((id) => known.has(id))) {
    throw new ApiError(400, 'ids must list every module of this project exactly once');
  }
  await prisma.$transaction(
    ids.map((id, order) => prisma.module.update({ where: { id }, data: { order } })),
  );
  return list(userId, projectId);
}
