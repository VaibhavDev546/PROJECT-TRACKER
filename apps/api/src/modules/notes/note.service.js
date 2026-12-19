import { prisma } from '../../config/database.js';
import { ownedModule, ownedNote } from '../../utils/ownership.js';
import { logHistory } from '../../utils/history.js';

export async function create(userId, moduleId, data) {
  const module = await ownedModule(moduleId, userId);
  return prisma.$transaction(async (tx) => {
    const note = await tx.developmentNote.create({ data: { ...data, moduleId } });
    await logHistory(tx, {
      projectId: module.projectId,
      moduleId,
      action: 'NOTE_CREATED',
      description: `Note "${note.title}" was added`,
    });
    return note;
  });
}

export async function list(userId, moduleId) {
  await ownedModule(moduleId, userId);
  return prisma.developmentNote.findMany({ where: { moduleId }, orderBy: { createdAt: 'desc' } });
}

export const get = (userId, id) => ownedNote(id, userId);

export async function update(userId, id, data) {
  await ownedNote(id, userId);
  return prisma.developmentNote.update({ where: { id }, data });
}

export async function remove(userId, id) {
  await ownedNote(id, userId);
  await prisma.developmentNote.delete({ where: { id } });
}
