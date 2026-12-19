import { prisma } from '../../config/database.js';
import { ApiError } from '../../utils/ApiError.js';
import { ownedProject } from '../../utils/ownership.js';
import { logHistory } from '../../utils/history.js';
import { withProjectProgress } from '../../utils/calculateProgress.js';
import { paginate, pageResult } from '../../utils/pagination.js';

const one = async (project) => (await withProjectProgress([project]))[0];

function checkDates(startDate, targetDate) {
  if (startDate && targetDate && targetDate < startDate) {
    throw new ApiError(400, 'targetDate cannot be before startDate');
  }
}

export async function create(userId, data) {
  checkDates(data.startDate, data.targetDate);
  const project = await prisma.$transaction(async (tx) => {
    const created = await tx.project.create({ data: { ...data, userId } });
    await logHistory(tx, {
      projectId: created.id,
      action: 'PROJECT_CREATED',
      description: `Project "${created.name}" was created`,
    });
    return created;
  });
  return one(project);
}

export async function list(userId, query) {
  const where = {
    userId,
    ...(query.status && { status: query.status }),
    ...(query.search && { name: { contains: query.search, mode: 'insensitive' } }),
  };
  const sort =
    query.sortBy === 'targetDate'
      ? { targetDate: { sort: query.order, nulls: 'last' } }
      : { createdAt: query.order };

  const [projects, total] = await prisma.$transaction([
    prisma.project.findMany({ where, orderBy: [sort, { id: 'asc' }], ...paginate(query) }),
    prisma.project.count({ where }),
  ]);
  return pageResult(await withProjectProgress(projects), total, query);
}

export async function get(userId, id) {
  return one(await ownedProject(id, userId));
}

export async function update(userId, id, data) {
  const current = await ownedProject(id, userId);
  checkDates(
    data.startDate === undefined ? current.startDate : data.startDate,
    data.targetDate === undefined ? current.targetDate : data.targetDate,
  );

  const project = await prisma.$transaction(async (tx) => {
    const updated = await tx.project.update({ where: { id }, data });
    const statusChanged = updated.status !== current.status;
    await logHistory(tx, {
      projectId: id,
      action: statusChanged ? 'PROJECT_STATUS_CHANGED' : 'PROJECT_UPDATED',
      description: statusChanged
        ? `Project "${updated.name}" status changed from ${current.status} to ${updated.status}`
        : `Project "${updated.name}" was updated`,
    });
    return updated;
  });
  return one(project);
}

export async function remove(userId, id) {
  await ownedProject(id, userId);
  await prisma.project.delete({ where: { id } });
}
