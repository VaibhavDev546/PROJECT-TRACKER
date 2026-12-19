import { prisma } from '../config/database.js';
import { ApiError } from './ApiError.js';

// Every lookup is scoped to the signed-in user. Other users' records return 404.
async function findOwned(model, where, label) {
  const record = await prisma[model].findFirst({ where });
  if (!record) throw new ApiError(404, `${label} not found`);
  return record;
}

export const ownedProject = (id, userId) => findOwned('project', { id, userId }, 'Project');

export const ownedModule = (id, userId) =>
  findOwned('module', { id, project: { userId } }, 'Module');

export const ownedFeature = (id, userId) =>
  prisma.feature
    .findFirst({ where: { id, module: { project: { userId } } }, include: { module: true } })
    .then((feature) => {
      if (!feature) throw new ApiError(404, 'Feature not found');
      return feature;
    });

export const ownedNote = (id, userId) =>
  findOwned('developmentNote', { id, module: { project: { userId } } }, 'Note');
