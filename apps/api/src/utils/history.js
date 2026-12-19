/**
 * Records an activity and bumps the project's updatedAt, so that
 * "recent projects" reflects work done on modules and features too.
 * Call it inside the same transaction as the change it describes.
 */
export async function logHistory(tx, entry) {
  await tx.progressHistory.create({ data: entry });
  if (entry.moduleId) {
    await tx.module.updateMany({ where: { id: entry.moduleId }, data: { updatedAt: new Date() } });
  }
  await tx.project.update({ where: { id: entry.projectId }, data: { updatedAt: new Date() } });
}
