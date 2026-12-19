import { prisma } from '../../config/database.js';
import { ApiError } from '../../utils/ApiError.js';
import { ownedFeature, ownedModule } from '../../utils/ownership.js';
import { logHistory } from '../../utils/history.js';

export async function create(userId, moduleId, data) {
  const module = await ownedModule(moduleId, userId);
  return prisma.$transaction(async (tx) => {
    const { _max } = await tx.feature.aggregate({ where: { moduleId }, _max: { order: true } });
    const feature = await tx.feature.create({
      data: {
        ...data,
        moduleId,
        order: data.order ?? (_max.order ?? -1) + 1,
        completedAt: data.status === 'COMPLETED' ? new Date() : null,
      },
    });
    const entry = { projectId: module.projectId, moduleId, featureId: feature.id };
    await logHistory(tx, {
      ...entry,
      action: 'FEATURE_CREATED',
      description: `Feature "${feature.name}" was created`,
    });
    if (feature.status === 'COMPLETED') {
      await logHistory(tx, {
        ...entry,
        action: 'FEATURE_COMPLETED',
        description: `Feature "${feature.name}" was completed`,
      });
    }
    return feature;
  });
}

export async function list(userId, moduleId) {
  await ownedModule(moduleId, userId);
  return prisma.feature.findMany({
    where: { moduleId },
    orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
  });
}

export async function get(userId, id) {
  const { module, ...feature } = await ownedFeature(id, userId);
  return feature;
}

export async function update(userId, id, data) {
  const { module, ...current } = await ownedFeature(id, userId);
  const statusChanged = data.status !== undefined && data.status !== current.status;
  const completed = statusChanged && data.status === 'COMPLETED';

  return prisma.$transaction(async (tx) => {
    const feature = await tx.feature.update({
      where: { id },
      data: { ...data, ...(statusChanged && { completedAt: completed ? new Date() : null }) },
    });
    await logHistory(tx, {
      projectId: module.projectId,
      moduleId: module.id,
      featureId: id,
      action: completed ? 'FEATURE_COMPLETED' : 'FEATURE_UPDATED',
      description: completed
        ? `Feature "${feature.name}" was completed (status changed from ${current.status} to COMPLETED)`
        : statusChanged
          ? `Feature "${feature.name}" status changed from ${current.status} to ${feature.status}`
          : `Feature "${feature.name}" was updated`,
    });
    return feature;
  });
}

export async function remove(userId, id) {
  const feature = await ownedFeature(id, userId);
  await prisma.$transaction(async (tx) => {
    await tx.feature.delete({ where: { id } });
    await logHistory(tx, {
      projectId: feature.module.projectId,
      moduleId: feature.moduleId,
      action: 'FEATURE_DELETED',
      description: `Feature "${feature.name}" was deleted`,
    });
  });
}

export async function reorder(userId, moduleId, ids) {
  await ownedModule(moduleId, userId);
  const existing = await prisma.feature.findMany({ where: { moduleId }, select: { id: true } });
  const known = new Set(existing.map((f) => f.id));
  if (ids.length !== known.size || !ids.every((id) => known.has(id))) {
    throw new ApiError(400, 'ids must list every feature of this module exactly once');
  }
  await prisma.$transaction(
    ids.map((id, order) => prisma.feature.update({ where: { id }, data: { order } })),
  );
  return list(userId, moduleId);
}
