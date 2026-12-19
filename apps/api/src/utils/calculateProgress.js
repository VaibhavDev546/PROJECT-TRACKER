import { prisma } from '../config/database.js';

// Nothing here is stored: every figure is computed from current records.
export const percent = (done, total) => (total === 0 ? 0 : Math.round((done / total) * 10000) / 100);

const FEATURE_KEYS = {
  PENDING: 'pendingFeatures',
  IN_PROGRESS: 'inProgressFeatures',
  COMPLETED: 'completedFeatures',
  BLOCKED: 'blockedFeatures',
};

const MODULE_KEYS = {
  NOT_STARTED: 'notStartedModules',
  IN_PROGRESS: 'inProgressModules',
  COMPLETED: 'completedModules',
  ON_HOLD: 'onHoldModules',
};

const emptyStats = (keys, totalKey) =>
  Object.fromEntries([totalKey, ...Object.values(keys)].map((key) => [key, 0]));

export const emptyFeatureStats = () => emptyStats(FEATURE_KEYS, 'totalFeatures');

function add(stats, keys, totalKey, status, count) {
  stats[totalKey] += count;
  stats[keys[status]] += count;
}

/** rows: [{ status, _count: { _all } }] */
export function summarizeFeatures(rows) {
  const stats = emptyFeatureStats();
  for (const row of rows) add(stats, FEATURE_KEYS, 'totalFeatures', row.status, row._count._all);
  return stats;
}

export function summarizeModules(modules) {
  const stats = emptyStats(MODULE_KEYS, 'totalModules');
  for (const module of modules) add(stats, MODULE_KEYS, 'totalModules', module.status, 1);
  return stats;
}

async function featureRows(moduleIds) {
  return prisma.feature.groupBy({
    by: ['moduleId', 'status'],
    where: { moduleId: { in: moduleIds } },
    _count: { _all: true },
  });
}

export async function withModuleProgress(modules) {
  const rows = await featureRows(modules.map((m) => m.id));
  return modules.map((module) => {
    const stats = summarizeFeatures(rows.filter((r) => r.moduleId === module.id));
    return { ...module, ...stats, progress: percent(stats.completedFeatures, stats.totalFeatures) };
  });
}

export async function withProjectProgress(projects) {
  const modules = await prisma.module.findMany({
    where: { projectId: { in: projects.map((p) => p.id) } },
    select: { id: true, projectId: true, status: true },
  });
  const rows = await featureRows(modules.map((m) => m.id));

  return projects.map((project) => {
    const own = modules.filter((m) => m.projectId === project.id);
    const ids = new Set(own.map((m) => m.id));
    const stats = summarizeFeatures(rows.filter((r) => ids.has(r.moduleId)));
    return {
      ...project,
      ...summarizeModules(own),
      ...stats,
      progress: percent(stats.completedFeatures, stats.totalFeatures),
    };
  });
}
